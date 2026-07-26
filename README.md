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


## Phase 4 additions

- Netlify Forms quotation workflow with optional file upload
- Structured WhatsApp message builder
- Request-a-quote and thank-you pages
- Five reusable project case studies generated from central data
- Infrastructure and machinery page
- Quality and inspection page
- Privacy policy and website terms
- Optional Google Analytics 4 and Microsoft Clarity hooks
- Production readiness checklist

### Netlify environment variables

Optional:

```text
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
PUBLIC_CLARITY_PROJECT_ID=xxxxxxxxxx
```

Netlify Forms should detect the `quote-request` form during deployment. Confirm it under **Forms** after the first production build. Configure form notifications in the Netlify dashboard.


## Latest UI and business-information updates

- Homepage hero top spacing aligned with internal page heroes.
- WhatsApp SVG icon added to WhatsApp buttons and the floating mobile action.
- Business address updated to PAP R-603, Rabale MIDC, 400701.
- Google Maps link updated to the supplied location.
