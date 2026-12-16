import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import { LinkButton } from '@/components/static/LinkButton';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageAddressView } from '@/components/static/Page/PageAddress';
import { PageListItemsView } from '@/components/static/Page/PageListItems';
import { PageTrailInfo } from '@/components/static/Page/PageTrailInfo';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import v from 'voca';
import type { TrailPageResult } from './trailIncludes';

/** "MAT-SU SKI CLUB" becomes "Mat-Su Ski Club". */
function formatMaintainer(maintainer: string) {
  return maintainer
    .toLocaleLowerCase()
    .split(/[\s_]+/)
    .map((part) => v.capitalize(part))
    .join(' ')
    .split('-')
    .map((part) => v.capitalize(part))
    .join('-');
}

/**
 * Renders a trail from the Laravel CMS. The live page and the draft preview
 * both use it, so a preview looks exactly like the published page.
 */
export function TrailView({ result }: { result: TrailPageResult }) {
  const { data: trail, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={toCommonContentPageData(trail, {
        pageType: 'Trail',
        typeLabel: 'Trail',
      })}
      body={
        hasRichContent(trail.content) ? (
          <RichContent
            doc={trail.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={trail.actions} />}
      hasInternalActions={hasInternalActions(trail.actions)}
      pageBodyProps={{
        actionSlot: trail.maintainer && (
          <LinkButton
            href={`/trails/updates?maintainer=${trail.maintainer}`}
            size="md"
            color="primary"
            className="not-prose"
          >
            View trail reports from {formatMaintainer(trail.maintainer)}
          </LinkButton>
        ),
      }}
      rightSide={
        <>
          <PageAddressView address={trail.address} />
          <PageTrailInfo trail={trail} />
          {trail.park && (
            <PageListItemsView items={[trail.park]} title="Park" />
          )}
        </>
      }
    />
  );
}
