import { NavLink } from '@matsugov/ui/Header';
import type { Menu } from '@msb/cms-sdk';
import clsx from 'clsx';
import NextLink from 'next/link';
import { HeaderMenuGroup } from '@/components/client/HeaderMenuGroup';
import { menuIconClass } from '@/utils/menuIcons';
import {
  visibleMenuItems,
  type MenuLinkItem,
  type VisibleMenuItem,
} from '@/utils/menuItems';
import { LinkButton } from '../LinkButton';

const NEW_TAB_TEXT = '(opens in a new tab)';

function newTabProps(item: MenuLinkItem) {
  return item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

/** Whether only the icon shows on wide screens. Needs an icon we know. */
function isIconOnly(item: MenuLinkItem) {
  return item.iconOnly && menuIconClass(item.icon) !== undefined;
}

/**
 * An icon-only item hides its label on wide screens, so the label becomes
 * its accessible name, and a tooltip for mouse users.
 */
function iconOnlyProps(item: MenuLinkItem) {
  if (!isIconOnly(item)) return {};
  return {
    'aria-label': item.newTab ? `${item.label} ${NEW_TAB_TEXT}` : item.label,
    title: item.label,
  };
}

/** The icon (hidden from screen readers), the label, and new tab text. */
function ItemContent({
  item,
  iconClassName = 'size-6',
}: {
  item: MenuLinkItem;
  iconClassName?: string;
}) {
  const icon = menuIconClass(item.icon);
  const iconOnly = isIconOnly(item);
  return (
    <>
      {icon && (
        <span
          aria-hidden="true"
          className={clsx(
            icon,
            iconClassName,
            'mr-2 shrink-0',
            iconOnly && 'lg:mr-0',
          )}
        />
      )}
      {iconOnly ? <span className="lg:hidden">{item.label}</span> : item.label}
      {item.newTab && !iconOnly && (
        <span className="sr-only"> {NEW_TAB_TEXT}</span>
      )}
    </>
  );
}

function HeaderLinkItem({ item }: { item: MenuLinkItem }) {
  if (item.kind === 'cta') {
    return (
      <LinkButton
        href={item.href}
        color={item.variant === 'secondary' ? 'secondary' : 'primary'}
        size="sm"
        icon={isIconOnly(item)}
        blockOnMobile
        // `LinkButton` opens full web addresses in a new tab unless told
        // otherwise. Here the CMS's `newTab` decides.
        target="_self"
        {...newTabProps(item)}
        {...iconOnlyProps(item)}
      >
        <ItemContent item={item} />
      </LinkButton>
    );
  }

  return (
    <NavLink
      as={NextLink}
      href={item.href}
      className={clsx(menuIconClass(item.icon) && 'flex items-center')}
      {...newTabProps(item)}
      {...iconOnlyProps(item)}
    >
      <ItemContent item={item} />
    </NavLink>
  );
}

/** A link inside a group's list, in the desktop header. */
function GroupLinkItem({ item }: { item: MenuLinkItem }) {
  return (
    <NextLink
      href={item.href}
      className="text-msb-base-darker hover:bg-msb-base-lightest hover:text-primary focus-ring flex items-center rounded px-3 py-2 text-sm font-bold no-underline"
      {...newTabProps(item)}
      {...iconOnlyProps(item)}
    >
      <ItemContent item={item} iconClassName="size-5" />
    </NextLink>
  );
}

/**
 * The header menu's `<li>` items. On wide screens a group is a button that
 * opens its links. In the mobile menu a group is a nested list under its
 * label. Actions have no place in the header and are left out by the
 * caller.
 */
export function HeaderMenuItems({
  items,
  mobile = false,
}: {
  items: VisibleMenuItem[];
  mobile?: boolean;
}) {
  return items.map((item, index) => {
    const key = `${index}-${item.label}`;
    switch (item.kind) {
      case 'link':
      case 'cta':
        return (
          <li key={key}>
            <HeaderLinkItem item={item} />
          </li>
        );
      case 'group': {
        const links = item.children.filter(
          (child): child is MenuLinkItem => child.kind !== 'action',
        );
        if (!links.length) return null;
        return mobile ? (
          <li key={key}>
            <span className="text-msb-base-darker block py-2 text-sm font-bold">
              {item.label}
            </span>
            <ul
              aria-label={item.label}
              className="border-msb-base-lighter flex flex-col gap-2 border-l-2 pl-3"
            >
              {links.map((child, childIndex) => (
                <li key={`${childIndex}-${child.label}`}>
                  <HeaderLinkItem item={child} />
                </li>
              ))}
            </ul>
          </li>
        ) : (
          <li key={key}>
            <HeaderMenuGroup label={item.label}>
              {links.map((child, childIndex) => (
                <li key={`${childIndex}-${child.label}`}>
                  <GroupLinkItem item={child} />
                </li>
              ))}
            </HeaderMenuGroup>
          </li>
        );
      }
      default:
        return null;
    }
  });
}

/**
 * The site's utility menu: a row of small links above the header. Links and
 * buttons both show as plain links here. Groups and actions are left out.
 * Renders nothing when the site has no utility menu.
 */
export function UtilityMenu({ menu }: { menu: Menu | null }) {
  const links = menu
    ? visibleMenuItems(menu.items, { actions: false }).filter(
        (item): item is MenuLinkItem => item.kind !== 'group',
      )
    : [];
  if (!links.length) return null;

  return (
    <nav
      aria-label="Utility"
      className="bg-msb-base-lightest border-msb-base-lighter border-b px-4"
    >
      <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 py-1 text-xs">
        {links.map((item, index) => (
          <li key={`${index}-${item.label}`}>
            <NextLink
              href={item.href}
              className="text-msb-base-darker hover:text-primary flex items-center"
              {...newTabProps(item)}
              {...iconOnlyProps(item)}
            >
              <ItemContent item={item} iconClassName="size-4" />
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
