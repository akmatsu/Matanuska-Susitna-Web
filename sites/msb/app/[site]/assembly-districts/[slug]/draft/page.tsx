import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getAssemblyDistrictDraft } from '@msb/cms-sdk';
import { ASSEMBLY_DISTRICT_INCLUDES } from '../assemblyDistrictIncludes';
import { AssemblyDistrictView } from '../AssemblyDistrictView';

export const metadata = draftPreviewMetadata('Assembly District');

export default async function DistrictPageDraft(
  props: PageProps<'/[site]/assembly-districts/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/assembly-districts/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) =>
        getAssemblyDistrictDraft(link, { include: ASSEMBLY_DISTRICT_INCLUDES })
      }
    >
      {(result) => <AssemblyDistrictView result={result} />}
    </DraftPreview>
  );
}
