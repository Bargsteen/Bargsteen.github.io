// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Pages that exist but should not be found: the 2017 travelogue, and its archive. */
const hidden = (/** @type {string} */ page) =>
  /\/posts\/misadventures-[^/]+\/$/.test(page) || page.endsWith('/arkiv/');

export default defineConfig({
  site: 'https://bargsteen.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !hidden(page) })],
  markdown: {
    shikiConfig: { theme: 'rose-pine-dawn', wrap: false },
  },
});
