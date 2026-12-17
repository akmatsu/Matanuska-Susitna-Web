/*
 * Small checks shared by the widgets' `parse()` functions. CMS data is
 * typed, but at runtime it could be anything (an old record, a newer CMS),
 * so each widget checks the fields it uses before rendering.
 */

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** The widget's key, or null when it is missing or empty. */
export function widgetKey(raw: unknown): string | null {
  return isRecord(raw) && typeof raw.key === 'string' && raw.key
    ? raw.key
    : null;
}

/**
 * `value` when it is one of `allowed`, otherwise `fallback`. The fallbacks
 * are the CMS's own defaults.
 */
export function oneOf<T extends string | number>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

/** A non-blank string, trimmed, or null. */
export function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

/**
 * Checks each item of a list with `parseItem` and drops the ones it
 * rejects. Anything that isn't an array gives an empty list.
 */
export function parseItems<T>(
  items: unknown,
  parseItem: (item: Record<string, unknown>) => T | null,
): T[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    const parsed = isRecord(item) ? parseItem(item) : null;
    return parsed === null ? [] : [parsed];
  });
}

/** The column counts a widget grid can have. */
export const WIDGET_COLUMNS = [2, 3, 4] as const;
export type WidgetColumns = (typeof WIDGET_COLUMNS)[number];
