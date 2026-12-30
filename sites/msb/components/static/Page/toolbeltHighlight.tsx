import type { FeaturedItem } from '@msb/cms-sdk';
import clsx from 'clsx';
import Link from 'next/link';
import { resolveIcon, type DrawableIcon } from '@/utils/cmsVisual';
import { CmsVisual } from '../CmsVisual';
import { internalLinkHref } from './PageActions';

export function ToolbeltHighlight(props: { item: FeaturedItem }) {
  const { item } = props;
  const url = internalLinkHref(item.linkedItem);

  if (!url) return null;

  return (
    <ToolbeltButton
      href={url}
      visual={resolveIcon(item.visual, item.icon)}
      label={item.linkedItem?.label || item.linkedItem?.target?.title}
    />
  );
}

/**
 * A square link with a round icon above its label. Used by the home page
 * toolbelt and the page layout's `featuredLinks` buttons. The icon is
 * decoration, so screen readers read only the label. Without an icon only
 * the label shows.
 */
export function ToolbeltButton(props: {
  href: string;
  visual?: DrawableIcon | null;
  label?: string | null;
  /** Width classes. Default: a fixed width of `w-28`. */
  className?: string;
}) {
  return (
    <Link
      href={props.href}
      className={clsx(
        'group text-msb-base-darkest border-msb-base-lighter hover:border-msb-base-light border-b-primary hover:border-b-primary-dark flex flex-col items-center gap-2 rounded border border-b-4 bg-white p-2 text-center font-bold no-underline shadow-lg hover:bg-gray-100',
        // The width, so a grid can make the buttons fill their cells.
        props.className ?? 'w-28',
      )}
    >
      {props.visual && (
        <div className="bg-primary group-hover:bg-primary-dark flex aspect-square size-14 items-center justify-center rounded-full transition-colors">
          <CmsVisual visual={props.visual} className="size-8 text-white" />
        </div>
      )}
      <span className="text-sm">{props.label}</span>
    </Link>
  );
}
