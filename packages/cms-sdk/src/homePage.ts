import { cmsGet, nullOn404, type CmsQuery } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { WithIncludes } from './core/includes';
import type { HomePage } from './types';

const RESOURCE = 'home-page';

/** Relations that can be requested with `include`. */
export type HomePageInclude = NonNullable<
  CmsQuery<'/home-page'>['include']
>[number];

/**
 * Gets the home page. `highlights` is the top 3 of all highlights. A
 * featured item whose target the public can't see has a null `target`.
 * Returns `null` when the CMS has no home page yet.
 */
export async function getHomePage<
  const I extends readonly HomePageInclude[] = [],
>(
  options: { include?: I } & CacheOptions = {},
): Promise<{ data: WithIncludes<HomePage, I[number]> } | null> {
  const res = await nullOn404(
    cmsGet('/home-page', {
      query: { include: options.include ? [...options.include] : undefined },
      next: cacheConfig([cmsTags.list(RESOURCE)], options),
    }),
  );
  return res as { data: WithIncludes<HomePage, I[number]> } | null;
}
