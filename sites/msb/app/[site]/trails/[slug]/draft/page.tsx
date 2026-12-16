import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getTrailDraft } from '@msb/cms-sdk';
import { TRAIL_INCLUDES } from '../trailIncludes';
import { TrailView } from '../TrailView';

export const metadata = draftPreviewMetadata('Trail');

export default async function TrailPageDraft(
  props: PageProps<'/[site]/trails/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/trails/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) => getTrailDraft(link, { include: TRAIL_INCLUDES })}
    >
      {(result) => <TrailView result={result} />}
    </DraftPreview>
  );
}
