import type { HubPage, PageDetail } from '@msb/cms-sdk';
import { PageLayout } from '@/components/server/PageLayout/PageLayout';
import { PageLayoutHero } from '@/components/server/PageLayout/PageLayoutHero';

/**
 * Renders a hub page: its hero, then its layout. A hub page has no URL of
 * its own. It shows at the root of each site that uses it as its home
 * page, and its draft preview uses this view too, so a preview looks
 * exactly like the published page.
 */
export function HubPageView({
  result,
  siteKey,
}: {
  result: PageDetail<HubPage>;
  /** The site the page is shown on, for its search box and links. */
  siteKey: string;
}) {
  const { data: page, references, documentCollections } = result;

  return (
    <>
      <PageLayoutHero
        title={page.title}
        heroImage={page.heroImage}
        hero={page.layout.hero}
        siteKey={siteKey}
      />
      <PageLayout
        layout={page.layout}
        siteKey={siteKey}
        references={references}
        documentCollections={documentCollections}
      />
    </>
  );
}
