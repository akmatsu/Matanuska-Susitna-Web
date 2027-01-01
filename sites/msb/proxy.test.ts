import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SiteSummary } from '@msb/cms-sdk';
import { NextRequest, type NextFetchEvent } from 'next/server';

vi.mock('@msb/cms-sdk', () => ({
  listAllRedirects: vi.fn(async () => []),
  listSites: vi.fn(),
}));

// The real wrapper needs NextAuth's settings. This one runs the handler as a
// signed-out visitor.
vi.mock('./auth', () => ({
  auth: (handler: (req: NextRequest) => unknown) => (req: NextRequest) =>
    handler(req),
}));

import { listSites } from '@msb/cms-sdk';
import { resetSiteTable } from './middleware/siteRequest';
import proxy from './proxy';

const site = (key: string, host: string): SiteSummary => ({
  key,
  name: key,
  host,
  pathPrefix: null,
  baseUrl: `https://${host}`,
  isPrimary: key === 'main',
});

/** The path the proxy rewrites a request to. */
async function rewriteFor(host: string, path: string) {
  const req = new NextRequest(`https://${host}${path}`, { headers: { host } });
  const res = await proxy(req, {} as NextFetchEvent);
  const target = res?.headers.get('x-middleware-rewrite');
  return target ? new URL(target).pathname : null;
}

beforeEach(() => {
  resetSiteTable();
  vi.mocked(listSites).mockResolvedValue([
    site('main', 'matsu.gov'),
    site('gpra', 'gpra.matsu.gov'),
  ]);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('proxy', () => {
  it('sends each live site to its own pages', async () => {
    expect(await rewriteFor('matsu.gov', '/')).toBe('/main');
    expect(await rewriteFor('www.matsu.gov', '/elections')).toBe(
      '/main/elections',
    );
    expect(await rewriteFor('gpra.matsu.gov', '/services/x')).toBe(
      '/gpra/services/x',
    );
  });

  it('sends every path on an unknown subdomain to the 404 page', async () => {
    expect(await rewriteFor('prks.matsu.gov', '/')).toBe('/unknown-site');
    expect(await rewriteFor('prks.matsu.gov', '/services/x')).toBe(
      '/unknown-site',
    );
    // This path would redirect to the search page on a real site.
    expect(await rewriteFor('prks.matsu.gov', '/parks')).toBe('/unknown-site');
  });

  it("doesn't let visitors open the 404 route on a real site", async () => {
    expect(await rewriteFor('matsu.gov', '/unknown-site')).toBe(
      '/main/unknown-site',
    );
  });

  it('serves the main site when the CMS has never answered', async () => {
    vi.mocked(listSites).mockRejectedValue(new Error('down'));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await rewriteFor('matsu.gov', '/elections')).toBe('/main/elections');
  });
});
