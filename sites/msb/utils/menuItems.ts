import type { MenuAction, MenuItem } from '@msb/cms-sdk';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';

/** A link or button with an href that is safe to render. */
export type MenuLinkItem = MenuItem & { kind: 'link' | 'cta'; href: string };

/** A button the website handles itself, like "Change cookie settings". */
export type MenuActionItem = MenuItem & { kind: 'action'; action: MenuAction };

/** A heading with at least one item under it. Groups don't nest. */
export type MenuGroupItem = MenuItem & {
  kind: 'group';
  children: (MenuLinkItem | MenuActionItem)[];
};

export type VisibleMenuItem = MenuLinkItem | MenuActionItem | MenuGroupItem;

// A `Record` so that a new action from the CMS fails the type check here
// until the website knows how to handle it.
const KNOWN_ACTIONS: Record<MenuAction, true> = {
  cookieSettings: true,
  signInOut: true,
};

/**
 * The items of a CMS menu that the website can show, in order.
 *
 * Left out:
 * - links and buttons with no href (the CMS sends null when the page they
 *   point to is missing or unpublished) or an unsafe one, like `javascript:`
 * - groups with nothing left under them, and groups inside groups
 * - actions and item kinds this build doesn't know (the CMS is deployed
 *   separately, so it can send values that are newer than this code)
 * - every action, when `actions` is false (for menus that have no place for
 *   them, like the header)
 */
export function visibleMenuItems(
  items: MenuItem[],
  { actions = true }: { actions?: boolean } = {},
): VisibleMenuItem[] {
  const leaf = (item: MenuItem) => visibleLeafItem(item, actions);
  return items.flatMap((item): VisibleMenuItem[] => {
    if (item.kind === 'group') {
      const children = item.children.flatMap(leaf);
      return children.length ? [{ ...item, kind: 'group', children }] : [];
    }
    return leaf(item);
  });
}

function visibleLeafItem(
  item: MenuItem,
  actions: boolean,
): (MenuLinkItem | MenuActionItem)[] {
  switch (item.kind) {
    case 'link':
    case 'cta': {
      const href = safeLinkHref(item.href);
      return href ? [{ ...item, kind: item.kind, href }] : [];
    }
    case 'action':
      return actions && item.action && Object.hasOwn(KNOWN_ACTIONS, item.action)
        ? [{ ...item, kind: 'action', action: item.action }]
        : [];
    default:
      return [];
  }
}
