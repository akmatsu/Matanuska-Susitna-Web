import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';

// The `@matsugov/ui` barrel can't load outside a Next build (see
// RichContent.test.tsx). The cards load fine on their own; the document
// box's buttons are stubbed.
vi.mock('@matsugov/ui', async () => ({
  ...(await vi.importActual<object>('@matsugov/ui/Card')),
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

import type {
  CardWidget as CardData,
  DocumentCollectionWidget as DocumentCollectionData,
  FeaturedLinksWidget as FeaturedLinksData,
  HighlightsWidget as HighlightsData,
  IconVisual,
  LogoVisual,
  PageCardsWidget as PageCardsData,
  QuickSearchWidget as QuickSearchData,
} from '@msb/cms-sdk';
import { renderToStaticMarkup } from 'react-dom/server';
import { PAGE_ICON_CLASSES, pageIconClass } from '@/utils/pageIcons';
import { CardWidget, parseCardWidget } from './CardWidget';
import {
  DocumentCollectionWidget,
  parseDocumentCollectionWidget,
} from './DocumentCollectionWidget';
import {
  FeaturedLinksWidget,
  parseFeaturedLinksWidget,
} from './FeaturedLinksWidget';
import { HighlightsWidget, parseHighlightsWidget } from './HighlightsWidget';
import { PageCardsWidget, parsePageCardsWidget } from './PageCardsWidget';
import { parseQuickSearchWidget, QuickSearchWidget } from './QuickSearchWidget';
import type { WidgetContext } from './types';

// A widget in a section with a heading (h2), so its heading is an h3.
const context: WidgetContext = {
  parentLevel: 2,
  siteKey: 'planning',
  references: {},
  documentCollections: {},
};

/** Builds a widget with some fields set to values the types don't allow. */
function loose<T>(widget: T, changes: Record<string, unknown>): T {
  return { ...widget, ...changes } as T;
}

/** The text inside each `<a>`, with tags removed. */
function linkTexts(html: string) {
  return [...html.matchAll(/<a [^>]*>(.*?)<\/a>/g)].map((m) =>
    m[1].replace(/<[^>]+>/g, ' ').trim(),
  );
}

const highlight = {
  id: 'h1',
  title: 'Snow plowing',
  message: 'Plow routes for the season.',
  image: 'https://images.matsu.gov/plow.jpg',
  priority: 1,
  createdAt: null,
  linkedItem: null,
  href: '/planning/services/plowing',
};

// An icon that isn't in the old fixed lists.
const rocket: IconVisual = {
  type: 'icon',
  key: 'mdi:rocket',
  viewBox: '0 0 24 24',
  nodes: [['path', { d: 'M3,3V21H21V3' }]],
};

const logo: LogoVisual = {
  type: 'logo',
  url: 'https://images.matsu.gov/logo.png?v=2',
  width: 240,
  height: 300,
  alt: '',
};

const highlights: HighlightsData = {
  type: 'highlights',
  key: 'hl',
  heading: 'Highlights',
  mode: 'selected',
  variant: 'grid',
  items: [highlight],
};

const featuredLink = {
  label: 'Plans',
  icon: 'icon-[mdi--map]' as const,
  description: 'Every adopted plan.',
  target: {
    type: 'plan',
    id: 'p1',
    title: 'Plans',
    path: '/plans',
    canonicalUrl: null,
    url: null,
  },
  linkText: null,
  href: '/planning/plans',
};

const featuredLinks: FeaturedLinksData = {
  type: 'featuredLinks',
  key: 'fl',
  heading: 'Get started',
  variant: 'cards',
  columns: 2,
  items: [featuredLink],
};

const pageCard = {
  type: 'service',
  id: 's1',
  title: 'Permits',
  path: '/services/permits',
  canonicalUrl: 'https://matsu.gov/services/permits',
  url: null,
  linkText: null,
  description: 'Apply for a permit.',
  heroImage: 'https://images.matsu.gov/permits.jpg?position=50%25%2020%25',
  href: 'https://matsu.gov/services/permits',
};

const pageCards: PageCardsData = {
  type: 'pageCards',
  key: 'pc',
  heading: 'Services',
  columns: 3,
  showDescription: true,
  cardLayout: 'stacked',
  items: [pageCard],
};

const quickSearch: QuickSearchData = {
  type: 'quickSearch',
  key: 'qs',
  heading: 'Search planning',
  placeholder: 'Search plans',
};

const document = {
  id: 'd1',
  title: 'Permit form',
  description: '',
  url: 'https://msb-cms-documents.s3.us-west-2.amazonaws.com/form.pdf',
  filename: 'form.pdf',
};

const documentCollection: DocumentCollectionData = {
  type: 'documentCollection',
  key: 'dc',
  heading: 'Forms',
  collection: { id: 'c1', title: 'Planning forms', documents: [document] },
};

const unsafeHrefs = [null, undefined, 42, 'javascript:alert(1)', '//evil.com'];

describe('pageIconClass', () => {
  it('maps every icon to its own class', () => {
    for (const [icon, className] of Object.entries(PAGE_ICON_CLASSES)) {
      expect(className).toBe(icon);
    }
    expect(Object.keys(PAGE_ICON_CLASSES)).toHaveLength(21);
  });

  it('gives null for an icon this build does not know', () => {
    expect(pageIconClass('icon-[mdi--map]')).toBe('icon-[mdi--map]');
    expect(pageIconClass('icon-[mdi--rocket]')).toBeNull();
    expect(pageIconClass('constructor')).toBeNull();
    expect(pageIconClass(null)).toBeNull();
  });
});

describe('parse functions', () => {
  it('reject a widget without a key', () => {
    expect(parseHighlightsWidget(loose(highlights, { key: '' }))).toBeNull();
    expect(
      parseFeaturedLinksWidget(loose(featuredLinks, { key: undefined })),
    ).toBeNull();
    expect(parsePageCardsWidget(loose(pageCards, { key: 7 }))).toBeNull();
    expect(parseQuickSearchWidget(loose(quickSearch, { key: '' }))).toBeNull();
    expect(
      parseDocumentCollectionWidget(loose(documentCollection, { key: null })),
    ).toBeNull();
  });

  it('reject a widget whose items are missing or not a list', () => {
    for (const items of [undefined, null, 'items', { 0: highlight }, []]) {
      expect(parseHighlightsWidget(loose(highlights, { items }))).toBeNull();
      expect(
        parseFeaturedLinksWidget(loose(featuredLinks, { items })),
      ).toBeNull();
      expect(parsePageCardsWidget(loose(pageCards, { items }))).toBeNull();
    }
  });

  it('drop items with a missing or unsafe href', () => {
    for (const href of unsafeHrefs) {
      expect(
        parseHighlightsWidget(
          loose(highlights, { items: [{ ...highlight, href }] }),
        ),
      ).toBeNull();
      expect(
        parseFeaturedLinksWidget(
          loose(featuredLinks, { items: [{ ...featuredLink, href }] }),
        ),
      ).toBeNull();
      expect(
        parsePageCardsWidget(
          loose(pageCards, { items: [{ ...pageCard, href }] }),
        ),
      ).toBeNull();
    }
  });

  it('keep the good items when some are dropped', () => {
    const parsed = parsePageCardsWidget(
      loose(pageCards, {
        items: [
          { ...pageCard, href: 'javascript:alert(1)' },
          'not an item',
          null,
          { ...pageCard, title: '  ' },
          { ...pageCard, id: 's2', title: ' Kept ' },
        ],
      }),
    );

    expect(parsed?.items).toHaveLength(1);
    expect(parsed?.items[0].title).toBe('Kept');
  });

  it('drop items without a title or label', () => {
    expect(
      parseHighlightsWidget(
        loose(highlights, { items: [{ ...highlight, title: '' }] }),
      ),
    ).toBeNull();
    expect(
      parseHighlightsWidget(
        loose(highlights, { items: [{ ...highlight, id: 9 }] }),
      ),
    ).toBeNull();
    expect(
      parseFeaturedLinksWidget(
        loose(featuredLinks, { items: [{ ...featuredLink, label: null }] }),
      ),
    ).toBeNull();
  });

  it('drop unsafe images but keep the item', () => {
    const hl = parseHighlightsWidget(
      loose(highlights, {
        items: [{ ...highlight, image: 'javascript:alert(1)' }],
      }),
    );
    expect(hl?.items[0].image).toBeNull();

    const pc = parsePageCardsWidget(
      loose(pageCards, { items: [{ ...pageCard, heroImage: 'data:x' }] }),
    );
    expect(pc?.items[0].heroImage).toBeNull();
  });

  it('keep a link text, and drop a blank or missing one', () => {
    const pc = parsePageCardsWidget(
      loose(pageCards, {
        items: [
          { ...pageCard, linkText: '  Read more ' },
          { ...pageCard, linkText: '   ' },
          { ...pageCard, linkText: undefined },
        ],
      }),
    );
    expect(pc?.items.map((item) => item.linkText)).toEqual([
      'Read more',
      null,
      null,
    ]);

    const fl = parseFeaturedLinksWidget(
      loose(featuredLinks, {
        items: [{ ...featuredLink, linkText: 'View plans' }],
      }),
    );
    expect(fl?.items[0].linkText).toBe('View plans');
  });

  it('drop icons this build does not know', () => {
    const parsed = parseFeaturedLinksWidget(
      loose(featuredLinks, {
        items: [{ ...featuredLink, icon: 'icon-[mdi--rocket]' }],
      }),
    );
    expect(parsed?.items[0].icon).toBeNull();
  });

  it('fall back to the CMS defaults for unknown options', () => {
    expect(
      parseHighlightsWidget(loose(highlights, { variant: 'carousel' }))
        ?.variant,
    ).toBe('grid');

    const fl = parseFeaturedLinksWidget(
      loose(featuredLinks, { variant: 'tiles', columns: 6 }),
    );
    expect(fl?.variant).toBe('buttons');
    expect(fl?.columns).toBe(3);

    const pc = parsePageCardsWidget(
      loose(pageCards, { columns: '2', showDescription: undefined }),
    );
    expect(pc?.columns).toBe(3);
    expect(pc?.showDescription).toBe(true);
    expect(
      parsePageCardsWidget({ ...pageCards, showDescription: false })
        ?.showDescription,
    ).toBe(false);
  });

  it('drop blank headings and placeholders', () => {
    const parsed = parseQuickSearchWidget(
      loose(quickSearch, { heading: '  ', placeholder: 42 }),
    );
    expect(parsed?.heading).toBeNull();
    expect(parsed?.placeholder).toBeNull();
  });

  it('reject a document collection without documents to show', () => {
    expect(
      parseDocumentCollectionWidget(
        loose(documentCollection, { collection: null }),
      ),
    ).toBeNull();
    expect(
      parseDocumentCollectionWidget(
        loose(documentCollection, {
          collection: {
            ...documentCollection.collection,
            documents: [{ ...document, url: 'javascript:alert(1)' }],
          },
        }),
      ),
    ).toBeNull();
    expect(
      parseDocumentCollectionWidget(
        loose(documentCollection, {
          collection: { ...documentCollection.collection, documents: 'x' },
        }),
      ),
    ).toBeNull();
  });
});

describe('HighlightsWidget', () => {
  it('shows a grid of cards in a list named by the heading', () => {
    const html = renderToStaticMarkup(
      <HighlightsWidget widget={highlights} context={context} />,
    );

    expect(html).toContain(
      '<h3 id="layout-hl-heading" class="mb-4 text-2xl font-bold">Highlights</h3>',
    );
    expect(html).toContain('<ul aria-labelledby="layout-hl-heading"');
    expect(html).toContain('href="/planning/services/plowing"');
    expect(html).toMatch(/<h4 [^>]*>Snow plowing<\/h4>/);
    // The image is decoration: the title names the card.
    expect(html).toContain('alt=""');
    expect(html).not.toContain('Featured Image');
    expect(linkTexts(html)).toHaveLength(1);
    expect(linkTexts(html)[0]).toMatch(/^Snow plowing/);
  });

  it('shows a plain list of links for the list variant', () => {
    const html = renderToStaticMarkup(
      <HighlightsWidget
        widget={{ ...highlights, variant: 'list' }}
        context={context}
      />,
    );

    expect(html).not.toContain('<img');
    expect(html).not.toContain('<h4');
    expect(linkTexts(html)).toEqual(['Snow plowing']);
    expect(html).toContain('Plow routes for the season.');
  });

  it('underlines list links in the section text color on a dark section', () => {
    const list = { ...highlights, variant: 'list' as const };
    const dark = renderToStaticMarkup(
      <HighlightsWidget widget={list} context={{ ...context, onDark: true }} />,
    );
    const light = renderToStaticMarkup(
      <HighlightsWidget widget={list} context={context} />,
    );

    expect(dark).toContain('underline');
    expect(dark).not.toContain('text-primary');
    expect(light).toContain('text-primary');
    expect(light).not.toContain('underline');
  });

  it('puts card titles one below the section heading without its own', () => {
    const html = renderToStaticMarkup(
      <HighlightsWidget
        widget={{ ...highlights, heading: null }}
        context={context}
      />,
    );

    expect(html).not.toContain('aria-labelledby');
    expect(html).toMatch(/<h3 [^>]*>Snow plowing<\/h3>/);
  });
});

describe('FeaturedLinksWidget', () => {
  it('shows icon cards with titles one below the widget heading', () => {
    const html = renderToStaticMarkup(
      <FeaturedLinksWidget widget={featuredLinks} context={context} />,
    );

    expect(html).toContain('<ul aria-labelledby="layout-fl-heading"');
    expect(html).toContain('gap-6 @lg:grid-cols-2"');
    expect(html).toMatch(/<h4 [^>]*>Plans<\/h4>/);
    expect(html).toContain('Every adopted plan.');
    expect(html).toMatch(
      /<span aria-hidden="true" class="[^"]*icon-\[mdi--map\]"/,
    );
    expect(linkTexts(html)[0]).toMatch(/^Plans/);
  });

  describe('with a visual', () => {
    /** Parses and renders one link, like a page does. */
    function renderLink(
      changes: Record<string, unknown>,
      variant: FeaturedLinksData['variant'] = 'cards',
    ) {
      const widget = parseFeaturedLinksWidget(
        loose(featuredLinks, {
          variant,
          items: [{ ...featuredLink, ...changes }],
        }),
      );
      return renderToStaticMarkup(
        <FeaturedLinksWidget widget={widget!} context={context} />,
      );
    }

    it('draws an icon outside the old list', () => {
      for (const variant of ['cards', 'buttons'] as const) {
        const html = renderLink({ icon: null, visual: rocket }, variant);
        expect(html).toContain('<path d="M3,3V21H21V3">');
        expect(html).toContain('rounded-full');
      }
    });

    it('shows no icon and no empty circle for null', () => {
      for (const variant of ['cards', 'buttons'] as const) {
        const html = renderLink({ visual: null }, variant);
        expect(html).not.toMatch(/mdi--map|rounded-full/);
      }
    });

    it('shows a logo on a card, and not on a button', () => {
      const html = renderLink({ icon: null, visual: logo });
      expect(html).toContain('src="https://images.matsu.gov/logo.png"');
      expect(html).toContain('alt=""');
      expect(html).not.toContain('rounded-full');

      expect(renderLink({ visual: logo }, 'buttons')).not.toMatch(
        /<img|rounded-full/,
      );
    });

    it('drops a logo with an unsafe address and keeps the card', () => {
      const html = renderLink({
        visual: { ...logo, url: 'javascript:alert(1)' },
      });
      expect(html).not.toMatch(/<img|javascript/);
      expect(linkTexts(html)[0]).toMatch(/^Plans/);
    });
  });

  it('shows the link text on a card, inside the one link', () => {
    const html = renderToStaticMarkup(
      <FeaturedLinksWidget
        widget={{
          ...featuredLinks,
          items: [{ ...featuredLink, linkText: 'View plans' }],
        }}
        context={context}
      />,
    );

    expect(html).toContain('View plans');
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(linkTexts(html)[0]).toMatch(/^Plans.*View plans$/);
    // The arrow is decoration.
    expect(html).toMatch(
      /<span aria-hidden="true" class="[^"]*icon-\[mdi--arrow-right\]/,
    );
  });

  it('shows no link text line when there is none', () => {
    const html = renderToStaticMarkup(
      <FeaturedLinksWidget widget={featuredLinks} context={context} />,
    );

    expect(html).not.toContain('arrow-right');
  });

  it('shows text cards with a rule for the rules variant', () => {
    const html = renderToStaticMarkup(
      <FeaturedLinksWidget
        widget={{
          ...featuredLinks,
          variant: 'rules',
          columns: 4,
          items: [{ ...featuredLink, icon: null, linkText: 'Get Directions' }],
        }}
        context={context}
      />,
    );

    expect(html).toContain('border-surface-primary');
    expect(html).not.toContain('rounded-full');
    expect(html).toContain('@5xl:grid-cols-4');
    expect(linkTexts(html)).toHaveLength(1);
    expect(linkTexts(html)[0]).toMatch(/^.*Get Directions$/);
  });

  it('passes the dark section on to the rules cards', () => {
    const html = renderToStaticMarkup(
      <FeaturedLinksWidget
        widget={{ ...featuredLinks, variant: 'rules' }}
        context={{ ...context, onDark: true }}
      />,
    );

    expect(html).toContain('border-section-dark-foreground');
  });

  it('keeps the rules variant when parsing', () => {
    expect(
      parseFeaturedLinksWidget({ ...featuredLinks, variant: 'rules' })?.variant,
    ).toBe('rules');
  });

  it('shows icon buttons for the buttons variant', () => {
    const html = renderToStaticMarkup(
      <FeaturedLinksWidget
        widget={{ ...featuredLinks, variant: 'buttons', columns: 4 }}
        context={context}
      />,
    );

    expect(html).toContain(
      'grid-cols-2 gap-4 @md:grid-cols-3 @xl:grid-cols-4"',
    );
    expect(html).not.toContain('<h4');
    expect(html).toMatch(
      /<span aria-hidden="true" class="[^"]*icon-\[mdi--map\]"/,
    );
    expect(linkTexts(html)).toEqual(['Plans']);
  });
});

