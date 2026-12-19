import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';

// Plain elements in place of Next's, so the tests see the props the logo
// passes instead of the image loader's output.
vi.mock('next/image', () => ({
  default: (props: ComponentProps<'img'>) => createElement('img', props),
}));
vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));

import { renderToStaticMarkup } from 'react-dom/server';
import type { CmsImage, Site } from '@msb/cms-sdk';
import { SiteLogo } from './SiteLogo';
import { FooterLogo } from '../SiteFooter/FooterLogo';

const seal: CmsImage = {
  id: 'img1',
  title: 'Borough seal',
  description: 'The seal of the Matanuska-Susitna Borough',
  url: 'https://images.matsu.gov/logo.png',
  width: 500,
  height: 500,
};

function site(overrides: Partial<Site> = {}): Site {
  return {
    key: 'main',
    name: 'Matanuska-Susitna Borough',
    host: 'matsu.gov',
    pathPrefix: null,
    baseUrl: 'https://matsu.gov',
    isPrimary: true,
    tagline: null,
    theme: 'default',
    themeColors: null,
    logo: seal,
    seo: { description: null, shareImage: null },
    homePage: null,
    footer: { contact: null, address: null, hours: null },
    menus: { main: null, header: null, footer: null, utility: null },
    ...overrides,
  };
}

const planning = site({
  key: 'planning',
  name: 'Planning',
  pathPrefix: 'planning',
  isPrimary: false,
  tagline: null,
  logo: { ...seal, description: 'Planning logo', width: 400, height: 100 },
});

describe('SiteLogo', () => {
  it('links the main site logo and name to the home page', () => {
    const html = renderToStaticMarkup(<SiteLogo site={site()} />);
    expect(html).toContain('href="/"');
    expect(html).toContain('aria-label="Matanuska-Susitna Borough home"');
    expect(html).toContain('alt="The seal of the Matanuska-Susitna Borough"');
    expect(html).toContain('src="https://images.matsu.gov/logo.png"');
    expect(html).toContain('width="56" height="56"');
    expect(html).toContain('>Matanuska-Susitna Borough</span>');
  });

  it('links a subsite to its own root and keeps a wide logo wide', () => {
    const html = renderToStaticMarkup(<SiteLogo site={planning} />);
    expect(html).toContain('href="/planning"');
    expect(html).toContain('aria-label="Planning home"');
    expect(html).toContain('alt="Planning logo"');
    expect(html).toContain('width="224" height="56"');
  });

  it.each([
    ['no logo', null],
    ['a logo with no file', { ...seal, url: null }],
  ])('shows only the name for %s', (_, logo) => {
    const html = renderToStaticMarkup(<SiteLogo site={site({ logo })} />);
    expect(html).not.toContain('<img');
    expect(html).toContain('>Matanuska-Susitna Borough</span>');
  });

  it('treats a logo with no stored size as square', () => {
    const logo = { ...seal, width: null, height: null };
    const html = renderToStaticMarkup(<SiteLogo site={site({ logo })} />);
    expect(html).toContain('width="56" height="56"');
  });
});

describe('FooterLogo', () => {
  it('links the logo and name to the site root', () => {
    const html = renderToStaticMarkup(<FooterLogo site={planning} />);
    expect(html).toContain('href="/planning"');
    expect(html).toContain('aria-label="Planning home"');
    expect(html).toContain('width="320" height="80"');
    expect(html).toContain('>Planning</span>');
  });

  it('shows only the name when the site has no logo', () => {
    const html = renderToStaticMarkup(
      <FooterLogo site={site({ logo: null })} />,
    );
    expect(html).not.toContain('<img');
    expect(html).toContain('>Matanuska-Susitna Borough</span>');
  });
});
