import { cmsGet } from './core/client';
import { cacheConfig, type CacheOptions } from './core/cache';
import type { TopPage } from './types';

export type ListTopPagesOptions = {
  /** First day to count, `YYYY-MM-DD` (UTC). Views are kept for 90 days. */
  from?: string;
  /** Last day to count, `YYYY-MM-DD` (UTC). */
  to?: string;
  /** How many pages to return. */
  limit?: number;
} & CacheOptions;

/**
 * Gets the most viewed published pages, most views first. New views send
 * no webhook, so the counts refresh on the `revalidate` time.
 */
export async function listTopPages(
  options: ListTopPagesOptions = {},
): Promise<TopPage[]> {
  const res = await cmsGet('/top-pages', {
    query: { from: options.from, to: options.to, limit: options.limit },
    next: cacheConfig([], options),
  });
  return res.data;
}