describe('PageCardsWidget', () => {
  it('shows the image-left card when the layout is horizontal', () => {
    const html = renderToStaticMarkup(
      <PageCardsWidget
        widget={{
          ...pageCards,
          cardLayout: 'horizontal',
          items: [{ ...pageCard, linkText: 'Explore permits' }],
        }}
        context={context}
      />,
    );

    expect(html).toContain('@container');
    expect(html).toContain('src="https://images.matsu.gov/permits.jpg"');
    expect(html).toMatch(/<h4 [^>]*>Permits<\/h4>/);
    expect(html).toContain('Apply for a permit.');
    expect(linkTexts(html)).toHaveLength(1);
    expect(linkTexts(html)[0]).toMatch(/^Permits.*Explore permits$/);
  });

  it('hides the description in the horizontal layout when it is off', () => {
    const html = renderToStaticMarkup(
      <PageCardsWidget
        widget={{
          ...pageCards,
          cardLayout: 'horizontal',
          showDescription: false,
        }}
        context={context}
      />,
    );

    expect(html).not.toContain('Apply for a permit.');
  });

  it('shows cards with a decorative image and the description', () => {
    const html = renderToStaticMarkup(
      <PageCardsWidget widget={pageCards} context={context} />,
    );

    expect(html).toContain('<ul aria-labelledby="layout-pc-heading"');
    expect(html).toContain('gap-6 @lg:grid-cols-2 @3xl:grid-cols-3"');
    expect(html).toContain('href="https://matsu.gov/services/permits"');
    // The hero focus point query isn't part of the file.
    expect(html).toContain('src="https://images.matsu.gov/permits.jpg"');
    expect(html).toContain('alt=""');
    expect(html).toMatch(/<h4 [^>]*>Permits<\/h4>/);
    expect(html).toContain('Apply for a permit.');
    expect(linkTexts(html)).toHaveLength(1);
    expect(linkTexts(html)[0]).toMatch(/^Permits/);
  });

  it('shows the link text after the description, inside the one link', () => {
    const html = renderToStaticMarkup(
      <PageCardsWidget
        widget={{
          ...pageCards,
          items: [{ ...pageCard, linkText: 'Explore permits' }],
        }}
        context={context}
      />,
    );

    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html.indexOf('Explore permits')).toBeGreaterThan(
      html.indexOf('Apply for a permit.'),
    );
    expect(linkTexts(html)[0]).toMatch(/^Permits.*Explore permits$/);
    expect(html).toMatch(
      /<span aria-hidden="true" class="[^"]*icon-\[mdi--arrow-right\]/,
    );
  });

  it('falls back to stacked for a missing or unknown card layout', () => {
    for (const cardLayout of [undefined, 'grid', 3]) {
      expect(
        parsePageCardsWidget(loose(pageCards, { cardLayout }))?.cardLayout,
      ).toBe('stacked');
    }
    expect(
      parsePageCardsWidget({ ...pageCards, cardLayout: 'horizontal' })
        ?.cardLayout,
    ).toBe('horizontal');
  });

  it('shows the link text even when descriptions are turned off', () => {
    const html = renderToStaticMarkup(
      <PageCardsWidget
        widget={{
          ...pageCards,
          showDescription: false,
          items: [{ ...pageCard, linkText: 'Explore permits' }],
        }}
        context={context}
      />,
    );

    expect(html).toContain('Explore permits');
    expect(html).not.toContain('Apply for a permit.');
  });

  it('hides descriptions when turned off and images when missing', () => {
    const html = renderToStaticMarkup(
      <PageCardsWidget
        widget={{
          ...pageCards,
          showDescription: false,
          items: [{ ...pageCard, heroImage: null }],
        }}
        context={context}
      />,
    );

    expect(html).not.toContain('Apply for a permit.');
    expect(html).not.toContain('<img');
  });
});

