import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Trail } from './types';

/** Relations that can be requested with `include`. */
export type TrailInclude = NonNullable<
  CmsQuery<'/trails/{slug}'>['include']
>[number];

export type TrailSort = NonNullable<CmsQuery<'/trails'>['sort']>;

export type TrailWith<I extends TrailInclude> = WithIncludes<Trail, I>;

export type TrailDetail<I extends TrailInclude> = PageDetail<TrailWith<I>>;

export type TrailFilter = {
  slug?: string[];
  /** Tag ids. Matches trails with any of them. */
  tags?: string[];
};

export type ListTrailsOptions<I extends readonly TrailInclude[]> =
  PageListOptions<I, TrailSort, TrailFilter>;

const resource = pageResource<Trail, TrailInclude, TrailSort, TrailFilter>({
  resource: 'trails',
  show: '/trails/{slug}',
  draft: '/trail-drafts/{id}',
  list: '/trails',
});

/**
 * Gets one published trail by slug, with the requested relations.
 * Returns `null` when the trail doesn't exist or isn't published.
 */
export const getTrail = resource.get;
/** Gets a trail draft through a signed preview link. See `pageResource`. */
export const getTrailDraft = resource.getDraft;
/** Gets one page of published trails. */
export const listTrails = resource.list;
/** Gets every published trail, walking all pages. */
export const listAllTrails = resource.listAll;
