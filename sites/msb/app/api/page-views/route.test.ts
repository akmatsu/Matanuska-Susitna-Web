import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@msb/cms-sdk', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@msb/cms-sdk')>();
  return { ...actual, recordPageView: vi.fn() };
});
// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

import { recordPageView } from '@msb/cms-sdk';
import { POST } from './route';

function post(body: unknown) {
  return new Request('http://msb.test/api/page-views', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

afterEach(() => {
  vi.mocked(recordPageView).mockReset();
});

describe('POST /api/page-views', () => {
  it('forwards a valid view to the CMS', async () => {
    const res = await POST(post({ pageType: 'Service', pageId: 'abc_1-2' }));

    expect(res.status).toBe(204);
    expect(recordPageView).toHaveBeenCalledWith({
      pageType: 'Service',
      pageId: 'abc_1-2',
    });
  });

  it.each([
    ['not JSON', 'nope'],
    ['an unknown type', { pageType: 'Secret', pageId: '1' }],
    ['a lowercase type', { pageType: 'service', pageId: '1' }],
    ['a bad id', { pageType: 'Service', pageId: '../1' }],
    ['a long id', { pageType: 'Service', pageId: 'a'.repeat(65) }],
    ['a missing id', { pageType: 'Service' }],
    ['null', null],
  ])('rejects %s', async (_, body) => {
    const res = await POST(post(body));

    expect(res.status).toBe(400);
    expect(recordPageView).not.toHaveBeenCalled();
  });

  it('hides CMS errors from the caller', async () => {
    vi.mocked(recordPageView).mockRejectedValue(new Error('CMS down'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const res = await POST(post({ pageType: 'Park', pageId: '1' }));

    expect(res.status).toBe(204);
    expect(await res.text()).toBe('');
    errorSpy.mockRestore();
  });
});
