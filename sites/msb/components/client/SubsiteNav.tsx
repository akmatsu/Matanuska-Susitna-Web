'use client';

import clsx from 'clsx';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

export type SubsiteNavItem = {
  label: string;
  href: string;
  newTab: boolean;
};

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

/**
 * The links in a subsite header's dark bar. The link for the current page
 * gets a yellow box and `aria-current="page"`. It is a client component
 * only to read the current path.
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
      {items.map((item) => {
        const current = isCurrent(pathname, item.href, homeHref);
        return (
          <li key={`${item.href}-${item.label}`}>
            <NextLink
              href={item.href}
              aria-current={current ? 'page' : undefined}
              {...(item.newTab
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className={clsx(
                'focus-ring block border-4 px-4 py-3 text-base font-bold no-underline transition-colors',
                current
                  ? 'border-secondary-light text-secondary-light'
                  : 'text-msb-base-lightest hover:text-secondary-light border-transparent',
              )}
            >
              {item.label}
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}
