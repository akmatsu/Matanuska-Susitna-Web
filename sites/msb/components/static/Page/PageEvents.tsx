import { PageSection } from './PageSection';
import { EventInfoView, type EventInfoData } from './EventInfo';

export type PageEventData = EventInfoData & { id: string };

export function PageEventsView(props: { events?: PageEventData[] | null }) {
  const { events } = props;
  if (!events?.length) return null;

  return (
    <PageSection title="Upcoming Events">
      <ul>
        {events.map((event) => (
          <EventInfoView key={event.id} event={event} />
        ))}
      </ul>
    </PageSection>
  );
}
