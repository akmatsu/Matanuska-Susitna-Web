import type { CmsQuery } from './core/client';
import { singletonResource } from './core/pageResource';
import type { BoardPage } from './types';

/** Relations that can be requested with `include`. */
export type BoardPageInclude = NonNullable<
  CmsQuery<'/board-page'>['include']
>[number];

/** Gets the Boards & Commissions page. */
export const getBoardPage = singletonResource<BoardPage, BoardPageInclude>({
  resource: 'board-page',
  path: '/board-page',
});
