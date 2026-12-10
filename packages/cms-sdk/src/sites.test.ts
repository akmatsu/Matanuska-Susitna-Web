import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

import { CmsApiError } from './core/client';
import { getSite, listSites } from './sites';

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

const main = {
  key: 'main',
  name: 'Matanuska-Susitna Borough',
  host: 'matsu.gov',
  pathPrefix: null,
  baseUrl: 'https://matsu.gov',
  isPrimary: true,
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

describe('listSites', () => {
  it('returns the sites, sends the key, and tags the request', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: [main] }));

    await expect(listSites({ revalidate: 30 })).resolves.toEqual([main]);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://cms.test/api/sites/v1/sites');
    expect(init.headers).toEqual({
      Accept: 'application/json',
      Authorization: 'Bearer test-key',
    });
    expect(init.next).toEqual({ revalidate: 30, tags: ['cms', 'cms:sites'] });
  });

  it('throws CmsApiError on errors', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Oops' }, 500));

    await expect(listSites()).rejects.toBeInstanceOf(CmsApiError);
  });
});

describe('getSite', () => {
  it('builds the URL and tags the request with the site', async () => {
    const site = { ...main, theme: 'default', menus: {} };
    fetchMock.mockResolvedValue(jsonResponse({ data: site }));

    await expect(getSite('main')).resolves.toEqual(site);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://cms.test/api/sites/v1/sites/main');
    expect(init.next).toEqual({
      revalidate: 60,
      tags: ['cms', 'cms:sites', 'cms:sites:main'],
    });
  });

  it('encodes the key', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ data: main }));

    await getSite('a/b');

    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://cms.test/api/sites/v1/sites/a%2Fb',
    );
  });

  it('returns null for an unknown or draft site', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Not found.' }, 404));

    await expect(getSite('draft-site')).resolves.toBeNull();
  });

  it('throws CmsApiError on other errors', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Oops' }, 500));

    await expect(getSite('main')).rejects.toBeInstanceOf(CmsApiError);
  });
});
