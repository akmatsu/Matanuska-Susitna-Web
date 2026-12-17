import { beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));
vi.mock('next/navigation', () => ({
  redirect: (path: string) => {
    throw new Error(`redirect:${path}`);
  },
}));
vi.mock('@/utils/sites', () => ({ loadSite: vi.fn() }));
vi.mock('@msb/cms-sdk', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@msb/cms-sdk')>()),
  getHubPageDraft: vi.fn(),
}));
// The view has its own tests. This stub shows what it was given.
vi.mock('../HubPageView', () => ({
  HubPageView: (props: {
    result: { data: { title: string } };
    siteKey: string;
  }) => <p data-site={props.siteKey}>{props.result.data.title}</p>,
}));

import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CmsApiError,
  getHubPageDraft,
  type HubPage,
  type PageDetail,
  type Site,
} from '@msb/cms-sdk';
import { loadSite } from '@/utils/sites';
import HubPageDraftPage, { metadata } from './page';

const link = { id: 'd1', expires: '1763000000', signature: 'sig' };

const draft = {
  data: { title: 'Planning and development (draft)' },
  references: {},
  documentCollections: {},
} as unknown as PageDetail<HubPage>;

function site(key: string, pathPrefix: string | null) {
  return { key, pathPrefix } as Site;
}

/**
 * Renders the page. `DraftPreview` is an async component, which
 * `renderToStaticMarkup` can't render, so it is called directly here.
 */
async function render(
  siteKey: string,
  searchParams: Record<string, string | string[] | undefined>,
) {
  const page = (await HubPageDraftPage({
    params: Promise.resolve({ site: siteKey }),
    searchParams: Promise.resolve(searchParams),
  })) as ReactElement<object, (props: object) => Promise<ReactElement>>;
  return renderToStaticMarkup(await page.type(page.props));
}

describe('hub page draft preview', () => {
  beforeEach(() => {
    vi.mocked(loadSite).mockReset();
    vi.mocked(getHubPageDraft).mockReset();
  });

  it('is never indexed and sends no referrer', () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.referrer).toBe('no-referrer');
    expect(metadata.title).toBe('Hub Page Draft');
  });

  it("loads the draft for the request's site and renders it", async () => {
    vi.mocked(loadSite).mockResolvedValue(site('planning', 'planning'));
    vi.mocked(getHubPageDraft).mockResolvedValue(draft);

    const html = await render('planning', link);

    expect(loadSite).toHaveBeenCalledWith('planning');
    expect(getHubPageDraft).toHaveBeenCalledWith(
      { id: 'd1', expires: 1763000000, signature: 'sig' },
      { site: 'planning' },
    );
    expect(html).toBe(
      '<p data-site="planning">Planning and development (draft)</p>',
    );
  });

  it.each([
    {
      name: 'a path-prefix site',
      key: 'planning',
      prefix: 'planning',
      to: '/planning',
    },
    { name: 'a site on its own host', key: 'parks', prefix: null, to: '/' },
  ])(
    "redirects to the site's home page when the draft is gone, on $name",
    async ({ key, prefix, to }) => {
      vi.mocked(loadSite).mockResolvedValue(site(key, prefix));
      vi.mocked(getHubPageDraft).mockResolvedValue(null);

      await expect(render(key, link)).rejects.toThrow(`redirect:${to}`);
    },
  );

  it("redirects to the site's home page without an id", async () => {
    vi.mocked(loadSite).mockResolvedValue(site('planning', 'planning'));

    await expect(render('planning', {})).rejects.toThrow('redirect:/planning');
    expect(getHubPageDraft).not.toHaveBeenCalled();
  });

  it('shows the invalid link message when the CMS rejects the link', async () => {
    vi.mocked(loadSite).mockResolvedValue(site('planning', 'planning'));
    vi.mocked(getHubPageDraft).mockRejectedValue(
      new CmsApiError({ status: 403, message: 'No.', path: '/x' }),
    );

    const html = await render('planning', link);

    expect(html).toContain('<h1>Preview link not valid</h1>');
  });
});
