'use client';
import {
  SITEIMPROVE_SCRIPT_URL,
  SiteimprovePageViews,
} from '@matsugov/ui/SiteimprovePageViews';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

export function AnalyticsScript() {
  const pathname = usePathname();

  return (
    <>
      <Script src={SITEIMPROVE_SCRIPT_URL} />
      {/* Queries here can hold owner names and addresses, so leave them out. */}
      <SiteimprovePageViews pathname={pathname} omitQuery />
    </>
  );
}
