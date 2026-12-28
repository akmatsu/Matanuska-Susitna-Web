import { Callout } from '@matsugov/ui';
import { ProcessList, ProcessListItem } from '@matsugov/ui/ProcessList';
import type {
  ContentDocumentCollections,
  TipTapDoc,
  TipTapNode,
} from '@msb/cms-sdk';
import clsx from 'clsx';
import { Children, ComponentProps, ReactNode } from 'react';
import { DocCollectionView } from '@/components/client/DocCollectionView';
import { MdImage } from '../MarkdownRenderer/components/MdImage';
import type { AnyTipTapNode, NodeMapping } from './render';
import {
  safeIframeAllow,
  safeIframeSrc,
  safeImageSrc,
  safeSize,
} from './safeUrl';

const TEXT_ALIGN_CLASSES: Record<string, string> = {
  left: 'text-left',
  start: 'text-start',
  center: 'text-center',
  right: 'text-right',
  end: 'text-end',
  justify: 'text-justify',
};

function alignClass(align?: string | null) {
  return align ? TEXT_ALIGN_CLASSES[align] : undefined;
}

/**
 * TipTap wraps the text of list items and table cells in a paragraph.
 * Markdown didn't, and the prose styles add margins to those paragraphs,
 * so the paragraph is dropped there to keep the old look.
 */
function isUnwrappedParagraph(parent?: AnyTipTapNode) {
  return (
    parent?.type === 'listItem' ||
    parent?.type === 'tableCell' ||
    parent?.type === 'tableHeader'
  );
}

/** Plain text of a node, e.g. a step's title paragraph. */
function textOf(node?: TipTapNode): string {
  if (!node) return '';
  if (node.type === 'text') return node.text;
  return (node.content ?? []).map(textOf).join('');
}

function childArray(children: ReactNode) {
  return Children.toArray(children);
}

type CalloutColor = ComponentProps<typeof Callout>['color'];

/** Keystone writes "base", the Laravel editor writes "default" and "danger". */
function calloutColor(color?: string | null): CalloutColor {
  switch (color) {
    case 'info':
    case 'success':
    case 'warning':
    case 'error':
      return color;
    case 'danger':
      return 'error';
    default:
      return 'base';
  }
}

/**
 * An image's size, as `MdImage` props. The editors store it differently:
 * - The Laravel editor sets `width` in pixels when an image is resized. Its
 *   `height` is left out, so the image keeps its shape on narrow screens.
 * - Keystone sets `height` to a percentage, like "50%".
 * - Keystone leaves the ratio in `alt`, like "0.50", when the image shares
 *   its line with something else or is in a table cell.
 */
function imageSize(attrs?: {
  width?: unknown;
  height?: unknown;
  alt?: string | null;
}): { fixedWidth: string | number } | { imgSize: number } {
  const width = safeSize(attrs?.width);
  if (width !== undefined && parseFloat(String(width)) > 0) {
    // React only adds "px" to numbers, so "400" has to become 400.
    return { fixedWidth: Number.isNaN(Number(width)) ? width : Number(width) };
  }

  const height = attrs?.height;
  if (typeof height === 'string' && height.trim().endsWith('%')) {
    const value = parseFloat(height);
    if (Number.isFinite(value) && value > 0) return { imgSize: value };
  }

  // Keystone always writes two decimals, so an alt like "2024" is not a ratio.
  const alt = attrs?.alt?.trim() ?? '';
  if (/^\d+\.\d{2}$/.test(alt) && Number(alt) > 0) {
    return { imgSize: Number(alt) * 100 };
  }

  return { imgSize: 100 };
}

/** Older markdown stored the size ratio in alt, so numeric alts aren't real alt text. */
function imageAlt(alt?: string | null, title?: string | null) {
  if (alt && !/^\d+(\.\d+)?$/.test(alt.trim())) return alt;
  return title || 'Image';
}

type StepHeadingLevel = 2 | 3 | 4 | 5 | 6;

/** The level a heading node asks for, kept between 1 and 6. */
function headingNodeLevel(node: AnyTipTapNode) {
  const level = node.type === 'heading' ? Number(node.attrs?.level) : NaN;
  return clampLevel(level || 2, 1);
}

function clampLevel(level: number, min: number) {
  return Math.min(Math.max(level, min), 6);
}

/**
 * How to level headings when the text sits under a heading the page
 * already has, like a widget heading on a hub page.
 */
export type HeadingPlan = {
  /** Added to every heading's level. */
  shift: number;
  /** The level of the step titles in each step list, by step list node. */
  stepLevels: WeakMap<AnyTipTapNode, StepHeadingLevel>;
};

/**
 * Plans the heading levels for a document that starts at `base`.
 *
 * Every heading moves by the same amount, so the document's highest
 * heading lands on `base` and the editor's structure is kept. Step titles
 * are headings too: each step list's titles go one level below the
 * nearest heading above the list, so the levels never skip.
 */
export function planHeadings(doc: TipTapDoc, base: number): HeadingPlan {
  const levels: number[] = [];
  const collect = (node: AnyTipTapNode) => {
    if (node.type === 'heading') levels.push(headingNodeLevel(node));
    if (node.type !== 'text') node.content?.forEach(collect);
  };
  collect(doc);

  const shift = levels.length ? base - Math.min(...levels) : 0;
  const stepLevels = new WeakMap<AnyTipTapNode, StepHeadingLevel>();
  let lastLevel = base - 1;
  const assign = (node: AnyTipTapNode) => {
    if (node.type === 'heading') {
      lastLevel = clampLevel(headingNodeLevel(node) + shift, 1);
    } else if (node.type === 'stepList') {
      stepLevels.set(node, clampLevel(lastLevel + 1, 2) as StepHeadingLevel);
    }
    if (node.type !== 'text') node.content?.forEach(assign);
  };
  assign(doc);

  return { shift, stepLevels };
}

