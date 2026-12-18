import {
  CardBody,
  CardHeader,
  CardMedia,
  CardTitle,
  LinkCard,
} from '@matsugov/ui';
import type { PageCardsWidget as PageCardsWidgetData } from '@msb/cms-sdk';
import Image from 'next/image';
import Link from 'next/link';
import {
  safeImageSrc,
  safeLinkHref,
} from '@/components/server/RichContent/safeUrl';
import { CardLinkText } from '@/components/static/CardLinkText';
import { headingText } from '../headings';
import { oneOf, parseItems, text, WIDGET_COLUMNS, widgetKey } from './parse';
import type { WidgetProps } from './types';
import { widgetHeadingLevels } from './WidgetHeading';
import { CARD_GRIDS, WidgetList } from './WidgetList';

type PageCard = PageCardsWidgetData['items'][number];

/**
 * Keeps a card that has a title and a safe `href`. An unsafe image is
 * dropped, and the card shows without it.
 */
function parsePageCard(raw: Record<string, unknown>): PageCard | null {
  const item = raw as PageCard;
  const title = text(item.title);
  const href = safeLinkHref(item.href);
  if (!title || !href) return null;

  return {
    ...item,
    title,
    href,
    description: text(item.description),
    linkText: text(item.linkText),
    heroImage: safeImageSrc(item.heroImage),
  };
}

/** Keeps a page cards widget that has at least one card to show. */
export function parsePageCardsWidget(
  raw: PageCardsWidgetData,
): PageCardsWidgetData | null {
  const key = widgetKey(raw);
  const items = parseItems(raw.items, parsePageCard);
  if (!key || items.length === 0) return null;

  return {
    ...raw,
    key,
    heading: headingText(raw.heading),
    columns: oneOf(raw.columns, WIDGET_COLUMNS, 3),
    showDescription: raw.showDescription !== false,
    items,
  };
}

/**
 * Cards for pages picked by editors, with the page's hero image and,
 * when turned on, its description. Each card is one link whose text
 * starts with the page title. The image is decoration (the title names
 * the card), so it has empty alt text.
 */
export function PageCardsWidget({
  widget,
  context,
}: WidgetProps<PageCardsWidgetData>) {
  const levels = widgetHeadingLevels(widget.heading, context);
  const Title = `h${levels.content}` as const;

  return (
    <WidgetList
      widgetKey={widget.key}
      heading={widget.heading}
      headingLevel={levels.heading}
      gridClassName={CARD_GRIDS[widget.columns]}
    >
      {widget.items.map((item, index) => (
        <li key={index}>
          <LinkCard
            href={item.href ?? ''}
            linkAs={Link}
            className="group h-full"
          >
            {item.heroImage && (
              <CardMedia className="relative aspect-[2] overflow-hidden">
                <Image
                  // Hero images can carry a `?position=` query for the
                  // hero's focus point. It isn't part of the file.
                  src={item.heroImage.split('?')[0]}
                  alt=""
                  loading="lazy"
                  className="object-cover"
                  fill
                />
              </CardMedia>
            )}
            <CardHeader>
              <CardTitle
                as={Title}
                className="text-primary group-hover:text-primary-dark transition-colors"
              >
                {item.title}
              </CardTitle>
            </CardHeader>
            {widget.showDescription && item.description && (
              <CardBody>
                <p>{item.description}</p>
              </CardBody>
            )}
            {item.linkText && (
              <CardBody>
                <CardLinkText>{item.linkText}</CardLinkText>
              </CardBody>
            )}
          </LinkCard>
        </li>
      ))}
    </WidgetList>
  );
}
