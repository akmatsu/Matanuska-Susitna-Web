import type { DocumentLinkData } from '@/components/static/DocumentLink';
import type { Board } from '@msb/cms-sdk';

/** What the boards table shows for one board. */
export type BoardRow = {
  id: string;
  title: string;
  slug: string;
  boardType: Board['boardType'];
  /** True when the CMS has directory rows, so `/boards/<slug>/directory` has content. */
  hasDirectoryPage: boolean;
  directory: DocumentLinkData | null;
};

/** Boards of one type whose title contains the search, ignoring case. */
export function filterBoards(
  boards: BoardRow[],
  type?: string,
  search?: string,
) {
  const term = search?.trim().toLocaleLowerCase();
  return boards.filter(
    (board) =>
      (!type || board.boardType === type) &&
      (!term || board.title.toLocaleLowerCase().includes(term)),
  );
}
