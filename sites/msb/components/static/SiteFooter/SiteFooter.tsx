import { Footer, FooterBody } from '@matsugov/ui';
import type { Site } from '@msb/cms-sdk';
import { Link } from '../Link';
import { FooterDetails } from './FooterDetails';
import { FooterLogo } from './FooterLogo';
import { FooterMenu } from './FooterMenu';

/**
 * The site's footer, built from its CMS record: the logo, the footer menu,
 * and the address, phone, and hours. "Return to top" and the copyright line
 * are the same on every site.
 */
export function SiteFooter({ site }: { site: Site }) {
  return (
    <Footer>
      <div className="px-4 py-5">
        <Link href="#">Return to top</Link>
      </div>
      <FooterBody>
        <FooterLogo site={site} />
        <FooterMenu menu={site.menus.footer} isPrimary={site.isPrimary} />
      </FooterBody>
      <FooterDetails footer={site.footer} />
    </Footer>
  );
}
