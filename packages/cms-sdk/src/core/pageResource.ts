import { cmsGetUntyped, nullOn404, type CmsGetPath } from './client';
import { cacheConfig, cmsTags, type CacheOptions } from './cache';
import type { DraftPreviewLink } from './drafts';
import type { WithIncludes } from './includes';
import { fetchAllPages, MAX_PER_PAGE, type Paginated } from './pagination';
import type { ContentDocumentCollections, ContentReferences } from '../tiptap';

/** One page record from a show or draft endpoint. */
export type PageDetail<T> = {
  data: T;
  /** Records that `dynamicLink` marks in `data.content` point to. */
  references: ContentReferences;
  /** Document collections embedded in `data.content`. */
  documentCollections: ContentDocumentCollections;
};

/**
 * A list filter value. Arrays are sent comma-separated, and the CMS matches
 * records with any of the values.
 */
export type FilterValue = string | number | boolean | readonly string[];

/**
 * Limits a request to one site. Sent as `filter[site]`. Without it, pages
 * from every site are returned. An unknown or draft site key makes the CMS
 * answer 400, which throws a `CmsApiError`.
 */
export type SiteOption = {
  /** A site key, like `main`. */
  site?: string;
};

/** The `filter[site]` query for a site option, or nothing. */
function siteQuery(site?: string) {
  return site ? { 'filter[site]': site } : {};
}

export type PageListOptions<
  I extends readonly string[],
  Sort extends string,
  Filter extends Record<string, FilterValue | undefined>,
> = {
  include?: I;
  page?: number;
  perPage?: number;
  sort?: Sort;
  /** Each key is sent as `filter[<key>]`. */
  filter?: Filter;
} & SiteOption &
  CacheOptions;

/** Turns `{ topics: ['a', 'b'] }` into `{ 'filter[topics]': 'a,b' }`. */
export function toFilterQuery(
  filter?: Record<string, FilterValue | undefined>,
): Record<string, string | number | boolean> {
  const query: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(filter ?? {})) {
    if (value === undefined) continue;
    // `Array.isArray` doesn't narrow readonly arrays, so check the type.
    query[`filter[${key}]`] =
      typeof value === 'object' ? value.join(',') : value;
  }
  return query;
}

/**
 * Builds the four functions every page type has: get by slug, get a draft
 * through a signed preview link, list one page, and list every page.
 *
 * The type parameters come from the generated OpenAPI types in the calling
 * module, so each page type keeps its own include, sort and filter types.
 */
export function pageResource<
  T,
  Include extends keyof T & string,
  Sort extends string,
  Filter extends Record<string, FilterValue | undefined>,
>(config: {
  /** The sites API path segment, also used for cache tags, e.g. `parks`. */
  resource: string;
  show: CmsGetPath;
  draft: CmsGetPath;
  list: CmsGetPath;
}) {
  type With<I extends Include> = WithIncludes<T, I>;

  const includeQuery = (include?: readonly string[]) =>
    include ? [...include] : undefined;

  /**
   * Gets one published record by slug, with the requested relations.
   * Returns `null` when it doesn't exist or isn't published, or when
   * `site` is given and the record isn't on that site.
   */
  async function get<const I extends readonly Include[] = []>(
    slug: string,
    options: { include?: I } & SiteOption & CacheOptions = {},
  ): Promise<PageDetail<With<I[number]>> | null> {
    const res = await nullOn404(
      cmsGetUntyped(config.show, {
        path: { slug },
        query: {
          include: includeQuery(options.include),
          ...siteQuery(options.site),
        },
        next: cacheConfig(
          [cmsTags.list(config.resource), cmsTags.item(config.resource, slug)],
          options,
        ),
      }),
    );
    // The cast narrows the spec's generic `content` node to our TipTap
    // union, and marks the requested relations as present.
    return res as PageDetail<With<I[number]>> | null;
  }

  /**
   * Gets a draft through a signed preview link from the CMS's Preview
   * button. The response has the same shape as `get()`.
   *
   * - Returns `null` when the draft no longer exists (usually because it was
   *   published).
   * - Throws a `CmsApiError` with status 403 when the link is invalid or
   *   expired.
   * - Never cached, so every preview shows the latest saved draft.
   */
  async function getDraft<const I extends readonly Include[] = []>(
    link: DraftPreviewLink,
    options: { include?: I } = {},
  ): Promise<PageDetail<With<I[number]>> | null> {
    const res = await nullOn404(
      cmsGetUntyped(config.draft, {
        path: { id: link.id },
        query: {
          expires: link.expires,
          signature: link.signature,
          include: includeQuery(options.include),
        },
        cache: 'no-store',
      }),
    );
    return res as PageDetail<With<I[number]>> | null;
  }

  /** Gets one page of published records. */
  async function list<const I extends readonly Include[] = []>(
    options: PageListOptions<I, Sort, Filter> = {},
  ): Promise<Paginated<With<I[number]>>> {
    const res = await cmsGetUntyped(config.list, {
      query: {
        include: includeQuery(options.include),
        page: options.page,
        per_page: options.perPage,
        sort: options.sort,
        ...toFilterQuery(options.filter),
        ...siteQuery(options.site),
      },
      next: cacheConfig([cmsTags.list(config.resource)], options),
    });
    return res as Paginated<With<I[number]>>;
  }

  /** Gets every published record, walking all pages. */
  async function listAll<const I extends readonly Include[] = []>(
    options: Omit<PageListOptions<I, Sort, Filter>, 'page' | 'perPage'> = {},
  ): Promise<With<I[number]>[]> {
    return fetchAllPages((page) =>
      list({ ...options, page, perPage: MAX_PER_PAGE }),
    );
  }

  return { get, getDraft, list, listAll };
}

/**
 * Builds the getter for a page that exists once, like the Boards page.
 * It has no slug, so its cache tag is just `cms:<resource>`.
 */
export function singletonResource<T, Include extends keyof T & string>(config: {
  /** The sites API path segment, also used for the cache tag, e.g. `board-page`. */
  resource: string;
  path: CmsGetPath;
}) {
  /**
   * Gets the page with the requested relations. Returns `null` when the CMS
   * has no such page yet.
   */
  return async function get<const I extends readonly Include[] = []>(
    options: { include?: I } & CacheOptions = {},
  ): Promise<PageDetail<WithIncludes<T, I[number]>> | null> {
    const res = await nullOn404(
      cmsGetUntyped(config.path, {
        query: { include: options.include ? [...options.include] : undefined },
        next: cacheConfig([cmsTags.list(config.resource)], options),
      }),
    );
    return res as PageDetail<WithIncludes<T, I[number]>> | null;
  };
}
