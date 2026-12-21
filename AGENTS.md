# AGENTS.md

Machine-readable agent instructions. Humans read [README.md](./README.md).

## Project

Factory: a sandbox UI for small projects (league pages, gear/motor tools, colour pickers, an icon browser). A single static site built with Vite+ (`vp`) + Vue 3 (`<script setup>`, TS strict) + Tailwind v4 (CSS-first) + `@quickwire/qssg` (static prerender) + file-based routing (`unplugin-vue-router`), with pinia and three (2D motor pages draw with the HTML5 Canvas 2D API via `src/scripts/canvas2d.ts`). Built output deploys to one Azure Static Web App (`stapp-factory-prod` in `rg-factory-prod`, provisioned from `infra/main.bicep`) via GitHub Actions. No backend, database, auth, or tests.

The `pnpm-workspace.yaml` exists only for the dependency `catalog:` / overrides — this is **not** a monorepo; there are no workspace packages.

## Structure

- **Site facts** — `src/site.ts` (`SITE`: name, canonical `url`). `vite.config.ts` imports it for the sitemap hostname. The production URL (`https://factory.bmeyer.xyz`) is unconfirmed.
- **Routes** — `src/pages/**/*.vue`. File path = URL, case included. Add a page → add a `.vue` file; the route and its types regenerate into `src/route-map.d.ts` automatically (don't hand-edit that file).

  | URL                                                              | File                                                                 |
  | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
  | `/`                                                              | `src/pages/index.vue` (tool-launcher grid for Motor, Colors, Icons)  |
  | `/chilambda/playercards`, `/chilambda/beerdie`, `/chilambda/ffl` | `src/pages/chilambda/*.vue`                                          |
  | `/motor/gear`, `/motor/geart`, `/motor/stl`, `/motor/mk4`        | `src/pages/motor/*.vue`                                              |
  | `/Colors/Linux`, `/Colors/Human`                                 | `src/pages/Colors/*.vue`                                             |
  | `/Icons`                                                         | `src/pages/(maintenance)/Icons.vue` (route group: folder not in URL) |

  Keep exact URL case in links and filenames: Azure SWA static file lookup is case-sensitive, so a wrong-case link misses the prerendered HTML, hits `navigationFallback` (`/index.html`), and causes a Vue hydration mismatch.

- **Page-local code** — `src/pages/<section>/scripts/*.ts` (stores, data, enums) and `src/pages/<section>/components/*.vue`. `components/` folders are excluded from routing in `vite.config.ts`; `.ts` files are never routes.
- **Layout** — `src/App.vue` renders the sidebar (`src/layout/Sidebar.vue`), header (`src/layout/Header.vue`) and `<main>` around `<RouterView />`. Sidebar visibility lives in the pinia main store (`src/scripts/store.ts`), persisted to localStorage.
- **Shared code** — `src/scripts/functions.ts` (`UseLS` localStorage wrapper, gear geometry, `Array.prototype` `sum`/`avg`/`groupBy` extensions).
- **Styles** — `src/styles/main.css` (Tailwind import, component layer for checkbox/select, `@utility` classes: `link`, `card`, `tab`, `btn*`, `border-input`, `grid-table`, `x-XA`, …) and `src/styles/theme.css` (`@theme inline`: full custom palette with 25-step shades, `xs`–`5xl` breakpoints, pixel-literal spacing and text scale).
- **Icons** — Bootstrap Icons (`bi-*`) is the only icon font, installed from npm (`bootstrap-icons`) and bundled via `@import 'bootstrap-icons/font/bootstrap-icons.css';` in `src/styles/main.css`. No icon/font CDNs are used; the CSP in `public/staticwebapp.config.json` allows only `'self'` for styles and fonts.
- **Entry** — `src/main.ts` (`createSSGApp`; pinia is registered in its setup function). **Static assets** — `public/` (served as-is, incl. `staticwebapp.config.json`); images imported from `src/images/`.
- **Vendored package** — `vendor/quickwire-qssg-0.2.0.tgz`, referenced as `file:` in `package.json`, so installs need only the public npm registry. To upgrade qssg, replace the tarball and update the `file:` path.
- **Alias** — `@/` → `src/`.

## Toolchain — `vp` is the entry point

Never run `pnpm` / `npm` / `yarn` directly — use `vp`.

| Need                 | Command                                                       |
| -------------------- | ------------------------------------------------------------- |
| Install deps         | `vp install`                                                  |
| Add / remove a dep   | `vp add <pkg>` / `vp remove <pkg>`                            |
| Dev server (:51460)  | `vp dev`                                                      |
| Fmt + lint + types   | `vp check` (`vp check --fix` to auto-fix)                     |
| Static build         | `vp run build` (task: `vue-tsc` → `qssg` prerender → `dist/`) |
| Preview built output | `vp preview`                                                  |

⚠️ **`vp build` does a plain SPA Vite build (only `dist/index.html`).** The real build is the **`vp run build` task** (`run.tasks.build` in `vite.config.ts`) — it `dependsOn` the `check` task (`vue-tsc --noEmit`), so a `.vue` type error fails the build before `qssg` prerenders. There is intentionally **no `build` npm script** (vp forbids a run-task and a package.json script of the same name); CI invokes it as `pnpm exec vp run build` (the CI runner has no `vp` on PATH — `pnpm exec` resolves it from `node_modules/.bin`). Import configs from `vite-plus`; never `vite` directly.

## Conventions

- `function foo()` declarations, not `const foo = () =>`, in new code (existing factory pages use arrow constants; don't churn them).
- JSDoc all new exports (oxfmt enforces formatting — just write the description).
- Import order: external packages → `@/` → `./`, alphabetical within groups, no blank lines between groups.
- Vue `<script setup>` section order: Imports → Type → Setup → Data → Composed → Computed → Watchers → Methods → Lifecycle (factory pages mark sections with `/// Data`, `/// Computed`, …).
- **Tailwind v4, CSS-first** — no `tailwind.config.js`. Tokens live in `@theme inline { ... }` in `src/styles/theme.css`. `--spacing` is pixel-literal (`p-20` = 20px); `text-N` is a pixel size. Colours are custom (`--color-*: initial`): use the theme's shades (`gray-25`, `primary-700`, …), not Tailwind defaults.
- Add a `@utility` to `main.css` only when a pattern repeats.
- Per-page SEO via `useHead` from `@unhead/vue` (title `<Page> | ${SITE.name}` + description) — see any `src/pages/**/*.vue`.

## Prerender (SSR) safety

`qssg` renders every page in Node at build time. Setup code and `onBeforeMount` run there; `onMounted` does not.

- Touch `document`, `window`, canvases or three.js only in `onMounted` (or later). `Icons.vue` lists icons from `bootstrap-icons/font/bootstrap-icons.json` rather than scanning stylesheets.
- Persist state with `UseLS` (`src/scripts/functions.ts`); it is a small native `localStorage` + `ref` helper that keeps the default until `onMounted`, so prerendered HTML uses the default and the stored value is applied after hydration.
- Import images (`import NoPic from '@/images/NoPic.png'`) rather than hard-coding `/src/...` paths, which don't exist in `dist/`.

## Hard rules

- Bash under Windows: forward slashes, `/dev/null` (not `NUL`).
- **`vp` is the entry point — never run `pnpm` directly except in the CI workflow** (the runner has no `vp`, so it uses `pnpm install` / `pnpm exec vp …`). `vp install` / `vp add` / `vp remove` also preserve the `catalog:` overrides that ad-hoc `pnpm` calls corrupt.
- `vp check` type-checks `.ts` (+ fmt/lint) but **not** `.vue` SFCs — those are type-checked by `vue-tsc` via the `check` run-task, which gates `vp run build`. The pre-commit hook (`staged: 'vp check --fix'`, installed by `prepare: vp config`) therefore catches `.ts`/lint/fmt; `.vue` types gate at build.
- Don't hand-edit generated files: `src/route-map.d.ts` (vue-router) and `src/env.d.ts`.
- oxc auto-formats on save and via `vp check --fix` — write the code, let it format.
- Deploys run only from the `release` branch (or a manual workflow run); don't change the trigger.

## Infrastructure & Deploy

- `infra/main.bicep` + `infra/main.bicepparam`: provisions `Microsoft.Web/staticSites@2023-12-01` named `stapp-factory-prod` in `rg-factory-prod` (`centralus`, `Free` SKU, `provider: 'None'`, `skipGithubActionWorkflowGeneration: true`).
- `.github/workflows/deploy.yml`: runs `pnpm exec vp check` and `pnpm exec vp run build` on PRs to `main`/`release`, and deploys prebuilt `dist/` on push to `release` or `workflow_dispatch` using `azure/static-web-apps-deploy@v1` (`skip_app_build: true`) and repository secret `AZURE_STATIC_WEB_APPS_API_TOKEN`.

## Verification

- After a batch of edits: `vp check --fix` (uncached; fmt + lint + types), then `vp run build` for `.vue` types and prerender.
- UI changes need browser verification — `vp dev` on http://localhost:51460. Mechanical edits (comments, strings, a single class swap) don't.
