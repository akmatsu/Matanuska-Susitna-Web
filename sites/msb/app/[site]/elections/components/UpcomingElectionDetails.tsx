import { DateTime } from '@/components/client/DateTime';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { PageSection } from '@/components/static/Page';
import type { CurrentElection } from '../electionIncludes';

export function UpcomingElectionDetails(props: {
  election?: CurrentElection | null;
}) {
  const data = props.election;
  if (!data) return null;

  const tableValues = [
    {
      label: 'Election Date',
      value: data.electionDate ? (
        <DateTime date={data.electionDate} formatStr="PPP" />
      ) : (
        'TBD'
      ),
    },
    {
      label: 'Candidate Filing Period',
      value:
        data.candidateFilingStartDate && data.candidateFilingDeadline ? (
          <>
            <DateTime date={data.candidateFilingStartDate} formatStr="PPPp" /> -{' '}
            <DateTime date={data.candidateFilingDeadline} formatStr="PPPp" />
          </>
        ) : (
          'TBD'
        ),
    },
    {
      label: 'Early/Absentee Voting Begins',
      value: data.earlyVotingStartDate ? (
        <DateTime date={data.earlyVotingStartDate} formatStr="PPP" />
      ) : (
        'TBD'
      ),
    },
    {
      label: 'Absentee Application Deadline',
      value: data.absenteeApplicationDeadline ? (
        <DateTime date={data.absenteeApplicationDeadline} formatStr="PPP" />
      ) : (
        'TBD'
      ),
    },
    {
      label: 'Voter Registration Deadline',
      value: data.voterRegistrationDeadline ? (
        <DateTime date={data.voterRegistrationDeadline} formatStr="PPP" />
      ) : (
        'TBD'
      ),
    },
  ];

  return (
    <PageSection title="Upcoming Election Details" headerSize="lg">
      <ProseWrapper>
        <table>
          <tbody>
            {tableValues.map((item, index) => (
              <tr key={index}>
                <td className="bg-msb-base-lightest font-bold">{item.label}</td>
                <td>{item.value ? item.value : 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ProseWrapper>
    </PageSection>
  );
}
