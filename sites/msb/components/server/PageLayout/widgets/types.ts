import type {
  ContentDocumentCollections,
  ContentReferences,
  PageLayoutWidget,
} from '@msb/cms-sdk';
import type { ReactNode } from 'react';
import type { HeadingLevel } from '../headings';

/** What every widget needs from the page around it. */
export type WidgetContext = {
  /**
   * The level of the nearest heading above the widget: the section heading,
   * or the page's h1 when the section has none.
   */
  parentLevel: HeadingLevel;
  /**
   * True inside a dark section. Widgets that draw text straight on the
   * section (not on a card of their own) use light text there.
   */
  onDark?: boolean;
  /** The site the page is shown on, like `planning`. */
  siteKey: string;
  /** Records that links in rich text point to. */
  references: ContentReferences;
  /** Document collections embedded in rich text. */
  documentCollections: ContentDocumentCollections;
};

export type WidgetProps<W> = { widget: W; context: WidgetContext };

export type WidgetType = PageLayoutWidget['type'];
export type WidgetOf<K extends WidgetType> = Extract<
  PageLayoutWidget,
  { type: K }
>;

export type WidgetEntry<W> = {
  /**
   * Checks the widget's shape, since the CMS data could be anything at
   * runtime. Returns the widget, cleaned up, or null to skip it.
   */
  parse: (raw: W) => W | null;
  Component: (props: WidgetProps<W>) => ReactNode;
};
