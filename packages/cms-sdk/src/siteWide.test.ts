import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

import { CmsApiError } from './core/client';
import { listAlerts } from './alerts';
import { listAllRedirects, listRedirects } from './redirects';
import { recordPageView } from './pageViews';
import { getHomePage } from './homePage';
import { getLandingPage } from './landingPages';
import { listTopPages } from './topPages';
import { getDocumentCollection } from './documentCollections';

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function page(data: unknown[], currentPage: number, lastPage: number) {
  return {
    data,
    links: { first: null, last: null, prev: null, next: null },
    meta: {
      current_page: currentPage,
      from: 1,
      last_page: lastPage,
      links: [],
      path: null,
      per_page: 100,
      to: 1,
      total: data.length,
    },
  };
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

describe('listAlerts', () => {
  it('returns the alerts and tags the request', async () => {
    const alert = { id: '1', title: 'Road closed', urgency: 4, body: null };
    fetchMock.mockResolvedValue(jsonResponse({ data: [alert] }));

    await expect(listAlerts()).resolves.toEqual([alert]);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://cms.test/api/sites/v1/alerts');
    expect(init.next).toEqual({ revalidate: 60, tags: ['cms', 'cms:alerts'] });
  });

  it('limits the alerts to a site', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: [] }));

    await listAlerts({ site: 'parks' });

    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://cms.test/api/sites/v1/alerts?filter%5Bsite%5D=parks',
    );
  });
});

describe('listRedirects', () => {
  it('filters by path and sorts by from', async () => {
    fetchMock.mockResolvedValue(jsonResponse(page([], 1, 1)));

    await listRedirects({ filter: { from: '/old page' } });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      'http://cms.test/api/sites/v1/redirects?sort=from&filter%5Bfrom%5D=%2Fold+page',
    );
    expect(init.next.tags).toEqual(['cms', 'cms:redirects']);
  });

  it('walks every page', async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse(page([{ id: '1' }], 1, 2)))
      .mockResolvedValueOnce(jsonResponse(page([{ id: '2' }], 2, 2)));

    const all = await listAllRedirects();

    expect(all.map((r) => r.id)).toEqual(['1', '2']);
    expect(fetchMock.mock.calls[1][0]).toContain('page=2&per_page=100');
  });
});

describe('recordPageView', () => {
  it('posts the view as JSON without caching', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    await recordPageView({ pageType: 'Park', pageId: '12' });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://cms.test/api/sites/v1/page-views');
    expect(init.method).toBe('POST');
    expect(init.cache).toBe('no-store');
    expect(init.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(init.body)).toEqual({ pageType: 'Park', pageId: '12' });
  });

  it('throws on a validation error', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ message: 'Invalid.', errors: { pageId: ['Bad'] } }, 422),
    );

    await expect(
      recordPageView({ pageType: 'Park', pageId: '!' }),
    ).rejects.toBeInstanceOf(CmsApiError);
  });
});

describe('getHomePage', () => {
  it('requests the includes and tags the request', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: { id: 1 } }));

    await expect(
      getHomePage({ include: ['featuredItems', 'highlights'] }),
    ).resolves.toEqual({ data: { id: 1 } });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      'http://cms.test/api/sites/v1/home-page?include=featuredItems%2Chighlights',
    );
    expect(init.next.tags).toEqual(['cms', 'cms:home-page']);
  });

  it('returns null when there is no home page', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Not found' }, 404));

    await expect(getHomePage()).resolves.toBeNull();
  });
});

describe('getLandingPage', () => {
  it('gets the page by key with the list and item tags', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: {} }));

    await getLandingPage('government', { include: ['highlights'] });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      'http://cms.test/api/sites/v1/landing-pages/government?include=highlights',
    );
    expect(init.next.tags).toEqual([
      'cms',
      'cms:landing-pages',
      'cms:landing-pages:government',
    ]);
  });
});

describe('listTopPages', () => {
  it('sends the date range and limit', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: [] }));

    await expect(
      listTopPages({ from: '2026-11-01', limit: 8 }),
    ).resolves.toEqual([]);

    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://cms.test/api/sites/v1/top-pages?from=2026-11-01&limit=8',
    );
  });
});

describe('getDocumentCollection', () => {
  it('gets the collection by id with its tag', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ data: { id: '7', title: 'Forms', documents: [] } }),
    );

    await expect(getDocumentCollection('7')).resolves.toEqual({
      id: '7',
      title: 'Forms',
      documents: [],
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://cms.test/api/sites/v1/document-collections/7');
    expect(init.next.tags).toEqual(['cms', 'cms:document-collections:7']);
  });

  it('returns null when it does not exist', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Not found' }, 404));

    await expect(getDocumentCollection('nope')).resolves.toBeNull();
  });
});
