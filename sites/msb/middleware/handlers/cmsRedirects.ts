import { listAllRedirects, type Redirect } from '@msb/cms-sdk';
import { NextResponse } from 'next/server';
import { NextAuthRequest } from 'next-auth';
import { safeLinkHref } from '@/components/server/RichContent/safeUrl';

/** How long the redirect table is kept in memory before it is fetched again. */
const TABLE_TTL_MS = 60_000;

type Table = Map<string, Redirect>;

let table: { byFrom: Table; expiresAt: number } | null = null;
let pending: Promise<Table> | null = null;

/**
 * The proxy runs on every page request. Looking up each path in the CMS
 * would let bots that request random paths use up the site's API rate
 * limit. So the whole table is kept in memory and refreshed every minute.
 */
async function getTable(): Promise<Table | null> {
  if (table && table.expiresAt > Date.now()) return table.byFrom;

  pending ??= listAllRedirects()
    .then((redirects) => {
      const byFrom = new Map(redirects.map((r) => [r.from, r]));
      table = { byFrom, expiresAt: Date.now() + TABLE_TTL_MS };
      return byFrom;
    })
    .finally(() => {
      pending = null;
    });

  try {
    return await pending;
  } catch (error) {
    console.error('Error fetching CMS redirects:', error);
    // Keep using the last table we had until the CMS answers again.
    return table?.byFrom ?? null;
  }
}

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

export async function handleCmsRedirects(req: NextAuthRequest) {
  // Signed-in editors are not redirected, so they can still reach old paths.
  if (req.auth) return;

  const byFrom = await getTable();
  const redirect = byFrom?.get(normalizeRedirectPath(req.nextUrl.pathname));
  if (!redirect) return;

  const href = redirectHref(redirect);
  if (!href) return;

  return NextResponse.redirect(
    href.startsWith('/') ? new URL(href, req.url) : href,
  );
}

/** Clears the in-memory table. For tests only. */
export function resetRedirectTable() {
  table = null;
  pending = null;
}
