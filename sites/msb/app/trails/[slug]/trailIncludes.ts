import type { TrailDetail, TrailInclude } from '@msb/cms-sdk';

/** Every relation the trail page shows. The draft preview uses the same list. */
export const TRAIL_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'publicNotices',
  'park',
  'address',
  'topics',
  'services',
  'orgUnits',
  'communities',
  'assemblyDistricts',
  'plans',
] as const satisfies readonly TrailInclude[];

export type TrailPageResult = TrailDetail<(typeof TRAIL_INCLUDES)[number]>;
