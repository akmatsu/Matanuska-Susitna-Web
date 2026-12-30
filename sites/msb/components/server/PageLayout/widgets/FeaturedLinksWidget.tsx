import type { FeaturedLinksWidget as FeaturedLinksWidgetData } from '@msb/cms-sdk';
import { LinkIconCard } from '@/components/static/LinkIconCard';
import { RuleLinkCard } from '@/components/static/RuleLinkCard';
import { ToolbeltButton } from '@/components/static/Page/toolbeltHighlight';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';
import { resolveIcon, resolveVisual } from '@/utils/cmsVisual';
import { pageIconClass } from '@/utils/pageIcons';
import { headingText } from '../headings';
import {
  oneOf,
  parseItems,
  text,
  WIDGET_COLUMNS,
  widgetKey,
  type WidgetColumns,
} from './parse';
import type { WidgetProps } from './types';
import { widgetHeadingLevels } from './WidgetHeading';
import { CARD_GRIDS, WidgetList } from './WidgetList';

type FeaturedLink = FeaturedLinksWidgetData['items'][number];

/**
 * Grids for the small icon buttons. They fit more per row than cards, but
 * stay at two columns in a narrow column or on a phone.
 */
const BUTTON_GRIDS: Record<WidgetColumns, string> = {
  2: 'grid-cols-2 gap-4',
  3: 'grid-cols-2 gap-4 @md:grid-cols-3',
  4: 'grid-cols-2 gap-4 @md:grid-cols-3 @xl:grid-cols-4',
};

/**
 * For the `rules` variant: removes the rule from the card at the start of
 * each row, since nothing sits to its left. These follow the column counts
 * in `CARD_GRIDS`, one range per count, so a card that wraps to the next
 * row loses its rule too. In a single column every card stays ruled.
 */
const FIRST_IN_ROW: Record<WidgetColumns, string> = {
  2: '@lg:nth-[2n+1]:*:border-l-0',
  3: '@lg:@max-3xl:nth-[2n+1]:*:border-l-0 @3xl:nth-[3n+1]:*:border-l-0',
  4: '@lg:@max-3xl:nth-[2n+1]:*:border-l-0 @3xl:@max-5xl:nth-[3n+1]:*:border-l-0 @5xl:nth-[4n+1]:*:border-l-0',
};

/**
 * Keeps a link that has a label and a safe `href`. An old `icon` this build
 * doesn't know is dropped, and the link shows without it. `visual` is kept
 * as sent: `resolveVisual` checks it, and a logo's address, when it is
 * drawn.
 */
function parseFeaturedLink(raw: Record<string, unknown>): FeaturedLink | null {
  const item = raw as FeaturedLink;
  const label = text(item.label);
  const href = safeLinkHref(item.href);
  if (!label || !href) return null;

  return {
    ...item,
    label,
    href,
    icon: pageIconClass(item.icon) as FeaturedLink['icon'],
    description: text(item.description),
    linkText: text(item.linkText),
  };
}

/** Keeps a featured links widget that has at least one link to show. */
export function parseFeaturedLinksWidget(
  raw: FeaturedLinksWidgetData,
): FeaturedLinksWidgetData | null {
  const key = widgetKey(raw);
  const items = parseItems(raw.items, parseFeaturedLink);
  if (!key || items.length === 0) return null;

  return {
    ...raw,
    key,
    heading: headingText(raw.heading),
    variant: oneOf(raw.variant, ['buttons', 'cards', 'rules'], 'buttons'),
    columns: oneOf(raw.columns, WIDGET_COLUMNS, 3),
    items,
  };
}

/**
 * Links picked by editors, each with an icon. `buttons` shows small square
 * icon buttons (like the home page toolbelt); `cards` shows wider cards
 * with a title and description, and an icon or a logo; `rules` shows text cards with a rule down
 * the left side and no icon.
 */
export function FeaturedLinksWidget({
  widget,
  context,
}: WidgetProps<FeaturedLinksWidgetData>) {
  const levels = widgetHeadingLevels(widget.heading, context);

  return (
    <WidgetList
      widgetKey={widget.key}
      heading={widget.heading}
      headingLevel={levels.heading}
      gridClassName={
        (widget.variant === 'buttons' ? BUTTON_GRIDS : CARD_GRIDS)[
          widget.columns
        ]
      }
    >
      {widget.items.map((item, index) => (
        <li
          key={index}
          className={
            widget.variant === 'rules'
              ? FIRST_IN_ROW[widget.columns]
              : undefined
          }
        >
          {widget.variant === 'buttons' ? (
            <ToolbeltButton
              href={item.href ?? ''}
              visual={resolveIcon(item.visual, item.icon)}
              label={item.label}
              className="h-full w-full"
            />
          ) : widget.variant === 'rules' ? (
            <RuleLinkCard
              href={item.href ?? ''}
              title={item.label}
              description={item.description}
              linkText={item.linkText}
              headingLevel={levels.content}
              onDark={context.onDark}
              className="h-full"
            />
          ) : (
            <LinkIconCard
              href={item.href ?? ''}
              visual={resolveVisual(item.visual, item.icon)}
              title={item.label}
              description={item.description}
              linkText={item.linkText}
              headingLevel={levels.content}
              className="h-full"
            />
          )}
        </li>
      ))}
    </WidgetList>
  );
}
