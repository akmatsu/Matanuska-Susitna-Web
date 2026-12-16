import type { PlanDetail, PlanInclude } from '@msb/cms-sdk';

/** Every relation the plan page shows. The draft preview uses the same list. */
export const PLAN_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'publicNotices',
  'effort',
  'currentDocument',
  'draftDocument',
  'pastDocuments',
  'parent',
  'components',
  'boards',
  'facilities',
  'parks',
  'trails',
  'communities',
  'assemblyDistricts',
  'topics',
  'services',
  'orgUnits',
  'relatedPlans',
] as const satisfies readonly PlanInclude[];

export type PlanPageResult = PlanDetail<(typeof PLAN_INCLUDES)[number]>;
