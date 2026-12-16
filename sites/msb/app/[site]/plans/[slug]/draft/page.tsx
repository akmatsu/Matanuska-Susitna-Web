import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getPlanDraft } from '@msb/cms-sdk';
import { PLAN_INCLUDES } from '../planIncludes';
import { PlanView } from '../PlanView';

export const metadata = draftPreviewMetadata('Plan');

export default async function PlanPageDraft(
  props: PageProps<'/[site]/plans/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/plans/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) => getPlanDraft(link, { include: PLAN_INCLUDES })}
    >
      {(result) => <PlanView result={result} />}
    </DraftPreview>
  );
}
