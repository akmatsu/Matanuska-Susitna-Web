import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { AssemblyDistrict } from './types';

/** Relations that can be requested with `include`. */
export type AssemblyDistrictInclude = NonNullable<
  CmsQuery<'/assembly-districts/{slug}'>['include']
>[number];

export type AssemblyDistrictSort = NonNullable<
  CmsQuery<'/assembly-districts'>['sort']
>;

export type AssemblyDistrictWith<I extends AssemblyDistrictInclude> =
  WithIncludes<AssemblyDistrict, I>;

export type AssemblyDistrictDetail<I extends AssemblyDistrictInclude> =
  PageDetail<AssemblyDistrictWith<I>>;

export type AssemblyDistrictFilter = {
  slug?: string[];
  /** Tag ids. Matches assembly districts with any of them. */
  tags?: string[];
};

export type ListAssemblyDistrictsOptions<
  I extends readonly AssemblyDistrictInclude[],
> = PageListOptions<I, AssemblyDistrictSort, AssemblyDistrictFilter>;

const resource = pageResource<
  AssemblyDistrict,
  AssemblyDistrictInclude,
  AssemblyDistrictSort,
  AssemblyDistrictFilter
>({
  resource: 'assembly-districts',
  show: '/assembly-districts/{slug}',
  draft: '/assembly-district-drafts/{id}',
  list: '/assembly-districts',
});

/**
 * Gets one published assembly district by slug, with the requested relations.
 * Returns `null` when the assembly district doesn't exist or isn't published.
 */
export const getAssemblyDistrict = resource.get;
/** Gets an assembly district draft through a signed preview link. See `pageResource`. */
export const getAssemblyDistrictDraft = resource.getDraft;
/** Gets one page of published assembly districts. */
export const listAssemblyDistricts = resource.list;
/** Gets every published assembly district, walking all pages. */
export const listAllAssemblyDistricts = resource.listAll;
