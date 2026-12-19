import { describe, expect, it, vi } from 'vitest';
import type { ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('next/link', () => ({
  default: (props: ComponentProps<'a'>) => <a {...props} />,
}));

import { RuleLinkCard } from './RuleLinkCard';

describe('RuleLinkCard', () => {
  const card = {
    href: '/visit/hours',
    title: 'Hours',
    description: '10am - 6pm Mon-Fri.',
    linkText: 'More Visitor Information',
  };

  it('is one link whose text starts with the title', () => {
    const html = renderToStaticMarkup(<RuleLinkCard {...card} />);

    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('href="/visit/hours"');
    expect(html.replace(/<[^>]*>/g, '')).toBe(
      'Hours10am - 6pm Mon-Fri.More Visitor Information',
    );
  });

  it('draws the rule with the theme color', () => {
    const html = renderToStaticMarkup(<RuleLinkCard {...card} />);

    expect(html).toContain('border-surface-primary');
    expect(html).toContain('border-l-[3px]');
  });

  it('uses the section text color for the rule and link on a dark section', () => {
    const html = renderToStaticMarkup(<RuleLinkCard {...card} onDark />);

    expect(html).toContain('border-section-dark-foreground');
    expect(html).not.toContain('border-surface-primary');
    expect(html).not.toContain('text-primary');
  });

  it('uses the heading level it is given', () => {
    const html = renderToStaticMarkup(
      <RuleLinkCard {...card} headingLevel={4} />,
    );

    expect(html).toMatch(/<h4 [^>]*>Hours<\/h4>/);
  });

  it('leaves out the description and link text when they are empty', () => {
    const html = renderToStaticMarkup(
      <RuleLinkCard href="/x" title="Hours" description={null} />,
    );

    expect(html).not.toContain('<p>');
    expect(html).not.toContain('icon-[mdi--arrow-right]');
  });
});
