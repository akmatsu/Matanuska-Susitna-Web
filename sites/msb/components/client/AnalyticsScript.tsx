'use client';
import { useCookieBanner } from '@matsugov/ui/CookieBannerContext';
import {
  SITEIMPROVE_SCRIPT_URL,
  SiteimprovePageViews,
} from '@matsugov/ui/SiteimprovePageViews';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

export function AnalyticsScript() {
  const { consent } = useCookieBanner();
  const pathname = usePathname();

  if (consent !== 'accepted') return null;

  return (
    <>
      <Script src={SITEIMPROVE_SCRIPT_URL} />
      <SiteimprovePageViews pathname={pathname} />
    </>
  );
}
