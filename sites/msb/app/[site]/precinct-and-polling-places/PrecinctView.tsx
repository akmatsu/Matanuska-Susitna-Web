import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageFacilitiesView } from '@/components/static/Page/PageFacilities/PageFacilities';
import { PageListItemsView } from '@/components/static/Page/PageListItems';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { PollingPlaces } from '@matsugov/ui/PollingPlaces';
import {
  toContentPageData,
  type TopicPageResult,
} from '../[slug]/toContentPageData';

/** The slug of the topic this page shows. */
export const PRECINCT_TOPIC_SLUG = 'precinct-and-polling-places';

/**
 * Like `TopicView`, but facilities show as cards, and the polling place
 * lookup sits under the text.
 */
export function PrecinctView({ result }: { result: TopicPageResult }) {
  const { data: topic, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={toContentPageData(topic)}
      body={
        hasRichContent(topic.content) ? (
          <RichContent
            doc={topic.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={topic.actions} />}
      hasInternalActions={hasInternalActions(topic.actions)}
      rightSide={
        <>
          <PageFacilitiesView facilities={topic.facilities} />
          <PageListItemsView items={topic.trails} title="Trails" />
          <PageListItemsView items={topic.parks} title="Parks" />
        </>
      }
    >
      <PageListItemsView items={topic.boards} title="Boards" />
      <ProseWrapper>
        <PollingPlaces />
      </ProseWrapper>
    </ContentPageLayout>
  );
}
