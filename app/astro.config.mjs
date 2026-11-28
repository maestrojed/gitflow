// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://gitflow.com';

// lastmod for each tutorial comes from its `updated:` front matter.
const tutorialsDir = new URL('./src/content/tutorials/', import.meta.url);
const lastmod = Object.fromEntries(
  readdirSync(tutorialsDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const updated = readFileSync(new URL(f, tutorialsDir), 'utf8').match(/^updated:\s*(\S+)/m)?.[1];
      return [`${SITE}/tutorials/${f.replace(/\.md$/, '')}/`, updated];
    }),
);
// Pages whose content last changed on this date (bump when editing them).
const SITE_UPDATED = '2026-11-28';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/contact/thanks/'),
      serialize(item) {
        item.lastmod = lastmod[item.url] ?? SITE_UPDATED;
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});
