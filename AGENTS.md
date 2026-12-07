<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

# MSB Web monorepo

This is a Turborepo + pnpm workspace running Next.js 16 (App Router) and React 19. Project-specific conventions, architecture notes, and per-area rules live in [.github/copilot-instructions.md](.github/copilot-instructions.md) — read it before editing.

## Quick map

- `sites/` - These are full websites, each built in its own Next.js app. They share components and libraries from `packages/`.
- `sites/msb` — main public site (port 3000).
- `sites/widgets` — embeddable widgets, e.g. ArcGIS map and document collections (port 3001).
- `sites/myprop` — MyProperty property explorer at `myproperty.matsu.gov` (port 3002, uses Next 16 `cacheComponents`).
- `packages/` - These are shared libraries and components, consumed by the apps above.
- `packages/open-data` (`@msb/open-data`) — shared data-fetching and utility functions from our ESRI open-data endpoints.
- `packages/property-sdk` (`@msb/property-sdk`) — shared data-fetching and utility functions from our local property API which pulls data from GOVERN.
- `packages/tsconfig` — shared TypeScript configurations.
- `packages/app-config` — shared app configurations.
- `packages/ui` (`@matsugov/ui`) — shared React/Tailwind component library.
- `packages/cms-sdk` (`@msb/cms-sdk`) — typed REST client for the Laravel CMS, with types generated from its OpenAPI spec (`pnpm cms:codegen`). Server only. msb and widgets read all CMS data through it; see its README.
- `packages/map` (`@msb/map`) — ArcGIS wrapper used by the widgets map.
- `packages/search-sdk` — TypeSense adapter shared across search UIs.
- `packages/tw-config` — shared Tailwind v4 tokens (`msb.tw.css`, `uswds-colors.tw.css`).

## Per-app instructions

A site or package may have its own `AGENTS.md` (with a `CLAUDE.md` that imports it). Agents load it when working in that directory, and its rules take precedence for that app. Currently: [sites/myprop/AGENTS.md](sites/myprop/AGENTS.md).

## Commands

Run from the repo root unless noted.

- `pnpm install` — install all workspaces.
- `pnpm msb:dev` / `pnpm wid:dev` / `pnpm myp:dev` / `pnpm ui:dev` — start a single app or Storybook.
- `pnpm msb:build` / `pnpm wid:build` / `pnpm myp:build` / `pnpm ui:build` — production builds.
- `pnpm cms:codegen` — regenerate the CMS API types from the OpenAPI spec (requires the sibling `laravel-based-cms` checkout).
- `pnpm lint` / `pnpm lint:fix` — ESLint across the repo.

## Hard rules

- Use the App Router. Don't introduce `pages/` directories.
- Default to Server Components. Only add `'use client'` when needed, and place the file under `components/client/` to keep barrels clean (see [sites/msb/components/README.md](sites/msb/components/README.md)).
- The site middleware is `sites/msb/proxy.ts` (Next 16 rename of `middleware.ts`). Preserve the `auth()` wrapper and the inline-literal matcher.
- All CMS data goes through `@msb/cms-sdk`, from server code only. The CMS API has no CORS and the key is secret, so client components get data as props or through a route handler.
- All TypeSense/InstantSearch UI goes through `sites/msb/components/static/search/InstantSearchWrapper.tsx`.
- Format with Prettier (`prettier-plugin-tailwindcss` sorts Tailwind classes — don't reorder by hand).
- Commits follow Conventional Commits.
- Deploys happen on merge to `main` (and on push to `stage` for the stage environment), through the path-filtered `.github/workflows/deploy-*.yml` workflows. A release is cut by pushing an annotated `vX.Y.Z` tag on a commit in `main`; [.github/workflows/release.yml](.github/workflows/release.yml) then creates the GitHub release with generated notes. Tags don't deploy anything.

## Backend & roadmap (decoupled architecture)

This frontend is decoupled from its CMS: a custom Laravel + Filament headless CMS (`laravel-based-cms`). It replaced a KeystoneJS CMS, and no Keystone or GraphQL code is left.

- **API:** The CMS's sites API is **REST**, read with `fetch` through `@msb/cms-sdk`. Don't add GraphQL or Apollo.
- **Caching:** Requests use Next 16 fetch caching with tags (`cms`, `cms:<resource>`, `cms:<resource>:<key>`) and a `revalidate` time as a backstop. When something is saved, the CMS calls `sites/msb/app/api/revalidate/route.ts`, which expires the matching tags. See the cms-sdk README.
- **Rich text:** Pages have a JSON `content` field in the **TipTap** schema. Render it only with `sites/msb/components/server/RichContent`, which allowlists node and mark types. Some records still have markdown fallbacks (alert `body`, a landing page's `body` until its `content` is saved), rendered by `sites/msb/components/server/MarkdownRenderer`.
- **Drafts:** The CMS's Preview button opens `<live page path>/draft?id=&expires=&signature=`. Each page type has a `draft/page.tsx` that uses `components/server/DraftPreview.tsx`.

## General Instructions

- **Very IMPORTANT: NEVER use emojis. Especially in file names or commit messages.**
- Before creating a new component or function, search for one that already exists — check `packages/ui` for existing components. Check `packages/open-data`, `packages/cms-sdk`, and `packages/property-sdk` for existing API functions. Check `packages/tw-config` for existing Tailwind tokens. Check `packages/tsconfig` for existing TypeScript configurations. Check `packages/app-config` for other shared variables/configurations. If you find one, reuse it rather than creating a new one.
- When styling with tailwindcss refer to `packages/tw-config` for existing tokens and to view our existing design system and color theme.
- If the same logic is needed in a second place, extract it to the appropriate location above rather than duplicating it — don't force an abstraction on first use.
