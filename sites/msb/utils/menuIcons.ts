import type { MenuIcon } from '@msb/cms-sdk';

/**
 * The icon class for each icon a CMS menu item can have.
 *
 * Tailwind only builds icon classes it finds written out in full in the
 * source, so each class is a complete literal here. The `Record` type lists
 * every `MenuIcon` the CMS can send. When the CMS adds a new icon and the
 * types are regenerated, the build fails until the icon is added here.
 */
export const MENU_ICON_CLASSES: Record<MenuIcon, string> = {
  magnify: 'icon-[mdi--magnify]',
  'email-fast-outline': 'icon-[mdi--email-fast-outline]',
  facebook: 'icon-[mdi--facebook]',
  twitter: 'icon-[mdi--twitter]',
  youtube: 'icon-[mdi--youtube]',
  instagram: 'icon-[mdi--instagram]',
  rss: 'icon-[mdi--rss]',
};

/**
 * The icon class for a menu item's icon, or undefined when there is none.
 * The CMS may already send an icon this build doesn't know (it is deployed
 * separately), so unknown names give undefined instead of a broken class.
 */
export function menuIconClass(icon: MenuIcon | null): string | undefined {
  if (!icon || !Object.hasOwn(MENU_ICON_CLASSES, icon)) return undefined;
  return MENU_ICON_CLASSES[icon];
}

// The icons that make a footer link a round social media button.
const SOCIAL_ICONS: ReadonlySet<MenuIcon> = new Set<MenuIcon>([
  'facebook',
  'twitter',
  'youtube',
  'instagram',
  'rss',
]);

/** Whether a menu item's icon marks it as a social media link. */
export function isSocialIcon(icon: MenuIcon | null): icon is MenuIcon {
  return icon !== null && SOCIAL_ICONS.has(icon);
}
