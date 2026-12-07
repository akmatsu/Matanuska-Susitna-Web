import { Card, CardBody } from '@matsugov/ui/Card';
import { PageSection } from './PageSection';
import { HourCard, type HourData } from './HourCard';

export function PageHours(props: { hours?: HourData[] | null }) {
  if (!props.hours?.length) return null;

  return (
    <PageSection title="Hours">
      <div className="flex flex-col gap-4">
        <Card>
          <CardBody>
            <div className="flex flex-col gap-2">
              {props.hours.map((hour) => (
                <HourCard hour={hour} key={hour.id} />
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </PageSection>
  );
}
