import { listAllRedirects, type Redirect } from '@msb/cms-sdk';
import { NextResponse } from 'next/server';
import { NextAuthRequest } from 'next-auth';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';
import { memoryTable } from '../memoryTable';
import type { SiteRequest } from '../siteRequest';

/** How long the redirect table is kept in memory before it is fetched again. */
const TABLE_TTL_MS = 60_000;

const redirects = memoryTable(
  'CMS redirects',
  async () => new Map((await listAllRedirects()).map((r) => [r.from, r])),
  TABLE_TTL_MS,
);

/**
 * The path as the CMS stores it: decoded, without stray trailing characters
 * (often pasted by accident), and without a trailing slash.
 */
export function normalizeRedirectPath(pathname: string): string {
  let path: string;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    // A malformed escape like `%E0%A4%A` can't be decoded. Match it as is.
    path = pathname;
  }
  path = path.replace(/[^\w/]+$/i, '');
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

/**
 * Where to send the visitor, or null when the redirect shouldn't happen.
 * The target is null when the page, document or URL is missing or
 * unpublished. Only same-site paths and http(s) URLs are followed.
 */
export function redirectHref(redirect: Redirect): string | null {
  const target = redirect.to?.target;
  const href = safeLinkHref(target?.path ?? target?.url);
  if (!href) return null;
  if (href.startsWith('/') || /^https?:/i.test(href)) return href;
  return null;
}

export async function handleCmsRedirects(
  req: NextAuthRequest,
  { site, path, url }: SiteRequest,
) {
  // The redirects are old matsu.gov addresses, so they only apply to the
  // main site until the CMS can limit them to a site (web-cms#108).
  if (!site.isPrimary) return;

  // Signed-in editors are not redirected, so they can still reach old paths.
  if (req.auth) return;

  const byFrom = await redirects.get();
  const redirect = byFrom?.get(normalizeRedirectPath(path));
  if (!redirect) return;

  const href = redirectHref(redirect);
  if (!href) return;

  return NextResponse.redirect(
    href.startsWith('/') ? new URL(href, url) : href,
  );
}

/** Clears the in-memory table. For tests only. */
export function resetRedirectTable() {
  redirects.reset();
}
