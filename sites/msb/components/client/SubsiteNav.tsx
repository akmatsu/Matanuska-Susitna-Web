'use client';

import clsx from 'clsx';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuGroupLink } from '@/components/static/Header/MenuGroupLink';
import { HeaderMenuGroup } from './HeaderMenuGroup';

export type SubsiteNavLink = {
  label: string;
  href: string;
  newTab: boolean;
};

/** A heading that opens a list of links. */
export type SubsiteNavGroup = {
  label: string;
  children: SubsiteNavLink[];
};

export type SubsiteNavItem = SubsiteNavLink | SubsiteNavGroup;

/**
 * Whether `href` is the page the visitor is on, or a section containing
 * it. The home link only matches its own page, or it would match them all.
 */
function isCurrent(pathname: string, href: string, homeHref: string) {
  const path = href.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  const current = pathname.replace(/\/+$/, '') || '/';
  if (path === homeHref) return current === path;
  return current === path || current.startsWith(`${path}/`);
}

function linkProps(item: SubsiteNavLink, current: boolean) {
  return {
    href: item.href,
    'aria-current': current ? ('page' as const) : undefined,
    ...(item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
  };
}

function barItemClassName(current: boolean) {
  return clsx(
    'focus-ring border-4 px-4 py-3 text-base font-bold no-underline transition-colors',
    current
      ? 'border-secondary-light text-secondary-light'
      : 'text-msb-base-lightest hover:text-secondary-light border-transparent',
  );
}

/**
 * The items in a subsite header's dark bar: links, and groups that open a
 * list of links. The link for the current page gets a yellow box and
 * `aria-current="page"`. When that link is in a group, the group's button
 * gets the box. It is a client component only to read the current path.
 */
export function SubsiteNav({
  items,
  homeHref,
}: {
  items: SubsiteNavItem[];
  /** The subsite's home page path, like `/chalet`. */
  homeHref: string;
}) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-wrap justify-center gap-1 sm:justify-start">
      {items.map((item, index) => {
        const key = `${index}-${item.label}`;

        if ('children' in item) {
          const links = item.children.map((link) => ({
            link,
            current: isCurrent(pathname, link.href, homeHref),
          }));
          return (
            <li key={key}>
              <HeaderMenuGroup
                label={item.label}
                buttonClassName={barItemClassName(
                  links.some(({ current }) => current),
                )}
              >
                {links.map(({ link, current }, linkIndex) => (
                  <li key={`${linkIndex}-${link.label}`}>
                    <MenuGroupLink
                      {...linkProps(link, current)}
                      className={clsx(current && 'bg-msb-base-lightest')}
                    >
                      {link.label}
                    </MenuGroupLink>
                  </li>
                ))}
              </HeaderMenuGroup>
            </li>
          );
        }

        const current = isCurrent(pathname, item.href, homeHref);
        return (
          <li key={key}>
            <NextLink
              {...linkProps(item, current)}
              className={clsx('block', barItemClassName(current))}
            >
              {item.label}
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}
