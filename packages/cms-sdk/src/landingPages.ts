import { cmsGet, nullOn404, type CmsQuery } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { WithIncludes } from './core/includes';
import type { PageDetail } from './core/pageResource';
import type { LandingPage } from './types';

const RESOURCE = 'landing-pages';

/** Relations that can be requested with `include`. */
export type LandingPageInclude = NonNullable<
  CmsQuery<'/landing-pages/{key}'>['include']
>[number];

/**
 * Gets one landing page by its key: its title as a URL slug, like
 * `government`. Highlights are sorted by priority, then title. Returns
 * `null` when there is no such page.
 *
 * Tagged with the list tag too, because the CMS sends only that one when a
 * highlight changes.
 */
export async function getLandingPage<
  const I extends readonly LandingPageInclude[] = [],
>(
  key: string,
  options: { include?: I } & CacheOptions = {},
): Promise<PageDetail<WithIncludes<LandingPage, I[number]>> | null> {
  const res = await nullOn404(
    cmsGet('/landing-pages/{key}', {
      path: { key },
      query: { include: options.include ? [...options.include] : undefined },
      next: cacheConfig(
        [cmsTags.list(RESOURCE), cmsTags.item(RESOURCE, key)],
        options,
      ),
    }),
  );
  // The cast narrows the spec's generic `content` node to our TipTap union.
  return res as PageDetail<WithIncludes<LandingPage, I[number]>> | null;
}
