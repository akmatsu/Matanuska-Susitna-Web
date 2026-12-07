import { cmsGet } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import { fetchAllPages, MAX_PER_PAGE, type Paginated } from './core/pagination';
import { toFilterQuery } from './core/pageResource';
import type { Redirect } from './types';

const RESOURCE = 'redirects';

export type ListRedirectsOptions = {
  page?: number;
  perPage?: number;
  filter?: {
    /** An exact path, like `/old/page`. Matching is case-sensitive. */
    from?: string;
  };
} & CacheOptions;

/** Gets one page of redirects, sorted by `from`. */
export async function listRedirects(
  options: ListRedirectsOptions = {},
): Promise<Paginated<Redirect>> {
  return cmsGet('/redirects', {
    query: {
      page: options.page,
      per_page: options.perPage,
      sort: 'from',
      ...toFilterQuery(options.filter),
    },
    next: cacheConfig([cmsTags.list(RESOURCE)], options),
  });
}

/** Gets every redirect, walking all pages. */
export async function listAllRedirects(
  options: Omit<ListRedirectsOptions, 'page' | 'perPage'> = {},
): Promise<Redirect[]> {
  return fetchAllPages((page) =>
    listRedirects({ ...options, page, perPage: MAX_PER_PAGE }),
  );
}
