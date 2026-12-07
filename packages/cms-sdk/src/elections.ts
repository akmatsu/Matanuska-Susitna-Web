import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Election } from './types';

/** Relations that can be requested with `include`. */
export type ElectionInclude = NonNullable<
  CmsQuery<'/elections/{slug}'>['include']
>[number];

export type ElectionSort = NonNullable<CmsQuery<'/elections'>['sort']>;

export type ElectionWith<I extends ElectionInclude> = WithIncludes<Election, I>;

export type ElectionDetail<I extends ElectionInclude> = PageDetail<
  ElectionWith<I>
>;

export type ElectionFilter = {
  slug?: string[];
  /** Tag ids. Matches elections with any of them. */
  tags?: string[];
  /** `true` keeps only elections whose results document is published. */
  hasResult?: boolean;
  /**
   * Text to find in the election title, or in its results document's title
   * or description, ignoring case.
   */
  search?: string;
};

export type ListElectionsOptions<I extends readonly ElectionInclude[]> =
  PageListOptions<I, ElectionSort, ElectionFilter>;

const resource = pageResource<
  Election,
  ElectionInclude,
  ElectionSort,
  ElectionFilter
>({
  resource: 'elections',
  show: '/elections/{slug}',
  draft: '/election-drafts/{id}',
  list: '/elections',
});

/**
 * Gets one published election by slug, with the requested relations.
 * Returns `null` when the election doesn't exist or isn't published.
 */
export const getElection = resource.get;
/** Gets an election draft through a signed preview link. See `pageResource`. */
export const getElectionDraft = resource.getDraft;
/** Gets one page of published elections. The default sort is newest first. */
export const listElections = resource.list;
/** Gets every published election, walking all pages. */
export const listAllElections = resource.listAll;
