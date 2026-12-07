import type { PublicNoticeDetail, PublicNoticeInclude } from '@msb/cms-sdk';

/** Every relation the public notice page shows. The draft preview uses the same list. */
export const PUBLIC_NOTICE_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'parks',
  'facilities',
  'trails',
  'boards',
  'communities',
  'assemblyDistricts',
  'topics',
  'services',
  'orgUnits',
  'plans',
  'relatedPublicNotices',
] as const satisfies readonly PublicNoticeInclude[];

export type PublicNoticePageResult = PublicNoticeDetail<
  (typeof PUBLIC_NOTICE_INCLUDES)[number]
>;
