import type { CmsCacheConfig } from './client';

/** Seconds before cached CMS data is refetched, unless a caller overrides it. */
export const DEFAULT_REVALIDATE = 60;

/**
 * Cache tags for CMS data. The CMS's publish webhook sends these values, and
 * the site's `/api/revalidate` route expires them.
 */
export const cmsTags = {
  all: 'cms',
  /** Every record of one resource, e.g. `cms:services`. */
  list: (resource: string) => `cms:${resource}`,
  /** One record, e.g. `cms:services:animal-care`. */
  item: (resource: string, key: string) => `cms:${resource}:${key}`,
};

/** Next.js rejects cache tags longer than this. */
const MAX_TAG_LENGTH = 256;

/** `cms`, `cms:<resource>` or `cms:<resource>:<key>`, as `cmsTags` builds them. */
const CMS_TAG_PATTERN = /^cms(?::[a-z0-9-]+(?::[A-Za-z0-9_.-]+)?)?$/;

/**
 * True when the value is a tag `cmsTags` could have built. The revalidation
 * webhook uses it to reject anything else the CMS might send.
 */
export function isCmsTag(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length <= MAX_TAG_LENGTH &&
    CMS_TAG_PATTERN.test(value)
  );
}

export type CacheOptions = {
  /** Seconds to cache the response. `false` caches it until revalidated by tag. */
  revalidate?: number | false;
};

export function cacheConfig(
  tags: string[],
  options?: CacheOptions,
): CmsCacheConfig {
  return {
    revalidate: options?.revalidate ?? DEFAULT_REVALIDATE,
    tags: [cmsTags.all, ...tags],
  };
}
