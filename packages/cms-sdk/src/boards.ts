import type { CmsQuery } from './core/client';
import type { WithIncludes } from './core/includes';
import {
  pageResource,
  type PageDetail,
  type PageListOptions,
} from './core/pageResource';
import type { Board } from './types';

/** Relations that can be requested with `include`. */
export type BoardInclude = NonNullable<
  CmsQuery<'/boards/{slug}'>['include']
>[number];

export type BoardSort = NonNullable<CmsQuery<'/boards'>['sort']>;

export type BoardWith<I extends BoardInclude> = WithIncludes<Board, I>;

export type BoardDetail<I extends BoardInclude> = PageDetail<BoardWith<I>>;

export type BoardFilter = {
  slug?: string[];
  /** Tag ids. Matches boards with any of them. */
  tags?: string[];
  boardType?: Board['boardType'][];
  /** `true` leaves out inactive boards. */
  isActive?: boolean;
  /** Matches boards whose title contains this, ignoring case. */
  title?: string;
};

export type ListBoardsOptions<I extends readonly BoardInclude[]> =
  PageListOptions<I, BoardSort, BoardFilter>;

const resource = pageResource<Board, BoardInclude, BoardSort, BoardFilter>({
  resource: 'boards',
  show: '/boards/{slug}',
  draft: '/board-drafts/{id}',
  list: '/boards',
});

/**
 * Gets one published board by slug, with the requested relations.
 * Returns `null` when the board doesn't exist or isn't published.
 */
export const getBoard = resource.get;
/** Gets a board draft through a signed preview link. See `pageResource`. */
export const getBoardDraft = resource.getDraft;
/** Gets one page of published boards. */
export const listBoards = resource.list;
/** Gets every published board, walking all pages. */
export const listAllBoards = resource.listAll;
