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
    listAllTopics: none,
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

import Sitemap from './sitemap';

describe('Sitemap', () => {
  it('lists every page with a path, using the CMS path', async () => {
    const pages = await Sitemap();

    expect(pages.map((p) => p.url)).toEqual([
      'https://matsu.gov',
      'https://matsu.gov/boards',
      'https://matsu.gov/services/animal-care',
    ]);
    expect(pages[0].lastModified).toBe('2026-01-01T00:00:00Z');
    expect(pages[2].priority).toBe(0.9);
  });
});
