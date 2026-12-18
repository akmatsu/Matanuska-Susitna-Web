import type { HighlightsWidget as HighlightsWidgetData } from '@msb/cms-sdk';
import clsx from 'clsx';
import Link from 'next/link';
import { HomePageHighlightCard } from '@/components/static/landing/HomePageHighlightCard';
import {
  safeImageSrc,
  safeLinkHref,
} from '@/components/server/RichContent/safeUrl';
import { headingText } from '../headings';
import { oneOf, parseItems, text, widgetKey } from './parse';
import type { WidgetProps } from './types';
import { widgetHeadingLevels } from './WidgetHeading';
import { CARD_GRIDS, WidgetList } from './WidgetList';

type HighlightItem = HighlightsWidgetData['items'][number];

/**
 * Keeps a highlight that has a title and a safe link. Each card is one
 * link, so a highlight that links nowhere can't be shown. An unsafe image
 * is dropped, and the card shows without it.
 */
function parseHighlight(raw: Record<string, unknown>): HighlightItem | null {
  const item = raw as HighlightItem;
  const title = text(item.title);
  const href = safeLinkHref(item.href);
  if (typeof item.id !== 'string' || !title || !href) return null;

  return {
    ...item,
    title,
    href,
    message: typeof item.message === 'string' ? item.message : '',
    image: safeImageSrc(item.image),
  };
}

/** Keeps a highlights widget that has at least one highlight to show. */
export function parseHighlightsWidget(
  raw: HighlightsWidgetData,
): HighlightsWidgetData | null {
  const key = widgetKey(raw);
  const items = parseItems(raw.items, parseHighlight);
  if (!key || items.length === 0) return null;

  return {
    ...raw,
    key,
    heading: headingText(raw.heading),
    variant: oneOf(raw.variant, ['grid', 'list'], 'grid'),
    items,
  };
}

/**
 * Highlights picked by editors (or the top ones, by priority). `grid`
 * shows them as image cards, `list` as a plain list of links.
 */
export function HighlightsWidget({
  widget,
  context,
}: WidgetProps<HighlightsWidgetData>) {
  const levels = widgetHeadingLevels(widget.heading, context);
  const isGrid = widget.variant === 'grid';

  return (
    <WidgetList
      widgetKey={widget.key}
      heading={widget.heading}
      headingLevel={levels.heading}
      gridClassName={isGrid ? CARD_GRIDS[3] : 'gap-4'}
    >
      {widget.items.map((item, index) => (
        // The same highlight can be picked twice, so the id alone isn't
        // a unique key.
        <li key={`${item.id}-${index}`}>
          {isGrid ? (
            <HomePageHighlightCard
              highlight={item}
              href={item.href ?? undefined}
              headingLevel={levels.content}
              imageAlt=""
            />
          ) : (
            <>
              <Link
                href={item.href ?? ''}
                // The navy link color can't be read on a dark section, so the
                // link takes the section's text color and is underlined.
                className={clsx(
                  'font-bold',
                  context.onDark
                    ? 'underline'
                    : 'text-primary hover:text-primary-dark',
                )}
              >
                {item.title}
              </Link>
              {item.message && <p className="text-sm">{item.message}</p>}
            </>
          )}
        </li>
      ))}
    </WidgetList>
  );
}
