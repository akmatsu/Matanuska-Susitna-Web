import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageListItemsView } from '@/components/static/Page/PageListItems';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import {
  toCommonContentPageData,
  topPublicNotices,
} from '@/utils/cmsPageHelpers';
import type { PublicNoticePageResult } from './publicNoticeIncludes';

/**
 * Renders a public notice from the Laravel CMS. The live page and the draft
 * preview both use it, so a preview looks exactly like the published page.
 */
export function PublicNoticeView({
  result,
}: {
  result: PublicNoticePageResult;
}) {
  const { data: notice, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={{
        ...toCommonContentPageData(notice, {
          pageType: 'PublicNotice',
          typeLabel: 'Public Notice',
        }),
        // Related notices are page summaries, without urgency or dates, so
        // the cards keep the CMS's order.
        publicNotices: topPublicNotices(notice.relatedPublicNotices).map(
          (related) => ({
            ...related,
            heroImage: null,
            urgency: null,
            publishAt: null,
          }),
        ),
      }}
      body={
        hasRichContent(notice.content) ? (
          <RichContent
            doc={notice.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={notice.actions} />}
      hasInternalActions={hasInternalActions(notice.actions)}
      pageContainerProps={{ className: 'relative' }}
      rightSide={
        <>
          <PageListItemsView items={notice.facilities} title="Facilities" />
          <PageListItemsView items={notice.parks} title="Parks" />
          <PageListItemsView items={notice.trails} title="Trails" />
          <PageListItemsView items={notice.boards} title="Boards" />
        </>
      }
    />
  );
}
