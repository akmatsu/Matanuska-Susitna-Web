import type { Site } from '@msb/cms-sdk';
import Link from 'next/link';
import { sitePath } from '@/utils/siteResolver';
import { SiteLogoImage } from '../SiteLogoImage';

/**
 * The site's logo and name in the footer, linking to the site's home page.
 * A site without a logo in the CMS shows only its name.
 */
export function FooterLogo({ site }: { site: Site }) {
  return (
    <Link
      href={sitePath(site, '/')}
      className="no-underline"
      aria-label={`${site.name} home`}
    >
      <div className="flex flex-col items-center gap-2 md:flex-row">
        <SiteLogoImage
          logo={site.logo}
          height={80}
          className="h-20 w-auto md:h-15"
        />
        <span className="font-bold text-white sm:text-2xl">{site.name}</span>
      </div>
    </Link>
  );
}
