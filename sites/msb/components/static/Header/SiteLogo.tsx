import type { Site } from '@msb/cms-sdk';
import NextLink from 'next/link';
import { sitePath } from '@/utils/siteResolver';
import { SiteLogoImage } from '../SiteLogoImage';

/**
 * The site's logo and name in the header, linking to the site's home page.
 * A site without a logo in the CMS shows only its name.
 */
export function SiteLogo({ site }: { site: Site }) {
  const label = `${site.name} home`;

  return (
    <NextLink
      href={sitePath(site, '/')}
      className="text-msb-base-darkest no-underline"
      aria-label={label}
      title={label}
    >
      <div className="flex items-center gap-2">
        <SiteLogoImage
          logo={site.logo}
          height={56}
          className="h-10 w-auto lg:h-14"
        />
        <span className="text-sm font-bold lg:text-2xl">{site.name}</span>
      </div>
    </NextLink>
  );
}
