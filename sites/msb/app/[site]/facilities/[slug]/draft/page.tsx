import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getFacilityDraft } from '@msb/cms-sdk';
import { FACILITY_INCLUDES } from '../facilityIncludes';
import { FacilityView } from '../FacilityView';

export const metadata = draftPreviewMetadata('Facility');

export default async function FacilityPageDraft(
  props: PageProps<'/[site]/facilities/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/facilities/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) => getFacilityDraft(link, { include: FACILITY_INCLUDES })}
    >
      {(result) => <FacilityView result={result} />}
    </DraftPreview>
  );
}
