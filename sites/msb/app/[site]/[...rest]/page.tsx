import { notFound } from 'next/navigation';

/**
 * Every path no other route matches. It shows the site's own 404 page, with
 * the site's header and footer. Without it, Next.js would use its default
 * 404, because the root layout has no header or footer.
 */
export default function UnknownPage() {
  notFound();
}
