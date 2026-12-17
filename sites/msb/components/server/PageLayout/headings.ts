/**
 * The heading rule for page layouts.
 *
 * Editors choose which headings exist, but not their levels. Every heading
 * is one level below the nearest heading above it:
 *
 * - the hero title is the h1,
 * - a section heading is an h2,
 * - a widget heading is one below its section heading (h3), or h2 when the
 *   section has no heading,
 * - anything inside a widget, like card titles or the headings in rich
 *   text, is one below the widget heading, or one below the section
 *   heading when the widget has none.
 *
 * With every heading present this gives h1, h2, h3, and levels never
 * skip. Levels stop at h6. The level is passed down as a prop, because
 * Server Components can't read React context.
 */

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** The page's h1, the hero title. */
export const PAGE_HEADING_LEVEL: HeadingLevel = 1;

/** The level one below `level`, stopping at h6. */
export function nextHeadingLevel(level: HeadingLevel): HeadingLevel {
  return Math.min(level + 1, 6) as HeadingLevel;
}

/**
 * A heading's text, or null when there is nothing to show. A heading with
 * only spaces would be an empty heading to screen readers.
 */
export function headingText(text: unknown): string | null {
  return typeof text === 'string' && text.trim() ? text.trim() : null;
}

/**
 * The id of the heading for a section or widget. Keys are unique within a
 * layout, so the ids are unique on the page.
 */
export function headingId(key: string) {
  return `layout-${key}-heading`;
}
