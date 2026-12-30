import { FooterLink, FooterSection, FooterSocialIcon } from '@matsugov/ui';
import type { Menu, MenuItem } from '@msb/cms-sdk';
import NextLink from 'next/link';
import { menuItemIcon } from '@/utils/cmsVisual';
import { isSocialIcon } from '@/utils/menuIcons';
import {
  NEW_TAB_TEXT,
  newTabProps,
  visibleMenuItems,
  type MenuActionItem,
  type MenuLinkItem,
  type VisibleMenuItem,
} from '@/utils/menuItems';
import { CmsVisual } from '../CmsVisual';
import { FooterAuthButtonController } from './FooterAuthButtonController';
import { FooterCookieButton } from './FooterCookieButton';

type FooterItem = MenuLinkItem | MenuActionItem;

/**
 * Splits the menu into footer columns, in menu order. Each group is a column
 * under its label. Items that aren't in a group are collected into an
 * untitled column where they appear, so editors don't lose them.
 */
function footerColumns(items: VisibleMenuItem[]) {
  const columns: { title?: string; items: FooterItem[] }[] = [];
  for (const item of items) {
    if (item.kind === 'group') {
      columns.push({ title: item.label, items: item.children });
      continue;
    }
    const last = columns.at(-1);
    if (last && last.title === undefined) last.items.push(item);
    else columns.push({ items: [item] });
  }
  return columns;
}

/**
 * The CMS icons that make a footer link a round social media button. The
 * CMS keeps its brand icons in its own `msb` library, not in `mdi`.
 */
const SOCIAL_ICON_KEYS: ReadonlySet<string> = new Set([
  'msb:facebook',
  'msb:twitter',
  'msb:youtube',
  'msb:instagram',
  'mdi:rss',
]);

/** Whether a link's icon marks it as a social media link. */
function isSocialLink(item: MenuItem) {
  // Missing (not null) means an older CMS, which only sends `icon`.
  return item.visual === undefined
    ? isSocialIcon(item.icon)
    : item.visual !== null && SOCIAL_ICON_KEYS.has(item.visual.key);
}

function FooterMenuItem({ item }: { item: FooterItem }) {
  if (item.kind === 'action') {
    switch (item.action) {
      case 'cookieSettings':
        return <FooterCookieButton>{item.label}</FooterCookieButton>;
      case 'signInOut':
        // Shows "Login" or "Logout" for the current visitor, so the CMS
        // label isn't used.
        return <FooterAuthButtonController />;
    }
  }

  const icon = menuItemIcon(item);
  if (icon && isSocialLink(item)) {
    return (
      <FooterSocialIcon
        as={NextLink}
        href={item.href}
        label={item.newTab ? `${item.label} ${NEW_TAB_TEXT}` : item.label}
        icon={<CmsVisual visual={icon} className="size-8 text-white" />}
        {...newTabProps(item)}
      />
    );
  }

  return (
    <FooterLink as={NextLink} href={item.href} {...newTabProps(item)}>
      {item.label}
      {item.newTab && <span className="sr-only"> {NEW_TAB_TEXT}</span>}
    </FooterLink>
  );
}

/**
 * The site's footer menu as columns of links, in a nav named "Footer".
 * Groups become titled columns. A link with a social media icon shows as a
 * round icon button. Renders nothing when the site has no footer menu or
 * nothing in it can be shown.
 *
 * The sign-in action works only on the primary site (matsu.gov), so other
 * sites leave it out even when their menu has it.
 */
export function FooterMenu({
  menu,
  isPrimary,
}: {
  menu: Menu | null;
  isPrimary: boolean;
}) {
  const items = menu
    ? visibleMenuItems(menu.items, {
        actions: (action) => action !== 'signInOut' || isPrimary,
      })
    : [];
  if (!items.length) return null;

  return (
    // Same spacing as `FooterBody`, so the columns sit as they did when they
    // were its direct children.
    <nav
      aria-label="Footer"
      className="flex flex-col gap-8 md:flex-row xl:gap-16"
    >
      {footerColumns(items).map((column, index) => (
        <FooterSection key={`${index}-${column.title}`} title={column.title}>
          {column.items.map((item, itemIndex) => (
            <li key={`${itemIndex}-${item.label}`}>
              <FooterMenuItem item={item} />
            </li>
          ))}
        </FooterSection>
      ))}
    </nav>
  );
}
