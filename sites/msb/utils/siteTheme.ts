import type { SiteTheme } from '@msb/cms-sdk';

/**
 * The `data-theme` value for each theme the CMS can send. The `[site]`
 * layout puts it on a wrapper around the page, and the theme's CSS block
 * (`[data-theme='<value>']` in `packages/tw-config/msb.tw.css`) changes the
 * color tokens inside it.
 *
 * The `Record` type lists every `SiteTheme`, so when the CMS adds a theme
 * and the types are regenerated (`pnpm cms:codegen`), the build fails until
 * the theme is added here and given a CSS block. The default theme is the
 * `@theme` values themselves, so it has no CSS block.
 */
const THEME_ATTRIBUTES: Record<SiteTheme, string> = {
  default: 'default',
};

/**
 * The `data-theme` value for a site's theme. A theme this build doesn't
 * know yet gives `undefined`, so the page uses the default colors.
 */
export function themeAttribute(theme: SiteTheme): string | undefined {
  return Object.hasOwn(THEME_ATTRIBUTES, theme)
    ? THEME_ATTRIBUTES[theme]
    : undefined;
}
