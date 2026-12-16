import { cmsGet } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { Paginated } from './core/pagination';
import type { SiteOption } from './core/pageResource';
import type { PopularSearch, SearchResult, SearchType } from './types';

/**
 * Search results depend on the words a visitor typed, so there are too many
 * of them to cache. The type counts and popular searches are the same for
 * every visitor, so they are cached like other CMS data.
 */
const SEARCH_TAG = cmsTags.list('search');

/** The `filter[site]` query for a site option, or nothing. */
function siteQuery(site?: string) {
  return site ? { 'filter[site]': site } : {};
}

export type SearchPagesOptions = SiteOption & {
  /** The words to search for. */
  q?: string;
  /** A page type from `listSearchTypes()`. */
  type?: string;
  page?: number;
  perPage?: number;
};

/**
 * Searches the pages that haven't ended. Without `q`, results are sorted by
 * title. Without `q` or `type`, the result is empty.
 */
export function searchPages(
  options: SearchPagesOptions,
): Promise<Paginated<SearchResult>> {
  return cmsGet('/search', {
    query: {
      q: options.q,
      'filter[type]': options.type,
      ...siteQuery(options.site),
      page: options.page,
      per_page: options.perPage,
    },
    cache: 'no-store',
  });
}

/** The top five matches as a visitor types. An empty `q` returns none. */
export async function instantSearch(
  options: SiteOption & { q: string },
): Promise<SearchResult[]> {
  const res = await cmsGet('/search/instant', {
    query: { q: options.q, ...siteQuery(options.site) },
    cache: 'no-store',
  });
  return res.data;
}

/** Each page type that has pages, with how many it has. */
export async function listSearchTypes(
  options: SiteOption & CacheOptions = {},
): Promise<SearchType[]> {
  const res = await cmsGet('/search/types', {
    query: siteQuery(options.site),
    next: cacheConfig([SEARCH_TAG], options),
  });
  return res.data;
}

/**
 * The searches visitors ran most, most first. They are counted across every
 * site, so this takes no site.
 */
export async function listPopularSearches(
  options: { q?: string; limit?: number } & CacheOptions = {},
): Promise<PopularSearch[]> {
  const res = await cmsGet('/search/popular', {
    query: { q: options.q, limit: options.limit },
    next: cacheConfig([SEARCH_TAG], options),
  });
  return res.data;
}
