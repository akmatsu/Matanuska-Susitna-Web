import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import { DocumentLinkButtonView } from '@/components/static/DocumentLink';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageListItemView } from '@/components/static/Page/PageListItem';
import { PageListItemsView } from '@/components/static/Page/PageListItems';
import { PageSection } from '@/components/static/Page/PageSection';
import { PagesLinkList } from '@/components/static/Page/PagesLinkList';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import { DropdownButton } from '../../../../../packages/ui/src/components';
import type { PlanPageResult } from './planIncludes';

/**
 * Renders a plan from the Laravel CMS. The live page and the draft preview
 * both use it, so a preview looks exactly like the published page.
 */
export function PlanView({ result }: { result: PlanPageResult }) {
  const { data: plan, references, documentCollections } = result;
  const currentDocumentLabel =
    plan.planType === 'strategic' ? 'Current Plan' : 'Current Adopted Plan';

  return (
    <ContentPageLayout
      page={{
        ...toCommonContentPageData(plan, {
          pageType: 'Plan',
          typeLabel: 'Plan',
        }),
        // The plan's effort website is its main action.
        primaryAction: plan.effort,
        plans: plan.relatedPlans,
      }}
      body={
        hasRichContent(plan.content) ? (
          <RichContent
            doc={plan.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={plan.actions} />}
      hasInternalActions={hasInternalActions(plan.actions)}
      rightSide={
        <>
          {plan.currentDocument?.document && (
            <PageSection title={currentDocumentLabel}>
              <DocumentLinkButtonView
                document={plan.currentDocument.document}
                block
              >
                {plan.currentDocument.label}
              </DocumentLinkButtonView>
            </PageSection>
          )}
          {plan.draftDocument?.document && (
            <PageSection title="Draft Plan">
              <DocumentLinkButtonView
                document={plan.draftDocument.document}
                block
              >
                {plan.draftDocument.label}
              </DocumentLinkButtonView>
            </PageSection>
          )}
          {!!plan.pastDocuments.length && (
            <PageSection title="Past Plans">
              {plan.pastDocuments.length > 2 ? (
                plan.pastDocuments.map((doc) => (
                  <DocumentLinkButtonView
                    key={doc.id}
                    document={doc.document ?? null}
                    block
                  >
                    {doc.label}
                  </DocumentLinkButtonView>
                ))
              ) : (
                <DropdownButton
                  buttonProps={{
                    block: true,
                  }}
                  label="View Past Plans"
                  items={plan.pastDocuments.map((doc) => ({
                    label: doc.label,
                    href: doc.document?.url ?? undefined,
                    value: doc.id,
                  }))}
                />
              )}
            </PageSection>
          )}
          {plan.parent && (
            <PageSection title="Parent Plan">
              <PageListItemView item={plan.parent} />
            </PageSection>
          )}

          <PagesLinkList pages={plan.components} title="Related Plans" />
          <PageListItemsView items={plan.facilities} title="Facilities" />
          <PageListItemsView items={plan.parks} title="Parks" />
          <PageListItemsView items={plan.trails} title="Trails" />
          <PageListItemsView items={plan.boards} title="Boards" />
        </>
      }
    />
  );
}
