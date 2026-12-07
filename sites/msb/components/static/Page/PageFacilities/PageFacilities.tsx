import { FragmentType, getFragmentData, gql } from '@msb/js-sdk/gql';
import { PageSection } from '../PageSection';
import { FacilityCard, type FacilityCardData } from './PageFacilityCard';

const facilitiesListFragment = gql(`
  fragment FacilitiesList on Facility {
    id
    title
    slug
    description
  }
`);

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

/** For Keystone GraphQL pages. Maps the `FacilitiesList` fragment to the view. */
export function PageFacilities(props: {
  title?: string;
  facilities?: FragmentType<typeof facilitiesListFragment>[] | null;
}) {
  const facilities = getFragmentData(facilitiesListFragment, props.facilities);
  return <PageFacilitiesView title={props.title} facilities={facilities} />;
}
