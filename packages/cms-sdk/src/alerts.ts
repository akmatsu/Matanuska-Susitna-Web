import { cmsGet } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { SiteOption } from './core/pageResource';
import type { Alert } from './types';

const RESOURCE = 'alerts';

/**
 * Gets the alerts, most urgent first, then newest. Editors end an alert by
 * deleting it, so every alert returned is active.
 *
 * With `site`, it returns only the alerts for that site, plus the alerts
 * for every site.
 */
export async function listAlerts(
  options: SiteOption & CacheOptions = {},
): Promise<Alert[]> {
  const res = await cmsGet('/alerts', {
    query: options.site ? { 'filter[site]': options.site } : undefined,
    next: cacheConfig([cmsTags.list(RESOURCE)], options),
  });
  return res.data;
}