describe('QuickSearchWidget', () => {
  it('names the search landmark by the widget heading', () => {
    const html = renderToStaticMarkup(
      <QuickSearchWidget widget={quickSearch} context={context} />,
    );

    expect(html).toContain(
      '<h3 id="layout-qs-heading" class="mb-4 text-2xl font-bold">Search planning</h3>',
    );
    expect(html).toContain('<search aria-labelledby="layout-qs-heading">');
    expect(html).toContain('data-search-box="planning"');
    expect(html).toContain('data-placeholder="Search plans"');
    expect(html).toContain('data-autofocus="false"');
  });

  it('calls the landmark "Site search" without a heading', () => {
    const html = renderToStaticMarkup(
      <QuickSearchWidget
        widget={{ ...quickSearch, heading: null }}
        context={context}
      />,
    );

    expect(html).not.toContain('<h3');
    expect(html).toContain('<search aria-label="Site search">');
  });
});

describe('DocumentCollectionWidget', () => {
  it('shows the widget heading instead of the collection title', () => {
    const html = renderToStaticMarkup(
      <DocumentCollectionWidget
        widget={documentCollection}
        context={context}
      />,
    );

    expect(html).toContain(
      '<h3 id="layout-dc-heading" class="mb-4 text-2xl font-bold">Forms</h3>',
    );
    expect(html).not.toContain('Planning forms');
    expect(html).toContain('Permit form');
  });

  it('shows the collection title without a widget heading', () => {
    const html = renderToStaticMarkup(
      <DocumentCollectionWidget
        widget={{ ...documentCollection, heading: null }}
        context={context}
      />,
    );

    expect(html).not.toContain('<h3');
    expect(html).toContain('Planning forms');
  });
});

