import type { FeaturedLinksWidget as FeaturedLinksWidgetData } from '@msb/cms-sdk';
import { LinkIconCard } from '@/components/static/LinkIconCard';
import { ToolbeltButton } from '@/components/static/Page/toolbeltHighlight';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';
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
 * Keeps a link that has a label and a safe `href`. An icon this build
 * doesn't know is dropped, and the link shows without it.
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
    variant: oneOf(raw.variant, ['buttons', 'cards'], 'buttons'),
    columns: oneOf(raw.columns, WIDGET_COLUMNS, 3),
    items,
  };
}

/**
 * Links picked by editors, each with an icon. `buttons` shows small square
 * icon buttons (like the home page toolbelt); `cards` shows wider cards
 * with a title and description.
 */
export function FeaturedLinksWidget({
  widget,
  context,
}: WidgetProps<FeaturedLinksWidgetData>) {
  const levels = widgetHeadingLevels(widget.heading, context);
  const isButtons = widget.variant === 'buttons';

  return (
    <WidgetList
      widgetKey={widget.key}
      heading={widget.heading}
      headingLevel={levels.heading}
      gridClassName={(isButtons ? BUTTON_GRIDS : CARD_GRIDS)[widget.columns]}
    >
      {widget.items.map((item, index) => (
        <li key={index}>
          {isButtons ? (
            <ToolbeltButton
              href={item.href ?? ''}
              icon={item.icon}
              label={item.label}
              className="h-full w-full"
            />
          ) : (
            <LinkIconCard
              href={item.href ?? ''}
              icon={item.icon}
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
