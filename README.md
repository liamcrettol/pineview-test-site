# Pineview Water Systems test site

A design preview of pineviewwater.com for gathering feedback. It is not the official site.

- `npm install` then `npm run dev` to run it on http://localhost:4321
- Built on the U.S. Web Design System (https://github.com/uswds/uswds, public domain), installed as `@uswds/uswds`
- Content (every page of the current site) lives in `src/lib/content.mjs`
- Pineview styles are in `src/styles.css`; the page shell (header, nav, footer) is `src/layouts/Base.astro`
- Edit the water-season banner with `SEASON` in `src/lib/content.mjs`
- Earlier designs are kept in `_versions/` (copy a version's `src` back over `src` to restore it)
