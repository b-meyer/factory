# Factory

A sandbox UI for small projects: Vue 3 pages prerendered to static HTML and hosted on an Azure Static Web App.

## Pages

| Section | Page         | URL                      |
| ------- | ------------ | ------------------------ |
| Leagues | Player Cards | `/chilambda/playercards` |
| Leagues | Beer Die     | `/chilambda/beerdie`     |
| Leagues | FFL          | `/chilambda/ffl`         |
| Motor   | Gear         | `/motor/gear`            |
| Motor   | Gear T       | `/motor/geart`           |
| Motor   | STL          | `/motor/stl`             |
| Motor   | Mk4          | `/motor/mk4`             |
| Colors  | Linux        | `/Colors/Linux`          |
| Colors  | Human        | `/Colors/Human`          |
| —       | Icons        | `/Icons`                 |

The gear pages draw with pixi.js; STL renders with three.js and exports binary STL files. The home page (`/`) is the layout with an empty main area.

## Stack

| Layer      | Choice                                                                  |
| ---------- | ----------------------------------------------------------------------- |
| Build      | [Vite+](https://viteplus.dev) (`vp`) — Vite with the oxc fmt/lint stack |
| Framework  | Vue 3 (`<script setup>` + TS strict), pinia, `@vueuse/core`             |
| Graphics   | pixi.js (2D gears), three.js (3D viewer / STL export)                   |
| Routing    | `unplugin-vue-router` — file-based routes from `src/pages/`             |
| Prerender  | `@quickwire/qssg` — every page built to static HTML at deploy time      |
| Styling    | Tailwind v4 (CSS-first; no `tailwind.config.js`)                        |
| Head / SEO | `@unhead/vue` — `useHead` per page                                      |
| Hosting    | Azure Static Web App, deployed from GitHub Actions                      |

`@quickwire/qssg` is vendored as `vendor/quickwire-qssg-0.2.0.tgz` and installed from that file, so no private feed or `.npmrc` is needed. Everything else comes from the public npm registry. Bootstrap Icons are vendored in `public/icons/bootstrap/` (from `b-meyer/icons`); the Font Awesome, Kendo, Material Design and Microsoft icon stylesheets come from `https://icons.bmeyer.xyz/`. All are linked in `index.html`.

## Quickstart

`vp` is the only entry point — never call `pnpm` / `npm` / `yarn` directly.

```bash
corepack enable   # activates the pinned pnpm that vp delegates to
vp install        # install dependencies
vp dev            # dev server → http://localhost:51460
vp check          # fmt + lint + .ts type-check (vp check --fix to auto-fix)
vp run build      # .vue type-check (vue-tsc) + prerender (qssg) → dist/   (NOT `vp build`)
vp preview        # serve the built dist/ locally
```

> `vp build` produces only an SPA `dist/index.html`. The real build is the **`vp run build` task** (`run.tasks.build` in `vite.config.ts`): it `dependsOn` the `check` task (`vue-tsc --noEmit`), so a `.vue` type error fails the build, then `qssg` prerenders every route and writes `dist/sitemap.xml`. There is no `build` npm script — CI invokes it as `pnpm exec vp run build`.

## Project structure

```
src/
  site.ts       Site name and canonical URL; also read by vite.config.ts
  App.vue       Layout: sidebar + header + <main> around <RouterView />
  main.ts       createSSGApp entry (routes, scroll behavior, pinia)
  layout/       Header.vue, Sidebar.vue
  pages/        Route components — file path = URL
    chilambda/  League pages + scripts/ (data, enums)
    motor/      Gear tools (pixi.js, three.js)
    Colors/     Colour pickers + components/ and scripts/ (store, models)
    (maintenance)/Icons.vue   Route group: served at /Icons
  scripts/      Main pinia store, shared functions (gear math, UseLS)
  styles/       main.css (Tailwind import, utilities) + theme.css (@theme tokens)
  images/       Images imported by pages
public/         Static assets + staticwebapp.config.json (served as-is)
infra/          Azure Bicep deployment (main.bicep, main.bicepparam)
vendor/         Vendored @quickwire/qssg tarball
index.html      App shell (icon stylesheets, body classes)
vite.config.ts  Plugins (vue, vue-router, tailwind, qssg), @/ alias, port 51460, fmt/lint config
```

Add a page by dropping a `.vue` file in `src/pages/`; the route and its types are generated into `src/route-map.d.ts`. Folders named `components/` under `src/pages/` are not routes.

Pages are prerendered in Node, so browser-only APIs (`document`, `localStorage`, canvases) belong in `onMounted`, not in setup or `onBeforeMount`.

## Styling

Tokens are declared in `src/styles/theme.css` via `@theme inline`: a custom palette (`gray-25` … `gray-975`, `primary-*`, and so on), breakpoints from `xs` (400px) to `5xl` (2000px), pixel-literal spacing (`p-20` = 20px) and pixel text sizes (`text-22` = 22px). Shared component classes (`card`, `btn`, `tab`, `border-input`, `grid-table`, …) are `@utility` blocks in `src/styles/main.css`.

## Infrastructure & Deploy

### One-time Azure provisioning (`infra/`)

Resources follow Azure Cloud Adoption Framework (CAF) naming (`rg-factory-prod` / `stapp-factory-prod`, region `centralus`, `Free` SKU):

```bash
az group create -n rg-factory-prod -l centralus
az deployment group create -g rg-factory-prod -f infra/main.bicep -p infra/main.bicepparam
```

Then copy the SWA deployment token into the GitHub repository secret `AZURE_STATIC_WEB_APPS_API_TOKEN`:

```bash
az staticwebapp secrets list -g rg-factory-prod -n stapp-factory-prod --query "properties.apiKey" -o tsv | gh secret set AZURE_STATIC_WEB_APPS_API_TOKEN
```

### CI/CD

[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) runs `vp check` and `vp run build` on pull requests targeting `main`/`release`, and deploys the prebuilt `dist/` to `stapp-factory-prod` on pushes to `release` or manual `workflow_dispatch` runs using `secrets.AZURE_STATIC_WEB_APPS_API_TOKEN`.

`public/staticwebapp.config.json` controls the edge:

- **SPA fallback** — unmatched routes rewrite to `/index.html`.
- **Caching** — HTML is served `no-cache`; the hashed `/assets/*` bundle gets `max-age=31536000, immutable`.
- **Security headers** — a `Content-Security-Policy` plus HSTS, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: SAMEORIGIN` and `X-Content-Type-Options: nosniff`. The CSP is self-only except where the site needs more: styles and fonts from `https://icons.bmeyer.xyz`, `data:`/`blob:` images, and `blob:` workers and connections for pixi.js and three.js. Adding another external origin means widening the matching directive.
