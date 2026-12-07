import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { OrgUnit, OrgUnitType } from './types';

/** Relations that can be requested with `include`. */
export type OrgUnitInclude = NonNullable<
  CmsQuery<'/org-units/{slug}'>['include']
>[number];

export type OrgUnitSort = NonNullable<CmsQuery<'/org-units'>['sort']>;

export type OrgUnitWith<I extends OrgUnitInclude> = WithIncludes<OrgUnit, I>;

export type OrgUnitDetail<I extends OrgUnitInclude> = PageDetail<
  OrgUnitWith<I>
>;

export type OrgUnitFilter = {
  slug?: string[];
  /** Tag ids. Matches org units with any of them. */
  tags?: string[];
  /** Matches org units of any of these types. */
  unitType?: OrgUnitType[];
  /** `true` keeps only org units that have their own page. */
  showPage?: boolean;
};

export type ListOrgUnitsOptions<I extends readonly OrgUnitInclude[]> =
  PageListOptions<I, OrgUnitSort, OrgUnitFilter>;

const orgUnits = pageResource<
  OrgUnit,
  OrgUnitInclude,
  OrgUnitSort,
  OrgUnitFilter
>({
  resource: 'org-units',
  show: '/org-units/{slug}',
  draft: '/org-unit-drafts/{id}',
  list: '/org-units',
});

/**
 * Gets one published org unit by slug, with the requested relations.
 * Returns `null` when the org unit doesn't exist or isn't published.
 *
 * Org units with `showPage: false` are still returned. The site decides
 * whether they get a page.
 */
export const getOrgUnit = orgUnits.get;
/** Gets an org unit draft through a signed preview link. See `pageResource`. */
export const getOrgUnitDraft = orgUnits.getDraft;
/** Gets one page of published org units. */
export const listOrgUnits = orgUnits.list;
/** Gets every published org unit, walking all pages. */
export const listAllOrgUnits = orgUnits.listAll;
