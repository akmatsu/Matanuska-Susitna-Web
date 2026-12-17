import { beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('notFound');
  },
}));
vi.mock('@/utils/sites', () => ({ loadSite: vi.fn() }));
vi.mock('@msb/cms-sdk', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@msb/cms-sdk')>()),
  getHubPage: vi.fn(),
  getService: vi.fn(),
  getHomePage: vi.fn(),
  listPublicNotices: vi.fn(),
}));
// The views have their own tests. These stubs show what they were given.
vi.mock('./hub-pages/HubPageView', () => ({
  HubPageView: (props: {
    result: { data: { title: string } };
    siteKey: string;
  }) => <p data-site={props.siteKey}>{props.result.data.title}</p>,
}));
vi.mock('./services/[slug]/ServiceView', () => ({
  ServiceView: (props: { result: { data: { title: string } } }) => (
    <p>{props.result.data.title}</p>
  ),
}));

// Next turns an image import into its URL and size. Vitest doesn't.
vi.mock('../opengraph-image.jpg', () => ({
  default: { src: '/_next/static/media/seal.jpg', width: 1000, height: 791 },
}));

import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  getHubPage,
  getService,
  type HubPage,
  type PageDetail,
  type Site,
} from '@msb/cms-sdk';
import { loadSite } from '@/utils/sites';
import { loadSiteHomePage } from './SiteHomePage';
import Home, { generateMetadata } from './page';

const HUB_ID = '01a285fb-33fe-7f85-9e52-60702561b554';

function site(overrides: Partial<Site> = {}): Site {
  return {
    key: 'planning',
    name: 'Planning and Land Use',
    isPrimary: false,
    pathPrefix: null,
    baseUrl: 'https://planning.matsu.gov',
    seo: { description: 'Site description', shareImage: null },
    homePage: {
      type: 'hubPage',
      id: HUB_ID,
      title: 'Planning and development',
      path: '/',
      canonicalUrl: 'https://planning.matsu.gov/',
      url: null,
    },
    ...overrides,
  } as Site;
}

function hub(data: Partial<HubPage> = {}): PageDetail<HubPage> {
  return {
    data: {
      id: HUB_ID,
      title: 'Planning and development',
      description: 'Permits, plats, and land use.',
      heroImage: 'https://images.matsu.gov/hero.jpg?position=50%25%2020%25',
      ...data,
    },
    references: {},
    documentCollections: {},
  } as PageDetail<HubPage>;
}

const serviceSite = () =>
  site({
    homePage: {
      type: 'service',
      id: 's1',
      title: 'Building permits',
      path: '/services/building%20permits',
      canonicalUrl: 'https://www.matsu.gov/services/building%20permits',
      url: 'https://www.matsu.gov/services/building%20permits',
    },
  });

const params = (key = 'planning') => ({
  params: Promise.resolve({ site: key }),
  searchParams: Promise.resolve({}),
});

beforeEach(() => {
  vi.mocked(getHubPage).mockReset();
  vi.mocked(getService).mockReset();
  vi.mocked(loadSite).mockReset();
});

describe('loadSiteHomePage', () => {
  it('loads a hub page by id for the site, with its share details', async () => {
    vi.mocked(getHubPage).mockResolvedValue(hub());

    const home = await loadSiteHomePage(site());

    expect(getHubPage).toHaveBeenCalledWith(HUB_ID, {
      site: 'planning',
      revalidate: expect.any(Number),
    });
    expect(home).toMatchObject({
      title: 'Planning and development',
      description: 'Permits, plats, and land use.',
      canonicalUrl: 'https://planning.matsu.gov/',
      // The hero's focus point query is dropped.
      image: { url: 'https://images.matsu.gov/hero.jpg' },
    });
    expect(renderToStaticMarkup(home!.element)).toBe(
      '<p data-site="planning">Planning and development</p>',
    );
  });

  it('treats an empty hub description and a missing hero as none', async () => {
    vi.mocked(getHubPage).mockResolvedValue(
      hub({ description: '', heroImage: null }),
    );

    const home = await loadSiteHomePage(site());

    expect(home?.description).toBeNull();
    expect(home?.image).toBeNull();
  });

  it('returns null when the hub page is not published on the site', async () => {
    vi.mocked(getHubPage).mockResolvedValue(null);

    await expect(loadSiteHomePage(site())).resolves.toBeNull();
  });

  it('loads other page types by the slug in their path, as before', async () => {
    vi.mocked(getService).mockResolvedValue({
      data: { title: 'Building permits', description: 'Apply online.' },
    } as Awaited<ReturnType<typeof getService>>);

    const home = await loadSiteHomePage(serviceSite());

    expect(getService).toHaveBeenCalledWith('building permits', {
      site: 'planning',
      include: expect.any(Array),
      revalidate: expect.any(Number),
    });
    expect(home).toEqual({
      title: 'Building permits',
      description: 'Apply online.',
      element: expect.anything(),
    });
    // No share details, so their metadata stays as it was.
    expect(home).not.toHaveProperty('canonicalUrl');
    expect(home).not.toHaveProperty('image');
  });

  it('returns null with no home page, an unknown type, or no slug', async () => {
    await expect(
      loadSiteHomePage(site({ homePage: null })),
    ).resolves.toBeNull();
    await expect(
      loadSiteHomePage(
        site({ homePage: { ...site().homePage!, type: 'somethingNew' } }),
      ),
    ).resolves.toBeNull();
    await expect(
      loadSiteHomePage(
        site({ homePage: { ...serviceSite().homePage!, path: '/' } }),
      ),
    ).resolves.toBeNull();
    expect(getHubPage).not.toHaveBeenCalled();
    expect(getService).not.toHaveBeenCalled();
  });
});

