import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// `server-only` throws outside a React Server Components build.
vi.mock('server-only', () => ({}));

// The `@matsugov/ui` barrel can't load outside a Next build (see
// RichContent.test.tsx). Stub the pieces the layout uses from it, except
// the cards, which load fine on their own. The Hero stub shows the props
// it gets, so the tests can check them.
vi.mock('@matsugov/ui', async () => ({
  ...(await vi.importActual<object>('@matsugov/ui/Card')),
  Hero: (props: {
    image?: string;
    alt?: string;
    className?: string;
    children?: React.ReactNode;
  }) => (
    <section
      data-hero=""
      data-image={props.image}
      data-alt={props.alt}
      className={props.className}
    >
      {props.children}
    </section>
  ),
  Callout: (props: { children?: React.ReactNode }) => (
    <aside>{props.children}</aside>
  ),
  Button: (props: { children?: React.ReactNode }) => (
    <button>{props.children}</button>
  ),
  Pagination: () => null,
}));

// Plain elements in place of Next's, so the tests see the props the
// widgets pass instead of the image loader's output.
vi.mock('next/image', () => ({
  // `fill` isn't an `<img>` attribute.
  default: (props: ComponentProps<'img'> & { fill?: boolean }) =>
    createElement('img', { ...props, fill: undefined }),
}));
vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));

// The real search box only loads in the browser.
vi.mock('@/components/client/search/SearchDynamicWrapper', () => ({
  SearchDynamicWrapper: (props: {
    site: string;
    placeholder?: string | null;
    autoFocus?: boolean;
  }) => (
    <div
      data-search-box={props.site}
      data-placeholder={props.placeholder ?? ''}
      data-autofocus={String(props.autoFocus)}
    />
  ),
}));

import type { HubPage, PageDetail, PageLayoutSection } from '@msb/cms-sdk';
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HubPageView } from '@/app/[site]/hub-pages/HubPageView';
import planningJson from './__fixtures__/planning-and-development.json';
import editedJson from './__fixtures__/planning-and-development.edited.json';
import quickLinksJson from './__fixtures__/quick-links.json';
import recreationJson from './__fixtures__/recreation.json';

// The fixtures are real responses from the seeded local CMS. See the
// Testing section of docs/plans/hub-pages.md.
const planning = planningJson as unknown as PageDetail<HubPage>;
const edited = editedJson as unknown as PageDetail<HubPage>;
const quickLinks = quickLinksJson as unknown as PageDetail<HubPage>;
const recreation = recreationJson as unknown as PageDetail<HubPage>;

function render(result: PageDetail<HubPage>, siteKey = 'planning') {
  return renderToStaticMarkup(
    <HubPageView result={result} siteKey={siteKey} />,
  );
}

