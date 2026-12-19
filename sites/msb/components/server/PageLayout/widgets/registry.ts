import type { PageLayoutWidget } from '@msb/cms-sdk';
import { createElement, type ReactElement } from 'react';
import { CardWidget, parseCardWidget } from './CardWidget';
import {
  DocumentCollectionWidget,
  parseDocumentCollectionWidget,
} from './DocumentCollectionWidget';
import {
  FeaturedLinksWidget,
  parseFeaturedLinksWidget,
} from './FeaturedLinksWidget';
import { HighlightsWidget, parseHighlightsWidget } from './HighlightsWidget';
import { PageCardsWidget, parsePageCardsWidget } from './PageCardsWidget';
import { isRecord } from './parse';
import { parseQuickSearchWidget, QuickSearchWidget } from './QuickSearchWidget';
import { parseTextWidget, TextWidget } from './TextWidget';
import type { WidgetContext, WidgetEntry, WidgetOf, WidgetType } from './types';

/**
 * Every widget type the CMS can send, and how the website renders it.
 *
 * The mapped type makes the build fail when newly generated types add a
 * widget type that isn't listed here. `null` means "known, but not
 * rendered yet": those widgets are skipped.
 *
 * To add a widget: regenerate the types, write its component and its
 * `parse()`, and list it here.
 */
export const WIDGETS = {
  text: { parse: parseTextWidget, Component: TextWidget },
  highlights: { parse: parseHighlightsWidget, Component: HighlightsWidget },
  featuredLinks: {
    parse: parseFeaturedLinksWidget,
    Component: FeaturedLinksWidget,
  },
  pageCards: { parse: parsePageCardsWidget, Component: PageCardsWidget },
  quickSearch: { parse: parseQuickSearchWidget, Component: QuickSearchWidget },
  documentCollection: {
    parse: parseDocumentCollectionWidget,
    Component: DocumentCollectionWidget,
  },
  card: { parse: parseCardWidget, Component: CardWidget },
} satisfies {
  [K in WidgetType]: WidgetEntry<WidgetOf<K>> | null;
};

// Looked up by the `type` string at runtime. Each entry only ever gets
// widgets of its own type, so treating them all as taking any widget is
// safe.
const entries = WIDGETS as unknown as Record<
  string,
  WidgetEntry<PageLayoutWidget> | null
>;

/**
 * Renders one widget, or returns null to skip it. A widget is skipped when
 * its type is unknown or not rendered yet, or when its data doesn't have
 * the right shape. Each skip logs one warning. This never throws, so one
 * bad widget can't break the page.
 */
export function renderWidget(
  raw: unknown,
  context: WidgetContext,
): ReactElement | null {
  const type = isRecord(raw) && typeof raw.type === 'string' ? raw.type : '';
  const key = isRecord(raw) && typeof raw.key === 'string' ? raw.key : '';
  const label = `PageLayout: widget "${key || '(no key)'}" of type "${type || '(none)'}"`;

  // Object.hasOwn, so a type like "constructor" isn't found on the prototype.
  const entry = Object.hasOwn(entries, type) ? entries[type] : undefined;
  if (!entry) {
    console.warn(
      `${label} skipped: ${entry === null ? 'not rendered yet' : 'unknown type'}`,
    );
    return null;
  }

  let widget: PageLayoutWidget | null;
  try {
    widget = entry.parse(raw as PageLayoutWidget);
  } catch {
    widget = null;
  }
  if (!widget) {
    console.warn(`${label} skipped: its data isn't valid`);
    return null;
  }

  return createElement(entry.Component, { key: widget.key, widget, context });
}
