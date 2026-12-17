import {
  getBoardPage,
  getElectionsPage,
  getHomePage,
  getSite,
  listAllAssemblyDistricts,
  listAllBoards,
  listAllCommunities,
  listAllFacilities,
  listAllOrgUnits,
  listAllParks,
  listAllPlans,
  listAllPolicies,
  listAllPublicNotices,
  listAllServices,
  listAllTopics,
  listAllTrails,
  type Site,
} from '@msb/cms-sdk';
import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { findSiteForHost } from '@/utils/sites';

const SITEMAP_REVALIDATE = 60 * 60 * 24; // revalidate once a day

type Entry = MetadataRoute.Sitemap[number];

/** A page record from the CMS. `path` is where it lives on this site. */
type PageRecord = { path: string | null; updatedAt: string | null };

function entry(
  baseUrl: string,
  page: PageRecord | undefined,
  changeFrequency: Entry['changeFrequency'],
  priority: number,
): Entry[] {
  // A record without a path has no page on this site.
  if (!page?.path) return [];

  return [
    {
      url: `${baseUrl}${page.path === '/' ? '' : page.path}`,
      lastModified: page.updatedAt ?? new Date(),
      changeFrequency,
      priority,
    },
  ];
}

/**
 * The sitemap for the site the request is for. Reading the request's host
 * makes it render on each request, but the CMS requests are still cached.
 */
export default async function Sitemap(): Promise<MetadataRoute.Sitemap> {
  const summary = await findSiteForHost((await headers()).get('host'));
  const site =
    summary && (await getSite(summary.key, { revalidate: SITEMAP_REVALIDATE }));
  return site ? buildSitemap(site) : [];
}

/**
 * Every page on one site. Pages on several sites are listed on each of
 * them; their canonical tags tell search engines which address to use.
 * The board, elections, and home pages belong to the main site. Another
 * site's home is its root, so the page it uses as its home is listed there
 * and not at its own path, which redirects to the root.
 */
export async function buildSitemap(
  site: Pick<Site, 'key' | 'baseUrl' | 'isPrimary' | 'homePage'>,
): Promise<MetadataRoute.Sitemap> {
  const baseUrl = site.baseUrl.replace(/\/+$/, '');
  const cache = { revalidate: SITEMAP_REVALIDATE };
  const onSite = { ...cache, site: site.key };
  const mainOnly = <T>(load: () => Promise<T>) =>
    site.isPrimary ? load() : Promise.resolve(null);

  const [
    homePage,
    boardPage,
    electionsPage,
    services,
    topics,
    orgUnits,
    lists,
  ] = await Promise.all([
    mainOnly(() => getHomePage(cache)),
    mainOnly(() => getBoardPage(cache)),
    mainOnly(() => getElectionsPage(cache)),
    listAllServices(onSite),
    listAllTopics(onSite),
    // Org units with showPage turned off have no page, so leave them out.
    listAllOrgUnits({ filter: { showPage: true }, ...onSite }),
    Promise.all([
      listAllAssemblyDistricts(onSite),
      listAllBoards(onSite),
      listAllCommunities(onSite),
      listAllFacilities(onSite),
      listAllParks(onSite),
      listAllPlans(onSite),
      listAllPolicies(onSite),
      listAllPublicNotices(onSite),
      listAllTrails(onSite),
    ]),
  ]);

  const home: PageRecord = homePage?.data ?? { path: '/', updatedAt: null };

  const homePath = site.isPrimary ? null : site.homePage?.path;
  const pages = [
    ...entry(baseUrl, home, 'daily', 1),
    ...entry(baseUrl, boardPage?.data, 'monthly', 0.5),
    ...entry(baseUrl, electionsPage?.data, 'monthly', 0.5),
    ...services.flatMap((s) => entry(baseUrl, s, 'monthly', 0.9)),
    ...topics.flatMap((t) => entry(baseUrl, t, 'monthly', 0.7)),
    ...orgUnits.flatMap((o) => entry(baseUrl, o, 'monthly', 0.5)),
    ...lists.flat().flatMap((p) => entry(baseUrl, p, 'monthly', 0.5)),
  ];
  return homePath
    ? pages.filter((p) => p.url !== `${baseUrl}${homePath}`)
    : pages;
}
