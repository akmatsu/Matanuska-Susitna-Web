import { LinkButton } from '@/components/static/LinkButton';
import { Meetings } from '@/components/static/Meetings';
import { SearchDynamicWrapper } from '../components/client/search/SearchDynamicWrapper';
import { PublicNotices } from '@/components/static/landing/PublicNotices';
import { Hero } from '@matsugov/ui';
import { PageToolbelt } from '@/components/static/Page/PageToolbelt';
import { HomePageHighlights } from '@/components/static/landing/HomePageHighlights';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getHomePage, listPublicNotices } from '@msb/cms-sdk';

export default async function Home() {
  const [homePage, notices] = await Promise.all([
    getHomePage({
      include: ['featuredItems', 'highlights'],
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
    listPublicNotices({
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
          <SearchDynamicWrapper />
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
