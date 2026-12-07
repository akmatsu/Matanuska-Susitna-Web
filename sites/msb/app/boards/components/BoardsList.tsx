import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { listAllBoards } from '@msb/cms-sdk';
import { BoardsListClient } from './BoardsListClient';
import type { BoardRow } from './boardRows';

/**
 * Loads the active boards on the server and hands the table only what it
 * shows. Directory members (names, phones, addresses) stay on the server.
 */
export async function BoardsList() {
  const boards = await listAllBoards({
    filter: { isActive: true },
    sort: 'title',
    include: ['directory'],
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });

  const rows: BoardRow[] = boards.map((board) => ({
    id: board.id,
    title: board.title,
    slug: board.slug,
    boardType: board.boardType,
    hasDirectoryPage: !!board.directoryMembers?.length,
    directory: board.directory ?? null,
  }));

  return <BoardsListClient boards={rows} />;
}
