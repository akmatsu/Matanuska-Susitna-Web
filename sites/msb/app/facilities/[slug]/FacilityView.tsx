import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageAddressView } from '@/components/static/Page/PageAddress';
import { PageHours } from '@/components/static/Page/PageHours';
import { PageListItemsView } from '@/components/static/Page/PageListItems';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import type { FacilityPageResult } from './facilityIncludes';

/**
 * Renders a facility from the Laravel CMS. The live page and the draft
 * preview both use it, so a preview looks exactly like the published page.
 */
export function FacilityView({ result }: { result: FacilityPageResult }) {
  const { data: facility, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={toCommonContentPageData(facility, {
        pageType: 'Facility',
        typeLabel: 'Facility',
      })}
      body={
        hasRichContent(facility.content) ? (
          <RichContent
            doc={facility.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={facility.actions} />}
      hasInternalActions={hasInternalActions(facility.actions)}
      rightSide={
        <>
          <PageAddressView address={facility.address} />
          <PageHours hours={facility.hours} />
          {facility.park && (
            <PageListItemsView items={[facility.park]} title="Parks" />
          )}
        </>
      }
    />
  );
}
