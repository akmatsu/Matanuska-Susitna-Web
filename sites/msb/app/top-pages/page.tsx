import { HomePageHighlightCard } from '@/components/static/landing/HomePageHighlightCard';
import { LandingPageBody } from '@/components/static/landing/LandingPageBody';
import { PageContainer } from '@/components/static/Page';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { landingPageMetadata, loadLandingPage } from '@/utils/landingPages';
import { listTopPages, type TopPage } from '@msb/cms-sdk';
import { subDays } from 'date-fns';
import { notFound } from 'next/navigation';
import {
  PageViewsListWrapper,
  type PageViewRow,
} from './components/PageViewsListWrapper';

const LANDING_PAGE_KEY = 'top-pages';

/** The page shows at most this many highlights. */
const MAX_HIGHLIGHTS = 8;

export function generateMetadata() {
  return landingPageMetadata(LANDING_PAGE_KEY, 'Top Pages');
}

/** The UTC day `days` ago, as the `YYYY-MM-DD` the top pages API takes. */
function daysAgo(days: number) {
  return subDays(new Date(), days).toISOString().slice(0, 10);
}

/** Rows for the client table, with safe links and ranks in view order. */
function toRows(pages: TopPage[]): PageViewRow[] {
  return pages.map(({ page }, index) => ({
    key: `${page.type}:${page.id}`,
    title: page.title,
    href: safeLinkHref(page.path ?? page.url) ?? '',
    rank: index + 1,
  }));
}

export default async function TopPages() {
  const [result, topPages, trendingPages] = await Promise.all([
    loadLandingPage(LANDING_PAGE_KEY),
    listTopPages({
      from: daysAgo(30),
      limit: 10,
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
    listTopPages({
      from: daysAgo(7),
      limit: 100,
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
  ]);

  if (!result) return notFound();

  const page = result.data;
  const highlights = page.highlights.slice(0, MAX_HIGHLIGHTS);
  const highlightList = (
    <section>
      <h2>Highlights</h2>
      <ul className="not-prose flex flex-col gap-4">
        {highlights.map((item) => (
          <HomePageHighlightCard highlight={item} key={item.id} />
        ))}
      </ul>
    </section>
  );

  return (
    <PageContainer size="lg">
      <ProseWrapper>
        <h1>{page.title}</h1>
        <LandingPageBody result={result} />
        <div className="grid-cols-5 gap-8 md:grid">
          <div className="col-span-5 md:col-span-3">
            <PageViewsListWrapper rows={toRows(topPages)} title="Top Pages" />
            <PageViewsListWrapper
              rows={toRows(trendingPages)}
              title="Trending Pages"
            />
            <div className="md:hidden">{highlightList}</div>
          </div>
          <div className="col-span-2 hidden md:block">{highlightList}</div>
        </div>
      </ProseWrapper>
    </PageContainer>
  );
}
