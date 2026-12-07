import { cmsPost, type CmsPostBody } from './core/client';

export type PageView = CmsPostBody<'/page-views'>;

/** The page types the CMS counts views for: Keystone's list names. */
export type PageViewType = PageView['pageType'];

/**
 * Adds one view to a page's count for today. The CMS doesn't check that the
 * page exists. Throws a `CmsApiError` with status 422 for a bad type or id.
 */
export async function recordPageView(view: PageView): Promise<void> {
  await cmsPost('/page-views', view);
}

/**
 * The Keystone list names the CMS accepts as `pageType`. The CMS also
 * accepts them with a lowercase first letter, but the site only sends these.
 */
export const PAGE_VIEW_TYPES = [
  'AssemblyDistrict',
  'Board',
  'BoardPage',
  'Community',
  'Election',
  'ElectionsPage',
  'Event',
  'Facility',
  'HomePage',
  'OrgUnit',
  'Park',
  'Plan',
  'Policy',
  'Post',
  'PublicNotice',
  'Service',
  'Topic',
  'Trail',
] as const satisfies readonly PageViewType[];

/** The ids the CMS accepts: up to 64 letters, digits, `_` or `-`. */
const PAGE_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

/** True when the CMS would accept this page view. */
export function isValidPageView(value: unknown): value is PageView {
  const { pageType, pageId } = (value ?? {}) as Record<string, unknown>;
  return (
    (PAGE_VIEW_TYPES as readonly unknown[]).includes(pageType) &&
    typeof pageId === 'string' &&
    PAGE_ID_PATTERN.test(pageId)
  );
}
