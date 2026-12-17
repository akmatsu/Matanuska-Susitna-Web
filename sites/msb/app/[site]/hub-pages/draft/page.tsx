import {
  DraftPreview,
  draftPreviewMetadata,
} from '@/components/server/DraftPreview';
import { loadSite } from '@/utils/sites';
import { sitePath } from '@/utils/siteResolver';
import { getHubPageDraft } from '@msb/cms-sdk';
import { HubPageView } from '../HubPageView';

export const metadata = draftPreviewMetadata('Hub Page');

/**
 * Preview of a hub page draft. A hub page has no address of its own: it
 * shows at the root of each site that uses it as its home page. So the CMS
 * opens the preview on one of those sites, and the draft renders in that
 * site's header and footer. When the draft is gone (usually because it was
 * published), this sends the editor to the site's home page.
 */
export default async function HubPageDraftPage(
  props: PageProps<'/[site]/hub-pages/draft'>,
) {
  const site = await loadSite((await props.params).site);

  return (
    <DraftPreview
      livePath={sitePath(site, '/')}
      searchParams={await props.searchParams}
      load={(link) => getHubPageDraft(link, { site: site.key })}
    >
      {(result) => <HubPageView result={result} siteKey={site.key} />}
    </DraftPreview>
  );
}
