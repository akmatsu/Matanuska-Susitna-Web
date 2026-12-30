import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';

vi.mock('next/image', () => ({
  default: (props: ComponentProps<'img'>) => createElement('img', props),
}));
vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));
vi.mock('next/navigation', () => ({ usePathname: () => '/chalet/trails' }));
// The real search box only loads in the browser.
vi.mock('@/components/client/search/SearchDynamicWrapper', () => ({
  SearchDynamicWrapper: (props: { site: string }) => (
    <div data-search-box={props.site} />
  ),
}));

import { renderToStaticMarkup } from 'react-dom/server';
import type { Menu, MenuItem, Site } from '@msb/cms-sdk';
import { SiteHeader } from './SiteHeader';

function item(overrides: Partial<MenuItem> = {}): MenuItem {
  return {
    label: 'Item',
    kind: 'link',
    href: '/x',
    action: null,
    icon: null,
    variant: null,
    iconOnly: false,
    newTab: false,
    children: [],
    ...overrides,
  };
}

const menu = (key: string, items: MenuItem[]): Menu => ({
  key,
  name: key,
  items,
});

const main = menu('main', [
  item({ label: 'Services', href: 'https://matsu.gov/services' }),
  item({ label: 'Unpublished', href: null }),
  item({
    label: 'Search',
    kind: 'cta',
    href: 'https://matsu.gov/search',
    variant: 'primary',
    iconOnly: true,
  }),
  item({
    label: 'Cookies',
    kind: 'action',
    href: null,
    action: 'cookieSettings',
  }),
]);

const header = menu('header', [
  item({ label: 'Home', href: '/chalet' }),
  item({ label: 'Trails', href: '/chalet/trails' }),
  item({ label: 'Events', href: '/chalet/events' }),
  item({
    label: 'Rentals',
    kind: 'group',
    href: null,
    children: [
      item({ label: 'Pricing', href: '/chalet/pricing' }),
      item({ label: 'Gallery', href: '/chalet/gallery' }),
      item({ label: 'Draft page', href: null }),
    ],
  }),
  item({
    label: 'Empty group',
    kind: 'group',
    href: null,
    children: [item({ label: 'Gone', href: null })],
  }),
]);

function site(overrides: Partial<Site> = {}): Site {
  return {
    key: 'gpra',
    name: 'The Chalet',
    host: 'matsu.gov',
    pathPrefix: 'chalet',
    baseUrl: 'https://matsu.gov/chalet',
    isPrimary: false,
    tagline: 'at Government Peak',
    theme: 'default',
    themeColors: null,
    logo: null,
    seo: { description: null, shareImage: null },
    homePage: null,
    footer: { contact: null, address: null, hours: null },
    menus: { main, header, footer: null, utility: null },
    ...overrides,
  };
}

describe('SubsiteHeader', () => {
  const html = renderToStaticMarkup(<SiteHeader site={site()} />);

  it('shows the name and tagline as two title lines, linking home', () => {
    expect(html).toMatch(/<a href="\/chalet"[^>]*aria-label="The Chalet home"/);
    expect(html).toContain('>The Chalet</span>');
    expect(html).toContain('>at Government Peak</span>');
  });

  it('shows only the name without a tagline', () => {
    const plain = renderToStaticMarkup(
      <SiteHeader site={site({ tagline: null })} />,
    );
    expect(plain).toContain('>The Chalet</span>');
    expect(plain).not.toContain('Government Peak');
  });

  it('shows only the main site links, with their full addresses', () => {
    expect(html).toContain('<nav aria-label="Main site">');
    expect(html).toContain('href="https://matsu.gov/services"');
    expect(html).not.toContain('Unpublished');
    expect(html).not.toContain('Cookies');
    expect(html).not.toContain('https://matsu.gov/search');
  });

  it('searches the subsite', () => {
    expect(html).toContain('data-search-box="gpra"');
  });

  it('shows the subsite menu in the dark bar and marks the current page', () => {
    expect(html).toContain(
      '<nav aria-label="Main" class="bg-surface-primary">',
    );
    expect(html).toMatch(/href="\/chalet\/trails"[^>]*aria-current="page"/);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it('shows a group in its menu as a closed dropdown of its links', () => {
    const listId = html.match(
      /<button[^>]*aria-expanded="false"[^>]*aria-controls="([^"]+)"[^>]*>Rentals/,
    )?.[1];
    expect(listId).toBeDefined();
    const list = html
      .split(`<ul id="${listId}" hidden=""`)[1]
      .split('</ul>')[0];
    expect(list).toContain('href="/chalet/pricing"');
    expect(list).toContain('href="/chalet/gallery"');
    expect(html).not.toContain('Draft page');
    expect(html).not.toContain('Empty group');
  });

  it('marks a group when one of its links is the current page', () => {
    const button = (href: string) =>
      renderToStaticMarkup(
        <SiteHeader
          site={site({
            menus: {
              main,
              header: menu('header', [
                item({
                  label: 'Rentals',
                  kind: 'group',
                  href: null,
                  children: [item({ label: 'Child', href })],
                }),
              ]),
              footer: null,
              utility: null,
            },
          })}
        />,
      ).match(/<button[^>]*>Rentals/)?.[0];

    expect(button('/chalet/trails')).toContain('border-secondary-light');
    expect(button('/chalet/events')).not.toContain('border-secondary-light');
  });

  it('never shows a utility menu', () => {
    const withUtility = renderToStaticMarkup(
      <SiteHeader
        site={site({ menus: { main, header, footer: null, utility: main } })}
      />,
    );
    expect(withUtility).toBe(html);
  });

  it('renders no main site links nav when the menu is missing', () => {
    const none = renderToStaticMarkup(
      <SiteHeader
        site={site({
          menus: { main: null, header, footer: null, utility: null },
        })}
      />,
    );
    expect(none).not.toContain('aria-label="Main site"');
  });
});
