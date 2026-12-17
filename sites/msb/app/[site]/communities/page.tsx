import notFound from '../not-found';
import { Hero } from '@matsugov/ui';
import { PageContainer, PageSection } from '@/components/static/Page';
import clsx from 'clsx';
import { ProseWrapper } from '@/components/static/ProseWrapper';
import { LinkButton } from '@/components/static/LinkButton';
import { Link } from '@/components/static/Link';
import { HomePageHighlightCard } from '@/components/static/landing/HomePageHighlightCard';
import { LandingPageBody } from '@/components/static/landing/LandingPageBody';
import { EventInfoView } from '@/components/static/Page/EventInfo';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { landingPageMetadata, loadLandingPage } from '@/utils/landingPages';
import { listAllCommunities, listEvents } from '@msb/cms-sdk';

const LANDING_PAGE_KEY = 'communities';

export function generateMetadata() {
  return landingPageMetadata(LANDING_PAGE_KEY, 'Communities');
}

export default async function Communities({
  params,
}: PageProps<'/[site]/communities'>) {
  const { site } = await params;
  const [result, communities, events] = await Promise.all([
    loadLandingPage(LANDING_PAGE_KEY),
    listAllCommunities({
      site,
      sort: 'title',
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
    // Upcoming events of published communities. Keystone sorted these
    // latest start first, and that order is kept.
    listEvents({
      site,
      filter: { upcoming: true, hasCommunity: true },
      sort: '-startDate',
      perPage: 4,
      revalidate: NEXT_DEFAULT_REVALIDATE,
    }),
  ]);

  if (!result) return notFound();
  const page = result.data;

  const cities = communities.filter((c) => c.communityType === 'city');
  const towns = communities.filter((c) => c.communityType !== 'city');
  const highlights = page.highlights.slice(0, 3);

  return (
    <>
      {page.heroImage && <Hero image={page.heroImage} />}
      <PageContainer size={highlights?.length ? 'lg' : 'sm'}>
        <div
          className={clsx('grid', {
            'grid-cols-5 gap-8': !!highlights?.length,
          })}
        >
          <div className="col-span-5 sm:col-span-3">
            <ProseWrapper>
              <section>
                <h1 className="mt-0">{page.title}</h1>
                <LandingPageBody result={result} />
              </section>
              <section className="border-msb-base-light border-y pt-1 pb-4">
                <h2 className="mt-0">Borough Communities</h2>
                <section>
                  <h3 className="mt-0 text-lg">Cities</h3>
                  <ul className="not-prose flex flex-col items-stretch justify-center gap-4 sm:flex-row">
                    {cities.map((city) => (
                      <li key={city.id} className="w-full">
                        <LinkButton
                          href={`/communities/${city.slug}`}
                          color="primary"
                          size="lg"
                          block
                        >
                          {city.title}
                        </LinkButton>
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3 className="text-lg">Communities</h3>
                  <ul className="not-prose grid grid-cols-2 gap-2">
                    {towns.map((town) => (
                      <li key={town.id}>
                        <Link href={`/communities/${town.slug}`}>
                          {town.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              </section>
              <section className="border-msb-base-light grid grid-cols-2 border-b pt-1 pb-4">
                <div>
                  <h3>All Borough Services</h3>
                  <ul className="not-prose">
                    <li>
                      <Link href="/animal-care">Animal Care</Link>
                    </li>
                    <li>
                      <Link href="/central-landfill">Central Landfill</Link>
                    </li>
                    <li>
                      <Link href="/transfer-sites">Refuse Transfer Sites</Link>
                    </li>
                    <li>
                      <Link href="/road-maintenance">Road Maintenance</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>Recreation & Lifestyle</h3>
                  <ul className="not-prose">
                    <li>
                      <Link href="/ice-rinks">Ice Rinks</Link>
                    </li>
                    <li>
                      <Link href="/libraries">Libraries</Link>
                    </li>
                    <li>
                      <Link href="/parks">Parks</Link>
                    </li>
                    <li>
                      <Link href="/pools">Pools</Link>
                    </li>
                    <li>
                      <Link href="/trails">Trails</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>Health & Safety</h3>
                  <ul className="not-prose">
                    <li>
                      <Link href="/disaster-preparedness">
                        Disaster Preparedness
                      </Link>
                    </li>
                    <li>
                      <Link href="/ems">EMS</Link>
                    </li>
                    <li>
                      <Link href="/fire">Fire</Link>
                    </li>
                    <li>
                      <Link href="/firewise">Firewise</Link>
                    </li>
                    <li>
                      <Link href="/ppc-ratings">PPC Ratings</Link>
                    </li>
                  </ul>
                </div>
              </section>
            </ProseWrapper>
          </div>
          {!!highlights?.length && (
            <div className="col-span-5 sm:col-span-2">
              <ul className="not-prose flex flex-col gap-4">
                {highlights.map((item) => (
                  <HomePageHighlightCard highlight={item} key={item.id} />
                ))}
              </ul>
            </div>
          )}
        </div>
        {!!events.data.length && (
          <PageSection title="Upcoming Events">
            <ul>
              {events.data.map((event) => (
                <EventInfoView key={event.id} event={event} />
              ))}
            </ul>
          </PageSection>
        )}
      </PageContainer>
    </>
  );
}
