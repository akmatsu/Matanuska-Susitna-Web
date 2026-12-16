import { describe, expect, it } from 'vitest';
import { filterBoards, type BoardRow } from './boardRows';

function board(title: string, boardType: BoardRow['boardType']): BoardRow {
  return {
    id: title,
    title,
    slug: title,
    boardType,
    hasDirectoryPage: false,
    directory: null,
  };
}

const boards = [
  board('Planning Commission', 'board'),
  board('Big Lake Community Council', 'community_council'),
  board('Parks Advisory Board', 'board'),
];

describe('filterBoards', () => {
  it('keeps boards of the chosen type', () => {
    expect(filterBoards(boards, 'board').map((b) => b.title)).toEqual([
      'Planning Commission',
      'Parks Advisory Board',
    ]);
  });

  it('matches part of the title, ignoring case', () => {
    expect(filterBoards(boards, 'board', '  PARKS ').map((b) => b.id)).toEqual([
      'Parks Advisory Board',
    ]);
  });

  it('keeps everything without a type or search', () => {
    expect(filterBoards(boards)).toHaveLength(3);
  });
});
