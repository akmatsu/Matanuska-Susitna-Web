import type { PageIcon } from '@msb/cms-sdk';

/**
 * The icon class for each icon a page layout link can have (the
 * `featuredLinks` widget). The CMS sends the class name itself, so each
 * value is the same as its key.
 *
 * Tailwind only builds icon classes it finds written out in full in the
 * source, so each class is a complete literal here. The `Record` type lists
 * every `PageIcon` the CMS can send. When the CMS adds a new icon and the
 * types are regenerated, the build fails until the icon is added here.
 */
export const PAGE_ICON_CLASSES: Record<PageIcon, string> = {
  'icon-[mdi--pets]': 'icon-[mdi--pets]',
  'icon-[mdi--message-alert]': 'icon-[mdi--message-alert]',
  'icon-[mdi--home]': 'icon-[mdi--home]',
  'icon-[mdi--map]': 'icon-[mdi--map]',
  'icon-[mdi--briefcase]': 'icon-[mdi--briefcase]',
  'icon-[mdi--legal]': 'icon-[mdi--legal]',
  'icon-[mdi--excavator]': 'icon-[mdi--excavator]',
  'icon-[mdi--user-tie]': 'icon-[mdi--user-tie]',
  'icon-[mdi--file-document]': 'icon-[mdi--file-document]',
  'icon-[mdi--house-group]': 'icon-[mdi--house-group]',
  'icon-[mdi--fire-truck]': 'icon-[mdi--fire-truck]',
  'icon-[mdi--money]': 'icon-[mdi--money]',
  'icon-[mdi--server]': 'icon-[mdi--server]',
  'icon-[mdi--pier-crane]': 'icon-[mdi--pier-crane]',
  'icon-[mdi--microphone]': 'icon-[mdi--microphone]',
  'icon-[mdi--road-variant]': 'icon-[mdi--road-variant]',
  'icon-[mdi--cart]': 'icon-[mdi--cart]',
  'icon-[mdi--cart-variant]': 'icon-[mdi--cart-variant]',
  'icon-[mdi--contract-outline]': 'icon-[mdi--contract-outline]',
  'icon-[mdi--account-group]': 'icon-[mdi--account-group]',
  'icon-[fa7-solid--magnifying-glass-dollar]':
    'icon-[fa7-solid--magnifying-glass-dollar]',
};

/**
 * The icon class for a page icon, or null when there is none. The CMS may
 * already send an icon this build doesn't know (it is deployed
 * separately), so unknown values give null instead of a broken class.
 */
export function pageIconClass(icon: unknown): string | null {
  if (typeof icon !== 'string' || !Object.hasOwn(PAGE_ICON_CLASSES, icon)) {
    return null;
  }
  return PAGE_ICON_CLASSES[icon as PageIcon];
}
