import type { CommunityDetail, CommunityInclude } from '@msb/cms-sdk';

/** Every relation the community page shows. The draft preview uses the same list. */
export const COMMUNITY_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'publicNotices',
  'boards',
  'facilities',
  'parks',
  'trails',
  'topics',
  'services',
  'orgUnits',
  'assemblyDistricts',
  'plans',
] as const satisfies readonly CommunityInclude[];

export type CommunityPageResult = CommunityDetail<
  (typeof COMMUNITY_INCLUDES)[number]
>;
