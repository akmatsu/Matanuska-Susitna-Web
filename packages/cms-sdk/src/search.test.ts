import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

import {
  instantSearch,
  listPopularSearches,
  listSearchTypes,
  searchPages,
} from './search';

const fetchMock = vi.fn();

function jsonResponse(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

function requestedUrl(): URL {
  return new URL(fetchMock.mock.calls[0][0]);
}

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

describe('searchPages', () => {
  it('sends the site and type as filters and never caches', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ data: [], links: {}, meta: { total: 0 } }),
    );

    await searchPages({ q: 'dogs', type: 'service', site: 'parks', page: 2 });

    const url = requestedUrl();
    expect(url.pathname).toBe('/api/sites/v1/search');
    expect(url.searchParams.get('q')).toBe('dogs');
    expect(url.searchParams.get('filter[type]')).toBe('service');
    expect(url.searchParams.get('filter[site]')).toBe('parks');
    expect(url.searchParams.get('page')).toBe('2');
    expect(fetchMock.mock.calls[0][1].cache).toBe('no-store');
  });

  it('sends no site filter without a site', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ data: [], links: {}, meta: { total: 0 } }),
    );

    await searchPages({ q: 'dogs' });

    expect(requestedUrl().searchParams.has('filter[site]')).toBe(false);
  });
});

describe('instantSearch', () => {
  it('returns the results for the site', async () => {
    const hit = {
      id: '1',
      title: 'Dogs',
      description: null,
      slug: 'dogs',
      url: '/dogs',
      type: 'topic',
    };
    fetchMock.mockResolvedValue(jsonResponse({ data: [hit] }));

    await expect(instantSearch({ q: 'dog', site: 'main' })).resolves.toEqual([
      hit,
    ]);
    expect(requestedUrl().searchParams.get('filter[site]')).toBe('main');
  });
});

describe('listSearchTypes', () => {
  it('counts one site and is cached with the search tag', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ data: [{ value: 'park', count: 3 }] }),
    );

    await expect(listSearchTypes({ site: 'parks' })).resolves.toEqual([
      { value: 'park', count: 3 },
    ]);
    expect(requestedUrl().searchParams.get('filter[site]')).toBe('parks');
    expect(fetchMock.mock.calls[0][1].next.tags).toContain('cms:search');
  });
});

describe('listPopularSearches', () => {
  it('sends no site, since counts cover every site', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: [] }));

    await listPopularSearches({ q: 'do', limit: 5 });

    const url = requestedUrl();
    expect(url.pathname).toBe('/api/sites/v1/search/popular');
    expect(url.searchParams.get('limit')).toBe('5');
    expect(url.searchParams.has('filter[site]')).toBe(false);
  });
});
