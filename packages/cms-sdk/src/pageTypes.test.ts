import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

import * as sdk from './index';
import type { DraftPreviewLink } from './index';

const fetchMock = vi.fn();

function jsonResponse(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

const emptyPage = {
  data: [],
  links: { first: null, last: null, prev: null, next: null },
  meta: {
    current_page: 1,
    from: null,
    last_page: 1,
    links: [],
    path: null,
    per_page: 100,
    to: null,
    total: 0,
  },
};

beforeEach(() => {
  vi.stubEnv('CMS_API_URL', 'http://cms.test/api/sites/v1');
  vi.stubEnv('CMS_API_KEY', 'test-key');
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

type PageTypeRow = readonly [
  get: (slug: string) => Promise<unknown>,
  getDraft: (link: DraftPreviewLink) => Promise<unknown>,
  list: (options: { filter: { slug: string[] } }) => Promise<unknown>,
  resource: string,
  draft: string,
];

/**
 * Every page type built with `pageResource()`: its functions, the API path
 * segment, and the draft path segment. This catches a typo in a path.
 */
const pageTypes: PageTypeRow[] = [
  [sdk.getPark, sdk.getParkDraft, sdk.listParks, 'parks', 'park'],
  [sdk.getTrail, sdk.getTrailDraft, sdk.listTrails, 'trails', 'trail'],
  [
    sdk.getFacility,
    sdk.getFacilityDraft,
    sdk.listFacilities,
    'facilities',
    'facility',
  ],
  [
    sdk.getCommunity,
    sdk.getCommunityDraft,
    sdk.listCommunities,
    'communities',
    'community',
  ],
  [
    sdk.getAssemblyDistrict,
    sdk.getAssemblyDistrictDraft,
    sdk.listAssemblyDistricts,
    'assembly-districts',
    'assembly-district',
  ],
  [
    sdk.getPublicNotice,
    sdk.getPublicNoticeDraft,
    sdk.listPublicNotices,
    'public-notices',
    'public-notice',
  ],
  [sdk.getPlan, sdk.getPlanDraft, sdk.listPlans, 'plans', 'plan'],
  [sdk.getPolicy, sdk.getPolicyDraft, sdk.listPolicies, 'policies', 'policy'],
  [sdk.getBoard, sdk.getBoardDraft, sdk.listBoards, 'boards', 'board'],
  [
    sdk.getElection,
    sdk.getElectionDraft,
    sdk.listElections,
    'elections',
    'election',
  ],
  [sdk.getEvent, sdk.getEventDraft, sdk.listEvents, 'events', 'event'],
];

describe.each(pageTypes)(
  'page type functions',
  (get, getDraft, list, resource, draft) => {
    it(`${resource}: gets by slug with tags`, async () => {
      fetchMock.mockResolvedValue(jsonResponse({ data: {} }));

      await get('x');

      const [url, init] = fetchMock.mock.calls[0];
      expect(url).toBe(`http://cms.test/api/sites/v1/${resource}/x`);
      expect(init.next.tags).toEqual([
        'cms',
        `cms:${resource}`,
        `cms:${resource}:x`,
      ]);
    });

    it(`${resource}: gets a draft without caching`, async () => {
      fetchMock.mockResolvedValue(jsonResponse({ data: {} }));

      await getDraft({ id: '7', expires: 1, signature: 'sig' });

      const [url, init] = fetchMock.mock.calls[0];
      expect(url).toBe(
        `http://cms.test/api/sites/v1/${draft}-drafts/7?expires=1&signature=sig`,
      );
      expect(init.cache).toBe('no-store');
    });

    it(`${resource}: lists with filters`, async () => {
      fetchMock.mockResolvedValue(jsonResponse(emptyPage));

      await list({ filter: { slug: ['a', 'b'] } });

      expect(fetchMock.mock.calls[0][0]).toBe(
        `http://cms.test/api/sites/v1/${resource}?filter%5Bslug%5D=a%2Cb`,
      );
    });
  },
);

describe('getBoardPage', () => {
  it('gets the single page with its tag', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: {} }));

    await sdk.getBoardPage({ include: ['applicationForm'] });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      'http://cms.test/api/sites/v1/board-page?include=applicationForm',
    );
    expect(init.next.tags).toEqual(['cms', 'cms:board-page']);
  });
});

describe('getElectionsPage', () => {
  it('gets the single page with its tag', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: {} }));

    await sdk.getElectionsPage({ include: ['earlyVotingLocations'] });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      'http://cms.test/api/sites/v1/elections-page?include=earlyVotingLocations',
    );
    expect(init.next.tags).toEqual(['cms', 'cms:elections-page']);
  });
});

describe('listElections', () => {
  it('sends boolean and search filters', async () => {
    fetchMock.mockResolvedValue(jsonResponse(emptyPage));

    await sdk.listElections({
      filter: { hasResult: true, search: 'a, b' },
      sort: '-electionDate',
    });

    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://cms.test/api/sites/v1/elections?sort=-electionDate&filter%5BhasResult%5D=true&filter%5Bsearch%5D=a%2C+b',
    );
  });
});
