import {
  getBoardPage,
  getElectionsPage,
  getHomePage,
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
} from '@msb/cms-sdk';
import { MetadataRoute } from 'next';

const SITEMAP_REVALIDATE = 60 * 60 * 24; // revalidate once a day

const BASE_URL = 'https://matsu.gov';

type Entry = MetadataRoute.Sitemap[number];

/** A page record from the CMS. `path` is where it lives on this site. */
type PageRecord = { path: string | null; updatedAt: string | null };

function entry(
  page: PageRecord | undefined,
  changeFrequency: Entry['changeFrequency'],
  priority: number,
): Entry[] {
  // A record without a path has no page on this site.
  if (!page?.path) return [];

  return [
    {
      url: `${BASE_URL}${page.path === '/' ? '' : page.path}`,
      lastModified: page.updatedAt ?? new Date(),
      changeFrequency,
      priority,
    },
  ];
}

export default async function Sitemap(): Promise<MetadataRoute.Sitemap> {
  const cache = { revalidate: SITEMAP_REVALIDATE };

  const [
    homePage,
    boardPage,
    electionsPage,
    services,
    topics,
    orgUnits,
    lists,
  ] = await Promise.all([
    getHomePage(cache),
    getBoardPage(cache),
    getElectionsPage(cache),
    listAllServices(cache),
    listAllTopics(cache),
    // Org units with showPage turned off have no page, so leave them out.
    listAllOrgUnits({ filter: { showPage: true }, ...cache }),
    Promise.all([
      listAllAssemblyDistricts(cache),
      listAllBoards(cache),
      listAllCommunities(cache),
      listAllFacilities(cache),
      listAllParks(cache),
      listAllPlans(cache),
      listAllPolicies(cache),
      listAllPublicNotices(cache),
      listAllTrails(cache),
    ]),
  ]);

  return [
    ...entry(homePage?.data, 'daily', 1),
    ...entry(boardPage?.data, 'monthly', 0.5),
    ...entry(electionsPage?.data, 'monthly', 0.5),
    ...services.flatMap((s) => entry(s, 'monthly', 0.9)),
    ...topics.flatMap((t) => entry(t, 'monthly', 0.7)),
    ...orgUnits.flatMap((o) => entry(o, 'monthly', 0.5)),
    ...lists.flat().flatMap((p) => entry(p, 'monthly', 0.5)),
  ];
}
