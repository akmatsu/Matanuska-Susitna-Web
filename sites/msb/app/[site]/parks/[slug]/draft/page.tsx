import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getParkDraft } from '@msb/cms-sdk';
import { PARK_INCLUDES } from '../parkIncludes';
import { ParkView } from '../ParkView';

export const metadata = draftPreviewMetadata('Park');

export default async function ParkPageDraft(
  props: PageProps<'/[site]/parks/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/parks/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) => getParkDraft(link, { include: PARK_INCLUDES })}
    >
      {(result) => <ParkView result={result} />}
    </DraftPreview>
  );
}
