import { notFound } from 'next/navigation';

/**
 * The proxy sends every request for an unknown subdomain here. It shows
 * `app/not-found.tsx` with a 404 status.
 */
export default function UnknownSitePage() {
  notFound();
}
