import { type CardProps } from '@matsugov/ui';
import type { EventSummary } from '@msb/cms-sdk';
import { EventCard } from './EventCard';

export type EventInfoData = Pick<
  EventSummary,
  'title' | 'description' | 'startDate'
>;

export function EventInfoView({
  event,
  ...props
}: { event: EventInfoData } & Omit<CardProps, 'children'>) {
  return (
    <EventCard
      eventTitle={event.title}
      location={event.description}
      date={event.startDate}
      {...props}
    />
  );
}
