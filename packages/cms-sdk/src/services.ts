import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Service } from './types';

/** Relations that can be requested with `include`. */
export type ServiceInclude = NonNullable<
  CmsQuery<'/services/{slug}'>['include']
>[number];

export type ServiceSort = NonNullable<CmsQuery<'/services'>['sort']>;

export type ServiceWith<I extends ServiceInclude> = WithIncludes<Service, I>;

export type ServiceDetail<I extends ServiceInclude> = PageDetail<
  ServiceWith<I>
>;

export type ServiceFilter = {
  slug?: string[];
  /** Tag ids. Matches services with any of them. */
  tags?: string[];
  /** Topic slugs. Matches services in any of them. */
  topics?: string[];
};

export type ListServicesOptions<I extends readonly ServiceInclude[]> =
  PageListOptions<I, ServiceSort, ServiceFilter>;

const services = pageResource<
  Service,
  ServiceInclude,
  ServiceSort,
  ServiceFilter
>({
  resource: 'services',
  show: '/services/{slug}',
  draft: '/service-drafts/{id}',
  list: '/services',
});

/**
 * Gets one published service by slug, with the requested relations.
 * Returns `null` when the service doesn't exist or isn't published.
 */
export const getService = services.get;
/** Gets a service draft through a signed preview link. See `pageResource`. */
export const getServiceDraft = services.getDraft;
/** Gets one page of published services. */
export const listServices = services.list;
/** Gets every published service, walking all pages. */
export const listAllServices = services.listAll;
