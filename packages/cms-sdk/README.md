# @msb/cms-sdk

A typed client for the sites REST API of the Laravel/Filament CMS (`web-cms`).

msb and widgets read all CMS data through this package. It replaced `@msb/js-sdk` (Keystone GraphQL).

## Server only

- Every call sends the site's API key. The `server-only` import makes a build fail if this package ends up in a Client Component.
- Client Components may still import **types** from this package (`import type { ... }`).
- The CMS API has no CORS, so it can't be called from the browser anyway.

## Environment variables

Set these in each site that uses the package. Don't use a `NEXT_PUBLIC_` prefix.

| Name          | Example                              | Notes                                                                 |
| ------------- | ------------------------------------ | --------------------------------------------------------------------- |
| `CMS_API_URL` | `http://localhost:8000/api/sites/v1` | Base URL of the sites API, including `/api/sites/v1`.                 |
| `CMS_API_KEY` | (secret)                             | The site's key: `API_KEY_MSB` for msb, `API_KEY_WIDGETS` for widgets. |

A missing value throws a clear error on the first request.

## Usage

```ts
import { getService } from '@msb/cms-sdk';

const result = await getService('animal-care', {
  include: ['contacts', 'topics'],
  revalidate: 60,
});

if (!result) notFound(); // missing or unpublished
result.data.contacts; // typed as present, because it was included
result.data.tags; // type error: not included
```

### Page types

Each page type has the same four functions, named after the type (here, parks):

- **`getPark(slug, { include })`** returns `null` on a 404. Other non-2xx responses throw a `CmsApiError` with `status`, `path` and, for a 422, `errors`.
- **`getParkDraft(link, { include })`** loads a draft (see below).
- **`listParks({ include, filter, sort, page, perPage })`** returns one page.
- **`listAllParks({ include, filter, sort })`** walks every page.

All four except the draft getter take a `site` option, a site key like `main`. It is sent as `filter[site]`, so only pages on that site come back. With `site`, `getPark` returns `null` for a page that isn't on the site. Without it, pages from every site are returned. An unknown or draft site key makes the CMS answer 400, which throws a `CmsApiError`.

The page types are services, topics, org units, parks, trails, facilities, communities, assembly districts, public notices, plans, policies, boards, elections and events.

- Org units are returned even when `showPage` is `false`. The site decides whether they get a page. Use `filter: { showPage: true }` for lists of pages.
- Every record has a `path`: where it lives on the public site. Link with it instead of building URLs.

### Single pages and other data

- **`getHomePage()`**, **`getBoardPage()`** and **`getElectionsPage()`** get pages that exist once. They return `null` when the CMS has no such page yet.
- **`getLandingPage(key)`** gets a landing page by its key (its title as a slug, like `government`). `content` is null until the page is saved once with the rich text editor, so fall back to the markdown `body`.
- **`getHubPage(id, { site })`** gets a hub page: a page built in the CMS's layout editor (a hero, then sections of widgets). It has no URL of its own and shows at the root of each site that picks it as its home page, so get its `id` from the site's `homePage`. Pass `site`: each widget link's `href` is then a path on that site when the page is on it, and a full address otherwise. With `site`, it returns `null` unless that site uses the hub page as its home page. `getHubPageDraft(link, { site })` loads a draft (see Draft previews).
- **`getDocumentCollection(id)`** gets a document collection with its published documents.
- **`listTopPages({ from, to, limit })`** returns the most viewed pages.
- **`listAlerts({ site })`** returns the alerts. With `site`, it returns only the alerts for that site plus the alerts for every site. Alert `body` is markdown.
- **`listAllRedirects()`** returns every redirect. `to.target` is null when the target is missing or unpublished; don't redirect then.
- **`recordPageView({ pageType, pageId })`** posts a page view. `pageType` is a Keystone list name (`PAGE_VIEW_TYPES`). Use `isValidPageView()` on anything that comes from a browser.

### Sites

One app can serve several websites. Each one is a `Site` record in the CMS.

- **`listSites()`** returns every live site, with its `key`, `host`, `pathPrefix`, `baseUrl` (its address in this environment) and `isPrimary`. The main site comes first. Use it to work out which site a request is for.
- **`getSite(key)`** returns one live site with its theme, logo, SEO defaults, home page, footer details and menus. It returns `null` for an unknown or draft site.
- Each menu item's `href` is already resolved for the site. It is `null` for groups and actions, and for links whose page is missing or unpublished (leave those out).

