import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

import { CmsApiError } from './core/client';
import { listAlerts } from './alerts';
import { listAllRedirects, listRedirects } from './redirects';
import { recordPageView } from './pageViews';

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
