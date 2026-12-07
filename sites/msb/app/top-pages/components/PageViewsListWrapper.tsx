'use client';
import { Button, Table, Td, Th, THead, Tr } from '@matsugov/ui';
import { Link } from '@/components/static/Link';
import { useState } from 'react';

/** One page in the table. `rank` is its place by view count. */
export type PageViewRow = {
  key: string;
  title: string;
  href: string;
  rank: number;
};

export function PageViewsListWrapper({
  defaultSortBy = 'popularity',
  ...props
}: {
  title?: string;
  rows: PageViewRow[];
  defaultSortBy?: 'popularity' | 'alphabetical';
}) {
  const [sortBy, setSortBy] = useState<'popularity' | 'alphabetical'>(
    defaultSortBy,
  );

  const rows =
    sortBy === 'alphabetical'
      ? [...props.rows].sort((a, b) => a.title.localeCompare(b.title))
      : props.rows;

  return (
    <div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-2">
        <h2 className="mt-0 mb-0 text-2xl font-bold whitespace-nowrap">
          {props.title}
        </h2>
        <div className="flex">
          <Button
            size="md"
            outlined
            color="primary"
            rounded="left"
            active={sortBy === 'alphabetical'}
            onClick={() => setSortBy('alphabetical')}
          >
            Alphabetical
          </Button>
          <Button
            size="md"
            outlined
            color="primary"
            rounded="right"
            active={sortBy === 'popularity'}
            onClick={() => setSortBy('popularity')}
          >
            Popularity
          </Button>
        </div>
      </div>
      <Table>
        <THead>
          <Tr>
            <Th>Page Name</Th>
            <Th>Popularity Rank</Th>
          </Tr>
        </THead>
        <tbody>
          {rows.map((page) => (
            <Tr key={page.key}>
              <Td>
                <Link href={page.href}>{page.title}</Link>
              </Td>
              <Td>{page.rank}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
