import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { PublicNotice } from './types';

/** Relations that can be requested with `include`. */
export type PublicNoticeInclude = NonNullable<
  CmsQuery<'/public-notices/{slug}'>['include']
>[number];

export type PublicNoticeSort = NonNullable<CmsQuery<'/public-notices'>['sort']>;

export type PublicNoticeWith<I extends PublicNoticeInclude> = WithIncludes<
  PublicNotice,
  I
>;

export type PublicNoticeDetail<I extends PublicNoticeInclude> = PageDetail<
  PublicNoticeWith<I>
>;

export type PublicNoticeFilter = {
  slug?: string[];
  /** Tag ids. Matches public notices with any of them. */
  tags?: string[];
  /** GovDelivery topic codes, or `none` for notices without one. */
  noticeType?: string[];
};

export type ListPublicNoticesOptions<I extends readonly PublicNoticeInclude[]> =
  PageListOptions<I, PublicNoticeSort, PublicNoticeFilter>;

const resource = pageResource<
  PublicNotice,
  PublicNoticeInclude,
  PublicNoticeSort,
  PublicNoticeFilter
>({
  resource: 'public-notices',
  show: '/public-notices/{slug}',
  draft: '/public-notice-drafts/{id}',
  list: '/public-notices',
});

/**
 * Gets one published public notice by slug, with the requested relations.
 * Returns `null` when the public notice doesn't exist or isn't published.
 */
export const getPublicNotice = resource.get;
/** Gets a public notice draft through a signed preview link. See `pageResource`. */
export const getPublicNoticeDraft = resource.getDraft;
/** Gets one page of published public notices. */
export const listPublicNotices = resource.list;
/** Gets every published public notice, walking all pages. */
export const listAllPublicNotices = resource.listAll;