describe('CardWidget', () => {
  const card: CardData = {
    type: 'card',
    key: 'c',
    title: 'The Chalet',
    description: 'A scenic venue.',
    layout: 'imageLeft',
    image: {
      url: 'https://images.matsu.gov/chalet.jpg',
      alt: 'The Chalet',
      width: 800,
      height: 600,
    },
    link: {
      text: 'Explore the Chalet',
      target: {
        type: 'park',
        id: '1',
        title: 'The Chalet',
        path: '/chalet',
        canonicalUrl: null,
        url: null,
      },
      href: '/chalet',
    },
  };

  it('shows an image-left card as one link starting with the title', () => {
    const html = renderToStaticMarkup(
      <CardWidget widget={card} context={context} />,
    );

    expect(html).toContain('@xs:flex-row');
    expect(html).toContain('alt="The Chalet"');
    expect(html).toMatch(/<h3 [^>]*>The Chalet<\/h3>/);
    expect(linkTexts(html)).toHaveLength(1);
    expect(linkTexts(html)[0]).toMatch(/^The Chalet.*Explore the Chalet$/);
  });

  it('shows a stacked card with decorative alt and no link text', () => {
    const html = renderToStaticMarkup(
      <CardWidget
        widget={{
          ...card,
          layout: 'stacked',
          image: { ...card.image!, alt: null },
          link: { ...card.link!, text: null },
        }}
        context={context}
      />,
    );

    expect(html).toContain('alt=""');
    expect(html).not.toContain('@xs:flex-row');
    expect(linkTexts(html)).toEqual(['The Chalet  A scenic venue.']);
  });

  it('shows a card with no image and no link as plain content', () => {
    const html = renderToStaticMarkup(
      <CardWidget
        widget={{ ...card, layout: 'imageRight', image: null, link: null }}
        context={context}
      />,
    );

    expect(html).not.toContain('<a ');
    expect(html).not.toContain('<img');
    expect(html).toContain('A scenic venue.');
  });

  it('shows an icon or logo beside the title, after the image', () => {
    const render = (visual: CardData['visual']) =>
      renderToStaticMarkup(
        <CardWidget
          widget={parseCardWidget({ ...card, visual })!}
          context={context}
        />,
      );

    const withIcon = render(rocket);
    expect(withIcon.indexOf('chalet.jpg')).toBeLessThan(
      withIcon.indexOf('<svg'),
    );
    expect(withIcon.indexOf('<svg')).toBeLessThan(withIcon.indexOf('<h3'));
    expect(linkTexts(withIcon)[0]).toMatch(/^The Chalet/);

    const withLogo = render(logo);
    expect(withLogo).toContain('src="https://images.matsu.gov/logo.png"');
    expect(withLogo).not.toContain('rounded-full');

    for (const visual of [null, undefined]) {
      expect(render(visual)).not.toMatch(/<svg|rounded-full/);
    }
  });

  it('parses: needs a key and title, drops unsafe parts, defaults the layout', () => {
    expect(parseCardWidget(loose(card, { key: '' }))).toBeNull();
    expect(parseCardWidget(loose(card, { title: ' ' }))).toBeNull();

    const parsed = parseCardWidget(
      loose(card, {
        layout: 'diagonal',
        image: { ...card.image, url: 'javascript:alert(1)' },
        link: { ...card.link, href: 'javascript:alert(1)' },
      }),
    );
    expect(parsed?.layout).toBe('stacked');
    expect(parsed?.image).toBeNull();
    expect(parsed?.link).toBeNull();
  });
});
