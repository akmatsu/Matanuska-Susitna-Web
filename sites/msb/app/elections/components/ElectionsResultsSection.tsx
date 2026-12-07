import { DocumentLinkButtonView } from '@/components/static/DocumentLink';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { ElectionResultsList } from './ElectionResultsList';
import { LinkButton } from '@/components/static/LinkButton';
import { DateTime } from '@/components/client/DateTime';
import { PageSection } from '@/components/static/Page';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { listElections } from '@msb/cms-sdk';
import type { CurrentElection } from '../electionIncludes';

export async function ElectionResultsSection(props: {
  election?: CurrentElection | null;
}) {
  const data = props.election;
  if (!data) return null;

  // The five most recent elections with published results.
  const recent = await listElections({
    filter: { hasResult: true },
    sort: '-electionDate',
    perPage: 5,
    include: ['result'],
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });

  return (
    <PageSection title="Election Results" headerSize="lg">
      <ProseWrapper>
        {data.result?.document ? (
          <>
            <p>
              The {data.result.isOfficial ? 'official' : 'unofficial'} results
              of {data.result.document.title} are now available.
            </p>
            <DocumentLinkButtonView
              document={data.result.document}
              className="not-prose"
              color="primary"
            />
          </>
        ) : (
          <p>
            The results of {data.title} will be posted after the elections takes
            place on{' '}
            <span className="font-semibold">
              <DateTime date={data.electionDate} formatStr="PPP" />
            </span>
            .
          </p>
        )}
      </ProseWrapper>
      <ElectionResultsList elections={recent.data} />
      <div className="mt-4 flex justify-center">
        <LinkButton href="/elections/results" color="primary">
          View All Results
        </LinkButton>
      </div>
    </PageSection>
  );
}
