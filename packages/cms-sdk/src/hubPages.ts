import { cmsGet, nullOn404 } from './core/client';
import { cacheConfig, cmsTags, type CacheOptions } from './core/cache';
import type { DraftPreviewLink } from './core/drafts';
import type { PageDetail, SiteOption } from './core/pageResource';
import type { HubPage } from './types';

const RESOURCE = 'hub-pages';

/**
 * Gets one published hub page by its id.
 *
 * With `site`, each widget link's `href` is a path on that site when the
 * linked page is on it, and a full address otherwise. The CMS then also
 * answers 404 (so this returns `null`) unless that site uses the hub page
 * as its home page.
 *
 * Returns `null` when the page doesn't exist or isn't published. An unknown
 * or draft site key throws a `CmsApiError` with status 400.
 *
 * Tagged with the list tag too, because the CMS sends only that one when a
 * highlight changes.
 */
export async function getHubPage(
  id: string,
  options: SiteOption & CacheOptions = {},
): Promise<PageDetail<HubPage> | null> {
  const res = await nullOn404(
    cmsGet('/hub-pages/{id}', {
      path: { id },
      query: { 'filter[site]': options.site },
      next: cacheConfig(
        [cmsTags.list(RESOURCE), cmsTags.item(RESOURCE, id)],
        options,
      ),
    }),
  );
  // The cast narrows the spec's generic text widget `content` to our
  // TipTap union.
  return res as PageDetail<HubPage> | null;
}

/**
 * Gets a hub page draft through a signed preview link from the CMS's
 * Preview button. The response has the same shape as `getHubPage()`.
 * `site` resolves widget links the same way. It isn't part of the signed
 * link, so adding it doesn't break the signature.
 *
 * - Returns `null` when the draft no longer exists (usually because it was
 *   published).
 * - Throws a `CmsApiError` with status 403 when the link is invalid or
 *   expired.
 * - Never cached, so every preview shows the latest saved draft.
 */
export async function getHubPageDraft(
  link: DraftPreviewLink,
  options: SiteOption = {},
): Promise<PageDetail<HubPage> | null> {
  const res = await nullOn404(
    cmsGet('/hub-page-drafts/{id}', {
      path: { id: link.id },
      query: {
        expires: link.expires,
        signature: link.signature,
        'filter[site]': options.site,
      },
      cache: 'no-store',
    }),
  );
  return res as PageDetail<HubPage> | null;
}
