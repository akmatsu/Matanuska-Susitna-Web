import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Plan } from './types';

/** Relations that can be requested with `include`. */
export type PlanInclude = NonNullable<
  CmsQuery<'/plans/{slug}'>['include']
>[number];

export type PlanSort = NonNullable<CmsQuery<'/plans'>['sort']>;

export type PlanWith<I extends PlanInclude> = WithIncludes<Plan, I>;

export type PlanDetail<I extends PlanInclude> = PageDetail<PlanWith<I>>;

export type PlanFilter = {
  slug?: string[];
  /** Tag ids. Matches plans with any of them. */
  tags?: string[];
  planType?: Plan['planType'][];
};

export type ListPlansOptions<I extends readonly PlanInclude[]> =
  PageListOptions<I, PlanSort, PlanFilter>;

const resource = pageResource<Plan, PlanInclude, PlanSort, PlanFilter>({
  resource: 'plans',
  show: '/plans/{slug}',
  draft: '/plan-drafts/{id}',
  list: '/plans',
});

/**
 * Gets one published plan by slug, with the requested relations.
 * Returns `null` when the plan doesn't exist or isn't published.
 */
export const getPlan = resource.get;
/** Gets a plan draft through a signed preview link. See `pageResource`. */
export const getPlanDraft = resource.getDraft;
/** Gets one page of published plans. */
export const listPlans = resource.list;
/** Gets every published plan, walking all pages. */
export const listAllPlans = resource.listAll;
