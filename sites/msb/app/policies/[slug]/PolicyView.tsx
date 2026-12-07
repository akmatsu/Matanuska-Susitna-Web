import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import type { PolicyPageResult } from './policyIncludes';

/**
 * Renders a policy from the Laravel CMS. The live page and the draft
 * preview both use it, so a preview looks exactly like the published page.
 */
export function PolicyView({ result }: { result: PolicyPageResult }) {
  const { data: policy, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={toCommonContentPageData(policy, {
        pageType: 'Policy',
        typeLabel: 'Policy',
      })}
      body={
        hasRichContent(policy.content) ? (
          <RichContent
            doc={policy.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={policy.actions} />}
      hasInternalActions={hasInternalActions(policy.actions)}
    />
  );
}