/** Heading levels in document order, like a screen reader's heading list. */
function headingLevels(html: string) {
  return [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
}

/** Checks the page has one h1, first, and that no level is skipped. */
function expectValidHeadings(html: string) {
  const levels = headingLevels(html);
  expect(levels[0]).toBe(1);
  expect(levels.filter((level) => level === 1)).toHaveLength(1);
  levels.forEach((level, i) => {
    if (i > 0) expect(level).toBeLessThanOrEqual(levels[i - 1] + 1);
  });
}

/**
 * The markup of the section that contains `marker`: from its wrapper tag
 * to the next section's wrapper tag.
 */
function sectionMarkup(html: string, marker: string) {
  const starts = [
    ...html.matchAll(
      /<(?:section|div)[^>]*><div class="mx-auto max-w-6xl px-4 py-12">/g,
    ),
  ].map((m) => m.index);
  const at = html.indexOf(marker);
  expect(at).toBeGreaterThan(-1);
  const start = starts.filter((i) => i < at).at(-1) ?? 0;
  const end = starts.find((i) => i > at);
  return html.slice(start, end);
}

function withSections(
  result: PageDetail<HubPage>,
  sections: unknown[],
): PageDetail<HubPage> {
  return {
    ...result,
    data: {
      ...result.data,
      layout: {
        ...result.data.layout,
        sections: sections as PageLayoutSection[],
      },
    },
  };
}

function textWidget(key: string, text: string, heading: string | null = null) {
  return {
    type: 'text',
    key,
    heading,
    variant: 'plain',
    content: {
      type: 'doc',
      content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
    },
  };
}

let warn: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  // Skipped widgets log a warning each.
  warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('PageLayoutHero', () => {
  it('shows a solid band for a compact hero without an image', () => {
    const html = render(planning);

    expect(html).toContain(
      '<h1 class="text-3xl font-bold md:text-4xl">Planning and development</h1>',
    );
    expect(html).toMatch(/<div class="bg-surface-primary [^"]*min-h-20/);
    expect(html).not.toContain('data-hero');
    // Its only search is the quick search widget, further down.
    expect(html.slice(0, html.indexOf('<h2'))).not.toContain('<search');
  });

  it('shows a large hero with the image as decoration', () => {
    const html = render({
      ...recreation,
      data: {
        ...recreation.data,
        heroImage: 'https://example.com/hero.jpg?position=50%25%2020%25',
      },
    });

    expect(html).toContain(
      'data-image="https://example.com/hero.jpg?position=50%25%2020%25"',
    );
    expect(html).toContain('data-alt=""');
    expect(html).toMatch(/data-hero="" [^>]*class="[^"]*min-h-37\.5/);
    expect(html).toContain(
      '<h1 class="text-3xl font-bold md:text-4xl">Recreation</h1>',
    );
  });

  it('puts the search in a named landmark that does not take focus', () => {
    const html = render(recreation, 'parks');

    expect(html).toContain('<search aria-label="Site search"');
    expect(html).toContain('data-search-box="parks"');
    expect(html).toContain('data-autofocus="false"');
    // The search comes after the h1, inside the hero panel.
    expect(html.indexOf('data-search-box')).toBeGreaterThan(
      html.indexOf('<h1'),
    );
  });

  it('lines the panel up with the content column, at its start', () => {
    const html = render({
      ...recreation,
      data: {
        ...recreation.data,
        heroImage: 'https://example.com/hero.jpg',
      },
    });
    const hero = html.slice(0, html.indexOf('<h2'));

    // The same column as the sections: `max-w-6xl` with `px-4`.
    expect(hero).toContain('<div class="mx-auto w-full max-w-6xl px-4">');
    expect(hero).toMatch(/<div class="bg-surface-primary\/85 [^"]*max-w-xl/);
    expect(hero).not.toContain('justify-center');
  });

  describe('description and buttons', () => {
    const button = (label: string, variant: string, href: string | null) => ({
      label,
      variant,
      href,
      target: {
        type: 'page',
        id: label,
        title: label,
        path: null,
        canonicalUrl: null,
        url: null,
      },
    });

    function renderHero(hero: Record<string, unknown>, variant = 'large') {
      return render({
        ...recreation,
        data: {
          ...recreation.data,
          layout: {
            ...recreation.data.layout,
            hero: { ...recreation.data.layout.hero, variant, ...hero },
          },
        },
      } as unknown as PageDetail<HubPage>);
    }

    it('uses the hero title as the h1, and the page title without one', () => {
      const withTitle = renderHero({ title: 'Your Basecamp for Adventure' });
      expect(withTitle).toMatch(/<h1[^>]*>Your Basecamp for Adventure<\/h1>/);

      for (const title of [null, undefined, '  ']) {
        const html = renderHero({ title });
        expect(html).toMatch(
          new RegExp(`<h1[^>]*>${recreation.data.title}</h1>`),
        );
      }
    });

    it('shows the description after the h1, in the panel', () => {
      const html = renderHero({ description: 'Plan your visit.' });

      expect(html.indexOf('Plan your visit.')).toBeGreaterThan(
        html.indexOf('<h1'),
      );
      expect(html).toContain(
        '<p class="text-lg md:text-xl">Plan your visit.</p>',
      );
    });

    it('shows the buttons as links in order, after the description', () => {
      const html = renderHero({
        description: 'Plan your visit.',
        buttons: [
          button('Reserve the Chalet', 'primary', '/chalet/reserve'),
          button('Explore the Trails', 'secondary', '/chalet/trails'),
        ],
      });

      expect(html).toMatch(
        /<a [^>]*href="\/chalet\/reserve"[^>]*>Reserve the Chalet<\/a>/,
      );
      expect(html.indexOf('Reserve the Chalet')).toBeLessThan(
        html.indexOf('Explore the Trails'),
      );
      expect(html.indexOf('Reserve the Chalet')).toBeGreaterThan(
        html.indexOf('Plan your visit.'),
      );
      // The primary button uses the accent color, the secondary the
      // site's primary color.
      expect(html).toMatch(
        /<a [^>]*class="[^"]*bg-secondary[^"]*"[^>]*>Reserve/,
      );
      expect(html).toMatch(/<a [^>]*class="[^"]*bg-primary[^"]*"[^>]*>Explore/);
    });

    it('shows the icon of a button before its label', () => {
      const icon = {
        type: 'icon',
        key: 'mdi:square',
        viewBox: '0 0 24 24',
        nodes: [['path', { d: 'M3,3V21H21V3' }]],
      };
      const html = renderHero({
        buttons: [
          { ...button('Reserve', 'primary', '/reserve'), visual: icon },
          { ...button('Explore', 'secondary', '/trails'), visual: null },
        ],
      });

      expect(html).toMatch(
        /<a [^>]*href="\/reserve"[^>]*><svg [^>]*aria-hidden="true"[^>]*>.*?<\/svg>Reserve<\/a>/,
      );
      expect(html).toMatch(/<a [^>]*href="\/trails"[^>]*>Explore<\/a>/);
    });

    it('leaves out buttons with no label or no safe link, and keeps two', () => {
      const html = renderHero({
        buttons: [
          button('  ', 'primary', '/a'),
          button('Unpublished', 'primary', null),
          button('Unsafe', 'primary', 'javascript:alert(1)'),
          button('One', 'primary', '/one'),
          button('Two', 'secondary', '/two'),
          button('Three', 'secondary', '/three'),
        ],
      });

      expect(html).not.toMatch(/Unpublished|Unsafe|javascript/);
      expect(html).toContain('>One</a>');
      expect(html).toContain('>Two</a>');
      expect(html).not.toContain('Three');
    });

    it('shows nothing extra when the CMS sends neither', () => {
      const html = renderHero({ description: null, buttons: [] });

      expect(html.slice(0, html.indexOf('<h2'))).not.toMatch(/<a |<p /);
    });

    it('shows them under the h1 when the hero is none', () => {
      const html = renderHero(
        {
          description: 'Plan your visit.',
          buttons: [button('Reserve', 'primary', '/reserve')],
        },
        'none',
      );

      expect(html).toContain('<h1 class="text-4xl font-bold">Recreation</h1>');
      expect(html).toContain('<p class="text-lg">Plan your visit.</p>');
      expect(html).toContain('>Reserve</a>');
    });
  });

  it('passes the search placeholder', () => {
    const html = render({
      ...recreation,
      data: {
        ...recreation.data,
        layout: {
          ...recreation.data.layout,
          hero: {
            ...recreation.data.layout.hero,
            searchPlaceholder: 'Find a park',
          },
        },
      },
    });

    expect(html).toContain('data-placeholder="Find a park"');
  });

  it('shows a plain visible h1 when the hero is none', () => {
    const html = render(quickLinks);

    expect(html).toContain('<h1 class="text-4xl font-bold">Quick links</h1>');
    expect(html).not.toContain('bg-surface-primary');
  });

  it('treats an unknown variant like none', () => {
    const html = render({
      ...planning,
      data: {
        ...planning.data,
        layout: {
          ...planning.data.layout,
          hero: {
            ...planning.data.layout.hero,
            variant: 'huge' as 'large',
          },
        },
      },
    });

    expect(html).toContain('<h1 class="text-4xl font-bold">');
  });
});

