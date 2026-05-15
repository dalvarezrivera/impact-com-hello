# impact-com-hello

A personalized one-page site for the **impact.com** hiring team — built as a
bonus to my application for the Frontend Developer role.

Live site: <https://dalvarezrivera.github.io/impact-com-hello/>

— Daniel Alvarez · [dalvarezrivera@uvic.ca](mailto:dalvarezrivera@uvic.ca)

## Stack

- Vite + React 18 + TypeScript
- Plain CSS (no framework — small enough that one stylesheet wins)
- Deployed to GitHub Pages via the workflow in `.github/workflows/deploy.yml`

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The `base` path in `vite.config.ts` is set to `/impact-com-hello/` for the
production build so that asset URLs work under GitHub Pages.

## Deploy

The included GitHub Actions workflow builds on every push to `main` and
deploys to GitHub Pages. To enable it on a fresh repo:

1. Push this repo to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The next push to `main` will deploy automatically.
