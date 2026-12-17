'use client';
import { LinkButton } from '@/components/static/LinkButton';
import { Card, CardHeader, CardTitle } from '@matsugov/ui/Card';
import { BoardsListFilter } from './BoardListFilter';
import { BoardListTable, type BoardRow } from './BoardListTable';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

export function BoardsListClient({ boards }: { boards: BoardRow[] }) {
  const searchParams = useSearchParams();

  const [type, setType] = useState<string>(searchParams.get('type') || 'board');
  const [search, setSearch] = useState<string | undefined>();

  return (
    <Card>
      <CardHeader className="flex flex-wrap items-center justify-between gap-2">
        <CardTitle id="boards-and-commissions">Boards & Commissions</CardTitle>
        <LinkButton href="/boards/public-meetings-calendar">
          View the Public Meetings Calendar
        </LinkButton>
      </CardHeader>

      <BoardsListFilter
        onTypeChange={setType}
        onSearch={setSearch}
        currentType={type}
        types={[
          { label: 'Board', value: 'board' },
          { label: 'Community Council', value: 'community_council' },
          { label: 'FSA Board', value: 'fsa_board' },
          { label: 'RSA Board', value: 'rsa_board' },
          { label: 'SSA Board', value: 'ssa_board' },
        ]}
      />
      <BoardListTable boards={boards} type={type} search={search} />
    </Card>
  );
}
