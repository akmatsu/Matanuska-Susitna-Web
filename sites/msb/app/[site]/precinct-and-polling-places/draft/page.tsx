import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getTopicDraft } from '@msb/cms-sdk';
import { TOPIC_INCLUDES } from '../../[slug]/topicIncludes';
import { PRECINCT_TOPIC_SLUG, PrecinctView } from '../PrecinctView';

export const metadata = draftPreviewMetadata('Topic');

/** Takes precedence over `/[slug]/draft`, so the preview shows this layout. */
export default async function PrecinctDraftPage(
  props: PageProps<'/[site]/precinct-and-polling-places/draft'>,
) {
  return (
    <DraftPreview
      livePath={`/${PRECINCT_TOPIC_SLUG}`}
      searchParams={await props.searchParams}
      load={(link) => getTopicDraft(link, { include: TOPIC_INCLUDES })}
    >
      {(result) => <PrecinctView result={result} />}
    </DraftPreview>
  );
}
