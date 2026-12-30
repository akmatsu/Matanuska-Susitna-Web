import type { Site } from '@msb/cms-sdk';
import NextLink from 'next/link';
import { LayoutSearch } from '@/components/server/PageLayout/LayoutSearch';
import {
  SubsiteNav,
  type SubsiteNavItem,
  type SubsiteNavLink,
} from '@/components/client/SubsiteNav';
import {
  newTabProps,
  visibleMenuItems,
  type MenuActionItem,
  type MenuLinkItem,
} from '@/utils/menuItems';
import { sitePath } from '@/utils/siteResolver';
import { SiteLogoImage } from '../SiteLogoImage';

/** Only what the nav needs, because it is sent to the browser. */
function navLink(item: MenuLinkItem | MenuActionItem): SubsiteNavLink[] {
  return item.kind === 'action'
    ? []
    : [{ label: item.label, href: item.href, newTab: item.newTab }];
}

/**
 * The header of a subsite (a site that is not the primary one): the seal
 * and a two-line title, the main site's links and a search box on the
 * right, and the subsite's own menu in a dark bar below. A group in that
 * menu is a button that opens its links.
 *
 * The main site's links go to full addresses on the main site. Only links
 * are shown: its buttons (search, email updates) are left out, because
 * this header has its own search box. It wraps on narrow screens instead
 * of using a mobile menu button.
 */
export function SubsiteHeader({ site }: { site: Site }) {
  const label = `${site.name} home`;
  const homeHref = sitePath(site, '/');

  const mainLinks = site.menus.main
    ? visibleMenuItems(site.menus.main.items, { actions: false }).flatMap(
        (item) => (item.kind === 'link' ? [item] : []),
      )
    : [];
  const ownItems = site.menus.header
    ? visibleMenuItems(site.menus.header.items, { actions: false }).flatMap(
        (item): SubsiteNavItem[] =>
          item.kind === 'group'
            ? [{ label: item.label, children: item.children.flatMap(navLink) }]
            : navLink(item),
      )
    : [];

  return (
    <header>
      <div className="bg-msb-base-lightest">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3 lg:flex-row lg:items-start lg:justify-between lg:py-4">
          <NextLink
            href={homeHref}
            aria-label={label}
            title={label}
            className="focus-ring flex items-center gap-3 self-start text-black no-underline lg:gap-4"
          >
            <SiteLogoImage
              logo={site.logo}
              height={100}
              className="h-16 w-auto shrink-0 lg:h-24"
            />
            <span className="flex flex-col leading-tight font-bold uppercase">
              <span className="text-2xl sm:text-4xl lg:text-5xl">
                {site.name}
              </span>
              {site.tagline && (
                <span className="text-sm sm:text-xl lg:text-3xl">
                  {site.tagline}
                </span>
              )}
            </span>
          </NextLink>

          <div className="flex flex-col gap-3 lg:items-end">
            {mainLinks.length > 0 && (
              <nav aria-label="Main site">
                <ul className="flex flex-wrap gap-x-3 gap-y-1">
                  {mainLinks.map((item, index) => (
                    <li key={`${index}-${item.label}`}>
                      <NextLink
                        href={item.href}
                        className="text-msb-base-dark hover:text-primary focus-ring text-sm font-bold no-underline"
                        {...newTabProps(item)}
                      >
                        {item.label}
                      </NextLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <LayoutSearch
              siteKey={site.key}
              className="w-full max-w-md lg:w-[26rem]"
            />
          </div>
        </div>
      </div>

      {ownItems.length > 0 && (
        <nav aria-label="Main" className="bg-surface-primary">
          <div className="mx-auto max-w-5xl px-4">
            <SubsiteNav items={ownItems} homeHref={homeHref} />
          </div>
        </nav>
      )}
    </header>
  );
}
