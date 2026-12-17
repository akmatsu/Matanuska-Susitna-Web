import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getPublicNoticeDraft } from '@msb/cms-sdk';
import { PUBLIC_NOTICE_INCLUDES } from '../publicNoticeIncludes';
import { PublicNoticeView } from '../PublicNoticeView';

export const metadata = draftPreviewMetadata('Public Notice');

export default async function PublicNoticePageDraft(
  props: PageProps<'/[site]/public-notices/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/public-notices/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) =>
        getPublicNoticeDraft(link, { include: PUBLIC_NOTICE_INCLUDES })
      }
    >
      {(result) => <PublicNoticeView result={result} />}
    </DraftPreview>
  );
}
