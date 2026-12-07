import { DateTime } from '@/components/client/DateTime';
import { PageSection } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { DataTable } from '@matsugov/ui';
import { format, subDays } from 'date-fns';
import v from 'voca';
import type { CurrentElection, ElectionsPageData } from '../electionIncludes';

export function EarlyVotingLocations(props: {
  page: ElectionsPageData;
  election?: CurrentElection | null;
}) {
  const { page, election: currentElection } = props;
  if (page.hideEarlyVotingLocations || !page.earlyVotingLocations.length)
    return null;

  const votingStart = currentElection?.earlyVotingStartDate;
  // Early voting runs through the day before the election.
  const votingEnd = currentElection?.electionDate
    ? subDays(new Date(currentElection.electionDate), 1)
    : undefined;

  return (
    <PageSection title="Early Voting Locations" headerSize="lg">
      <ProseWrapper>
        <p>
          Early/Absentee In-Person voting will begin on{' '}
          <DateTime date={votingStart} formatStr="PPP" />, and continue through{' '}
          <DateTime date={votingEnd} formatStr="PPP" />, at the following
          locations and times:
        </p>
        <DataTable
          data={page.earlyVotingLocations}
          columns={[
            {
              key: 'title',
              label: 'Location',
              cell: (_, row) => <span className="font-bold">{row.title}</span>,
            },
            {
              key: 'address',
              label: 'Address',
              cell: (_, row) =>
                row.address && (
                  <span>
                    {row.address.lineOne},{' '}
                    {row.address.lineTwo && `${row.address.lineTwo}, `}
                    {row.address.city}, {row.address.state} {row.address.zip}
                  </span>
                ),
            },
            {
              key: 'hours',
              label: 'Hours',
              cell: (_, row) =>
                row.hours?.length ? (
                  <>
                    {row.hours.map((hour) => (
                      <div key={hour.id}>
                        <span className="font-semibold">
                          {hour.day === 'weekdays'
                            ? 'Monday - Friday'
                            : v.titleCase(hour.day)}
                          :
                        </span>{' '}
                        <span>
                          <span>{formatTime(hour.open)}</span> -{' '}
                          <span>{formatTime(hour.close)}</span>
                        </span>
                      </div>
                    ))}
                    {row.hours.some((hour) => hour.day === 'weekdays') &&
                      row.hours.every((hour) => hour.day !== 'saturday') && (
                        <div>
                          <span className="font-semibold">Saturday:</span>{' '}
                          Closed
                        </div>
                      )}
                    {row.hours.some((hour) => hour.day === 'weekdays') &&
                      row.hours.every((hour) => hour.day !== 'sunday') && (
                        <div>
                          <span className="font-semibold">Sunday:</span> Closed
                        </div>
                      )}
                  </>
                ) : (
                  <>
                    <span className="font-semibold">
                      {votingStart ? format(votingStart, 'MMM d, yyyy') : ''} -{' '}
                      {votingEnd ? format(votingEnd, 'MMM d, yyyy') : ''}
                    </span>
                    : <span>Normal business hours</span>
                  </>
                ),
            },
          ]}
        />

        <blockquote className="rounded border-l-green-500 bg-green-100 not-italic">
          <h3 className="mt-0">Voting Assistance</h3>
          <p className="before:content-none after:content-none">
            A touch screen voting unit will be available during early/absentee
            voting at the Mat-Su Borough Building and at the Divisions of
            Elections, Mat-Su Regional Office, 15 days prior to the election.
            Touch screen voting is intended for the blind, disabled, and voters
            with reading difficulties. The touch screen units allow disabled
            voters to vote unassisted with magnified, high contrast, and audio
            ballot.
          </p>
        </blockquote>
      </ProseWrapper>
    </PageSection>
  );
}

/** Formats a 24-hour time like "17:00" as "5:00 PM". */
function formatTime(time: string) {
  const [hours, minutes] = time.split(':');
  return format(new Date().setHours(+hours, +minutes), 'h:mm a');
}
