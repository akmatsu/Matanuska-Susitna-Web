import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';

// Plain elements in place of Next's, so the tests see the props the footer
// passes.
vi.mock('next/image', () => ({
  default: (props: ComponentProps<'img'>) => createElement('img', props),
}));
vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));
// The real one is an async Server Component that reads the session, which
// `renderToStaticMarkup` can't render.
vi.mock('./FooterAuthButtonController', () => ({
  FooterAuthButtonController: () => <button type="button">Login</button>,
}));

import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Location, Menu, MenuItem, Site } from '@msb/cms-sdk';
import { SiteFooter } from './SiteFooter';

function item(overrides: Partial<MenuItem> = {}): MenuItem {
  return {
    label: 'Contact Us',
    kind: 'link',
    href: '/departments',
    action: null,
    icon: null,
    variant: null,
    iconOnly: false,
    newTab: false,
    children: [],
    ...overrides,
  };
}

function group(label: string, children: MenuItem[]): MenuItem {
  return item({ label, kind: 'group', href: null, children });
}

// The shape matsu.gov's footer menu has in the CMS (shortened).
const footer: Menu = {
  key: 'main-footer',
  name: 'Main footer',
  items: [
    group('Engage', [
      item({ label: 'Contact Us', href: '/departments' }),
      item({ label: 'Gone', href: null }),
      item({
        label: 'Change Cookie Settings',
        kind: 'action',
        href: null,
        action: 'cookieSettings',
      }),
      item({
        label: 'Job Opportunities',
        href: 'https://www.governmentjobs.com/careers/matsugov',
        newTab: true,
      }),
    ]),
    group('Employees', [
      item({ label: 'Intranet', href: 'https://matsugovus.sharepoint.com/' }),
      item({
        label: 'Sign in',
        kind: 'action',
        href: null,
        action: 'signInOut',
      }),
    ]),
    group('Follow Us', [
      item({
        label: 'Facebook',
        href: 'https://www.facebook.com/MatSuBorough',
        icon: 'facebook',
        newTab: true,
      }),
      item({
        label: 'YouTube',
        href: 'https://www.youtube.com/user/matsuboroughvideo',
        icon: 'youtube',
      }),
    ]),
  ],
};

const address: Location = {
  id: '1',
  title: 'Main Borough Building',
  lineOne: '350 E. Dahlia Ave.',
  lineTwo: '',
  city: 'Palmer',
  state: 'AK',
  zip: '99645',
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
    logo: null,
    seo: { description: null, shareImage: null },
    homePage: null,
    footer: {
      contact: {
        id: '1',
        name: 'Main desk',
        title: null,
        phone: '907-861-7801',
        email: null,
        fax: null,
      },
      address,
      hours: 'Mon.-Fri. 8 AM - 5 PM',
    },
    menus: { main: null, header: null, footer, utility: null },
    ...overrides,
  };
}

const render = (s: Site) => renderToStaticMarkup(<SiteFooter site={s} />);

