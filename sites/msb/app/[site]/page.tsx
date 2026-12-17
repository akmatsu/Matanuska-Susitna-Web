import { LinkButton } from '@/components/static/LinkButton';
import { Meetings } from '@/components/static/Meetings';
import { SearchDynamicWrapper } from '@/components/client/search/SearchDynamicWrapper';
import { PublicNotices } from '@/components/static/landing/PublicNotices';
import { Hero } from '@matsugov/ui';
import { PageToolbelt } from '@/components/static/Page/PageToolbelt';
import { HomePageHighlights } from '@/components/static/landing/HomePageHighlights';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getHomePage, listPublicNotices, type Site } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { loadSite } from '@/utils/sites';
import { loadSiteHomePage } from './SiteHomePage';

/**
 * The main site has its own home page. Every other site uses the page set
 * as its home page in the CMS, shown at the site root, which is also its
 * canonical address.
 */
export async function generateMetadata({
  params,
}: PageProps<'/[site]'>): Promise<Metadata> {
  const site = await loadSite((await params).site);
  if (site.isPrimary) return {};

  const home = await loadSiteHomePage(site);
  return {
    title: site.name,
    description: home?.description ?? site.seo.description ?? undefined,
    alternates: { canonical: new URL(site.baseUrl).href },
  };
}

export default async function Home({ params }: PageProps<'/[site]'>) {
  const site = await loadSite((await params).site);
  if (!site.isPrimary) {
    const home = await loadSiteHomePage(site);
    if (!home) return notFound();
    return home.element;
  }

  return <MainHomePage site={site} />;
}

async function MainHomePage({ site }: { site: Site }) {
  const [homePage, notices] = await Promise.all([
    getHomePage({
      include: ['featuredItems', 'highlights'],
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
    listPublicNotices({
      site: site.key,
      sort: '-urgency',
      perPage: 5,
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
  ]);

  const page = homePage?.data;
  const publicNotices = notices.data;

  return (
    <div>
      <Hero
        className="flex items-center justify-center"
        image={page?.heroImage}
      >
        <div className="w-full max-w-125 px-4">
          <SearchDynamicWrapper site={site.key} />
        </div>
      </Hero>
      <PageToolbelt items={page?.featuredItems} />
      <HomePageHighlights highlights={page?.highlights} />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-4 text-3xl font-bold">Upcoming Meetings</h2>

        <Meetings />
      </section>
      {publicNotices.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="mb-4 text-3xl font-bold">
            Announcement & Public Notices
          </h2>

          <PublicNotices items={publicNotices} />
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-4 text-3xl font-bold">
          Can&apos;t find what you need?
        </h2>
        <p className="mb-4 text-xl">
          Use the search bar or reach out to us directly — we&apos;re here to
          help.
        </p>

        <LinkButton href="/departments" color="primary">
          Contact us
        </LinkButton>
      </section>
    </div>
  );
}
