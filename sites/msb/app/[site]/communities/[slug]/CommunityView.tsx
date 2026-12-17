import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageFacilitiesView } from '@/components/static/Page/PageFacilities/PageFacilities';
import { PageListItemsView } from '@/components/static/Page/PageListItems';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import type { CommunityPageResult } from './communityIncludes';

/**
 * Renders a community from the Laravel CMS. The live page and the draft
 * preview both use it, so a preview looks exactly like the published page.
 */
export function CommunityView({ result }: { result: CommunityPageResult }) {
  const { data: community, references, documentCollections } = result;
  const hasSideContent =
    !!community.boards.length ||
    !!community.facilities.length ||
    !!community.parks.length ||
    !!community.trails.length;

  return (
    <ContentPageLayout
      page={toCommonContentPageData(community, {
        pageType: 'Community',
        typeLabel: 'Community',
      })}
      body={
        hasRichContent(community.content) ? (
          <RichContent
            doc={community.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={community.actions} />}
      hasInternalActions={hasInternalActions(community.actions)}
      rightSide={
        hasSideContent && (
          <>
            <PageListItemsView items={community.boards} title="Boards" />
            <PageFacilitiesView facilities={community.facilities} />
            <PageListItemsView items={community.parks} title="Parks" />
            <PageListItemsView items={community.trails} title="Trails" />
          </>
        )
      }
    />
  );
}
