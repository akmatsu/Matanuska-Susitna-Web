import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

// The `@matsugov/ui` barrel can't load outside a Next build.
vi.mock('@matsugov/ui', () => {
  const Box = ({ children }: { children?: ReactNode }) => <div>{children}</div>;
  return {
    CardBody: Box,
    CardHeader: Box,
    CardMedia: Box,
    CardTitle: Box,
    LinkCard: ({
      children,
      href,
      className,
    }: {
      children?: ReactNode;
      href: string;
      className?: string;
    }) => (
      <a href={href} className={className}>
        {children}
      </a>
    ),
  };
});
vi.mock('next/image', () => ({ default: () => null }));
vi.mock('../LinkButton', () => ({ LinkButton: () => null }));

import { renderToStaticMarkup } from 'react-dom/server';
import { PublicNotices } from '../landing/PublicNotices';
import { PagePublicNoticesView } from './PagePublicNotices';

function notice(slug: string, urgency: number, publishAt: string) {
  return {
    id: slug,
    slug,
    title: slug,
    description: '',
    heroImage: null,
    urgency,
    publishAt,
  };
}

// In the CMS's order: most urgent first, then newest.
const notices = [
  notice('emergency', 5, '2026-12-01T00:00:00Z'),
  notice('newer-normal', 2, '2026-12-10T00:00:00Z'),
  notice('older-normal', 2, '2026-12-05T00:00:00Z'),
  notice('low', 1, '2026-12-20T00:00:00Z'),
];

/** Each card's slug, and whether it is the wide featured card. */
function cards(html: string) {
  return [
    ...html.matchAll(/<a href="\/public-notices\/([^"]+)" class="([^"]*)"/g),
  ].map(([, slug, className]) => ({
    slug,
    featured: className.includes('sm:col-span-2'),
  }));
}

describe.each([
  ['PagePublicNoticesView', () => <PagePublicNoticesView items={notices} />],
  ['PublicNotices', () => <PublicNotices items={notices} />],
])('%s', (_name, render) => {
  it('keeps the CMS order and features the first notice', () => {
    expect(cards(renderToStaticMarkup(render()))).toEqual([
      { slug: 'emergency', featured: true },
      { slug: 'newer-normal', featured: false },
      { slug: 'older-normal', featured: false },
      { slug: 'low', featured: false },
    ]);
  });
});
