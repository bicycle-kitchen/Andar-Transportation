// @ts-check
import { defineConfig } from 'astro/config';

// Static site: every page is built to plain HTML at deploy time.
export default defineConfig({
  site: 'https://andartransportation.com',
  trailingSlash: 'ignore',
  // 4321 is used by the Bicycle Kitchen site, so this one previews on 4322.
  server: { port: 4322 },
});
