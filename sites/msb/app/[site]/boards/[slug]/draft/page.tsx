import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getBoardDraft } from '@msb/cms-sdk';
import { BOARD_INCLUDES } from '../boardIncludes';
import { BoardView } from '../BoardView';

export const metadata = draftPreviewMetadata('Board');

export default async function BoardPageDraft(
  props: PageProps<'/[site]/boards/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/boards/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) => getBoardDraft(link, { include: BOARD_INCLUDES })}
    >
      {(result) => <BoardView result={result} />}
    </DraftPreview>
  );
}