describe('PageLayout headings', () => {
  it.each([
    ['Planning and development', planning],
    ['Quick links', quickLinks],
    ['Recreation', recreation],
    ['the edited fixture', edited],
  ])('has one h1 and no skipped levels on %s', (_, result) => {
    expectValidHeadings(render(result));
  });

  it('makes a widget heading h3 under a section heading', () => {
    const html = render(planning);

    expect(html).toContain(
      '<h2 id="layout-s1-heading" class="mb-6 text-3xl font-bold">About planning</h2>',
    );
    expect(html).toContain(
      '<h3 id="layout-s1c1w0-heading" class="mb-4 text-2xl font-bold">Our work</h3>',
    );
  });

  it('makes a widget heading h2 in a section without one', () => {
    const html = render(recreation);

    expect(html).toContain(
      '<h2 id="layout-s0c0w0-heading" class="mb-4 text-2xl font-bold">About</h2>',
    );
  });

  it('moves headings and step titles inside text to fit', () => {
    const html = render(edited);

    // Under "Our work" (h3): the editor's h1 and h2 become h4 and h5, and
    // the steps under the h2 are h6.
    expect(html).toContain('<h4>How we work</h4>');
    expect(html).toContain('<h5>Apply</h5>');
    expect(html).toContain('<h6 class="m-0 text-xl font-bold">Submit</h6>');
    expect(html).toContain('<h6 class="m-0 text-xl font-bold">Review</h6>');
    // Under "More" (h2), with no widget heading: steps before any heading
    // are h3.
    expect(html).toContain('<h3 class="m-0 text-xl font-bold">Start here</h3>');
  });
});

