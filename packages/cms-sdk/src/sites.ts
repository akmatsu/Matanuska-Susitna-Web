import { cmsGet, nullOn404 } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { Site, SiteSummary } from './types';

const RESOURCE = 'sites';

/**
 * Gets every live site, the main site first. Use each site's `host` and
 * `pathPrefix` to work out which site a request is for. Draft sites are
 * not listed.
 */
export async function listSites(
  options: CacheOptions = {},
): Promise<SiteSummary[]> {
  const res = await cmsGet('/sites', {
    next: cacheConfig([cmsTags.list(RESOURCE)], options),
  });
  return res.data;
}

/**
 * Gets one live site with its settings and menus. Returns `null` when the
 * site doesn't exist or is still a draft.
 */
export async function getSite(
  key: string,
  options: CacheOptions = {},
): Promise<Site | null> {
  const res = await nullOn404(
    cmsGet('/sites/{key}', {
      path: { key },
      next: cacheConfig(
        [cmsTags.list(RESOURCE), cmsTags.item(RESOURCE, key)],
        options,
      ),
    }),
  );
  return res?.data ?? null;
}