export function createNodeMapping(context: {
  documentCollections: ContentDocumentCollections;
  /** Set to move headings to fit the page. Without it, levels are kept. */
  headings?: HeadingPlan;
}): NodeMapping {
  return {
    doc: ({ children }) => <>{children}</>,
    text: ({ node }) => node.text,

    paragraph: ({ node, parent, children }) =>
      isUnwrappedParagraph(parent) ? (
        <>{children}</>
      ) : (
        <p className={alignClass(node.attrs?.textAlign)}>{children}</p>
      ),

    heading: ({ node, children }) => {
      const level = clampLevel(
        headingNodeLevel(node) + (context.headings?.shift ?? 0),
        1,
      );
      const Tag = `h${level}` as 'h1';
      return (
        <Tag className={alignClass(node.attrs?.textAlign)}>{children}</Tag>
      );
    },

    bulletList: ({ children }) => <ul>{children}</ul>,
    orderedList: ({ node, children }) => (
      <ol start={node.attrs?.start ?? undefined}>{children}</ol>
    ),
    listItem: ({ children }) => <li>{children}</li>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    horizontalRule: () => <hr />,
    hardBreak: () => <br />,
    codeBlock: ({ node, children }) => (
      <pre>
        <code
          className={
            node.attrs?.language
              ? `language-${node.attrs.language.replace(/[^\w-]/g, '')}`
              : undefined
          }
        >
          {children}
        </code>
      </pre>
    ),

    table: ({ node, children }) => {
      // Put a first row made only of header cells in <thead>, like markdown tables.
      const firstRow = node.content?.[0];
      const hasHeaderRow =
        firstRow?.type === 'tableRow' &&
        !!firstRow.content?.length &&
        firstRow.content.every((cell) => cell.type === 'tableHeader');
      const rows = childArray(children);
      return (
        <table>
          {hasHeaderRow && <thead>{rows[0]}</thead>}
          <tbody>{hasHeaderRow ? rows.slice(1) : rows}</tbody>
        </table>
      );
    },
    tableRow: ({ children }) => <tr>{children}</tr>,
    tableHeader: ({ node, children }) => (
      <th
        colSpan={node.attrs?.colspan ?? undefined}
        rowSpan={node.attrs?.rowspan ?? undefined}
      >
        {children}
      </th>
    ),
    tableCell: ({ node, children }) => (
      <td
        colSpan={node.attrs?.colspan ?? undefined}
        rowSpan={node.attrs?.rowspan ?? undefined}
      >
        {children}
      </td>
    ),

    image: ({ node }) => {
      const src = safeImageSrc(node.attrs?.src);
      if (!src) return null;
      const title = node.attrs?.title;
      // Same markup as markdown images in MarkdownRenderer.
      return (
        <span className="my-8 block w-full">
          <MdImage
            src={src}
            title={title ?? undefined}
            {...imageSize(node.attrs)}
            alt={imageAlt(node.attrs?.alt, title)}
          />
          <span className="mx-auto flex max-w-lg justify-center text-sm">
            <span className="text-msb-base text-center">{title}</span>
          </span>
        </span>
      );
    },

    calloutBlock: ({ node, children }) => (
      <Callout color={calloutColor(node.attrs?.color)}>{children}</Callout>
    ),

    columnWrapper: ({ node, children }) => {
      const count = String(node.attrs?.count ?? 2);
      return (
        <div
          className={clsx('block md:grid md:gap-6', {
            'md:grid-cols-2': count !== '3',
            'md:grid-cols-3': count === '3',
          })}
        >
          {children}
        </div>
      );
    },
    column: ({ children }) => (
      <div className="block md:col-span-1">{children}</div>
    ),

    stepList: ({ children }) => <ProcessList>{children}</ProcessList>,
    step: ({ node, parent, children }) => {
      // The step's first paragraph is its title, like in the editor.
      const [first] = node.content ?? [];
      const hasTitle = first?.type === 'paragraph';
      const title = (hasTitle && textOf(first)) || 'Step';
      const body = childArray(children);
      return (
        <ProcessListItem
          title={title}
          headingLevel={parent && context.headings?.stepLevels.get(parent)}
        >
          {hasTitle ? body.slice(1) : body}
        </ProcessListItem>
      );
    },

    docCollection: ({ node }) => {
      const id = node.attrs?.collectionId;
      const collection = id ? context.documentCollections[id] : null;
      if (!collection) return null;
      return (
        <DocCollectionView
          title={collection.title || node.attrs?.collectionTitle}
          documents={collection.documents}
        />
      );
    },

    iframe: ({ node }) => {
      const src = safeIframeSrc(node.attrs?.src);
      if (!src) return null;
      const fullscreen = node.attrs?.allowfullscreen;
      return (
        <iframe
          src={src}
          title={node.attrs?.title || 'Embedded content'}
          width={safeSize(node.attrs?.width)}
          height={safeSize(node.attrs?.height)}
          allow={safeIframeAllow(node.attrs?.allow)}
          allowFullScreen={fullscreen !== false && fullscreen !== 'false'}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      );
    },
  };
}
