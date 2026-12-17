# susonwaiba.github.io

Personal portfolio website of **Suson Waiba**.

**Live:** https://susonwaiba.github.io

## Tech stack

- [htmx-ui](https://susonwaiba.github.io/htmx-ui/) / [htmx-ui-engine](https://github.com/susonwaiba/htmx-ui) (static site engine)
- [htmx](https://htmx.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Bun](https://bun.sh/)

## Quick start

```sh
bun install
bun dev       # dev server with HMR at http://localhost:3000
bun build     # static build in dist/
bun preview   # serve dist/
```

## Project structure

- `pages/**/*.html` — routes (`pages/about.html` -> `/about`), Nunjucks templates
- `layouts/`, `partials/` — shared markup
- `data/*.json` — site data, read in templates with `json()`
- `app.ts`, `styles.css` — client entry and Tailwind + htmx-ui styles
- `public/` — static assets served/copied as-is
- `htmx-ui.config.ts` — engine options and mock dev routes for htmx

## License

Copyright © Suson Waiba. All rights reserved.
