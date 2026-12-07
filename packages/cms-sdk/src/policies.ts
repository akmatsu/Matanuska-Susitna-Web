import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Policy } from './types';

/** Relations that can be requested with `include`. */
export type PolicyInclude = NonNullable<
  CmsQuery<'/policies/{slug}'>['include']
>[number];

export type PolicySort = NonNullable<CmsQuery<'/policies'>['sort']>;

export type PolicyWith<I extends PolicyInclude> = WithIncludes<Policy, I>;

export type PolicyDetail<I extends PolicyInclude> = PageDetail<PolicyWith<I>>;

export type PolicyFilter = {
  slug?: string[];
  /** Tag ids. Matches policies with any of them. */
  tags?: string[];
};

export type ListPoliciesOptions<I extends readonly PolicyInclude[]> =
  PageListOptions<I, PolicySort, PolicyFilter>;

const resource = pageResource<Policy, PolicyInclude, PolicySort, PolicyFilter>({
  resource: 'policies',
  show: '/policies/{slug}',
  draft: '/policy-drafts/{id}',
  list: '/policies',
});

/**
 * Gets one published policy by slug, with the requested relations.
 * Returns `null` when the policy doesn't exist or isn't published.
 */
export const getPolicy = resource.get;
/** Gets a policy draft through a signed preview link. See `pageResource`. */
export const getPolicyDraft = resource.getDraft;
/** Gets one page of published policies. */
export const listPolicies = resource.list;
/** Gets every published policy, walking all pages. */
export const listAllPolicies = resource.listAll;
