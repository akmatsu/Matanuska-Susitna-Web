'use client';

import { useEffect } from 'react';

/** Counts one view of the page. `/api/page-views` passes it on to the CMS. */
export function PageViewTracker({
  pageId,
  pageType,
}: {
  pageId: string;
  /** The page's Keystone list name, e.g. `Service`. */
  pageType: string;
}) {
  useEffect(() => {
    if (!pageId || !pageType) return;

    fetch('/api/page-views', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pageId, pageType }),
      // Let the request finish if the visitor leaves the page right away.
      keepalive: true,
    }).catch((err) => {
      console.error('Page view counting failed', err);
    });
  }, [pageId, pageType]);

  return null;
}
