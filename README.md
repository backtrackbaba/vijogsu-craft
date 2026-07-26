# Vijogsu Craft Website

Astro-based, static, SEO-focused website for `vijogsucraft.com`.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The generated site is written to `dist/`.

## Netlify

The repository includes `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Canonical domain: `https://vijogsucraft.com`
- `www` redirects to the apex domain

## Content model

Most service, problem, industry and location pages are generated from `src/data/content.js`. Shared business details and navigation are in `src/data/site.js`.

## Important

Review `open-questions.md` before final launch. It records technical details and claims that still need verification.
