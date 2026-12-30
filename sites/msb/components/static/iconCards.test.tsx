import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Plain elements in place of Next's, so the tests see the props the cards
// pass.
vi.mock('next/image', () => ({
  // `fill` isn't an `<img>` attribute.
  default: (props: ComponentProps<'img'> & { fill?: boolean }) =>
    createElement('img', { ...props, fill: undefined }),
}));
vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));

import type { FeaturedItem, IconVisual } from '@msb/cms-sdk';
import { ImageLinkCard } from './ImageLinkCard';
import { DarkFlatCard } from './LandingPage/ProminentCard';
import { LinkIconCard } from './LinkIconCard';
import { ToolbeltButton, ToolbeltHighlight } from './Page/toolbeltHighlight';

const icon: IconVisual = {
  type: 'icon',
  key: 'mdi:square',
  viewBox: '0 0 24 24',
  nodes: [['path', { d: 'M3,3V21H21V3' }]],
};
const logo = {
  type: 'logo' as const,
  url: 'https://images.matsu.gov/logo.png',
};

describe('cards with an icon', () => {
  it('draw the icon in a round background', () => {
    for (const card of [
      <LinkIconCard key="1" href="/a" title="A" visual={icon} />,
      <ToolbeltButton key="2" href="/a" label="A" visual={icon} />,
      <DarkFlatCard key="3" href="/a" title="A" visual={icon} />,
      <ImageLinkCard key="4" href="/a" title="A" visual={icon} />,
    ]) {
      const html = renderToStaticMarkup(card);
      expect(html).toContain('rounded-full');
      expect(html).toContain('<path d="M3,3V21H21V3">');
    }
  });

  it('leave out the round background without one', () => {
    for (const card of [
      <LinkIconCard key="1" href="/a" title="A" visual={null} />,
      <ToolbeltButton key="2" href="/a" label="A" visual={null} />,
      <DarkFlatCard key="3" href="/a" title="A" visual={null} />,
      <ImageLinkCard key="4" href="/a" title="A" visual={null} />,
    ]) {
      const html = renderToStaticMarkup(card);
      expect(html).not.toMatch(/rounded-full|<svg|aria-hidden/);
      expect(html).toContain('A');
    }
  });

  it('show a logo without the round background', () => {
    for (const card of [
      <LinkIconCard key="1" href="/a" title="A" visual={logo} />,
      <ImageLinkCard key="2" href="/a" title="A" visual={logo} />,
    ]) {
      const html = renderToStaticMarkup(card);
      expect(html).toContain('src="https://images.matsu.gov/logo.png"');
      expect(html).toContain('object-contain');
      expect(html).not.toContain('rounded-full');
    }
  });
});

describe('DarkFlatCard', () => {
  it('shows its hard-coded icon, hidden, only without a visual', () => {
    const card = { href: '/mayor', title: 'Mayor', icon: 'icon-[mdi--home]' };

    expect(
      renderToStaticMarkup(<DarkFlatCard {...card} visual={null} />),
    ).toMatch(/<span aria-hidden="true" class="[^"]*icon-\[mdi--home\]"/);
    expect(
      renderToStaticMarkup(<DarkFlatCard {...card} visual={icon} />),
    ).not.toContain('mdi--home');
  });
});

describe('ToolbeltHighlight', () => {
  const item = {
    id: '1',
    icon: 'icon-[mdi--pets]',
    linkedItem: {
      label: 'Animal Care',
      target: {
        type: 'orgUnit',
        id: '2',
        title: 'Animal Care',
        path: '/departments/animal-care',
        canonicalUrl: null,
        url: null,
      },
    },
  } as unknown as FeaturedItem;

  it('uses the old icon only when the visual is missing', () => {
    expect(renderToStaticMarkup(<ToolbeltHighlight item={item} />)).toContain(
      'icon-[mdi--pets]',
    );
    expect(
      renderToStaticMarkup(
        <ToolbeltHighlight item={{ ...item, visual: null }} />,
      ),
    ).not.toMatch(/mdi--pets|rounded-full/);

    const html = renderToStaticMarkup(
      <ToolbeltHighlight item={{ ...item, visual: icon }} />,
    );
    expect(html).toContain('<svg');
    expect(html).not.toContain('mdi--pets');
  });
});