## Draft previews

The `get<Type>Draft()` functions load a draft. They take `({ id, expires, signature }, { include })`. The CMS's Preview button makes a signed link to the site's draft page, and the page passes the link's `id`, `expires` and `signature` through unchanged.

- The response has the same shape as the live record's, so the page can render a draft with the live page's code.
- They return `null` when the draft is gone (usually because it was published).
- They throw a `CmsApiError` with status 403 when the link is invalid or expired.
- They are never cached (`cache: 'no-store'`).
- `getHubPageDraft()` also takes `{ site }`, sent as `filter[site]`. The signature doesn't cover it, so adding it is safe.
- The CMS signs the request path (`/api/sites/v1/<type>-drafts/{id}`), so don't rewrite that path in a proxy.

## Caching

Requests use the Next.js data cache through `fetch`'s `next` option. The default is `revalidate: 60`.

Every request (except draft previews) is tagged, e.g. `cms`, `cms:services` and `cms:services:<slug>`. The resource part is the sites API path segment. In apps with `cacheComponents` turned on, wrap calls in `'use cache'`.

- Single pages use one tag, like `cms:home-page`.
- A hub page has both `cms:hub-pages` and `cms:hub-pages:<id>`, because the CMS sends only the first one when a highlight changes. The `site` option changes the request URL, so each site gets its own cache entry under the same tags.
- A landing page has both `cms:landing-pages` and `cms:landing-pages:<key>`, because the CMS sends only the first one when a highlight changes.
- Sites have `cms:sites`, and `getSite(key)` also has `cms:sites:<key>`. The CMS sends these when a site or one of its menus is saved. It sends `cms` when a site is added or removed, or its address changes.
- Top pages have only `cms`. New views send no webhook, so the counts refresh on the `revalidate` time.

### Publish webhook

When something is saved, the CMS sends `POST /api/revalidate` to the site with the changed tags. msb handles it in `sites/msb/app/api/revalidate/route.ts`.

- **Body:** `{ "tags": ["cms:parks", "cms:parks:lazy-moose"], "timestamp": 1765000000 }`. It has at most 64 tags, and each must pass `isCmsTag()`.
- **Signature:** the CMS sends `X-CMS-Timestamp` (unix seconds) and `X-CMS-Signature: sha256=<hex>`. The hex is an HMAC-SHA256 of `<timestamp>.<raw body>` with the shared secret `CMS_REVALIDATE_SECRET`. A request older than 5 minutes is rejected.
- **Specific tags** expire right away.
- **`cms`** marks every CMS response stale. The CMS sends it when a change can show up on many pages, like a renamed contact. Each page then refreshes in the background on its next visit.
- **Fallback:** the time-based `revalidate` stays on as a backstop.

## Types

`src/generated/sites.d.ts` is generated from the CMS's committed OpenAPI spec. Don't edit it by hand. To regenerate it after the spec changes, run this from the repo root:

```sh
pnpm cms:codegen
```

This needs the `web-cms` repo checked out next to this one (`../web-cms`).

`src/types.ts` gives the generated schemas friendly names. `src/tiptap.ts` hand-types the TipTap rich text nodes, because the spec only describes a generic node.

## Adding a page type

1. Regenerate the types once the CMS has the new endpoint.
2. Add `src/<resource>.ts` following `parks.ts`:
   - Define the `<Type>Include`, `<Type>Sort` and `<Type>Filter` types. The include and sort types come from the generated `CmsQuery`. Each filter key is sent as `filter[<key>]`, so name the keys the way the CMS does.
   - Call `pageResource()` (in `src/core/pageResource.ts`) with the resource name and the show, draft and list paths.
   - Export its `get`, `getDraft`, `list` and `listAll` as `get<Type>`, `get<Type>Draft`, `list<Types>` and `listAll<Types>`.
   - `pageResource()` handles the cache tags, `nullOn404()`, `WithIncludes`, and `cache: 'no-store'` for drafts.
3. Export it from `src/index.ts`.
4. In the site, add a `draft/page.tsx` next to the live page. Use `DraftPreview` from `sites/msb/components/server/DraftPreview.tsx`.
