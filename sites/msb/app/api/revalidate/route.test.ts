import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));
vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }));

import { revalidateTag } from 'next/cache';
import { POST } from './route';

const SECRET = 'test-secret';

function sign(timestamp: string, body: string, secret = SECRET) {
  const hex = createHmac('sha256', secret)
    .update(`${timestamp}.${body}`)
    .digest('hex');
  return `sha256=${hex}`;
}

function webhook(
  body: unknown,
  options: { timestamp?: string; signature?: string } = {},
) {
  const raw = typeof body === 'string' ? body : JSON.stringify(body);
  const timestamp = options.timestamp ?? String(Math.floor(Date.now() / 1000));
  return new Request('http://msb.test/api/revalidate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CMS-Timestamp': timestamp,
      'X-CMS-Signature': options.signature ?? sign(timestamp, raw),
    },
    body: raw,
  });
}

beforeEach(() => {
  vi.stubEnv('CMS_REVALIDATE_SECRET', SECRET);
});

afterEach(() => {
  vi.mocked(revalidateTag).mockReset();
  vi.unstubAllEnvs();
});

describe('POST /api/revalidate', () => {
  it('expires specific tags right away', async () => {
    const res = await POST(
      webhook({ tags: ['cms:parks', 'cms:parks:lazy-moose'], timestamp: 1 }),
    );

    expect(res.status).toBe(204);
    expect(revalidateTag).toHaveBeenCalledWith('cms:parks', { expire: 0 });
    expect(revalidateTag).toHaveBeenCalledWith('cms:parks:lazy-moose', {
      expire: 0,
    });
  });

  it('marks the global tag stale instead of expiring it', async () => {
    const res = await POST(webhook({ tags: ['cms'] }));

    expect(res.status).toBe(204);
    expect(revalidateTag).toHaveBeenCalledWith('cms', 'max');
  });

  it('revalidates each tag once', async () => {
    await POST(webhook({ tags: ['cms:alerts', 'cms:alerts'] }));
    expect(revalidateTag).toHaveBeenCalledTimes(1);
  });

  it('rejects a bad signature', async () => {
    const timestamp = String(Math.floor(Date.now() / 1000));
    const body = JSON.stringify({ tags: ['cms'] });
    const res = await POST(
      webhook(body, { timestamp, signature: sign(timestamp, body, 'wrong') }),
    );

    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('rejects a missing signature', async () => {
    const res = await POST(webhook({ tags: ['cms'] }, { signature: '' }));
    expect(res.status).toBe(401);
  });

  it('rejects an old request', async () => {
    const old = String(Math.floor(Date.now() / 1000) - 10 * 60);
    const res = await POST(webhook({ tags: ['cms'] }, { timestamp: old }));
    expect(res.status).toBe(401);
  });

  it('rejects a body whose signature was made for another body', async () => {
    const timestamp = String(Math.floor(Date.now() / 1000));
    const signature = sign(timestamp, JSON.stringify({ tags: ['cms:alerts'] }));
    const res = await POST(
      webhook({ tags: ['cms'] }, { timestamp, signature }),
    );
    expect(res.status).toBe(401);
  });

  it.each([
    ['not JSON', 'nope'],
    ['no tags', { tags: [] }],
    ['a tag that is not a CMS tag', { tags: ['posts'] }],
    ['a tag with odd characters', { tags: ['cms:parks:<script>'] }],
    ['too many tags', { tags: Array.from({ length: 65 }, () => 'cms') }],
  ])('rejects %s', async (_, body) => {
    const res = await POST(webhook(body));

    expect(res.status).toBe(400);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('fails loudly when the secret is not set', async () => {
    vi.stubEnv('CMS_REVALIDATE_SECRET', '');
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const res = await POST(webhook({ tags: ['cms'] }));

    expect(res.status).toBe(500);
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
