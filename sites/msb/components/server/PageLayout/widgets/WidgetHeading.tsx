import { headingId, nextHeadingLevel, type HeadingLevel } from '../headings';
import type { WidgetContext } from './types';

/**
 * The heading levels for a widget: its own heading, and the level for
 * headings inside it (card titles, headings in rich text). The inner level
 * is one below the widget heading, or one below the section heading when
 * the widget has none.
 */
export function widgetHeadingLevels(
  heading: string | null,
  context: WidgetContext,
): { heading: HeadingLevel; content: HeadingLevel } {
  const level = nextHeadingLevel(context.parentLevel);
  return {
    heading: level,
    content: heading ? nextHeadingLevel(level) : level,
  };
}

/** A widget's heading. Its id lets a list name itself after it. */
export function WidgetHeading(props: {
  widgetKey: string;
  text: string;
  level: HeadingLevel;
}) {
  const Tag = `h${props.level}` as const;
  return (
    <Tag id={headingId(props.widgetKey)} className="mb-4 text-2xl font-bold">
      {props.text}
    </Tag>
  );
}
