import type { BoardDetail, BoardInclude } from '@msb/cms-sdk';

/** Every relation the board page shows. The draft preview uses the same list. */
export const BOARD_INCLUDES = [
  'actions',
  'contacts',
  'documents',
  'upcomingEvents',
  'publicNotices',
  'directory',
  'agendasLink',
  'resolutionsLink',
  'publicOpinionLink',
  'communities',
  'assemblyDistricts',
  'topics',
  'services',
  'orgUnits',
  'plans',
] as const satisfies readonly BoardInclude[];

export type BoardPageResult = BoardDetail<(typeof BOARD_INCLUDES)[number]>;
