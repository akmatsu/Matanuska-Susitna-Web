import { Header, HeaderNav } from '@matsugov/ui/Header';
import { MobileMenu } from '@matsugov/ui/MobileMenu';
import type { Site } from '@msb/cms-sdk';
import { visibleMenuItems } from '@/utils/menuItems';
import { HeaderMenuItems, UtilityMenu } from './MenuItems';
import { SiteLogo } from './SiteLogo';

/**
 * The site's utility menu, logo, and header menu, all from the site's CMS
 * record. A site with no header menu (or none of whose items can be shown)
 * gets no nav and no mobile menu button.
 */
export function SiteHeader({ site }: { site: Site }) {
  const items = site.menus.header
    ? visibleMenuItems(site.menus.header.items, { actions: false })
    : [];

  return (
    <>
      <UtilityMenu menu={site.menus.utility} />
      <Header>
        <SiteLogo site={site} />
        {items.length > 0 && (
          <>
            <HeaderNav label="Main">
              <HeaderMenuItems items={items} />
            </HeaderNav>
            <MobileMenu label="Main">
              <HeaderMenuItems items={items} mobile />
            </MobileMenu>
          </>
        )}
      </Header>
    </>
  );
}
