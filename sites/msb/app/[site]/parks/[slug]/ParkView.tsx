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
import type { ParkPageResult } from './parkIncludes';

/**
 * Renders a park from the Laravel CMS. The live page and the draft preview
 * both use it, so a preview looks exactly like the published page.
 */
export function ParkView({ result }: { result: ParkPageResult }) {
  const { data: park, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={toCommonContentPageData(park, {
        pageType: 'Park',
        typeLabel: 'Park',
      })}
      body={
        hasRichContent(park.content) ? (
          <RichContent
            doc={park.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={park.actions} />}
      hasInternalActions={hasInternalActions(park.actions)}
      pageContainerProps={{ className: 'relative' }}
      rightSide={
        <>
          <PageAddressView address={park.address} />
          <PageHours hours={park.hours} />
          <PageListItemsView items={park.trails} title="Trails" />
          <PageListItemsView items={park.facilities} title="Facilities" />
        </>
      }
    />
  );
}
