'use client';
import { DocumentLinkView } from '@/components/static/DocumentLink';
import { DataTable } from '@matsugov/ui';
import Link from 'next/link';
import { filterBoards, type BoardRow } from './boardRows';

export type { BoardRow };

export function BoardListTable({
  boards,
  type,
  search,
}: {
  boards: BoardRow[];
  type?: string;
  search?: string;
}) {
  return (
    <DataTable
      columns={[
        {
          key: 'title',
          label: 'Name',
          cell: (value, row) => (
            <Link href={`/boards/${row.slug}`}>{row.title}</Link>
          ),
        },
        {
          key: 'directory',
          label: 'Directory',
          cell: (value, row) =>
            row.hasDirectoryPage ? (
              <Link href={`/boards/${row.slug}/directory`}>View</Link>
            ) : row.directory ? (
              <DocumentLinkView document={row.directory}>View</DocumentLinkView>
            ) : (
              'N/A'
            ),
        },
      ]}
      data={filterBoards(boards, type, search)}
      noDataMessage="No results that match your criteria."
    />
  );
}
