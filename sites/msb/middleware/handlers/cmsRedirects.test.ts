import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Redirect } from '@msb/cms-sdk';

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

function request(path: string, auth: unknown = null) {
  const url = `http://msb.test${path}`;
  return { url, nextUrl: new URL(url), auth } as never;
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
    const res = await handleCmsRedirects(request('/old/'));
    expect(res?.headers.get('location')).toBe('http://msb.test/services/new');
  });

  it('redirects to another site', async () => {
    const res = await handleCmsRedirects(request('/away'));
    expect(res?.headers.get('location')).toBe('https://example.com/page');
  });

  it('does nothing for unknown paths and unpublished targets', async () => {
    await expect(handleCmsRedirects(request('/nope'))).resolves.toBeUndefined();
    await expect(handleCmsRedirects(request('/gone'))).resolves.toBeUndefined();
    await expect(
      handleCmsRedirects(request('/script')),
    ).resolves.toBeUndefined();
  });

  it('does not redirect signed-in users', async () => {
    const res = await handleCmsRedirects(request('/old', { user: {} }));
    expect(res).toBeUndefined();
    expect(listAllRedirects).not.toHaveBeenCalled();
  });

  it('fetches the table once for many requests', async () => {
    await Promise.all([
      handleCmsRedirects(request('/old')),
      handleCmsRedirects(request('/away')),
    ]);
    await handleCmsRedirects(request('/nope'));
    expect(listAllRedirects).toHaveBeenCalledTimes(1);
  });

  it('keeps working without redirects when the CMS fails', async () => {
    vi.mocked(listAllRedirects).mockRejectedValue(new Error('down'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(handleCmsRedirects(request('/old'))).resolves.toBeUndefined();

    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
