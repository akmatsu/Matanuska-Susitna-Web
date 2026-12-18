import { describe, expect, it, vi } from 'vitest';
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Plain elements in place of Next's, so the tests see the props the card
// passes instead of the image loader's output.
vi.mock('next/image', () => ({
  // `fill` isn't an `<img>` attribute.
  default: (props: ComponentProps<'img'> & { fill?: boolean }) =>
    createElement('img', { ...props, fill: undefined }),
}));
vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));

import { ImageLinkCard } from './ImageLinkCard';

describe('ImageLinkCard', () => {
  const card = {
    href: '/chalet',
    title: 'The Chalet',
    image: 'https://images.matsu.gov/chalet.jpg',
    description: 'A scenic venue.',
    linkText: 'Explore the Chalet',
  };

  it('is one link whose text starts with the title', () => {
    const html = renderToStaticMarkup(<ImageLinkCard {...card} />);

    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('href="/chalet"');
    const text = html.replace(/<[^>]*>/g, '');
    expect(text).toBe('The ChaletA scenic venue.Explore the Chalet');
  });

  it('puts the image first in the DOM, as decoration', () => {
    const html = renderToStaticMarkup(<ImageLinkCard {...card} />);

    expect(html).toContain('src="https://images.matsu.gov/chalet.jpg"');
    expect(html).toContain('alt=""');
    expect(html.indexOf('<img')).toBeLessThan(html.indexOf('<h3'));
    // The image is beside the text from 20rem of card width, above it
    // below that. No CSS `order`, so the DOM order is the visual order.
    expect(html).toContain('@xs:flex-row');
    expect(html).not.toMatch(/\border-/);
  });

  it('uses the heading level it is given', () => {
    const html = renderToStaticMarkup(
      <ImageLinkCard {...card} headingLevel={4} />,
    );

    expect(html).toMatch(/<h4 [^>]*>The Chalet<\/h4>/);
  });

  it('leaves out the image, description, and link text when missing', () => {
    const html = renderToStaticMarkup(
      <ImageLinkCard
        href="/chalet"
        title="The Chalet"
        image={null}
        description={null}
        linkText={null}
      />,
    );

    expect(html).not.toMatch(/<img|<p|arrow-right/);
    expect(html).toContain('The Chalet');
  });
});
