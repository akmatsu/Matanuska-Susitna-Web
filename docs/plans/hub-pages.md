# Hub pages and site shell on the website

Status: phases 1 (SDK), 2 (theme and logo), 3 (header and utility
menus), 4 (footer), 5 (layout renderer core), 6 (preview route), 7
(remaining widgets), and 8 (hub page as site home page) done. Phase 9
(rollout) has no code. The Chalet landing page work (theme colors, more
section backgrounds, hero text and buttons, card changes) was added after
phase 8: see "Notes from the Chalet landing page work" below. Branch:
`feat/cms-sdk-sites` (PR #167), one commit or small group of commits per phase
so each can be reviewed on its own.

Notes from the work so far:

- Phase 1: types were generated from `web-cms` at `c010494`. The
  `cms:codegen` script and the docs now point at `../web-cms` (open
  question 10).
- Phase 1: `PageIcon` is exported from the SDK now, for phase 7's icon map.
- Phase 2: the default theme is the `@theme` values in
  `packages/tw-config/msb.tw.css`, which Tailwind puts on `:root`. There is
  no `[data-theme='default']` block: it would have been a second copy of
  every color token (decided 2026-12-17). `utils/siteTheme.ts` holds the
  `Record<SiteTheme, string>` check, and `default` is still the only theme.
  Per-site colors no longer need a CSS block per theme: a site sets
  `themeColors` in the CMS instead (see the Chalet notes below).
- Phase 2: `SiteHeader` and `SiteFooter` also changed (the plan didn't list
  them). They now take `site` and pass it to the logos.
- Phase 2: a new shared `components/static/SiteLogoImage.tsx` sizes the logo
  to its shown height, using the stored width and height for the shape, so
  a wide subsite logo stays wide.
- Phase 3: `primaryNav` is still in `configs/config.ts`, because the
  footer's "Explore" column uses it. Phase 4 deletes it when it rebuilds the
  footer (decided 2026-12-17).
- Phase 3: `DropdownButton` is an ARIA menu (Headless UI `Menu`), not a
  disclosure, and its other uses are real menus, so it was left alone.
  Groups use a new plain React disclosure, `components/client/HeaderMenuGroup.tsx`
  (Headless UI isn't a dependency of `sites/msb`). Open question 4 is
  settled.
- Phase 3: `MobileMenu` and `HeaderNav` in `@matsugov/ui` changed too (the
  plan didn't list them). Both take a `label` for their `<nav>`. The closed
  mobile drawer was hidden only with opacity, so its links stayed in the tab
  order and screen reader output; it is `invisible` now. Its open button
  has `aria-expanded`, and Escape closes it.
- Phase 3: the menu filter is `utils/menuItems.ts` (`visibleMenuItems`), for
  the footer to reuse. It also runs hrefs through `safeLinkHref()`. The
  header leaves out actions (the cookie provider only wraps the footer).
  The utility menu shows links and buttons as small links; groups and
  actions there are left out.
- Phase 3: `app/[site]/layout.tsx` didn't need changes: `SiteHeader`
  renders the utility menu above the `<header>`.
- Phase 4: `primaryNav` is deleted. Of `@matsugov/app-config`, only
  `orgName` is left (the `Banner` in `@matsugov/ui` uses it). `sites/msb`
  still lists the package as a dependency but no longer imports it.
- Phase 4: the footer had no `<nav>`. Its columns are now in
  `<nav aria-label="Footer">` (`SiteFooter/FooterMenu.tsx`), with the same
  spacing as `FooterBody`, so the layout doesn't move.
- Phase 4: `FooterSocialIcon` and `FooterSection` in `@matsugov/ui` changed
  too (the plan didn't list them). `FooterSocialIcon` picked its icon by
  matching the label text ("Facebook") and always opened a new tab; it now
  takes an icon class from `utils/menuIcons.ts`, and the CMS's `newTab`
  decides. `FooterSection`'s title is optional, and its unused `condition`
  prop is gone.
- Phase 4: the plan didn't say what to do with footer items that aren't in
  a group. They are collected into an untitled column where they appear,
  so nothing an editor adds is silently dropped.
- Phase 4: in the footer, a link with a social icon is a round icon button
  (its label is the accessible name). Other icons are ignored there. A
  `cta` shows as a plain link. `visibleMenuItems` takes a function for
  `actions`, which is how subsites drop the sign-in action (and a column
  that only had it).
- Phase 4: footer links no longer open full web addresses in a new tab on
  their own (the site `Link` did that). Like the header, the CMS's `newTab`
  decides. The address still links to Google Maps in a new tab, now as a
  search for the address text instead of a saved place link.
- Phase 5: fixtures were captured from the seeded local CMS on
  2026-12-17. Only "Planning and development" can be fetched with
  `filter[site]=planning`: the CMS answers 404 for a hub page the site
  doesn't use as its home page. "Quick links" and "Recreation" (the large
  hero) were fetched without `filter[site]`.
- Phase 5: the seed has no `heroImage` and no headings or step lists in
  its text widgets. The image hero is tested by setting `heroImage` in the
  test, and the heading shift by the hand-edited copy
  (`planning-and-development.edited.json`) and inline RichContent tests.
- Phase 5: step titles in a text widget follow the heading rule too
  (decided 2026-12-17). `ProcessListItem` in `@matsugov/ui` takes an
  optional `headingLevel` (default h4, so other pages don't change). With
  `headingBase` set, each step list's titles are one level below the
  nearest heading above the list.
- Phase 5: `SearchDynamicWrapper` changed too (the plan didn't list it). It
  hardcoded `autoFocus`; it now takes `autoFocus` (default on, as before)
  and `placeholder`.
- Phase 5: `Hero` uses `cn()` (tailwind-merge) now, so a caller's
  `className` can replace its default heights. The hub hero uses minimum
  heights, so the band grows when text wraps or is zoomed instead of
  overflowing.
- Phase 5: an unknown hero `variant` is treated as `none` (only the h1, no
  image).
- Phase 5: the plan said the search box keeps a visible "Search website"
  label. It has none: `Combobox` uses the label only as `aria-label`, and
  the placeholder is the only visible text. This is the same as the main
  home page today and was not changed.
- Phase 5: shared widget pieces are in `widgets/types.ts` (props and
  context) and `widgets/WidgetHeading.tsx` (the widget heading and its
  levels), for phase 7's widgets to reuse.
- Phase 5: until phase 7, only text widgets render. On the seeded Planning
  page, most sections are left out, because all their widgets are skipped.
- Phase 6: checked against the local CMS on 2026-12-17 with a link from
  its Preview action. The CMS opens the planning hub page's draft at
  `/planning/hub-pages/draft`, on its canonical site. A valid link renders
  in the planning shell with noindex, nofollow, and no-referrer. A bad
  signature shows "Preview link not valid". A signed link for a draft that
  doesn't exist (as after publishing) and a link with no `id` both
  redirect to `/planning`.
- Phase 6: the other draft pages pass `livePath` without the site's path
  prefix (for example `/${slug}`), so on a path-prefix site like
  `/planning` their redirect goes to the main site. The hub page preview
  uses `sitePath()`, as planned. The others were not changed.
- Phase 6: there was no test for a `draft/page.tsx` before. The new one
  calls `DraftPreview` directly, because `renderToStaticMarkup` can't
  render an async component.
- Phase 7: checked against the local CMS on 2026-12-17 with the planning
  hub page's draft. All six widget types render, and the headings run h1 to
  h4 with no skipped levels.
- Phase 7: more files changed than the plan listed. `LinkIconCard` takes a
  `headingLevel` (default h3, so the departments page doesn't change).
  `toolbeltHighlight.tsx` now exports `ToolbeltButton`, the button's markup,
  which the home page toolbelt and the `buttons` variant share.
  `HomePageHighlightCard` also takes an `href`, because a widget highlight
  links to its `href`, not its linked item's path. All three now hide their
  icons from screen readers (`aria-hidden`). Nothing changes visually on
  matsu.gov.
- Phase 7: the hero's search box moved to `PageLayout/LayoutSearch.tsx`,
  shared with the `quickSearch` widget. The widget's landmark is named by
  its heading, or "Site search" without one.
- Phase 7: card grids use container queries (`@lg:grid-cols-2` and so on),
  so they follow the width of their column, not the screen. `columns` is
  the most a grid shows when there is room. Four cards fit only in a
  full-width section.
- Phase 7: the plan didn't say what a `documentCollection` widget shows
  when it has a heading. The heading names the box, and the collection's
  own title isn't repeated inside it. Without a heading, the box shows the
  collection title, as in rich text.
- Phase 7: a `highlights` `list` item is the title as a link, with its
  message as plain text below.
- Phase 7: `icon-[mdi--map]` wasn't in the `@source inline` safelist.
  `utils/pageIcons.ts` writes out every `PageIcon` class, so Tailwind
  builds it now. A `buttons` link with no icon shows an empty circle, as
  the home page toolbelt does.
- Phase 7: the edited fixture's "All skipped" section also has featured
  links whose only link is `javascript:` and highlights whose only
  highlight has no `href`.
- Phase 8: the plan had the Open Graph risk backward (risk 9). The root
  `app/opengraph-image.jpg` applies only at the root segment, and only
  when that segment sets no `openGraph.images` of its own. The page's
  `openGraph` then replaces the whole object, so a hub hero image wins.
  The real gap was the other way: with no hero and no site share image,
  the borough seal was dropped too. `page.tsx` now imports the seal and
  uses it as the last fallback (hero, then share image, then seal), so a
  hub root always has an image and an `og:url` (decided 2026-12-17). The
  seal's alt text is copied from `app/opengraph-image.alt.txt`.
- Phase 8: `HubPageView` takes `siteKey`, not `site`, as phase 6 built it.
- Phase 8: checked on the local CMS. `planning.localhost:3000/` renders
  the seeded hub page, with the site name as the title, the hub
  description, the canonical address, and the seal as the share image.
  matsu.gov and parks still render as before.

Notes from the Chalet landing page work (2026-12-17 and 2026-12-18). The
goal was the "Facility Main Page Desktop (Chalet)" design in Figma, built
on the hub page feature:

- Theme colors: a site's `themeColors` (CMS `6fbae76`) replaces the default
  color tokens. `utils/siteThemeColors.ts` allows ten keys and maps each to
  a CSS variable: `surfacePrimary`, `primary`, `primaryForeground`,
  `secondary`, `secondaryForeground`, `sectionAccent`,
  `sectionAccentForeground`, `sectionDark`, `sectionDarkForeground`, and
  `ruleAccent`. Only plain `#rrggbb` values get through, and an unknown key
  is ignored. The `[site]` layout puts them on its wrapper `<div>` as inline
  styles, so they override the `@theme` defaults for everything inside the
  site. The CMS checks the contrast of these colors. `data-theme` and
  `SiteTheme` are still there (only `default` exists), so `themeColors` is
  an addition to them, not a replacement.
- Five new tokens in `packages/tw-config/msb.tw.css`: `section-accent`,
  `section-accent-foreground`, `section-dark`, `section-dark-foreground`,
  and `rule-accent`. They are literal values on purpose, because the CMS
  checks contrast against these exact defaults. The defaults are blue, so a
  site such as the Chalet needs its own `themeColors` to look green.
- Section backgrounds: `accent` and `dark` were added next to `none` and
  `muted` (CMS `0407659`). Each sets its own text color. Text drawn straight
  on a dark section is light, and text cards keep dark text. An unknown
  background is still treated as `none`.
- Dark sections: a `highlights` list link takes the section's text color
  and is underlined (the navy link color could not be read on navy). The
  document collection box has its own white background and dark text.
  Highlight cards, page cards, icon cards, and toolbelt buttons already had
  their own background. This was checked in the code and in the HTML, not
  yet by eye.
- Hero: the hero can have a short `description` and up to two `buttons`
  (`primary` or `secondary`, label and safe `href`). The panel is left
  aligned in the same `max-w-6xl px-4` column as the sections, `max-w-xl`,
  with a light backdrop blur. It follows `surfacePrimary`, so a theme that
  changes it also changes the header strip and footer. The design's greener
  panel would need its own CMS key.
- `linkText`: page cards and featured link cards can show a short link
  text ("Explore the Chalet") under the description. It is a `span` inside
  the card's one link (`CardLinkText`), and its arrow is decoration.
- Page cards `cardLayout` (CMS `1738ddc`): `stacked` (the default) or
  `horizontal`. `horizontal` uses `ImageLinkCard`, with the image on the
  left. It stacks the image above the text when the card is narrower than
  20rem (a container query). A missing or unknown value is `stacked`.
- Featured links `rules` variant (CMS `41fe366`): `variant` is now
  `buttons`, `cards`, or `rules`. `rules` shows `RuleLinkCard`, a text card
  with a 3px left rule in `surface-primary`, with no rule on the first card of each row, a title, a description, and link
  text, with no icon (`icon` is always null). The "Plan Your Visit" band
  in the design is this variant at 4 columns in a one-column `accent`
  section. An unknown variant is still `buttons`.
- `schemaVersion` is 2 for layouts with the fields above. The website
  doesn't read it. Every new field is optional in the parsers, so an older
  response (no `buttons`, no `linkText`, no `cardLayout`) still renders.
- The Chalet design has no matching page in the seed. The seeder's
  "every widget" hub page (the Planning site's home) has a "Plan your
  visit" section instead, and the "Plans" widget on "Planning and
  development" is `horizontal`.
- Local check: the planning site is at `localhost:3000/planning` (it has a
  path prefix), not `planning.localhost:3000`, which shows the main site.
  This corrects the phase 8 note above. After a CMS re-seed, delete
  `sites/msb/.next/cache/fetch-cache` before the dev server restarts, or
  it serves the old layout from its cache.
- Not done: the rendered page has not been compared with the Figma frame
  by eye, and a hero with an image and a `themeColors` set in the CMS have
  not been checked. Accessibility checks (headings, landmarks, contrast,
  zoom, 320px reflow) are still to do.
- Known, unchanged: the `Carousel` lint warning, and the `packages/ui`
  `InPageNavigation` type error.

## Context

The Laravel CMS (`web-cms`, branch `feat/typesense-dev-setup`) adds **hub
pages**: pages built in a layout editor (a hero, then sections of one to three
columns, each holding widgets). A site can pick a hub page as its home page.
A hub page has no URL of its own. Its URL is the root of each site that uses
it.

The website must:

1. Fetch hub pages and render their layouts faithfully and accessibly.
2. Show a hub page at a site's root when the site picks one.
3. Preview hub page drafts.
4. Build each site's shell (header, footer, logo, theme) from the site's CMS
   data. Today the shell is hardcoded for matsu.gov. This was planned in #137
   ("Site layout") but not built. It is in scope here, and it must ship
   before any live site uses a hub page as its home page. The shell comes
   only from CMS data: all hardcoded nav, footer text, logo, and social
   links are removed.

Source of truth for the API: `web-cms/openapi/sites.json`. The CMS plan is in
`web-cms/docs/blueprints/hub-pages.md`.

## What exists today

### Fetching CMS content

- All CMS reads go through `@msb/cms-sdk` (`packages/cms-sdk`), server only
  (`import 'server-only'`). `cmsGet()` in `src/core/client.ts` adds
  `Authorization: Bearer ${CMS_API_KEY}` and refuses redirects so the key is
  never sent elsewhere.
- Types come from `src/generated/sites.d.ts` (`openapi-typescript`).
  `src/types.ts` gives friendly names, and `WithTipTap` narrows rich text
  fields to the hand-written `TipTapDoc`.
- Caching uses `fetch`'s `next` option. `cacheConfig(tags, options)` in
  `src/core/cache.ts` always adds `cms`, and sets `revalidate` (default 60;
  the site passes `NEXT_DEFAULT_REVALIDATE`). Tags are `cms`,
  `cms:<resource>`, `cms:<resource>:<key>` (`cmsTags`).
- `nullOn404()` turns a 404 into `null`. Other errors throw `CmsApiError`.
- The CMS webhook calls `sites/msb/app/api/revalidate/route.ts`, which checks
  the HMAC signature and expires each tag that passes `isCmsTag()`.
- Drafts: `pageResource().getDraft(link)` takes a `DraftPreviewLink`
  (`{ id, expires, signature }`), sends them unchanged, and uses
  `cache: 'no-store'`. 403 throws, 404 returns `null`.

### How a request finds its site and home page

1. `sites/msb/proxy.ts` calls `findSiteRequest()` (host and path prefix,
   resolved by `utils/siteResolver.ts` from a cached `listSites()`), then
   rewrites `parks.matsu.gov/x` to `/parks/x`. Handlers run first:
   `mainSiteSections`, `searchRedirect`, `cmsRedirects`.
2. `app/[site]/layout.tsx` and `app/[site]/page.tsx` call `loadSite(key)`
   (`utils/sites.ts`, `getSite()` tagged `cms:sites` and `cms:sites:<key>`).
3. `app/[site]/page.tsx`: the primary site renders `MainHomePage` (the
   `getHomePage()` singleton). Any other site calls `loadSiteHomePage(site)`
   in `app/[site]/SiteHomePage.tsx`. It takes the last segment of
   `site.homePage.path` as a slug and looks up a loader by
   `site.homePage.type`. No slug or no loader means `notFound()`.
4. A hub page's `path` is `/`, so today a hub home page gives a 404.
5. Metadata: subsite roots use `title: site.name`, the home page's
   description, and `canonical: site.baseUrl`.

### The site shell

`app/[site]/layout.tsx` renders `SiteInfo` (gov banner and site alerts),
`SiteHeader`, `<main id="main-content">`, and `SiteFooter`. Only alerts are
site aware. Everything else is hardcoded:

- Header nav and footer "Explore" come from `primaryNav` in
  `sites/msb/configs/config.ts`. The search and email buttons are hardcoded in
  `SiteHeader.tsx`.
- `SiteLogo` and `FooterLogo` use `appConfig` (`@matsugov/app-config`).
- The footer's other columns, social links, address, phone, and hours are
  hardcoded in `SiteFooter.tsx`.
- No theme is applied. Tokens live in `packages/tw-config/msb.tw.css`.

The CMS already returns what the shell needs from `getSite()`: `theme`
(only `default` exists), `logo` (`ImageResource`), `seo`, `footer`
(`contact`, `address`, `hours`), and `menus.header`, `menus.footer`,
`menus.utility`. Menu items have `kind` (`link`, `cta`, `group`, `action`),
an `href` already resolved for the site (null for groups, actions, and
unpublished targets), `action` (`cookieSettings`, `signInOut`), `icon` (a
fixed list of MDI names), `variant`, `iconOnly`, `newTab`, and `children`
(groups only, two levels at most).

### Components we can reuse

| Need                        | Existing piece                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Rich text                   | `components/server/RichContent` (takes `doc`, `references`, `documentCollections`; allowlists nodes and marks)                  |
| Highlights                  | `components/static/landing/HomePageHighlightCard.tsx` (uses `LinkCard`)                                                         |
| Cards                       | `LinkCard`, `CardHeader`, `CardTitle` (`as` prop sets the heading tag), `CardBody`, `CardMedia` from `@matsugov/ui`             |
| Icon link cards             | `components/static/LinkIconCard.tsx`                                                                                            |
| Icon buttons                | `components/static/Page/toolbeltHighlight.tsx`, `LinkButton`                                                                    |
| Document lists              | `components/client/DocCollectionView.tsx`                                                                                       |
| Search box                  | `components/client/search/SearchDynamicWrapper.tsx` and `Autocomplete.tsx` (takes `site`; label "Search website")               |
| Hero image                  | `Hero` from `@matsugov/ui` (falls back to a default image, alt is "Hero Image")                                                 |
| Safe links                  | `safeLinkHref()` in `RichContent/safeUrl.ts`, `internalLinkHref()` in `Page/PageActions.tsx`                                    |
| Draft previews              | `components/server/DraftPreview.tsx` (`DraftPreview`, `draftPreviewMetadata`)                                                   |
| Header, mobile menu, footer | `Header`, `HeaderNav`, `NavLink`, `MobileMenu`, `Footer`, `FooterBody`, `FooterSection`, `FooterSocialIcon` from `@matsugov/ui` |
| Cookie and sign-in buttons  | `FooterCookieButton`, `FooterAuthButtonController`                                                                              |
| Canonical URLs              | `canonicalAlternates()`, `sitePath()` in `utils/`                                                                               |

Icons: org unit and home page featured item icons are class names like
`icon-[mdi--pets]`, safelisted in `sites/msb/app/global.tw.css` with
`@source inline(...)`. Hub page `featuredLinks` icons are now the `PageIcon`
enum in the spec (the same 21 values; anything else comes back as null).

### Draft previews for other page types

Each type has `draft/page.tsx` next to its live page. It exports
`draftPreviewMetadata('<Type>')` (noindex, nofollow, `referrer:
no-referrer`) and renders `DraftPreview` with `livePath`, the search params,
a `get<Type>Draft(link, { include })` loader, and the type's shared `View`.
No `id` or a 404 redirects to the live page. A 403 shows "Preview link not
valid". Tests: `components/server/DraftPreview.test.tsx`.

### Tests

Vitest in `sites/msb` and `packages/cms-sdk`, node environment. Render tests
use `renderToStaticMarkup` and mock `server-only` and the `@matsugov/ui`
barrel (see `RichContent.test.tsx`). There is no DOM or axe library.

## Design

### 1. Data fetching and caching

New `packages/cms-sdk/src/hubPages.ts`, written like `landingPages.ts` (a
hub page has no slug or list, so `pageResource()` doesn't fit):

- `getHubPage(id, options?: SiteOption & CacheOptions)` calls
  `/hub-pages/{id}`, sending `site` as `filter[site]`, and returns `PageDetail<HubPage> | null` (`null` on 404). Tags: `cms`,
  `cms:hub-pages`, `cms:hub-pages:<id>`. The list tag is needed because a
  highlight change sends only `cms:hub-pages`.
- `getHubPageDraft(link: DraftPreviewLink, options?: SiteOption)` calls
  `/hub-page-drafts/{id}` with `expires`, `signature`, and `filter[site]`,
  `cache: 'no-store'`. It takes the same `{ id, expires, signature }` object
  as every other `get<Type>Draft()`, rather than three arguments.
  `filter[site]` isn't part of the signature, so adding it is safe.
- With `site`, every widget link's `href` is resolved for that site (see
  Links in widgets), and the show endpoint returns 404 unless that site uses
  the hub page as its home page. An unknown or draft site key returns 400.
  The site key is part of the request URL, so the data cache keeps one entry
  per site. Tags stay the same.
- No `include` option: the endpoints take none.
- Types in `src/types.ts`: `HubPage` (text widget `content` narrowed to
  `TipTapDoc`), `PageLayout`, `PageLayoutSection`, `PageLayoutWidget` (the
  known union) and one alias per widget, picked from the union with
  `Extract<PageLayoutWidget, { type: 'text' }>` and so on.
- Request strategy: one `getSite()` (already cached and shared by the layout
  and page), then one `getHubPage(id)`. `generateMetadata` and the page make
  the same call, so Next dedupes it. Widgets need no extra requests: the CMS
  embeds highlights, page summaries, and collections.
- Backstop: `revalidate: NEXT_DEFAULT_REVALIDATE` (60s) on every request.
  Content edits in Keystone send no webhook, and referenced pages send only
  `cms` (stale-while-revalidate), so the TTL is what bounds staleness.
- `cms:hub-pages:<uuid>` already passes `isCmsTag()`. Add a test case.

### 2. Home page resolution

Change `loadSiteHomePage()` so each loader receives the `homePage` reference
instead of a slug:

- Existing loaders get the slug from `home.path` as today (a small
  `slugFromPath()` helper). Their behavior does not change.
- New `hubPage` loader: `getHubPage(home.id, { site: site.key })`. It returns the title,
  description, hero image, the canonical URL (`home.canonicalUrl`), and
  `<HubPageView result={...} site={site} />`.
- `LoadedHomePage` gains optional `canonicalUrl` and `image` fields, used only
  by hub pages, so ordinary home page metadata stays as it is.

What happens when things are missing:

| Case                                            | Result                                                                                                                                                                                        |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hub page unpublished, scheduled out, or deleted | The CMS sets `homePage` to null, or `getHubPage()` 404s while the site is still cached. Both give `notFound()`: the site's 404 page in the site's shell, same as an ordinary home page today. |
| `homePage.type` is a type we don't know         | `notFound()`, as today.                                                                                                                                                                       |
| Primary site                                    | Unchanged: always `MainHomePage`. Moving matsu.gov to a hub page is the CMS's later phase 4.                                                                                                  |

Rollout guard: no site shows a hub page until an editor sets one as its home
page. Sites with an ordinary home page take the same code path as before,
only with the reference passed in place of the slug.

### 3. Layout rendering

New folder `sites/msb/components/server/PageLayout/`. It lives in `server/`
because the text widget renders `RichContent`. It is named for the layout,
not hub pages, because the CMS plans to give other page types a layout area
later.

- `PageLayout.tsx`: renders `layout.sections`.
- `PageLayoutHero.tsx`: the hero (hub pages only, but kept here).
- `widgets/registry.ts` and one file per widget in `widgets/`.
- `headings.ts`: the heading level rule (see Accessibility).
- `sites/msb/app/[site]/hub-pages/HubPageView.tsx`: hero plus layout, shared
  by the home page loader and the draft page (the same split as other
  types' `View` components).

**Widget registry.** A map from `type` to an entry:

```ts
type WidgetEntry<W> = {
  /** Checks the widget's shape. Returns null to skip it. */
  parse: (raw: W) => W | null;
  Component: (props: WidgetProps<W>) => ReactNode;
};

const WIDGETS = {
  text: { parse: parseText, Component: TextWidget },
  // ...
} satisfies {
  [K in PageLayoutWidget['type']]: WidgetEntry<WidgetOf<K>> | null;
};
```

- The mapped type makes the build fail when regenerated types add a widget
  type that isn't registered. A type can be mapped to `null` to say "known,
  not rendered yet", so types can be regenerated before a widget is built.
- `renderWidget(raw, context)`: looks up `raw.type`. An unknown type, a
  `null` entry, or a failed `parse()` returns `null` and logs one
  `console.warn` naming the type and key, like `RichContent` does for unknown
  nodes. It never throws.
- `parse()` functions are small hand-written checks (arrays are arrays,
  required strings are strings) that also drop bad items, such as a card
  whose link is unsafe. A widget left with no items is skipped. No schema
  library is added.
- New fields are treated as optional: components never require a field that
  the current spec doesn't mark required.
- Adding a widget later: regenerate types, add a component and a `parse()`,
  register it, add a fixture. Nothing else changes.

**Sections.**

- Each section is a full-width band (`background: 'muted'` uses
  `bg-msb-base-lightest`; `accent` and `dark` use the `section-accent` and
  `section-dark` tokens, each with its own text color; `none` is
  transparent) with an inner
  `max-w-6xl` container, like `MainHomePage`.
- Columns are a CSS grid. All layouts stack to one column below the
  breakpoint:

  | layout           | Grid from `md` (`lg` for thirds) |
  | ---------------- | -------------------------------- |
  | `full`           | 1 column                         |
  | `half`           | 2 equal                          |
  | `twoThirdsLeft`  | 3 tracks, column 1 spans 2       |
  | `twoThirdsRight` | 3 tracks, column 2 spans 2       |
  | `thirds`         | 3 equal, from `lg`               |

- An unknown `layout` is treated as `full`. Only the first
  `columnCount(layout)` columns render. An empty column still renders (as an
  empty grid cell) so a wide column keeps its width.
- A section whose widgets all get skipped renders nothing. The CMS already
  leaves out sections with no widgets; this covers the website's own skips.

**Hero.**

| variant   | Renders                                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `large`   | Full-width image band (today's `Hero` height), with the h1 and the optional search on a dark, semi-opaque panel over the image. |
| `compact` | A short image band (about half the height) with the h1 on the panel. Search, if on, sits under the h1.                          |
| `none`    | No image. A plain page header in the content container with a visible h1, and the search under it if on.                        |

- With no `heroImage`, `large` and `compact` render a solid
  `bg-surface-primary` band rather than `Hero`'s built-in default photo, which
  editors never chose.
- The image is decorative (the h1 is the text), so it gets `alt=""`. This
  needs an optional `alt` prop on `Hero` in `packages/ui` (default unchanged).
  The `?position=` query on hero URLs keeps working through `Hero`.
- Search uses `SearchDynamicWrapper`/`Autocomplete` with the current site key
  and `searchPlaceholder`. Add an optional `placeholder` prop to
  `Autocomplete`. Hub pages pass `autoFocus={false}`: focus that jumps on load
  skips the header for screen reader and keyboard users.

**Widgets (phase 1 set).**

| type                 | Renders with                                                                                                                  | Notes                                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `text`               | `RichContent` with the page's `references` and `documentCollections`                                                          | `variant: 'card'` wraps it in a bordered panel.                                                                       |
| `highlights`         | `HomePageHighlightCard` (grid) or a plain link list (`variant: 'list'`)                                                       | Link from the item's `href`; items with no `href` are dropped.                                                        |
| `featuredLinks`      | `variant: 'buttons'` like `ToolbeltHighlight`; `variant: 'cards'` with `LinkIconCard`; `variant: 'rules'` with `RuleLinkCard` | `columns` sets the grid (2, 3, 4). `icon` maps through a typed `Record<PageIcon, string>`. `linkText` shows on cards. |
| `pageCards`          | `LinkCard` with optional image and description, or `ImageLinkCard` for `cardLayout: 'horizontal'`                             | `showDescription`, `columns`, `linkText`.                                                                             |
| `quickSearch`        | `SearchDynamicWrapper` for the current site                                                                                   | `placeholder`. The CMS allows one search per page (hero or widget).                                                   |
| `documentCollection` | `DocCollectionView`                                                                                                           | Title shown by the widget heading.                                                                                    |

**Links in widgets.** Every `featuredLinks`, `pageCards`, and `highlights`
item has an `href` that the CMS resolves for the site passed as
`filter[site]`, with the same rule as menu items: a path on that site when
the page is on it (with the site's path prefix, like `/planning/plans/x`),
otherwise the page's full canonical URL. A document gives its file URL and a
URL item its web address. Widgets use `href` as is, through `safeLinkHref()`
(the CMS doesn't sanitize URLs on save). A null `href` drops the item.

Rich text `references` still have no `href`, so links inside text widgets
keep `RichContent`'s current behavior (`path`, else `url`) and the same
cross-site limit every page type has today. That is out of scope here.

### 4. Preview

New `sites/msb/app/[site]/hub-pages/draft/page.tsx`:

- `export const metadata = draftPreviewMetadata('Hub Page')`: noindex,
  nofollow, no referrer.
- Loads the site with `loadSite()` (cached), then renders `DraftPreview` with
  `livePath={sitePath(site, '/')}`, `load={(link) => getHubPageDraft(link, { site: site.key })}`,
  and `<HubPageView>`.
- Signature handling is `DraftPreview`'s: the values are passed unchanged,
  `expires` must be digits, a 403 shows "Preview link not valid", a 404 (the
  draft was published) redirects to the site root.
- The CMS links to `/hub-pages/draft` on the hub page's canonical site, or on
  the main site when no site uses it. The draft renders in that site's shell.
- Routing: the static `hub-pages` segment wins over `[slug]` for
  `/hub-pages/draft`. No proxy handler matches `/hub-pages`. `/hub-pages`
  itself has no page.
- Never cached (`no-store` in the SDK).

### 5. SEO and metadata

In `app/[site]/page.tsx`'s `generateMetadata`, for a hub home page only:

- `title`: `site.name`, as for other subsite roots. The hub page's own title
  is the visible h1.
- `description`: `hub.description || site.seo.description`. The CMS's
  default is `''`, so use `||`, not `??`.
- `alternates.canonical`: `homePage.canonicalUrl`, falling back to
  `site.baseUrl`. A hub page used by several sites points them all at its
  first site.
- `openGraph`: `title`, `description`, `url` (the canonical URL), and
  `images`: `heroImage` without its `?position=` query, else
  `site.seo.shareImage` (with its `description` as `alt`).
- Check: Next's docs say file-based metadata (`app/opengraph-image.jpg`)
  overrides `generateMetadata`. Confirm in the rendered `<head>` that the hub
  image wins. If not, move the default image into the `[site]` layout's
  metadata.
- Drafts: noindex (above). Hub pages aren't in the search index (CMS decision).

### 6. Site shell

All built from `site` (already loaded in `app/[site]/layout.tsx`), so no new
requests or cache tags. A save of a site or menu sends `cms:sites:<key>`.

- **CMS data only.** The shell has no hardcoded content and no fallback.
  When a menu, the logo, or a footer detail is `null`, that part is not
  rendered. Removed: `primaryNav` in `configs/config.ts`, the hardcoded
  Search and Get Email Updates buttons in `SiteHeader.tsx`, the hardcoded
  footer columns, social links, address, phone, and hours in
  `SiteFooter.tsx`, and the shell's use of `appConfig` (`orgLogoUrl`,
  `orgLogoAlt`, `orgName`, `orgPhone`, `orgSocialLinks`). Fields of
  `@matsugov/app-config` that nothing uses afterward are deleted too.
- **Deploy gate.** Because nothing falls back, matsu.gov's site record in the
  production CMS must hold its menus, logo, and footer details before the
  shell phases deploy. Stage and production both read the production CMS,
  so this applies to the first push to `stage` too. See Phase 9 and open
  question 1.
- **Kept as structure, not content:** the federal-style `Banner` and site
  alerts, the "Return to top" link, and the copyright line
  ("&copy; <year> Matanuska-Susitna Borough", the legal owner of every
  site).
- **Theme:** a wrapper `<div data-theme={site.theme}>` in the `[site]` layout
  (the `<html>` element is in the root layout, which doesn't know the site).
  The `@theme` values in `packages/tw-config` (on `:root`) are the default
  theme, so nothing changes visually. Other themes add a
  `[data-theme='<name>']` block that overrides only the tokens they change. A typed `Record<SiteTheme, ...>` check makes a
  new CMS theme fail the build until the website defines it.
  A site's `themeColors` (hex values for ten allowed keys) are added to the
  same wrapper as inline CSS variables, so a site can change its colors
  without a new theme or a deploy (`utils/siteThemeColors.ts`).
- **Logo:** `SiteLogo` and `FooterLogo` take `site`. Use `site.logo` (`url`,
  `description` as alt, `width`, `height`) and `site.name`. With no logo,
  only the site name shows. The link goes to `sitePath(site, '/')`, labeled
  "`<site name>` home".
- **Header menu:** `link` items as `NavLink`s; `cta` items as `LinkButton`
  with `variant` mapped to `primary` or `secondary`; `group` items as a
  disclosure (a button with `aria-expanded` that shows its child links), in
  a small client component under `components/client/`. Reuse `DropdownButton`
  from `@matsugov/ui` only if it follows the disclosure pattern; otherwise fix
  it there. Items with a null `href` (other than groups and actions) are left
  out. The same items render in `MobileMenu`, with groups as nested lists.
- **Icons:** `MENU_ICON_CLASSES: Record<MenuIcon, string>` with full literal
  classes (`'icon-[mdi--magnify]'`), so Tailwind generates them and a new CMS
  icon fails the build. Icons are `aria-hidden`. `iconOnly` items keep their
  label as `aria-label` and show the label below `lg`.
- **Utility menu:** a small `<nav aria-label="Utility">` list above the
  header when present. Nothing when null.
- **Footer:** `menus.footer` groups become `FooterSection`s. Actions:
  `cookieSettings` renders `FooterCookieButton`; `signInOut` renders
  `FooterAuthButtonController` on the primary site only (sign-in works only
  on matsu.gov). Social links are footer menu items with the `facebook`,
  `twitter`, `youtube`, `instagram`, or `rss` icon. `site.footer.contact`
  (its phone), `address`, and `hours` fill the bottom bar; each is hidden
  when null.
- **New tab:** `newTab` links get `target="_blank" rel="noopener noreferrer"`
  and visually hidden "(opens in a new tab)" text.

### 7. Accessibility

This is a public government site, so this is a hard requirement (WCAG 2.2
AA).

**Headings.** Editors control which headings exist but not their levels. The
rule: every heading is one level below the nearest heading above it.

| Heading                                      | Level                                                                                                                |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Hero title (every variant, including `none`) | h1, always visible                                                                                                   |
| Section heading                              | h2                                                                                                                   |
| Widget heading                               | h3 in a section with a heading, h2 in one without                                                                    |
| Card titles in a widget                      | one below the widget heading (or below the section heading when the widget has none)                                 |
| Headings inside a text widget                | shifted so the document's highest heading lands one level below the nearest heading above (editors can use h1 to h3) |

With all headings present this is exactly h1, h2, h3. Levels stop at h6.
The levels are passed down as a prop: React context isn't available in
Server Components. Text widgets need a new optional `headingBase` prop on
`RichContent`. When set, the renderer finds the document's highest heading
and shifts every heading by the same amount. When unset, nothing changes, so
other pages are not affected.

**Landmarks.** The `[site]` layout's `<main id="main-content">` holds the
page. A section with a heading is `<section aria-labelledby>` (a named
region). A section without one is a `<div>`. Each search box sits in a
`<search>` element (or `role="search"`) with an accessible name. Shell menus
are `<nav>` elements with distinct labels ("Main", "Footer", "Utility").
Heading ids come from the section and widget `key`s, which are unique within
a response.

**Reading order.** The DOM order is the column order. No CSS `order` and no
reversed grids. On small screens columns stack in that order:
`twoThirdsRight` reads narrow column, then wide column. The keyboard order
matches the visual order at every width.

**Lists and links.**

- Card and link lists are `<ul>` with `aria-labelledby` set to the widget
  heading when there is one.
- Each card has one link. Its text starts with the card title.
- Images in cards are decorative (`alt=""`): the title is the link text.
  Today's "Featured Image of ..." alt text is redundant.
- Icons are `aria-hidden`.

**Other checks.** Text on the hero panel and on `muted` sections meets 4.5:1.
The page reflows at 320px wide and at 400% zoom. Focus outlines show on
cards and buttons. The search box keeps its "Search website" accessible
name (it has no visible label; see the phase 5 notes).
`DocCollectionView`'s sort button is named only by `title`; adding an
`aria-label` there is a small separate fix (noted, not in scope).

## Phases

Each phase is one reviewable commit (or a few) on `feat/cms-sdk-sites`. Run
`pnpm lint`, `pnpm --filter @msb/cms-sdk test`, `pnpm --filter msb test`, and
`pnpm msb:build` (type check) after each.

### Phase 1: SDK

- Touched: `packages/cms-sdk/src/generated/sites.d.ts` (regenerated),
  `src/types.ts`, `src/index.ts`, `README.md`, `src/core/cache.test.ts`
  (hub tag case), maybe `package.json` (codegen path, question 10).
- New: `src/hubPages.ts`, `src/hubPages.test.ts`.
- CMS: the hub pages spec in `openapi/sites.json` (on
  `feat/typesense-dev-setup`; the website needs it merged before this phase
  merges).
- Done when: `getHubPage` and `getHubPageDraft` are typed and exported. Tests
  cover the path, `filter[site]`, tags, default revalidate, 404 to `null`,
  the draft query values, `no-store`, and 403 throwing. Nothing in `sites/` uses them yet.

### Phase 2: Theme and logo

- Touched: `app/[site]/layout.tsx`, `components/static/Header/SiteLogo.tsx`,
  `SiteFooter/FooterLogo.tsx`, `packages/tw-config/msb.tw.css`.
- New: none, or a small `utils/siteTheme.ts`.
- CMS: matsu.gov's `logo` set in production (deploy gate).
- Done when: matsu.gov looks the same, with its logo from the CMS. A test
  subsite shows its logo and name. A site with no logo shows only its name.
  A new theme value fails the type check. The shell no longer reads
  `appConfig` for the logo or name.

### Phase 3: Header and utility menus

- Touched: `components/static/Header/SiteHeader.tsx`, `app/[site]/layout.tsx`,
  `configs/config.ts` (delete `primaryNav`), `.github/copilot-instructions.md`
  (its "App architecture" section says nav comes from `primaryNav`).
- New: `components/static/Header/MenuItems.tsx`,
  `components/client/HeaderMenuGroup.tsx` (disclosure), `utils/menuIcons.ts`,
  tests for item filtering and icon mapping.
- CMS: matsu.gov's header and utility menus filled in production, with the
  Search and Get Email Updates buttons as `cta` items (deploy gate).
- Done when: every site's header comes from its menu, including groups and
  CTAs, on desktop and in the mobile menu. matsu.gov's header matches today's.
  A null menu renders no nav. Keyboard and screen reader checks pass.

### Phase 4: Footer

- Touched: `components/static/SiteFooter/SiteFooter.tsx` and its parts.
- Touched also: `packages/app-config` (delete the fields nothing uses now)
  and `configs/config.ts` (delete `primaryNav`, moved here from phase 3).
- New: tests for groups, actions, social icons, and null details.
- CMS: matsu.gov's footer menu (Explore, Engage, Employees, and Follow Us
  groups, with the cookie and sign-in actions) and its footer contact,
  address, and hours filled in production (deploy gate).
- Done when: every site's footer comes from its footer menu and footer
  details. matsu.gov's footer matches today's. A null detail is hidden. The
  sign-in action renders only on the primary site.

### Phase 5: Layout renderer core

- Touched: `components/server/RichContent/RichContent.tsx` and `nodes.tsx`
  (`headingBase`), `packages/ui/src/components/Hero` (`alt` prop),
  `components/client/search/Autocomplete.tsx` (`placeholder`).
- New: `components/server/PageLayout/` (`PageLayout.tsx`,
  `PageLayoutHero.tsx`, `headings.ts`, `widgets/registry.ts`,
  `widgets/TextWidget.tsx`, `__fixtures__/`), `app/[site]/hub-pages/HubPageView.tsx`,
  tests.
- CMS: the seeded hub pages (`migrate:fresh --seed` on a local database):
  "Planning and development" (every widget, layout, and background, compact
  hero; the Planning site's home page) and "Quick links" (no hero, no
  headings).
- Done when: the registry renders `text` and skips everything else without
  errors. All hero variants, section layouts, and backgrounds render. The
  heading tests pass. Nothing is routed yet.

### Phase 6: Preview route

- New: `app/[site]/hub-pages/draft/page.tsx` and its test.
- CMS: the draft endpoint and the CMS Preview button.
- Done when: the CMS Preview button opens the draft in the right site's
  shell, with noindex and no-referrer. Expired links show the message.
  Published drafts redirect to the site root. Editors can now review layouts
  (only text widgets render so far).

### Phase 7: Remaining widgets

- New: `widgets/HighlightsWidget.tsx`, `FeaturedLinksWidget.tsx`,
  `PageCardsWidget.tsx`, `QuickSearchWidget.tsx`,
  `DocumentCollectionWidget.tsx`, tests.
- Touched: `widgets/registry.ts`, `HomePageHighlightCard.tsx` (heading level
  and alt text props).
- CMS: `href` on widget items and the `PageIcon` enum (done).
- Done when: every phase 1 widget renders from the fixtures. Malformed
  widgets and items are skipped. Links use `href`, and items with a null or
  unsafe `href` are dropped.

### Phase 8: Hub page as site home page

- Touched: `app/[site]/SiteHomePage.tsx`, `app/[site]/page.tsx`.
- New: `app/[site]/SiteHomePage.test.tsx`.
- CMS: `homePage` with `type: 'hubPage'`, `id`, and `canonicalUrl` (exists).
- Done when: a test subsite whose home page is a hub page renders it at its
  root with the right title, description, canonical, and Open Graph tags.
  Ordinary home pages and matsu.gov are unchanged. An unpublished hub page
  gives the site's 404.

### Phase 9: Rollout

No new code. Order:

1. **Before any shell phase reaches `stage` or `main`:** enter matsu.gov's
   logo, header, utility, and footer menus, and footer details in the
   production CMS so they match today's site. Check them locally against
   the production API first: with no fallback, a gap shows up as missing
   nav on matsu.gov.
2. Merge phases 1 to 8. The shell changes are live from here. Hub pages stay
   dark: no site uses one yet.
3. The CMS ships hub pages to production. Stage reads the production CMS,
   so this is the first point where stage can show a hub page.
4. On stage, with a live test subsite: check its shell, then set a hub page
   as its home page and check the page, preview, and metadata. Run the manual
   accessibility checks.
5. Editors set hub pages as home pages on real subsites.
6. Add the hub page and shell steps (logo, menus, footer details) to the
   "how to launch a new subsite" guide that #137 asks for.

If the CMS ships before phase 8 is deployed, editors must not set a hub page
as a home page yet: that site's root would 404.

## Testing

- **SDK** (`hubPages.test.ts`, mocked `fetch`, like `pageTypes.test.ts`):
  request path, tags, `revalidate`, 404 to `null`, draft query and
  `no-store`, 403 throws.
- **Registry** (`registry.test.ts`): every known type maps to an entry; an
  unknown type returns `null` and warns once; a `null` entry is skipped; each
  `parse()` rejects malformed input (missing `items`, wrong types, unsafe
  links) and drops bad items; a widget with no items left is skipped.
- **Rendering** (`PageLayout.test.tsx`, `renderToStaticMarkup`):
  - Fixtures are real responses captured from the seeded local CMS with
    `curl` against `/api/sites/v1/hub-pages/{id}?filter[site]=planning`:
    "Planning and development" (every widget, layout, and background; its
    links include both `/planning/...` paths and full addresses) and "Quick
    links" (`hero: none`, no section or widget headings). The first
    published hub page has a pending draft, for a preview fixture. The large
    hero comes from the other seeded pages. One extra copy is hand-edited to
    add an unknown widget type and a malformed widget; the file says so.
  - Assertions: exactly one h1; heading levels never skip (read in order from
    the markup); each section's grid classes; DOM order equals column order;
    `muted` class; empty columns kept; unknown layout falls back to `full`.
- **Shell:** menu item filtering (null hrefs, groups, actions), icon mapping,
  a null menu, logo, or footer detail renders nothing, sign-in only on the
  primary site, no import of `primaryNav` or the removed `appConfig` fields.
- **Resolution** (`SiteHomePage.test.tsx`, SDK mocked): `hubPage` calls
  `getHubPage(home.id, { site: site.key })`; a 404 gives `null`; existing types still call their
  getter with the slug from `path`; metadata uses `homePage.canonicalUrl`
  and the hero image.
- **Preview** (`hub-pages/draft/page.test.tsx`): noindex metadata; the link
  is passed through with the site key; a `null` draft redirects to `sitePath(site, '/')`.
- **Manual on stage:** axe DevTools on the hub page and shell; keyboard only;
  NVDA heading and landmark lists; 320px width and 400% zoom; Open Graph
  preview of the hub page URL.

## Risks and open questions

Ranked by how much each could derail the work. The CMS questions went to the
CMS session ("Hub pages blueprint phase 1") on 2026-12-17. Its answers,
checked against the CMS code on `feat/typesense-dev-setup`, are below.
**Needs a decision** marks a CMS change or fact only you can settle.

1. **matsu.gov's site data in production. Needs a check.** The shell has no
   fallback, so matsu.gov shows only what its CMS record holds. The CMS
   session doesn't run against production and can't tell. Someone needs to
   open Sites → main in the production admin panel and check the header,
   footer, and utility menus, the logo, the footer contact (its location is
   the address), and the footer hours. Until they match today's site, the
   shell phases can't reach `stage` or `main`.
2. **Highlight `href` type in the spec. Resolved** (CMS `c010494`). It is
   now `string | null` in `openapi/sites.json`, like the `featuredLinks` and
   `pageCards` ones, with a test for a null `href`. Regenerate the types from
   this commit or later.
3. **Contract and timing. Needs a decision.** `schemaVersion: 1` is what is
   built and tested, but it isn't final until the CMS branch is reviewed and
   merged. The CMS changes this plan asked for are pushed to
   `feat/typesense-dev-setup` (`1c10aec`..`c010494`); no CMS PR is open yet. Timing for CMS `main` and production is
   yours to set. After release, renaming or removing a widget field needs a
   new schema version and an upgrade step. New widget types and new optional
   fields don't. The website already plans to skip unknown types and treat
   new fields as optional. The CMS has since moved the layout to
   `schemaVersion: 2` (hero text and buttons, `accent` and `dark`
   backgrounds, `linkText`); the website doesn't read the version and
   treats those fields as optional.
4. **Header groups. Resolved** (phase 3). `DropdownButton` didn't fit, so
   groups use a new disclosure, `components/client/HeaderMenuGroup.tsx`.
5. **Main site on a hub page. Resolved** (CMS `7a386e3`). The site form
   rejects a hub page as the main site's home page until the CMS's phase 4.
6. **Fixture data. Resolved** (CMS `32b5c6d`). See Phase 5 and Testing.
7. **Icons. Resolved** (CMS `1c10aec`). `featuredLinks` `icon` is
   `PageIcon | null`, an enum of the 21 old `OrgUnit::ICONS` values. A stored
   value outside the list comes back as null. Org unit and home page
   featured item icons stay plain strings (Keystone can write anything), so
   their `@source inline` safelist stays.
8. **Reserved slugs. Resolved** (CMS `0da0c7c`). New topics and changed
   topic slugs can't use `Site::reservedPathPrefixes()` (website routes such
   as `hub-pages`, `search`, and `government`, plus each page type's first
   path segment). Topics that already have such a slug from Keystone keep
   it, and Keystone can still create them until the cutover.
9. **Open Graph image. Resolved** (phase 8). The hub image wins. A page
   that sets `openGraph` drops the root file image, so the seal is named
   again as the last fallback. See the Phase 8 note.
10. **Codegen path. Resolved** (phase 1). `pnpm cms:codegen` now reads
    `../web-cms/openapi/sites.json`, matching the CMS repo's name
    (`akmatsu/web-cms`). The script, the SDK README, `AGENTS.md`, and
    `.github/copilot-instructions.md` were updated.
11. **Invalidation. Answered.** No hub page change sends `cms:sites:<key>`.
    A save, publish, or unpublish of a hub page sends `cms`, `cms:hub-pages`,
    and `cms:hub-pages:<id>`. Changing a site's home page sends
    `cms:sites:<key>`. A hub page can't be deleted while a site uses it. On
    the website, `getHubPage()` is tagged `cms:hub-pages:<id>`, which the
    webhook expires right away, so an unpublish takes effect on the next
    visit. `getSite()` is also tagged `cms` (every SDK request is, through
    `cacheConfig()`), which the webhook marks stale, so the site record
    refreshes in the background. Scheduled unpublishing is the one gap: the
    page is hidden in the API as soon as `unpublishAt` passes, but the tags
    are sent by `pages:unpublish-expired`, which runs every 5 minutes. A
    cached hub page can show for up to 5 minutes or the 60s TTL, whichever
    comes first. This is the same for every page type. Accepted.
12. **Footer details. Answered.** There is no separate footer phone. Show
    `footer.contact.phone`. `footer.address` is the contact's location, and
    `footer.hours` is one line of text. The site has no fields for a
    copyright line or "Return to top", so those stay in the website code.
    Social links are footer menu items with `MenuIcon` icons.
13. **Pre-existing, not fixed here:** other draft routes redirect to a
    `livePath` without the site's path prefix; `robots.ts` disallows
    `*/drafts/*` but routes use `/draft` (noindex covers it);
    `RichContent` dynamic links use `path`, which is the same on every site, because rich text `references` have no `href`.

## Decisions

Confirmed on 2026-12-17:

- The shell comes only from CMS data. All hardcoded nav, footer content,
  logo, and social links are removed, with no fallback.
- `getHubPageDraft()` takes the same `{ id, expires, signature }` object as
  the other draft getters.
- The page `<title>` at a hub page root is the site name; the hub page title
  is the h1.
- A hub hero with no image shows a solid band, not `Hero`'s default photo.
  This may be revisited.
- Headings step up a level when a heading above is missing (see
  Accessibility).
- All work goes on `feat/cms-sdk-sites`.
- The default theme is the `@theme` values on `:root`, with no
  `[data-theme='default']` copy (phase 2).
- Per-site colors come from the CMS's `themeColors` (ten allowed keys, hex
  only, set as inline CSS variables on the `[site]` wrapper), not from a CSS
  block per theme (decided 2026-12-17).
- The "Plan Your Visit" style is its own `featuredLinks` variant, `rules`,
  chosen by the editor, rather than guessed from a missing icon (decided
  2026-12-18).

## Assumptions

- `thirds` goes to three columns at `lg`; the other layouts split at `md`.
- `highlights` `list` variant is a plain list of links without images;
  `text` `card` variant is a bordered panel. Visual details get settled in
  review.
- Subsites hide the sign-in action, even if their footer menu includes it.
- The "Return to top" link and the borough-wide copyright line stay in the
  footer as structure on every site. The CMS has no fields for them.
