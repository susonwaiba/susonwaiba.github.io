# AGENTS.md

## Commands (Bun + htmx-ui)
- Install: `bun install`
- Dev server (HMR): `bun dev` (http://localhost:3000)
- Static build: `bun build` (outputs to `dist/`)
- Preview built site: `bun preview`
- No lint/test/typecheck scripts are configured in `package.json`; do not invent them.

## Project structure / wiring
- This is a small `htmx-ui` (htmx-ui-engine) static site, not a generic Vite/Next app.
- Routes come from `pages/**/*.html` (e.g. `pages/about.html` -> `/about`). Shared templates live in `layouts/` and `partials/`; site data lives in `data/*.json` and is read in templates via `json("data/site.json")`.
- `layouts/base.html` is the base page shell. Use `{{ asset('app.ts') }}` (not a hardcoded `/app.ts`) so the bundler resolves the client entry from any page depth.
- `app.ts` is the client entry loaded by the layout: imports `htmx.org` and `styles.css`, calls `initTheme()`/`initComponents(document)` on `DOMContentLoaded`, and re-runs `initComponents` on `htmx:after:process` for htmx-swapped content. Keep this wiring when adding interactive components.
- `styles.css` is the Tailwind v4 entry (`@import "tailwindcss"; @import "htmx-ui/styles.css"; @source "./";`). Put theme token overrides there.
- `htmx-ui.config.ts` defines engine config. `routes` are mock dev endpoints for hx requests; static builds do not include them (server adapters can). Do not assume mock routes exist in production/static output.
- `public/` is served/copied as-is (e.g. favicon).

## htmx-ui docs / components
- Read https://susonwaiba.github.io/htmx-ui/llms.txt. It indexes the htmx-ui docs; every link is a Markdown page.
- Fetch the pages relevant to the task and follow their markup and class names exactly.
- Use htmx-ui's design tokens (`bg-primary`, `text-muted-foreground`, `border-border`, etc.) instead of raw colours.

## Repo quirks
- `dist/` is generated build output; `node_modules/` and `.env` are ignored (see `.gitignore`).
- GitHub Pages deployment is configured in `.github/workflows/deploy.yml`; main-branch pushes build with Bun and deploy the `dist/` output via the official GitHub Pages action. Pull requests build only.
