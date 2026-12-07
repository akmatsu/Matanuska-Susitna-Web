import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Community } from './types';

/** Relations that can be requested with `include`. */
export type CommunityInclude = NonNullable<
  CmsQuery<'/communities/{slug}'>['include']
>[number];

export type CommunitySort = NonNullable<CmsQuery<'/communities'>['sort']>;

export type CommunityWith<I extends CommunityInclude> = WithIncludes<
  Community,
  I
>;

export type CommunityDetail<I extends CommunityInclude> = PageDetail<
  CommunityWith<I>
>;

export type CommunityFilter = {
  slug?: string[];
  /** Tag ids. Matches communities with any of them. */
  tags?: string[];
  /** `city` for incorporated cities, `community` for the rest. */
  type?: Community['communityType'];
};

export type ListCommunitiesOptions<I extends readonly CommunityInclude[]> =
  PageListOptions<I, CommunitySort, CommunityFilter>;

const resource = pageResource<
  Community,
  CommunityInclude,
  CommunitySort,
  CommunityFilter
>({
  resource: 'communities',
  show: '/communities/{slug}',
  draft: '/community-drafts/{id}',
  list: '/communities',
});

/**
 * Gets one published community by slug, with the requested relations.
 * Returns `null` when the community doesn't exist or isn't published.
 */
export const getCommunity = resource.get;
/** Gets a community draft through a signed preview link. See `pageResource`. */
export const getCommunityDraft = resource.getDraft;
/** Gets one page of published communities. */
export const listCommunities = resource.list;
/** Gets every published community, walking all pages. */
export const listAllCommunities = resource.listAll;
