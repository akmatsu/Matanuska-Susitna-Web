import type { CardWidget as CardWidgetData } from '@msb/cms-sdk';
import {
  safeImageSrc,
  safeLinkHref,
} from '@/components/server/RichContent/safeUrl';
import { ImageLinkCard } from '@/components/static/ImageLinkCard';
import { cmsImageUrl } from '@/utils/cmsImageUrl';
import { resolveVisual } from '@/utils/cmsVisual';
import { oneOf, text, widgetKey } from './parse';
import type { WidgetProps } from './types';
import { widgetHeadingLevels } from './WidgetHeading';

const CARD_LAYOUTS = ['stacked', 'imageLeft', 'imageRight'] as const;

/**
 * Keeps a card that has a title. An unsafe image or link is dropped, and
 * the card shows without it. `visual` is kept as sent, because
 * `resolveVisual` checks it when it is drawn.
 */
export function parseCardWidget(raw: CardWidgetData): CardWidgetData | null {
  const key = widgetKey(raw);
  const title = text(raw.title);
  if (!key || !title) return null;

  const url = cmsImageUrl(safeImageSrc(raw.image?.url));
  const href = safeLinkHref(raw.link?.href);

  return {
    ...raw,
    key,
    title,
    description: text(raw.description),
    // An unknown layout (a newer CMS) falls back to the CMS default.
    layout: oneOf(raw.layout, CARD_LAYOUTS, 'stacked'),
    image:
      url && raw.image ? { ...raw.image, url, alt: text(raw.image.alt) } : null,
    link:
      href && raw.link
        ? { ...raw.link, href, text: text(raw.link.text) }
        : null,
  };
}

/**
 * One card with an optional image, icon or logo, description and link. The
 * icon or logo sits beside the title. With a link, the
 * whole card is one link whose text starts with the title. The card has its
 * own white background, so it reads on every section color. The layout
 * only matters when there is an image.
 */
export function CardWidget({ widget, context }: WidgetProps<CardWidgetData>) {
  // The card has no widget heading, so its title is one level under the section's.
  const level = widgetHeadingLevels(null, context).content;

  return (
    <ImageLinkCard
      href={widget.link?.href}
      title={widget.title}
      visual={resolveVisual(widget.visual)}
      layout={widget.layout}
      image={widget.image?.url.split('?')[0]}
      imageAlt={widget.image?.alt}
      description={widget.description}
      linkText={widget.link?.text}
      headingLevel={level}
      className="h-full"
    />
  );
}
