# MSB Web Copilot Instructions

These are always-on instructions for the Matanuska-Susitna Borough public web monorepo. Read [AGENTS.md](../AGENTS.md) first — it tells you to consult the version-matched Next.js docs bundled under `node_modules/next/dist/docs/` before writing any Next.js code, because training data is older than the Next 16 + React 19 baseline used here.

## Stack baseline

- pnpm 10 + Turborepo workspaces (Node 20+, see [README.md](../README.md) prerequisites).
- Next.js 16 (App Router only) + React 19 across [sites/msb](../sites/msb/), [sites/widgets](../sites/widgets/), [sites/myprop](../sites/myprop/).
- TypeScript 6, ESLint flat config in [eslint.config.mjs](../eslint.config.mjs), Prettier with `prettier-plugin-tailwindcss` ([.prettierrc](../.prettierrc)).
- Tailwind CSS v4 via `@tailwindcss/postcss`; shared tokens live in [packages/tw-config/msb.tw.css](../packages/tw-config/msb.tw.css) and [packages/tw-config/uswds-colors.tw.css](../packages/tw-config/uswds-colors.tw.css).
- Shared UI in [packages/ui](../packages/ui/) (`@matsugov/ui`), CMS REST client in [packages/cms-sdk](../packages/cms-sdk/) (`@msb/cms-sdk`), search adapter in [packages/search-sdk](../packages/search-sdk/), ArcGIS wrapper in [packages/map](../packages/map/) (`@msb/map`).

## Next.js 16 specifics (do not regress)