describe('site root metadata', () => {
  it('uses the site name, hub description, canonical URL, and hero image', async () => {
    vi.mocked(loadSite).mockResolvedValue(site());
    vi.mocked(getHubPage).mockResolvedValue(hub());

    await expect(generateMetadata(params())).resolves.toEqual({
      title: 'Planning and Land Use',
      description: 'Permits, plats, and land use.',
      alternates: { canonical: 'https://planning.matsu.gov/' },
      openGraph: {
        title: 'Planning and Land Use',
        description: 'Permits, plats, and land use.',
        url: 'https://planning.matsu.gov/',
        images: [{ url: 'https://images.matsu.gov/hero.jpg' }],
      },
    });
  });

  it("falls back to the site's description, address, and share image", async () => {
    vi.mocked(loadSite).mockResolvedValue(
      site({
        homePage: { ...site().homePage!, canonicalUrl: null },
        seo: {
          description: 'Site description',
          shareImage: {
            id: 'i1',
            title: 'Seal',
            description: 'The borough seal',
            url: 'https://images.matsu.gov/seal.jpg',
            width: 1200,
            height: 630,
          },
        },
      }),
    );
    vi.mocked(getHubPage).mockResolvedValue(
      hub({ description: '', heroImage: null }),
    );

    const metadata = await generateMetadata(params());

    expect(metadata.description).toBe('Site description');
    expect(metadata.alternates).toEqual({
      canonical: 'https://planning.matsu.gov/',
    });
    expect(metadata.openGraph).toEqual({
      title: 'Planning and Land Use',
      description: 'Site description',
      url: 'https://planning.matsu.gov/',
      images: [
        { url: 'https://images.matsu.gov/seal.jpg', alt: 'The borough seal' },
      ],
    });
  });

  it('falls back to the borough seal with no hero or share image', async () => {
    vi.mocked(loadSite).mockResolvedValue(site());
    vi.mocked(getHubPage).mockResolvedValue(hub({ heroImage: null }));

    const metadata = await generateMetadata(params());

    expect(metadata.openGraph).toMatchObject({
      images: [
        {
          url: '/_next/static/media/seal.jpg',
          width: 1000,
          height: 791,
          alt: 'The Matanuska-Susitna Borough Seal',
        },
      ],
    });
  });

  it('keeps the old metadata for other home page types', async () => {
    vi.mocked(loadSite).mockResolvedValue(serviceSite());
    vi.mocked(getService).mockResolvedValue({
      data: { title: 'Building permits', description: 'Apply online.' },
    } as Awaited<ReturnType<typeof getService>>);

    await expect(generateMetadata(params())).resolves.toEqual({
      title: 'Planning and Land Use',
      description: 'Apply online.',
      alternates: { canonical: 'https://planning.matsu.gov/' },
    });
  });

  it('adds nothing for the main site', async () => {
    vi.mocked(loadSite).mockResolvedValue(
      site({ key: 'main', isPrimary: true }),
    );

    await expect(generateMetadata(params('main'))).resolves.toEqual({});
    expect(getHubPage).not.toHaveBeenCalled();
  });
});

describe('site root page', () => {
  it('renders the hub page', async () => {
    vi.mocked(loadSite).mockResolvedValue(site());
    vi.mocked(getHubPage).mockResolvedValue(hub());

    const page = (await Home(params())) as ReactElement;

    expect(renderToStaticMarkup(page)).toBe(
      '<p data-site="planning">Planning and development</p>',
    );
  });

  it("gives the site's 404 when the hub page is not published", async () => {
    vi.mocked(loadSite).mockResolvedValue(site());
    vi.mocked(getHubPage).mockResolvedValue(null);

    await expect(Home(params())).rejects.toThrow('notFound');
  });
});
