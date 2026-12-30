import type { Metadata } from 'next';
import { FeedbackButton } from '@/components/client/FeedbackButton';
import { SiteInfo } from '@/components/static/Header/SiteInfo';
import { CookieBannerProvider } from '@matsugov/ui/CookieBannerContext';
import { AnalyticsScript } from '@/components/client/AnalyticsScript';
import { SideNavDrawerProvider } from '@/hooks/SideNavDrawerContext';
import { SiteHeader } from '@/components/static/Header/SiteHeader';
import { SiteFooter } from '@/components/static/SiteFooter/SiteFooter';
import { Suspense } from 'react';
import { loadSite } from '@/utils/sites';
import { themeAttribute } from '@/utils/siteTheme';
import { themeColorStyle } from '@/utils/siteThemeColors';

const MAIN_SITE_TITLE = 'The Matanuska-Susitna Borough';
const MAIN_SITE_DESCRIPTION =
  'The official website of the Matanuska-Susitna Borough in Alaska';

export async function generateMetadata({
  params,
}: LayoutProps<'/[site]'>): Promise<Metadata> {
  const site = await loadSite((await params).site);

  return {
    // Relative URLs in metadata, like the share image, use the site's own
    // address. Stage builds against the production CMS, so this is the
    // production address there too, as it was before sites existed.
    metadataBase:
      process.env.NODE_ENV === 'production' ? new URL(site.baseUrl) : undefined,
    title: site.isPrimary ? MAIN_SITE_TITLE : site.name,
    description: site.isPrimary
      ? MAIN_SITE_DESCRIPTION
      : (site.seo.description ?? MAIN_SITE_DESCRIPTION),
  };
}

export default async function SiteLayout({
  children,
  params,
}: LayoutProps<'/[site]'>) {
  const site = await loadSite((await params).site);

  // The theme goes on a wrapper because `<html>` is in the root layout,
  // which doesn't know the site.
  return (
    <div
      data-theme={themeAttribute(site.theme)}
      style={themeColorStyle(site.themeColors)}
    >
      <SiteInfo site={site} />
      <SiteHeader site={site} />
      <main id="main-content" className="position-relative">
        <SideNavDrawerProvider>{children}</SideNavDrawerProvider>
      </main>

      <CookieBannerProvider>
        <Suspense>
          <FeedbackButton />
        </Suspense>
        <SiteFooter site={site} />
        {/* Stage is a production build too, so NODE_ENV can't tell them apart.
            Only the live site is tracked, so other visits don't skew the
            heatmaps. */}
        {process.env.DEPLOY_ENV === 'production' && <AnalyticsScript />}
      </CookieBannerProvider>
    </div>
  );
}
