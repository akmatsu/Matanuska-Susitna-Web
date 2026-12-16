import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getCommunityDraft } from '@msb/cms-sdk';
import { COMMUNITY_INCLUDES } from '../communityIncludes';
import { CommunityView } from '../CommunityView';

export const metadata = draftPreviewMetadata('Community');

export default async function CommunityPageDraft(
  props: PageProps<'/[site]/communities/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/communities/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) => getCommunityDraft(link, { include: COMMUNITY_INCLUDES })}
    >
      {(result) => <CommunityView result={result} />}
    </DraftPreview>
  );
}
