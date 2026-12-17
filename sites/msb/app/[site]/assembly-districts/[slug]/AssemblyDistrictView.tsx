import { AssemblyMemberInfo } from '@/components/static/AssemblyDistrictInfo';
import { ContentPageLayout } from '@/components/static/ContentPageLayout';
import {
  hasInternalActions,
  InternalActionsView,
} from '@/components/static/Page/PageActions';
import { PageAddressView } from '@/components/static/Page/PageAddress';
import { PageListItemsView } from '@/components/static/Page/PageListItems';
import { RichContent, hasRichContent } from '@/components/server/RichContent';
import { toCommonContentPageData } from '@/utils/cmsPageHelpers';
import type { AssemblyDistrictPageResult } from './assemblyDistrictIncludes';

/**
 * Renders an assembly district from the Laravel CMS. The live page and the
 * draft preview both use it, so a preview looks exactly like the published
 * page.
 */
export function AssemblyDistrictView({
  result,
}: {
  result: AssemblyDistrictPageResult;
}) {
  const { data: district, references, documentCollections } = result;

  return (
    <ContentPageLayout
      page={toCommonContentPageData(district, {
        pageType: 'AssemblyDistrict',
        typeLabel: 'Assembly District',
      })}
      body={
        hasRichContent(district.content) ? (
          <RichContent
            doc={district.content}
            references={references}
            documentCollections={documentCollections}
          />
        ) : null
      }
      internalActions={<InternalActionsView actions={district.actions} />}
      hasInternalActions={hasInternalActions(district.actions)}
      rightSide={<AssemblyMemberInfo page={district} />}
    >
      <div className="lg:hidden">
        <AssemblyMemberInfo page={district} />
      </div>
      <PageAddressView address={district.address} />
      <PageListItemsView items={district.boards} title="Boards" />
      <PageListItemsView items={district.facilities} title="Facilities" />
      <PageListItemsView items={district.parks} title="Parks" />
      <PageListItemsView items={district.trails} title="Trails" />
    </ContentPageLayout>
  );
}
