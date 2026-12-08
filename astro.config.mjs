import { defineConfig } from 'astro/config';
// GH_PAGES=1 builds for https://liamcrettol.github.io/pineview-test-site/ ; local dev stays at the root.
const gh = !!process.env.GH_PAGES;
export default defineConfig({
  site: gh ? 'https://liamcrettol.github.io' : undefined,
  base: gh ? '/pineview-test-site' : '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
