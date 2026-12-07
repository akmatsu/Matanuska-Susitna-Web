import { PageSection } from './PageSection';
import type { Board } from '@msb/cms-sdk';
import { MeetingCard } from '../MeetingCard';
import { searchCalendarEvents } from '@/utils/calendarHelpers';

function getCalendarId(type: string, title: string): string {
  switch (type) {
    case 'board':
      return title.toLocaleLowerCase() === 'assembly' ||
        title.toLocaleLowerCase() === 'the assembly'
        ? process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_ASSEMBLY_ID || ''
        : process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_MAIN_ID || '';
    case 'ssa_board':
      return process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_SERVICE_ID || '';
    case 'fsa_board':
      return process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_SERVICE_ID || '';
    case 'rsa_board':
      return process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_SERVICE_ID || '';
    case 'other':
      return process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_MAIN_ID || '';
    case 'community_council':
      return process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_COMMUNITY_ID || '';
    default:
      return '';
  }
}

export async function BoardMeetings(props: {
  board?: Pick<Board, 'title' | 'boardType' | 'calendarQueryString'> | null;
}) {
  const { board } = props;
  if (!board?.boardType || !board.title) return null;
  const calendarId = getCalendarId(board.boardType, board.title);

  const { items } = await searchCalendarEvents({
    calendarIds: [calendarId],
    query: board.calendarQueryString || board.title,
  });

  if (!items || items.length === 0) return null;

  return (
    <PageSection title="Upcoming Meetings">
      <ul className="grid grid-cols-1 gap-4">
        {items?.map((event) => (
          <MeetingCard
            key={event.id}
            meeting={event}
            containerClassName="h-full"
          />
        ))}
      </ul>
    </PageSection>
  );
}