describe('SiteFooter', () => {
  const html = render(site());

  it('renders the menu groups as titled columns in a nav named Footer', () => {
    expect(html).toContain('<nav aria-label="Footer"');
    expect(html).toContain('<p class="text-lg font-semibold">Engage</p>');
    expect(html).toContain('<p class="text-lg font-semibold">Employees</p>');
    expect(html).toContain('<p class="text-lg font-semibold">Follow Us</p>');
    expect(html).toContain('href="/departments"');
    expect(html).not.toContain('Gone');
  });

  it('renders the cookie action as a button with its CMS label', () => {
    expect(html).toMatch(/<button[^>]*>Change Cookie Settings<\/button>/);
  });

  it('renders the sign-in action on the primary site', () => {
    expect(html).toContain('>Login</button>');
  });

  it('leaves out the sign-in action on other sites, and its emptied column', () => {
    const employeesOnlySignIn: Menu = {
      ...footer,
      items: [
        group('Employees', [
          item({
            label: 'Sign in',
            kind: 'action',
            href: null,
            action: 'signInOut',
          }),
        ]),
      ],
    };
    const subsite = render(
      site({
        key: 'parks',
        isPrimary: false,
        tagline: null,
        menus: { main: null, header: null, footer: employeesOnlySignIn, utility: null },
      }),
    );
    expect(subsite).not.toContain('Login');
    expect(subsite).not.toContain('Employees');
    expect(subsite).not.toContain('<nav');
  });

  it('renders a link with a social icon as a named round icon link', () => {
    expect(html).toMatch(
      /<a[^>]*href="https:\/\/www.facebook.com\/MatSuBorough"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[^>]*aria-label="Facebook \(opens in a new tab\)"/,
    );
    expect(html).toContain(
      '<span aria-hidden="true" class="size-8 text-white icon-[mdi--facebook]">',
    );
    expect(html).toMatch(
      /<a[^>]*href="https:\/\/www.youtube.com\/user\/matsuboroughvideo"[^>]*aria-label="YouTube"/,
    );
  });

  describe('a link with a visual', () => {
    const renderLink = (overrides: Partial<MenuItem>) =>
      render(
        site({
          menus: {
            main: null,
            header: null,
            utility: null,
            footer: {
              ...footer,
              items: [item({ label: 'Follow', href: '/follow', ...overrides })],
            },
          },
        }),
      );
    const visual = (key: string) => ({
      type: 'icon' as const,
      key,
      viewBox: '0 0 24 24',
      nodes: [['path', { d: 'M3,3V21H21V3' }] as [string, { d: string }]],
    });

    it('is a named round button for the social icons', () => {
      for (const key of [
        'msb:facebook',
        'msb:twitter',
        'msb:youtube',
        'msb:instagram',
        'mdi:rss',
      ]) {
        expect(renderLink({ visual: visual(key) })).toMatch(
          /<a href="\/follow" class="[^"]*rounded-full[^"]*" aria-label="Follow"><svg [^>]*aria-hidden="true"/,
        );
      }
    });

    it('shows only its label for any other icon, or none', () => {
      for (const value of [visual('mdi:facebook'), visual('mdi:home'), null]) {
        const html = renderLink({ icon: 'facebook', visual: value });
        expect(html).toMatch(/<a [^>]*href="\/follow"[^>]*>Follow<\/a>/);
        expect(html).not.toMatch(/<svg|mdi--facebook/);
      }
    });
  });

  it('opens a link in a new tab only when the CMS says so', () => {
    expect(html).toMatch(
      /<a[^>]*href="https:\/\/www.governmentjobs.com\/careers\/matsugov"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[^>]*>Job Opportunities<span class="sr-only"> \(opens in a new tab\)<\/span><\/a>/,
    );
    const intranet = html.match(
      /<a[^>]*href="https:\/\/matsugovus.sharepoint.com\/"[^>]*>/,
    )?.[0];
    expect(intranet).toBeDefined();
    expect(intranet).not.toContain('target=');
  });

  it('collects links outside a group into an untitled column, in order', () => {
    const loose = render(
      site({
        menus: {
          main: null,
          header: null,
          utility: null,
          footer: {
            ...footer,
            items: [
              item({ label: 'Privacy', href: '/privacy' }),
              item({ label: 'Accessibility', href: '/accessibility' }),
              group('Engage', [item()]),
            ],
          },
        },
      }),
    );
    expect(loose).toMatch(
      /<section[^>]*><ul[^>]*><li><a[^>]*href="\/privacy"[^>]*>Privacy<\/a><\/li><li><a[^>]*href="\/accessibility"/,
    );
    expect(loose.indexOf('Privacy')).toBeLessThan(loose.indexOf('Engage'));
  });

  it('renders no nav when the site has no footer menu', () => {
    const none = render(
      site({ menus: { main: null, header: null, footer: null, utility: null } }),
    );
    expect(none).not.toContain('<nav');
    expect(none).toContain('Return to top');
  });

  it('renders the address with a map link, and the phone and hours', () => {
    expect(html).toContain('Main Borough Building: ');
    expect(html).toContain(
      'href="https://www.google.com/maps/search/?api=1&amp;query=350%20E.%20Dahlia%20Ave.%2C%20Palmer%2C%20AK%2099645"',
    );
    expect(html).toContain('>350 E. Dahlia Ave., Palmer, AK 99645</a>');
    expect(html).toContain('href="tel:+19078617801"');
    expect(html).toContain('>(907) 861-7801</a>');
    expect(html).toContain('<span aria-hidden="true"> | </span>');
    expect(html).toContain('Hours: Mon.-Fri. 8 AM - 5 PM');
  });

  it('hides each footer detail the CMS leaves empty', () => {
    const bare = render(
      site({ footer: { contact: null, address: null, hours: null } }),
    );
    expect(bare).not.toContain('google.com/maps');
    expect(bare).not.toContain('tel:');
    expect(bare).not.toContain('Hours:');
    expect(bare).not.toContain(' | ');
    expect(bare).toMatch(/\u00a9 \d{4} Matanuska-Susitna Borough/);

    const hoursOnly = render(
      site({ footer: { contact: null, address: null, hours: '9 to 5' } }),
    );
    expect(hoursOnly).toContain('Hours: 9 to 5');
    expect(hoursOnly).not.toContain(' | ');
  });

  it('hides the phone when the footer contact has none', () => {
    const noPhone = render(
      site({
        footer: {
          ...site().footer,
          contact: { ...site().footer.contact!, phone: null },
        },
      }),
    );
    expect(noPhone).not.toContain('tel:');
    expect(noPhone).toContain('Hours: Mon.-Fri. 8 AM - 5 PM');
  });

  it('reads no hardcoded nav or app config', () => {
    for (const file of [
      'SiteFooter.tsx',
      'FooterMenu.tsx',
      'FooterDetails.tsx',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8');
      expect(source).not.toContain('primaryNav');
      expect(source).not.toContain('@matsugov/app-config');
    }
  });
});
