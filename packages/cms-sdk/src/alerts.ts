import { cmsGet } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { Alert } from './types';

const RESOURCE = 'alerts';

/**
 * Gets every site-wide alert, most urgent first, then newest. Editors end an
 * alert by deleting it, so every alert returned is active.
 */
export async function listAlerts(options: CacheOptions = {}): Promise<Alert[]> {
  const res = await cmsGet('/alerts', {
    next: cacheConfig([cmsTags.list(RESOURCE)], options),
  });
  return res.data;
}
