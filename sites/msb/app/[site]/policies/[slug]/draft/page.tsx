import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { getPolicyDraft } from '@msb/cms-sdk';
import { POLICY_INCLUDES } from '../policyIncludes';
import { PolicyView } from '../PolicyView';

export const metadata = draftPreviewMetadata('Policy');

export default async function PolicyPageDraft(
  props: PageProps<'/[site]/policies/[slug]/draft'>,
) {
  const { slug } = await props.params;

  return (
    <DraftPreview
      livePath={`/policies/${encodeURIComponent(slug)}`}
      searchParams={await props.searchParams}
      load={(link) => getPolicyDraft(link, { include: POLICY_INCLUDES })}
    >
      {(result) => <PolicyView result={result} />}
    </DraftPreview>
  );
}
