import type { ParkDetail, ParkInclude } from '@msb/cms-sdk';

/** Every relation the park page shows. The draft preview uses the same list. */
export const PARK_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'publicNotices',
  'address',
  'hours',
  'trails',
  'facilities',
  'topics',
  'services',
  'orgUnits',
  'communities',
  'assemblyDistricts',
  'plans',
] as const satisfies readonly ParkInclude[];

export type ParkPageResult = ParkDetail<(typeof PARK_INCLUDES)[number]>;
