import type { CSSProperties } from 'react';

/**
 * The colors a site can override in the CMS (`themeColors`), and the CSS
 * variable each one sets. Keep this list in step with the CMS's allowlist
 * and with the defaults in `packages/tw-config/msb.tw.css`.
 */
const THEME_COLOR_VARIABLES = {
  surfacePrimary: '--color-surface-primary',
  primary: '--color-primary',
  primaryForeground: '--color-primary-foreground',
  secondary: '--color-secondary',
  secondaryForeground: '--color-secondary-foreground',
  sectionAccent: '--color-section-accent',
  sectionAccentForeground: '--color-section-accent-foreground',
  sectionDark: '--color-section-dark',
  sectionDarkForeground: '--color-section-dark-foreground',
  ruleAccent: '--color-rule-accent',
} as const;

/**
 * The values go into an inline style, so only a plain six-digit hex color
 * gets through. The CMS checks this too; this is the second check.
 */
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

/**
 * Inline CSS variables for a site's color overrides, or `undefined` when
 * there are none. A key this build doesn't know, or a value that isn't a
 * hex color, is left out, so the page keeps the default color for it.
 */
export function themeColorStyle(
  themeColors: unknown,
): CSSProperties | undefined {
  if (
    typeof themeColors !== 'object' ||
    themeColors === null ||
    Array.isArray(themeColors)
  ) {
    return undefined;
  }

  const style: Record<string, string> = {};
  for (const [key, variable] of Object.entries(THEME_COLOR_VARIABLES)) {
    const value = (themeColors as Record<string, unknown>)[key];
    if (typeof value === 'string' && HEX_COLOR.test(value)) {
      style[variable] = value;
    }
  }

  return Object.keys(style).length > 0 ? (style as CSSProperties) : undefined;
}
