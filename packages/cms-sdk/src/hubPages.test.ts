import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

import { CmsApiError } from './core/client';
import { getHubPage, getHubPageDraft } from './hubPages';

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

const id = '9d3c1f8e-0b7a-4c55-9a1e-6f2d4b8c0e11';
const detail = { data: { id }, references: {}, documentCollections: {} };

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

describe('getHubPage', () => {
  it('gets the page by id with its tags and the default revalidate', async () => {
    fetchMock.mockResolvedValue(jsonResponse(detail));

    await expect(getHubPage(id)).resolves.toEqual(detail);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`http://cms.test/api/sites/v1/hub-pages/${id}`);
    expect(init.next).toEqual({
      revalidate: 60,
      tags: ['cms', 'cms:hub-pages', `cms:hub-pages:${id}`],
    });
  });

  it('sends the site as filter[site] and passes revalidate through', async () => {
    fetchMock.mockResolvedValue(jsonResponse(detail));

    await getHubPage(id, { site: 'planning', revalidate: 30 });

    const [url, init] = fetchMock.mock.calls[0];
    const parsed = new URL(url);
    expect(parsed.pathname).toBe(`/api/sites/v1/hub-pages/${id}`);
    expect(Object.fromEntries(parsed.searchParams)).toEqual({
      'filter[site]': 'planning',
    });
    // The site changes the URL, not the tags.
    expect(init.next).toEqual({
      revalidate: 30,
      tags: ['cms', 'cms:hub-pages', `cms:hub-pages:${id}`],
    });
  });

  it('returns null on 404', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Not found.' }, 404));
    await expect(getHubPage(id, { site: 'parks' })).resolves.toBeNull();
  });

  it('throws a 400 CmsApiError for an unknown site', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ message: 'Unknown site.' }, 400),
    );
    const error = await getHubPage(id, { site: 'nope' }).catch((e) => e);
    expect(error).toBeInstanceOf(CmsApiError);
    expect(error).toMatchObject({ status: 400 });
  });
});

describe('getHubPageDraft', () => {
  const link = { id: '01jabc', expires: 1763000000, signature: 'abc123' };

  it('forwards the signed link with the site and is never cached', async () => {
    fetchMock.mockResolvedValue(jsonResponse(detail));

    await getHubPageDraft(link, { site: 'planning' });

    const [url, init] = fetchMock.mock.calls[0];
    const parsed = new URL(url);
    // The CMS signs this exact path, so it must not change.
    expect(parsed.pathname).toBe('/api/sites/v1/hub-page-drafts/01jabc');
    expect(Object.fromEntries(parsed.searchParams)).toEqual({
      expires: '1763000000',
      signature: 'abc123',
      'filter[site]': 'planning',
    });
    expect(init.cache).toBe('no-store');
    expect(init.next).toBeUndefined();
  });

  it('leaves out filter[site] without a site', async () => {
    fetchMock.mockResolvedValue(jsonResponse(detail));

    await getHubPageDraft(link);

    const parsed = new URL(fetchMock.mock.calls[0][0]);
    expect(parsed.searchParams.has('filter[site]')).toBe(false);
  });

  it('returns null when the draft is gone', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: 'Not found.' }, 404));
    await expect(getHubPageDraft(link)).resolves.toBeNull();
  });

  it('throws a 403 CmsApiError for an invalid or expired link', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ message: 'This preview link is invalid.' }, 403),
    );
    await expect(getHubPageDraft(link)).rejects.toMatchObject({ status: 403 });
  });
});
