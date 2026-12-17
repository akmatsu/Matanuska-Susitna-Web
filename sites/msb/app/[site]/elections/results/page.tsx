import { PageContainer } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { listAllElections } from '@msb/cms-sdk';
import { ElectionResultsList } from '../components/ElectionResultsList';
import { ElectionSearch } from './components/ElectionSearch';

export default async function ResultsPage(
  props: PageProps<'/[site]/elections/results'>,
) {
  const { site } = await props.params;
  const { q } = await props.searchParams;
  const search = (Array.isArray(q) ? q[0] : q)?.trim() || undefined;

  // Every election with published results that matches the search.
  const elections = await listAllElections({
    site,
    filter: { hasResult: true, search },
    sort: '-electionDate',
    include: ['result'],
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });

  return (
    <PageContainer size="md">
      <ProseWrapper>
        <h1>Elections Results</h1>
      </ProseWrapper>
      <ElectionSearch defaultValue={search} />
      <ElectionResultsList elections={elections} />
    </PageContainer>
  );
}
