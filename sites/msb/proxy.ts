import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from 'next/server';
import type { NextAuthRequest } from 'next-auth';
import { handleSearchRedirect } from './middleware/handlers/searchRedirect';
import { handleCmsRedirects } from './middleware/handlers/cmsRedirects';
import { handleMainSiteSections } from './middleware/handlers/mainSiteSections';
import { findSiteRequest, type SiteRequest } from './middleware/siteRequest';
import { auth } from './auth';

export const config = {
  // Order does not matter in matchers.
  // NOTE: Must be an inline literal for Next.js static analysis. Do not reference imported identifiers.
  // Every page request needs the proxy, because it adds the site to the
  // path. Files Next.js serves itself are left out.
  matcher: [
    '/assembly-districts',
    '/facilities',
    '/parks',
    '/public-notices',
    '/services',
    '/topics',
    '/plans',
    '/((?!api|_next|__nextjs|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$|.*\\.(?:png|svg|ico|jpg|jpeg|webp|gif)$).*)',
  ],
};

/**
 * The main site's key in the CMS. Used only when the CMS has been
 * unreachable since the server started, so pages Next.js has already
 * cached can still be served.
 */
const FALLBACK_SITE_KEY = 'main';

/** The route that shows the 404 page for a subdomain no live site uses. */
const UNKNOWN_SITE_PATH = '/unknown-site';

// Order matters in middleware, as they will be executed in the order listed
const handlers: ((
  req: NextAuthRequest,
  site: SiteRequest,
) => Promise<Response | undefined>)[] = [
  handleMainSiteSections,
  handleSearchRedirect,
  handleCmsRedirects,
];

/**
 * Pages live under `app/[site]/...`, one route tree for every site. The
 * proxy works out which site a request is for, then rewrites the path:
 * `parks.matsu.gov/services/x` renders `/parks/services/x`. The address in
 * the browser doesn't change. A subdomain that isn't a live site gets a 404
 * for every path.
 */
export default async function proxy(req: NextRequest, event: NextFetchEvent) {
  // Find the site before auth() runs. auth() replaces the request's origin
  // with AUTH_URL (matsu.gov), so inside it every host looks like matsu.gov.
  const url = req.nextUrl.clone();
  const siteRequest = await findSiteRequest(req.headers.get('host'), url);

  if (!siteRequest) {
    url.pathname = `/${FALLBACK_SITE_KEY}${url.pathname === '/' ? '' : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  if (siteRequest === 'unknown') {
    url.pathname = UNKNOWN_SITE_PATH;
    return NextResponse.rewrite(url);
  }

  return auth(async (authReq) => {
    for (const h of handlers) {
      const res = await h(authReq, siteRequest);
      if (res) return res; // If a handler returns a response, stop processing
    }

    const { site, path } = siteRequest;
    const target = siteRequest.url.clone();
    target.pathname = `/${site.key}${path === '/' ? '' : path}`;
    return NextResponse.rewrite(target);
  })(req, event);
}
