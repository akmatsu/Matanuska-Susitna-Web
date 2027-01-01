import type { SiteSummary } from '@msb/cms-sdk';

/** The site a request is for, and the request's path on that site. */
export type SiteMatch = {
  site: SiteSummary;
  /** The path without the site's path prefix. Always starts with `/`. */
  path: string;
};

/**
 * A path on a site as the visitor sees it: with the site's path prefix in
 * front, like `/planning/search` for `/search` on the planning site.
 */
export function sitePath(
  site: Pick<SiteSummary, 'pathPrefix'>,
  path: string,
): string {
  const prefix = site.pathPrefix?.replace(/^\/+|\/+$/g, '');
  if (!prefix) return path;
  return path === '/' ? `/${prefix}` : `/${prefix}${path}`;
}

/** A host in lowercase, without its port or a leading `www.`. */
export function normalizeHost(host: string): string {
  return host
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '')
    .replace(/^www\./, '');
}

function hostOf(url: string): string | null {
  try {
    return normalizeHost(new URL(url).host);
  } catch {
    return null;
  }
}

/**
 * Finds the site whose own domain (no path prefix) the request host is for.
 *
 * 1. The host is the site's `host` or the host of its `baseUrl`.
 * 2. The host starts with the site's subdomain. `parks.matsu.gov` is the
 *    `parks` subdomain of the main site, so `parks.localhost` and
 *    `parks.stage.matsu.gov` are parks too. This is how local dev and stage
 *    work: stage reads the production CMS, so its `baseUrl`s are production
 *    addresses.
 * 3. The host is where the main site itself runs: stage or localhost.
 * 4. Any other subdomain of those is unknown, and returns `null`. The DNS
 *    wildcards send every subdomain here, so this is a mistyped address or a
 *    site that is still a draft. Showing the main site there would put a
 *    copy of it on every possible address.
 * 5. Anything else is the main site, like Amplify's own domain.
 */
function hostSite(
  sites: SiteSummary[],
  primary: SiteSummary,
  host: string,
): SiteSummary | null {
  const domainSites = sites.filter((s) => !s.pathPrefix);

  const exact = domainSites.find(
    (s) => normalizeHost(s.host) === host || hostOf(s.baseUrl) === host,
  );
  if (exact) return exact;

  const primaryHost = normalizeHost(primary.host);
  const bySubdomain = domainSites.find((s) => {
    const siteHost = normalizeHost(s.host);
    if (s.isPrimary || !siteHost.endsWith(`.${primaryHost}`)) return false;
    const subdomain = siteHost.slice(0, -(primaryHost.length + 1));
    return host.startsWith(`${subdomain}.`) || host === subdomain;
  });

  if (bySubdomain) return bySubdomain;

  const mainHosts = [primaryHost, `stage.${primaryHost}`, 'localhost'];
  if (mainHosts.includes(host)) return primary;

  const isUnknownSubdomain = mainHosts.some((h) => host.endsWith(`.${h}`));
  return isUnknownSubdomain ? null : primary;
}

/**
 * Works out which site a request is for, from its host and path. Sites come
 * from `listSites()`. A site with a `pathPrefix` (like `planning` for
 * `matsu.gov/planning`) matches when the path starts with that prefix on
 * the site's host. Returns `null` when the host is a subdomain no live site
 * uses, or when there is no main site.
 */
export function resolveSite(
  sites: SiteSummary[],
  host: string | null,
  pathname: string,
): SiteMatch | null {
  const primary = sites.find((s) => s.isPrimary);
  if (!primary) return null;

  const domain = hostSite(sites, primary, normalizeHost(host ?? ''));
  if (!domain) return null;

  const domainHost = normalizeHost(domain.host);

  for (const site of sites) {
    if (!site.pathPrefix || normalizeHost(site.host) !== domainHost) continue;

    const prefix = `/${site.pathPrefix.replace(/^\/+|\/+$/g, '')}`;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return { site, path: pathname.slice(prefix.length) || '/' };
    }
  }

  return { site: domain, path: pathname };
}
