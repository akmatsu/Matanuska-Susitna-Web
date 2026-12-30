import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';

// Plain elements in place of Next's, so the tests see the props the header
// passes.
vi.mock('next/image', () => ({
  default: (props: ComponentProps<'img'>) => createElement('img', props),
}));
vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));
vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import type { IconVisual, Menu, MenuItem, Site } from '@msb/cms-sdk';
import { SiteHeader } from './SiteHeader';

function item(overrides: Partial<MenuItem> = {}): MenuItem {
  return {
    label: 'Services',
    kind: 'link',
    href: '/services',
    action: null,
    icon: null,
    variant: null,
    iconOnly: false,
    newTab: false,
    children: [],
    ...overrides,
  };
}

function menu(key: string, items: MenuItem[]): Menu {
  return { key, name: key, items };
}

// The shape matsu.gov's header menu has in the CMS: today's five links and
// its two buttons, plus a group.
const header = menu('main-header', [
  item({ label: 'Services', href: '/services' }),
  item({ label: 'Government', href: '/government' }),
  item({
    label: 'Residents',
    kind: 'group',
    href: null,
    children: [
      item({ label: 'Pay taxes', href: '/taxes' }),
      item({ label: 'Gone', href: null }),
    ],
  }),
  item({ label: 'Unpublished', href: null }),
  item({
    label: 'Change cookie settings',
    kind: 'action',
    href: null,
    action: 'cookieSettings',
  }),
  item({
    label: 'Search',
    kind: 'cta',
    href: '/search',
    icon: 'magnify',
    variant: 'primary',
    iconOnly: true,
  }),
  item({
    label: 'Get Email Updates',
    kind: 'cta',
    href: 'https://public.govdelivery.com/accounts/AKMATSUGOV/signup/47997',
    icon: 'email-fast-outline',
    variant: 'secondary',
    newTab: true,
  }),
]);

function site(menus: Partial<Site['menus']> = {}): Site {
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
    logo: null,
    seo: { description: null, shareImage: null },
    homePage: null,
    footer: { contact: null, address: null, hours: null },
    menus: { main: null, header, footer: null, utility: null, ...menus },
  };
}

// An icon that isn't in the old fixed list.
const rocket: IconVisual = {
  type: 'icon',
  key: 'mdi:rocket',
  viewBox: '0 0 24 24',
  nodes: [['path', { d: 'M3,3V21H21V3' }]],
};

const count = (html: string, text: string) => html.split(text).length - 1;

describe('SiteHeader', () => {
  const html = renderToStaticMarkup(<SiteHeader site={site()} />);

  it('renders the menu in a desktop nav and a mobile nav, both named Main', () => {
    expect(count(html, '<nav aria-label="Main"')).toBe(2);
    expect(count(html, 'href="/services"')).toBe(2);
    expect(count(html, 'href="/government"')).toBe(2);
  });

  it('leaves out items with no href, and actions', () => {
    expect(html).not.toContain('Unpublished');
    expect(html).not.toContain('Gone');
    expect(html).not.toContain('Change cookie settings');
  });

  it('renders a group as a closed disclosure on wide screens', () => {
    expect(html).toMatch(
      /<button[^>]*type="button"[^>]*aria-expanded="false"[^>]*aria-controls="([^"]+)"[^>]*>Residents/,
    );
    const listId = html.match(/aria-controls="([^"]+)"/)?.[1];
    expect(html).toContain(`<ul id="${listId}" hidden=""`);
  });

  it('renders a group as a named nested list in the mobile menu', () => {
    expect(html).toContain('<ul aria-label="Residents"');
    expect(count(html, 'href="/taxes"')).toBe(2);
  });

  it('names an icon-only button by its label and hides the icon', () => {
    expect(html).toMatch(/href="\/search"[^>]*title="Search"/);
    expect(html).toMatch(/href="\/search"[^>]*aria-label="Search"/);
    expect(html).toContain(
      'aria-hidden="true" class="size-6 mr-2 shrink-0 lg:mr-0 icon-[mdi--magnify]"',
    );
    expect(html).toContain('<span class="lg:hidden">Search</span>');
  });

  describe('an icon-only button with a visual', () => {
    const renderSearch = (overrides: Partial<MenuItem>) =>
      renderToStaticMarkup(
        <SiteHeader
          site={site({
            header: menu('h', [
              item({
                label: 'Search',
                kind: 'cta',
                href: '/search',
                iconOnly: true,
                ...overrides,
              }),
            ]),
          })}
        />,
      );

    it('draws the visual and keeps its name', () => {
      const html = renderSearch({ icon: null, visual: rocket });

      expect(html).toMatch(/href="\/search"[^>]*aria-label="Search"/);
      expect(html).toMatch(
        /<svg [^>]*aria-hidden="true"[^>]*class="size-6 mr-2 shrink-0 lg:mr-0"/,
      );
      expect(html).toContain('<span class="lg:hidden">Search</span>');
    });

    it('shows its label when there is no icon to draw', () => {
      for (const visual of [null, { ...rocket, nodes: [] }]) {
        const html = renderSearch({ icon: 'magnify', visual });

        expect(html).not.toContain('mdi--magnify');
        expect(html).not.toContain('<span class="lg:hidden">');
        expect(html).toMatch(/<a [^>]*href="\/search"[^>]*>Search<\/a>/);
      }
    });
  });

  it('opens new tab links in a new tab and says so', () => {
    expect(html).toMatch(
      /href="https:\/\/public\.govdelivery\.com[^"]*"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/,
    );
    expect(html).toContain(
      '<span class="sr-only"> (opens in a new tab)</span>',
    );
    expect(html).toContain('icon-[mdi--email-fast-outline]');
  });

  it('keeps other buttons in the same tab, even with a full address', () => {
    expect(html).toMatch(/href="\/search"[^>]*target="_self"/);
  });

  it('renders no nav and no mobile menu button without a header menu', () => {
    const empty = renderToStaticMarkup(
      <SiteHeader site={site({ header: null })} />,
    );
    expect(empty).not.toContain('<nav');
    expect(empty).not.toContain('Open menu');

    const nothingToShow = renderToStaticMarkup(
      <SiteHeader site={site({ header: menu('h', [item({ href: null })]) })} />,
    );
    expect(nothingToShow).not.toContain('<nav');
  });

  it('renders the utility menu above the header only when there is one', () => {
    expect(html).not.toContain('aria-label="Utility"');

    const withUtility = renderToStaticMarkup(
      <SiteHeader
        site={site({
          utility: menu('utility', [
            item({ label: 'Employees', href: '/employees' }),
          ]),
        })}
      />,
    );
    expect(withUtility).toMatch(
      /^<nav aria-label="Utility"[^>]*>.*href="\/employees".*<\/nav><header/,
    );
  });

  it('does not read the hardcoded primaryNav', () => {
    const source = readFileSync(new URL('./SiteHeader.tsx', import.meta.url));
    expect(source.toString()).not.toContain('primaryNav');
  });
});
