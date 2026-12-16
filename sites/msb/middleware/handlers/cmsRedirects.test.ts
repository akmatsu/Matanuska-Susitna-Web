import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Redirect, SiteSummary } from '@msb/cms-sdk';
import { NextRequest } from 'next/server';

vi.mock('@msb/cms-sdk', () => ({ listAllRedirects: vi.fn() }));

import { listAllRedirects } from '@msb/cms-sdk';
import {
  handleCmsRedirects,
  normalizeRedirectPath,
  redirectHref,
  resetRedirectTable,
} from './cmsRedirects';

function redirect(
  from: string,
  target: { path?: string | null; url?: string | null } | null,
): Redirect {
  return {
    id: from,
    from,
    redirectMessage: '',
    to: {
      id: '1',
      label: '',
      target: target && {
        type: 'service',
        id: '1',
        title: 'x',
        path: target.path ?? null,
        url: target.url ?? null,
      },
    },
  };
}

const main: SiteSummary = {
  key: 'main',
  name: 'Main',
  host: 'msb.test',
  pathPrefix: null,
  baseUrl: 'http://msb.test',
  isPrimary: true,
};

/**
 * Runs the handler for a path. Inside auth(), NextAuth gives the request
 * the AUTH_URL origin, so `req` is on a different host than `url` here, to
 * check that redirects use the visitor's address.
 */
function redirectFor(path: string, auth: unknown = null, site = main) {
  const req = { url: `https://auth.test${path}`, auth } as never;
  const url = new NextRequest(`http://msb.test${path}`).nextUrl;
  return handleCmsRedirects(req, { site, primary: main, path, url });
}

beforeEach(() => {
  resetRedirectTable();
  vi.mocked(listAllRedirects).mockResolvedValue([
    redirect('/old', { path: '/services/new' }),
    redirect('/away', { url: 'https://example.com/page' }),
    redirect('/gone', null),
    redirect('/script', { url: 'javascript:alert(1)' }),
  ]);
});

afterEach(() => {
  vi.mocked(listAllRedirects).mockReset();
});

describe('normalizeRedirectPath', () => {
  it.each([
    ['/old', '/old'],
    ['/old/', '/old'],
    ['/old).', '/old'],
    ['/caf%C3%A9-menu', '/café-menu'],
    ['/bad%E0%A4%A', '/bad%E0%A4%A'],
    ['/', '/'],
  ])('%s becomes %s', (input, expected) => {
    expect(normalizeRedirectPath(input)).toBe(expected);
  });
});

describe('redirectHref', () => {
  it('prefers the path, then the url', () => {
    expect(redirectHref(redirect('/a', { path: '/b', url: 'https://x' }))).toBe(
      '/b',
    );
    expect(redirectHref(redirect('/a', { url: 'https://x.test/' }))).toBe(
      'https://x.test/',
    );
  });

  it('skips missing and unsafe targets', () => {
    expect(redirectHref(redirect('/a', null))).toBeNull();
    expect(
      redirectHref(redirect('/a', { url: 'javascript:alert(1)' })),
    ).toBeNull();
    expect(redirectHref(redirect('/a', { url: 'mailto:a@b.test' }))).toBeNull();
  });
});

describe('handleCmsRedirects', () => {
  it('redirects a same-site path, with or without a trailing slash', async () => {
    const res = await redirectFor('/old/');
    expect(res?.headers.get('location')).toBe('http://msb.test/services/new');
  });

  it('redirects to another site', async () => {
    const res = await redirectFor('/away');
    expect(res?.headers.get('location')).toBe('https://example.com/page');
  });

  it('does nothing for unknown paths and unpublished targets', async () => {
    await expect(redirectFor('/nope')).resolves.toBeUndefined();
    await expect(redirectFor('/gone')).resolves.toBeUndefined();
    await expect(redirectFor('/script')).resolves.toBeUndefined();
  });

  it('does not redirect on other sites', async () => {
    const parks = { ...main, key: 'parks', isPrimary: false };
    await expect(redirectFor('/old', null, parks)).resolves.toBeUndefined();
    expect(listAllRedirects).not.toHaveBeenCalled();
  });

  it('does not redirect signed-in users', async () => {
    const res = await redirectFor('/old', { user: {} });
    expect(res).toBeUndefined();
    expect(listAllRedirects).not.toHaveBeenCalled();
  });

  it('fetches the table once for many requests', async () => {
    await Promise.all([redirectFor('/old'), redirectFor('/away')]);
    await redirectFor('/nope');
    expect(listAllRedirects).toHaveBeenCalledTimes(1);
  });

  it('keeps working without redirects when the CMS fails', async () => {
    vi.mocked(listAllRedirects).mockRejectedValue(new Error('down'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(redirectFor('/old')).resolves.toBeUndefined();

    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
