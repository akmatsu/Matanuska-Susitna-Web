import type {
  AssemblyDistrictDetail,
  AssemblyDistrictInclude,
} from '@msb/cms-sdk';

/** Every relation the assembly district page shows. The draft preview uses the same list. */
export const ASSEMBLY_DISTRICT_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'publicNotices',
  'photo',
  'address',
  'boards',
  'facilities',
  'parks',
  'trails',
  'communities',
  'topics',
  'services',
  'orgUnits',
  'plans',
] as const satisfies readonly AssemblyDistrictInclude[];

export type AssemblyDistrictPageResult = AssemblyDistrictDetail<
  (typeof ASSEMBLY_DISTRICT_INCLUDES)[number]
>;
