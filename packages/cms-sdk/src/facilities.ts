import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Facility } from './types';

/** Relations that can be requested with `include`. */
export type FacilityInclude = NonNullable<
  CmsQuery<'/facilities/{slug}'>['include']
>[number];

export type FacilitySort = NonNullable<CmsQuery<'/facilities'>['sort']>;

export type FacilityWith<I extends FacilityInclude> = WithIncludes<Facility, I>;

export type FacilityDetail<I extends FacilityInclude> = PageDetail<
  FacilityWith<I>
>;

export type FacilityFilter = {
  slug?: string[];
  /** Tag ids. Matches facilities with any of them. */
  tags?: string[];
};

export type ListFacilitiesOptions<I extends readonly FacilityInclude[]> =
  PageListOptions<I, FacilitySort, FacilityFilter>;

const resource = pageResource<
  Facility,
  FacilityInclude,
  FacilitySort,
  FacilityFilter
>({
  resource: 'facilities',
  show: '/facilities/{slug}',
  draft: '/facility-drafts/{id}',
  list: '/facilities',
});

/**
 * Gets one published facility by slug, with the requested relations.
 * Returns `null` when the facility doesn't exist or isn't published.
 */
export const getFacility = resource.get;
/** Gets a facility draft through a signed preview link. See `pageResource`. */
export const getFacilityDraft = resource.getDraft;
/** Gets one page of published facilities. */
export const listFacilities = resource.list;
/** Gets every published facility, walking all pages. */
export const listAllFacilities = resource.listAll;
