import type { Metadata } from 'next';
import { LinkButton } from '@/components/static/LinkButton';

export const metadata: Metadata = {
  title: 'Site Not Found | Matanuska-Susitna Borough',
};

/**
 * The 404 page for an address that isn't one of our sites. There is no site
 * to take a header, footer, or home page from, so it links to matsu.gov by
 * its full address. A missing page on a real site shows
 * `app/[site]/not-found.tsx` instead.
 */
export default function SiteNotFound() {
  return (
    <main className="prose mx-auto max-w-6xl px-4 py-16">
      <h1>Site Not Found</h1>
      <p>
        There is no Matanuska-Susitna Borough website at this address. Check the
        address for typos, or go to our main website.
      </p>
      <LinkButton href="https://matsu.gov" color="primary">
        Go to matsu.gov
      </LinkButton>
    </main>
  );
}