describe('PageLayout sections', () => {
  it('names a section with a heading and uses a div without one', () => {
    const planningHtml = render(planning);
    expect(planningHtml).toContain(
      '<section aria-labelledby="layout-s1-heading" class="bg-msb-base-lightest">',
    );
    expect(planningHtml).toContain(
      '<section aria-labelledby="layout-s4-heading">',
    );

    const quickHtml = render(quickLinks);
    expect(quickHtml).not.toContain('<section');
    expect(quickHtml).not.toContain('aria-labelledby');
  });

  it('uses the grid for each layout and keeps empty columns', () => {
    const html = render(edited);

    const column = '<div class="flex min-w-0 flex-col gap-8">';
    // half (s1): two columns from md.
    const half = sectionMarkup(html, 'layout-s1-heading');
    expect(half).toContain(
      `<div class="grid grid-cols-1 gap-8 md:grid-cols-2">${column}`,
    );
    expect(half.split(column)).toHaveLength(3);
    // thirds (s4): three columns from lg.
    const thirds = sectionMarkup(html, 'layout-s4-heading');
    expect(thirds).toContain(
      `<div class="grid grid-cols-1 gap-8 lg:grid-cols-3">${column}`,
    );
    expect(thirds.split(column)).toHaveLength(4);
    // twoThirdsRight (s6): an empty narrow column, then the wide one.
    expect(sectionMarkup(html, 'layout-s6-heading')).toContain(
      '<div class="grid grid-cols-1 gap-8 md:grid-cols-3"><div class="flex min-w-0 flex-col gap-8"></div><div class="flex min-w-0 flex-col gap-8 md:col-span-2">',
    );
  });

  it('spans the first column for twoThirdsLeft', () => {
    const html = render(recreation);

    expect(html).toContain(
      '<div class="grid grid-cols-1 gap-8 md:grid-cols-3"><div class="flex min-w-0 flex-col gap-8 md:col-span-2">',
    );
  });

  it('treats an unknown layout as full', () => {
    const html = render(edited);
    const section = sectionMarkup(html, 'Unknown layout.');

    expect(section).toContain(
      '<div class="grid grid-cols-1 gap-8"><div class="flex min-w-0 flex-col gap-8">',
    );
    expect(section.match(/flex min-w-0 flex-col/g)).toHaveLength(1);
  });

  it('keeps the DOM order equal to the column order', () => {
    const html = render(
      withSections(planning, [
        {
          key: 'a',
          heading: null,
          layout: 'twoThirdsRight',
          background: 'none',
          columns: [
            { widgets: [textWidget('a0', 'Narrow column')] },
            { widgets: [textWidget('a1', 'Wide column')] },
          ],
        },
      ]),
    );

    expect(html.indexOf('Narrow column')).toBeLessThan(
      html.indexOf('Wide column'),
    );
    expect(html).not.toMatch(/\border-|flex-col-reverse|flex-row-reverse/);
  });

  it('only renders as many columns as the layout has', () => {
    const html = render(
      withSections(planning, [
        {
          key: 'a',
          heading: null,
          layout: 'full',
          background: 'none',
          columns: [
            { widgets: [textWidget('a0', 'First column')] },
            { widgets: [textWidget('a1', 'Extra column')] },
          ],
        },
      ]),
    );

    expect(html).toContain('First column');
    expect(html).not.toContain('Extra column');
  });

  it('uses the muted background only for muted sections', () => {
    const html = render(planning);

    expect(sectionMarkup(html, 'layout-s1-heading')).toContain(
      'class="bg-msb-base-lightest"',
    );
    // Only the band's own tag: cards inside have their own background.
    expect(html).toContain('<section aria-labelledby="layout-s4-heading">');
  });

  describe('section backgrounds', () => {
    function oneSection(background: string, variant = 'plain') {
      return render(
        withSections(planning, [
          {
            key: 'a',
            heading: 'Band',
            layout: 'full',
            background,
            columns: [
              {
                widgets: [{ ...textWidget('a0', 'Band text'), variant }],
              },
            ],
          },
        ] as unknown as PageLayoutSection[]),
      );
    }

    it('gives accent and dark sections their own token colors', () => {
      expect(oneSection('accent')).toContain(
        'class="bg-section-accent text-section-accent-foreground"',
      );
      expect(oneSection('dark')).toContain(
        'class="bg-section-dark text-section-dark-foreground"',
      );
    });

    it('treats an unknown background as none', () => {
      const html = oneSection('sparkly');

      expect(html).toContain('<section aria-labelledby="layout-a-heading">');
      expect(html).not.toMatch(/bg-section|bg-msb-base-lightest/);
    });

    it('uses light text and links for plain text on a dark section', () => {
      const html = oneSection('dark');

      expect(html).toContain('prose-invert');
      expect(html).toContain('prose-a:text-section-dark-foreground');
      expect(html).not.toContain('prose-a:text-primary');
    });

    it('keeps dark text on a text card inside a dark section', () => {
      const html = oneSection('dark', 'card');

      expect(html).toContain('bg-white');
      expect(html).toContain('text-ink');
      expect(html).not.toContain('prose-invert');
    });

    it('keeps the default text colors on other backgrounds', () => {
      for (const background of ['none', 'muted', 'accent']) {
        const html = oneSection(background);

        expect(html).toContain('prose-a:text-primary');
        expect(html).not.toContain('prose-invert');
      }
    });
  });

  it('leaves out sections whose widgets were all skipped', () => {
    const html = render(edited);

    const warnings = warn.mock.calls.flat().join('\n');

    // s7 has page cards with no items, featured links whose only link is
    // unsafe, and highlights whose only highlight links nowhere.
    expect(html).not.toContain('All skipped');
    expect(html).not.toContain('Bad link');
    expect(html).not.toContain('javascript:');
    expect(html).not.toContain('Links nowhere');
    for (const key of ['s7c0w0', 's7c0w1', 's7c0w2']) {
      expect(warnings).toMatch(new RegExp(`"${key}".*isn't valid`));
    }
    // s0 still shows its featured links, without the unknown type and the
    // malformed text widget.
    expect(html).toContain('Popular links');
    expect(html).not.toContain('Broken');
    expect(warnings).toContain('"mapEmbed"');
    expect(warnings).toMatch(/"s0c0w2".*isn't valid/);
  });

  it('wraps a card text widget in a bordered panel', () => {
    const html = render(planning);

    expect(sectionMarkup(html, 'layout-s1-heading')).toContain(
      '<div class="border-msb-base-lighter rounded-sm border bg-white p-6"><h3',
    );
  });

  it('renders every widget in the seeded Planning page', () => {
    const html = render(planning);

    expect(warn).not.toHaveBeenCalled();
    // featuredLinks: buttons (s0) and cards (s1).
    expect(sectionMarkup(html, 'Popular links')).toMatch(
      /<a [^>]*href="\/planning\/plans\/[^"]*"[^>]*>.*Plans<\/span><\/a>/,
    );
    expect(html).toContain('<ul aria-labelledby="layout-s1c0w0-heading"');
    // pageCards (s2, s4) and highlights as a list (s2) and a grid (s4).
    expect(html).toContain('<ul aria-labelledby="layout-s2c0w0-heading"');
    expect(html).toContain('<ul aria-labelledby="layout-s2c1w0-heading"');
    expect(html).toContain('<ul aria-labelledby="layout-s4c0w0-heading"');
    expect(html).toContain('<ul aria-labelledby="layout-s4c2w0-heading"');
    // quickSearch and documentCollection (s3).
    expect(html).toContain('<search aria-labelledby="layout-s3c0w0-heading">');
    expect(html).toContain('data-placeholder="Search plans and notices"');
    expect(sectionMarkup(html, 'layout-s3c1w0-heading')).toContain(
      'Dolorem consequatur possimus doloremque.',
    );
    // Links to another site keep their full address.
    expect(html).toContain('href="http://parks.localhost:3000/');
  });

  it('renders nothing for a layout without sections', () => {
    const html = render(withSections(planning, []));

    expect(headingLevels(html)).toEqual([1]);
  });
});