- The middleware file is named `proxy.ts` in Next 16, not `middleware.ts`. The site entry point is [sites/msb/proxy.ts](../sites/msb/proxy.ts); preserve the `auth(...)` wrapper, the inline-literal `config.matcher` (Next requires a literal for static analysis), and the handler execution order (search redirect → CMS redirect).
- Server Components are the default. Only add `'use client'` when a component needs browser APIs, state, or event handlers — and place such files under `components/client/` so the barrel split is preserved (see [sites/msb/components/README.md](../sites/msb/components/README.md), [sites/msb/components/client/README.md](../sites/msb/components/client/README.md), [sites/msb/components/server/README.md](../sites/msb/components/server/README.md), [sites/msb/components/static/README.md](../sites/msb/components/static/README.md)). Never mix client/server in the same barrel.
- [sites/myprop/next.config.ts](../sites/myprop/next.config.ts) enables `cacheComponents`; keep that on and use Next 16 caching primitives (`'use cache'`, `cacheLife`, `cacheTag`) rather than ad-hoc revalidate windows. Confirm exact API names in the bundled docs before using.
- Use the `Image` component from `next/image`; new remote hosts go in the `images.remotePatterns` array of the relevant `next.config.{mjs,ts}` (don't disable optimization).

## Monorepo workflows

- Run repo-root scripts from [package.json](../package.json): `pnpm msb:dev`, `pnpm msb:build`, `pnpm wid:dev`, `pnpm myp:dev`, `pnpm ui:dev`, `pnpm cms:codegen`, `pnpm lint`. For msb-only debugging the tracing-enabled `dev`/`build`/`build:analyze`/`start` scripts in [sites/msb/package.json](../sites/msb/package.json) are fine.
- `pnpm cms:codegen` reads the OpenAPI spec from the sibling `web-cms` checkout (`../web-cms/openapi/sites.json`). Re-run it when the CMS's API changes.

## Data & SDKs

- All CMS data comes from the Laravel CMS's REST sites API through `@msb/cms-sdk` ([packages/cms-sdk](../packages/cms-sdk/), see its README). It is server only: the API key is secret and the API has no CORS. Client components get data as props, or through a route handler like [sites/msb/app/api/page-views/route.ts](../sites/msb/app/api/page-views/route.ts).
- Each page type has `get<Type>`, `get<Type>Draft`, `list<Types>` and `listAll<Types>`. Pass `include` for the relations a page shows; the result type marks them as present.
- Requests are cached with tags. The CMS's publish webhook calls [sites/msb/app/api/revalidate/route.ts](../sites/msb/app/api/revalidate/route.ts) to expire them.

## App architecture

- The site shell (header, menus, logo, theme, footer) belongs to [sites/msb/app/[site]/layout.tsx](../sites/msb/app/%5Bsite%5D/layout.tsx) and is built from the site's CMS record (`loadSite()`). Menus come from `site.menus` through [sites/msb/utils/menuItems.ts](../sites/msb/utils/menuItems.ts); CMS icons and logos are drawn from the `visual` field: get one from `resolveVisual()` or `resolveIcon()` in [sites/msb/utils/cmsVisual.ts](../sites/msb/utils/cmsVisual.ts) and render it with [CmsVisual](../sites/msb/components/static/CmsVisual.tsx). The class maps in `utils/menuIcons.ts` and `utils/pageIcons.ts` are only the fallback for responses without `visual`, so don't add icons to them. Don't hard-code nav links, footer details, or social links: editors manage them in the CMS. Only the "Return to top" link and the copyright line are fixed in the code.
- Detail routes follow [sites/msb/app/departments/%5Bslug%5D/](../sites/msb/app/departments/%5Bslug%5D/): an includes file, a `View` component shared by `page.tsx` and `draft/page.tsx`, and `ContentPageLayout` with `RichContent` and the `*View` sidebar modules (`PageListItemsView`, `PageFacilitiesView`, etc.).
- Platform-level config (`basePath`, `transpilePackages`, `optimizePackageImports`, remote image hosts) lives in [sites/msb/next.config.mjs](../sites/msb/next.config.mjs) — update there rather than scattering config into components.
- Prefer composing `@matsugov/ui` exports over rebuilding markup so typography/spacing stay consistent. New UI primitives go in `packages/ui/src/components/` with a Storybook story, then are re-exported from the package entry.

## Search & routing

- All InstantSearch surfaces go through [sites/msb/components/static/search/InstantSearchWrapper.tsx](../sites/msb/components/static/search/InstantSearchWrapper.tsx), which bootstraps the TypeSense adapter from `NEXT_PUBLIC_TYPESENSE_*`. The JS client is pinned to `typesense ^3.0.6` (3.1 isn't published).
- Client entry points like [sites/msb/components/client/search/SearchDynamicWrapper.tsx](../sites/msb/components/client/search/SearchDynamicWrapper.tsx) use `dynamic(..., { ssr: false })` so the TypeSense bundle doesn't ship to the server. Mirror that pattern for new TypeSense widgets.
- Search UX is manual submit (`/search?query=`); popular-query suggestions live in [sites/msb/configs/search.ts](../sites/msb/configs/search.ts).
- The site proxy ([sites/msb/proxy.ts](../sites/msb/proxy.ts)) runs handlers in order: [searchRedirect](../sites/msb/middleware/handlers/searchRedirect.ts) → [cmsRedirects](../sites/msb/middleware/handlers/cmsRedirects.ts). Keep that order. Page views are sent by `PageViewTracker` to `/api/page-views`, not by the proxy. When adding a top-level resource route, extend the matcher arrays in `searchRedirect` so `/route` visitors still land on `/search` with the right refinement.

## Widgets & shared packages

- The widgets map route ([sites/widgets/app/map/page.tsx](../sites/widgets/app/map/page.tsx)) sanitizes query params before rendering `MapWrapper`, which shells `@msb/map`. The map itself ([packages/map/src/Map.tsx](../packages/map/src/Map.tsx), [packages/map/src/utils.ts](../packages/map/src/utils.ts)) dynamically loads ArcGIS, injects vector/feature layers, and exposes `filterAndZoom`.
- Document-collection embeds render via `@matsugov/ui/DocumentCollection` in [sites/widgets/app/document-collection/%5Bid%5D/page.tsx](../sites/widgets/app/document-collection/%5Bid%5D/page.tsx), honoring `link_style`, `center_label`, and `hide_title` query params for per-site customization.
- Widgets read CMS data with `@msb/cms-sdk` too, using the CMS's widgets API key.

## Auth, analytics, environment

- Authentication is centralized in [sites/msb/auth.ts](../sites/msb/auth.ts) (NextAuth v5 + Microsoft Entra). Call `auth()`, `signIn`, `signOut` through server actions (see Footer in [sites/msb/app/layout.tsx](../sites/msb/app/layout.tsx)). The proxy wrapper in [sites/msb/proxy.ts](../sites/msb/proxy.ts) is what lets anonymous users see CMS redirects while admins skip them — leave it in place when adding handlers.
- Analytics goes through [sites/msb/components/client/AnalyticsScript.tsx](../sites/msb/components/client/AnalyticsScript.tsx), which checks `CookieBannerProvider` consent before loading Crazy Egg. The site layout renders it only when `DEPLOY_ENV` is `production`, which `amplify.yml` sets on the `main` branch only. Don't check `NODE_ENV` for this: it is `production` on stage too.
- Critical env vars: `CMS_API_URL`, `CMS_API_KEY` and `CMS_REVALIDATE_SECRET` (server only), `NEXT_PUBLIC_DEFAULT_REVALIDATE`, `NEXT_PUBLIC_BASE_PATH`, the `NEXT_PUBLIC_TYPESENSE_*` credentials consumed by [sites/msb/components/static/search/InstantSearchWrapper.tsx](../sites/msb/components/static/search/InstantSearchWrapper.tsx), and NextAuth Entra secrets. Keep them in sync across deployment targets.

## Coding conventions

- Format with Prettier ([.prettierrc](../.prettierrc)) — single quotes, trailing commas, LF line endings, Tailwind class sorting via `prettier-plugin-tailwindcss`. Don't reorder Tailwind classes manually.
- Lint with `pnpm lint` before sending changes; use `pnpm lint:fix` for autofixable items.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `chore:`, etc. Releases are cut by pushing a `vX.Y.Z` tag on a commit in `main`; [workflows/release.yml](workflows/release.yml) creates the GitHub release with notes generated from merged PRs. Merging to `main` is what deploys, not the tag.
- Branch naming: `feature/...`, `fix/...`, `hotfix/...`.
- TypeScript is strict; don't add `any` to silence errors — narrow the type or fix the call site.
- New tsconfigs extend a preset from [packages/tsconfig](../packages/tsconfig/) (`@matsugov/tsconfig/nextjs.json` for Next.js apps, `@matsugov/tsconfig/library.json` for React/SDK packages, `@matsugov/tsconfig/base.json` for plain TS). Override only paths, includes, and package-specific plugins.
- Cross-package imports use the workspace alias (`@matsugov/ui`, `@msb/cms-sdk`, `@msb/map`); intra-app imports use the `@/` alias defined in each app's `tsconfig.json`.

## Security

- Never log or commit secrets; `.env*` files are git-ignored per [.gitignore](../.gitignore).
- Treat all CMS/query input as untrusted in middleware and server actions — see how [sites/widgets/app/map/page.tsx](../sites/widgets/app/map/page.tsx) sanitizes its query string before passing it to client components.
- Follow OWASP Top 10 hygiene: validate redirect targets, escape user-supplied HTML before rendering (the markdown renderer in [sites/msb/components/server/MarkdownRenderer](../sites/msb/components/server/MarkdownRenderer/) already does this — reuse it).

## Roadmap / future context

This frontend is the public face of a **decoupled** system. Its CMS is a custom **Laravel + Filament** headless CMS, which replaced KeystoneJS. No Keystone, GraphQL or Apollo code is left; don't add any.

- Rich text is a JSON `content` field in the **TipTap** schema. Render it only with [sites/msb/components/server/RichContent](../sites/msb/components/server/RichContent/), which allowlists node and mark types.
- A few fields are still markdown (alert `body`, a landing page's `body` until its `content` is saved). [sites/msb/components/server/MarkdownRenderer](../sites/msb/components/server/MarkdownRenderer/) renders them.
