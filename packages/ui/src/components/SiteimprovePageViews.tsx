'use client';
import { useEffect } from 'react';

type SiteimproveCommand = [name: string, value?: unknown];

declare global {
  interface Window {
    /**
     * Siteimprove's command queue. It is a plain array until the script
     * loads. The script then runs what is in it and replaces `push`.
     */
    _sz?: { push: (command: SiteimproveCommand) => unknown };
  }
}

export const SITEIMPROVE_SCRIPT_URL =
  'https://siteimproveanalytics.com/js/siteanalyze_6345553.js';

/**
 * The last path reported. It is kept outside the component because React can
 * remove the component and add it again, but the script only loads once.
 */
let lastPath: string | null = null;

function withoutQuery(url: string) {
  return url.split(/[?#]/)[0];
}

/**
 * Runs `callback` once the page has a title. After a navigation, Next.js can
 * remove the old title before the new one arrives, and Siteimprove would
 * record the page without a name. Returns a function that stops waiting.
 */
function whenTitled(callback: () => void) {
  if (document.title) {
    callback();
    return;
  }

  const observer = new MutationObserver(() => {
    if (!document.title) return;
    observer.disconnect();
    callback();
  });
  observer.observe(document.head, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  return () => observer.disconnect();
}

/**
 * Reports each page the visitor opens to Siteimprove. Render it next to the
 * Siteimprove script. The script counts the first page itself, but it can't
 * see Next.js navigation, so later pages are reported here. Changes to only
 * the query string are not counted, or typing in a search box could count as
 * many page views.
 */
export function SiteimprovePageViews({
  pathname,
  omitQuery = false,
}: {
  /** The current path, from `usePathname()`. */
  pathname: string;
  /**
   * Set this when query strings can hold personal data. They are removed
   * from every address sent. This also turns off link click tracking, because
   * Siteimprove always sends full addresses with clicks.
   */
  omitQuery?: boolean;
}) {
  useEffect(() => {
    if (lastPath === pathname) return;

    const siteimprove = (window._sz ??= [] as SiteimproveCommand[]);

    if (lastPath === null) {
      lastPath = pathname;
      if (omitQuery) {
        siteimprove.push(['url', withoutQuery(window.location.href)]);
        siteimprove.push(['ref', withoutQuery(document.referrer)]);
        siteimprove.push(['noonclick', true]);
      }
      return;
    }

    return whenTitled(() => {
      lastPath = pathname;
      siteimprove.push([
        'trackdynamic',
        omitQuery ? { url: withoutQuery(window.location.href) } : undefined,
      ]);
    });
  }, [pathname, omitQuery]);

  return null;
}
