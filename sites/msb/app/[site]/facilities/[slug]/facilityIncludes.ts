import type { FacilityDetail, FacilityInclude } from '@msb/cms-sdk';

/** Every relation the facility page shows. The draft preview uses the same list. */
export const FACILITY_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'publicNotices',
  'park',
  'address',
  'hours',
  'topics',
  'services',
  'orgUnits',
  'communities',
  'assemblyDistricts',
  'plans',
] as const satisfies readonly FacilityInclude[];

export type FacilityPageResult = FacilityDetail<
  (typeof FACILITY_INCLUDES)[number]
>;
