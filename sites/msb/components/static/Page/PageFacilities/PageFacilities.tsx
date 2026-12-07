import { PageSection } from '../PageSection';
import { FacilityCard, type FacilityCardData } from './PageFacilityCard';

export type FacilityListData = FacilityCardData & { id: string };

export function PageFacilitiesView({
  title = 'Facilities',
  facilities,
}: {
  title?: string;
  facilities?: FacilityListData[] | null;
}) {
  if (!facilities?.length) return null;

  return (
    <PageSection title={title}>
      <ul className="flex flex-col gap-4">
        {facilities.map((facility) => (
          <FacilityCard key={facility.id} facility={facility} />
        ))}
      </ul>
    </PageSection>
  );
}
