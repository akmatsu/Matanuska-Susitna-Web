import { describe, expect, it, vi } from 'vitest';

vi.mock('@msb/cms-sdk', () => {
  const page = (path: string | null, updatedAt: string | null = null) => ({
    data: { path, updatedAt },
  });
  const none = vi.fn().mockResolvedValue([]);
  return {
    getHomePage: vi.fn().mockResolvedValue(page('/', '2026-01-01T00:00:00Z')),
    getBoardPage: vi.fn().mockResolvedValue(page('/boards')),
    getElectionsPage: vi.fn().mockResolvedValue(null),
    listAllServices: vi
      .fn()
      .mockResolvedValue([
        { path: '/services/animal-care', updatedAt: '2026-02-01T00:00:00Z' },
      ]),
    listAllTopics: vi
      .fn()
      .mockImplementation(({ site }) =>
        Promise.resolve(
          site === 'parks' ? [{ path: '/parks-home', updatedAt: null }] : [],
        ),
      ),
    listAllOrgUnits: none,
    listAllAssemblyDistricts: none,
    listAllBoards: none,
    listAllCommunities: none,
    listAllFacilities: none,
    listAllParks: vi.fn().mockResolvedValue([{ path: null, updatedAt: null }]),
    listAllPlans: none,
    listAllPolicies: none,
    listAllPublicNotices: none,
    listAllTrails: none,
  };
});

import { listAllServices } from '@msb/cms-sdk';
import { buildSitemap } from './sitemap';

const main = {
  key: 'main',
  baseUrl: 'https://matsu.gov',
  isPrimary: true,
  homePage: null,
};
const parks = {
  key: 'parks',
  baseUrl: 'https://parks.matsu.gov/',
  isPrimary: false,
  homePage: {
    type: 'topic',
    id: '1',
    title: 'Parks',
    path: '/parks-home',
    canonicalUrl: null,
    url: null,
  },
};

describe('Sitemap', () => {
  it('lists every page with a path, using the CMS path', async () => {
    const pages = await buildSitemap(main);

    expect(pages.map((p) => p.url)).toEqual([
      'https://matsu.gov',
      'https://matsu.gov/boards',
      'https://matsu.gov/services/animal-care',
    ]);
    expect(pages[0].lastModified).toBe('2026-01-01T00:00:00Z');
    expect(pages[2].priority).toBe(0.9);
  });

  it("lists another site's pages under its own address", async () => {
    const pages = await buildSitemap(parks);

    // The board page and main home page are only on the main site, and the
    // page parks uses as its home is listed at the root.
    expect(pages.map((p) => p.url)).toEqual([
      'https://parks.matsu.gov',
      'https://parks.matsu.gov/services/animal-care',
    ]);
    expect(listAllServices).toHaveBeenLastCalledWith(
      expect.objectContaining({ site: 'parks' }),
    );
  });
});
