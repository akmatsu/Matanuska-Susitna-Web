import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Park } from './types';

/** Relations that can be requested with `include`. */
export type ParkInclude = NonNullable<
  CmsQuery<'/parks/{slug}'>['include']
>[number];

export type ParkSort = NonNullable<CmsQuery<'/parks'>['sort']>;

export type ParkWith<I extends ParkInclude> = WithIncludes<Park, I>;

export type ParkDetail<I extends ParkInclude> = PageDetail<ParkWith<I>>;

export type ParkFilter = {
  slug?: string[];
  /** Tag ids. Matches parks with any of them. */
  tags?: string[];
};

export type ListParksOptions<I extends readonly ParkInclude[]> =
  PageListOptions<I, ParkSort, ParkFilter>;

const resource = pageResource<Park, ParkInclude, ParkSort, ParkFilter>({
  resource: 'parks',
  show: '/parks/{slug}',
  draft: '/park-drafts/{id}',
  list: '/parks',
});

/**
 * Gets one published park by slug, with the requested relations.
 * Returns `null` when the park doesn't exist or isn't published.
 */
export const getPark = resource.get;
/** Gets a park draft through a signed preview link. See `pageResource`. */
export const getParkDraft = resource.getDraft;
/** Gets one page of published parks. */
export const listParks = resource.list;
/** Gets every published park, walking all pages. */
export const listAllParks = resource.listAll;
