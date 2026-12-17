import clsx from 'clsx';
import type { ReactNode } from 'react';
import { headingId, type HeadingLevel } from '../headings';
import type { WidgetColumns } from './parse';
import { WidgetHeading } from './WidgetHeading';

/**
 * Grids for card widgets, by the number of columns the editor picked.
 *
 * These are container queries (`@lg:` and so on), not screen widths: a
 * widget can sit in a full-width section or in a narrow third, so the
 * grid follows the width of its own column. Every grid is one column when
 * there isn't room for more.
 */
export const CARD_GRIDS: Record<WidgetColumns, string> = {
  2: 'gap-6 @lg:grid-cols-2',
  3: 'gap-6 @lg:grid-cols-2 @3xl:grid-cols-3',
  4: 'gap-6 @lg:grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4',
};

/**
 * A widget's heading and its list of links or cards. The list is a `<ul>`
 * named by the heading, so screen readers announce it as "Plans, list, 3
 * items". Items stay in DOM order at every width.
 */
export function WidgetList(props: {
  widgetKey: string;
  heading: string | null;
  headingLevel: HeadingLevel;
  /** The list's gap and grid columns. It is one column without them. */
  gridClassName: string;
  children: ReactNode;
}) {
  return (
    <div className="@container">
      {props.heading && (
        <WidgetHeading
          widgetKey={props.widgetKey}
          text={props.heading}
          level={props.headingLevel}
        />
      )}
      <ul
        aria-labelledby={props.heading ? headingId(props.widgetKey) : undefined}
        className={clsx('grid grid-cols-1', props.gridClassName)}
      >
        {props.children}
      </ul>
    </div>
  );
}
