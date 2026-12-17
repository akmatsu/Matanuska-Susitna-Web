import type { ReactNode } from 'react';
import {
  getAssemblyDistrict,
  getBoard,
  getCommunity,
  getFacility,
  getOrgUnit,
  getPark,
  getPlan,
  getPolicy,
  getPublicNotice,
  getService,
  getTopic,
  getTrail,
  type Site,
} from '@msb/cms-sdk';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { TOPIC_INCLUDES } from './[slug]/topicIncludes';
import { TopicView } from './[slug]/TopicView';
import { ASSEMBLY_DISTRICT_INCLUDES } from './assembly-districts/[slug]/assemblyDistrictIncludes';
import { AssemblyDistrictView } from './assembly-districts/[slug]/AssemblyDistrictView';
import { BOARD_INCLUDES } from './boards/[slug]/boardIncludes';
import { BoardView } from './boards/[slug]/BoardView';
import { COMMUNITY_INCLUDES } from './communities/[slug]/communityIncludes';
import { CommunityView } from './communities/[slug]/CommunityView';
import { ORG_UNIT_INCLUDES } from './departments/[slug]/orgUnitIncludes';
import { OrgUnitView } from './departments/[slug]/OrgUnitView';
import { FACILITY_INCLUDES } from './facilities/[slug]/facilityIncludes';
import { FacilityView } from './facilities/[slug]/FacilityView';
import { PARK_INCLUDES } from './parks/[slug]/parkIncludes';
import { ParkView } from './parks/[slug]/ParkView';
import { PLAN_INCLUDES } from './plans/[slug]/planIncludes';
import { PlanView } from './plans/[slug]/PlanView';
import { POLICY_INCLUDES } from './policies/[slug]/policyIncludes';
import { PolicyView } from './policies/[slug]/PolicyView';
import { PUBLIC_NOTICE_INCLUDES } from './public-notices/[slug]/publicNoticeIncludes';
import { PublicNoticeView } from './public-notices/[slug]/PublicNoticeView';
import { SERVICE_INCLUDES } from './services/[slug]/serviceIncludes';
import { ServiceView } from './services/[slug]/ServiceView';
import { TRAIL_INCLUDES } from './trails/[slug]/trailIncludes';
import { TrailView } from './trails/[slug]/TrailView';

/** A site's home page, loaded and ready to render. */
type LoadedHomePage = {
  title: string;
  description: string | null;
  element: ReactNode;
};

type HomePageLoader = (
  slug: string,
  site: string,
) => Promise<LoadedHomePage | null>;

/** Ties a page type's request to the view its own route renders. */
function homePage<
  R extends { data: { title: string; description?: string | null } },
>(
  load: (slug: string, site: string) => Promise<R | null>,
  View: (props: { result: R }) => ReactNode | Promise<ReactNode>,
): HomePageLoader {
  return async (slug, site) => {
    const result = await load(slug, site);
    if (!result) return null;
    return {
      title: result.data.title,
      description: result.data.description ?? null,
      element: <View result={result} />,
    };
  };
}

const cache = { revalidate: NEXT_DEFAULT_REVALIDATE };

/**
 * Every page type a site can use as its home page, keyed by the `type` the
 * CMS sends. Each one renders the same way as on its own route.
 */
const HOME_PAGE_LOADERS: Record<string, HomePageLoader> = {
  topic: homePage(
    (slug, site) => getTopic(slug, { site, include: TOPIC_INCLUDES, ...cache }),
    TopicView,
  ),
  service: homePage(
    (slug, site) =>
      getService(slug, { site, include: SERVICE_INCLUDES, ...cache }),
    ServiceView,
  ),
  orgUnit: homePage(async (slug, site) => {
    const result = await getOrgUnit(slug, {
      site,
      include: ORG_UNIT_INCLUDES,
      ...cache,
    });
    // An org unit with showPage turned off has no page.
    return result?.data.showPage ? result : null;
  }, OrgUnitView),
  park: homePage(
    (slug, site) => getPark(slug, { site, include: PARK_INCLUDES, ...cache }),
    ParkView,
  ),
  trail: homePage(
    (slug, site) => getTrail(slug, { site, include: TRAIL_INCLUDES, ...cache }),
    TrailView,
  ),
  facility: homePage(
    (slug, site) =>
      getFacility(slug, { site, include: FACILITY_INCLUDES, ...cache }),
    FacilityView,
  ),
  community: homePage(
    (slug, site) =>
      getCommunity(slug, { site, include: COMMUNITY_INCLUDES, ...cache }),
    CommunityView,
  ),
  assemblyDistrict: homePage(
    (slug, site) =>
      getAssemblyDistrict(slug, {
        site,
        include: ASSEMBLY_DISTRICT_INCLUDES,
        ...cache,
      }),
    AssemblyDistrictView,
  ),
  plan: homePage(
    (slug, site) => getPlan(slug, { site, include: PLAN_INCLUDES, ...cache }),
    PlanView,
  ),
  policy: homePage(
    (slug, site) =>
      getPolicy(slug, { site, include: POLICY_INCLUDES, ...cache }),
    PolicyView,
  ),
  publicNotice: homePage(
    (slug, site) =>
      getPublicNotice(slug, {
        site,
        include: PUBLIC_NOTICE_INCLUDES,
        ...cache,
      }),
    PublicNoticeView,
  ),
  board: homePage(
    (slug, site) => getBoard(slug, { site, include: BOARD_INCLUDES, ...cache }),
    BoardView,
  ),
};

/**
 * Loads the page a site uses as its home page, as set in the CMS. Returns
 * `null` when the site has none, the page type can't be a home page here,
 * or the page isn't published on the site.
 *
 * The CMS sends the page's path, like `/services/my-service`. Its last
 * segment is the slug.
 */
export function loadSiteHomePage(site: Site): Promise<LoadedHomePage | null> {
  const home = site.homePage;
  const slug = home?.path?.split('/').filter(Boolean).at(-1);
  const load = home && HOME_PAGE_LOADERS[home.type];
  if (!slug || !load) return Promise.resolve(null);
  return load(decodeURIComponent(slug), site.key);
}
