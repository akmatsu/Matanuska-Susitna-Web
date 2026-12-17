import type {
  ContentDocumentCollections,
  ContentReferences,
  TipTapDoc,
} from '@msb/cms-sdk';
import { createMarkMapping } from './marks';
import { createNodeMapping, planHeadings } from './nodes';
import { renderTipTap } from './render';

/** True when the document has something to render. */
export function hasRichContent(doc?: TipTapDoc | null): doc is TipTapDoc {
  return !!doc?.content?.length;
}

/**
 * Renders CMS rich text (TipTap JSON). This is the single place the site
 * renders TipTap content, so the rendering approach can change in one spot.
 *
 * Only node and mark types in the mappings are rendered as themselves:
 * - An unknown node is replaced by its children, so its text isn't lost.
 * - An unknown mark is dropped, and its text is kept.
 * Neither ever reaches the page as raw HTML.
 */
export function RichContent(props: {
  doc?: TipTapDoc | null;
  references?: ContentReferences;
  documentCollections?: ContentDocumentCollections;
  /**
   * The level the document's highest heading should have, when the text
   * sits under a heading the page already has. All headings and step
   * titles move to fit, so the levels never skip. Leave it unset to keep
   * the levels the editor chose.
   */
  headingBase?: number;
}) {
  if (!hasRichContent(props.doc)) return null;

  return renderTipTap(props.doc, {
    nodes: createNodeMapping({
      documentCollections: props.documentCollections ?? {},
      headings: props.headingBase
        ? planHeadings(props.doc, props.headingBase)
        : undefined,
    }),
    marks: createMarkMapping({ references: props.references ?? {} }),
    unhandledNode: ({ node, children }) => {
      console.warn(`RichContent: unsupported node type "${String(node.type)}"`);
      return <>{children}</>;
    },
    unhandledMark: ({ mark, children }) => {
      console.warn(`RichContent: unsupported mark type "${String(mark.type)}"`);
      return <>{children}</>;
    },
  });
}
