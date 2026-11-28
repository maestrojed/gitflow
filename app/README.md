# gitflow.com — site

Static site built with [Astro](https://astro.build). It outputs plain HTML/CSS to `dist/`,
with almost no JavaScript.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs dist/
npm run preview   # serve the built site
```

## Add a tutorial

Create `src/content/tutorials/08-my-topic.md`:

```md
---
title: Git stash
description: Park unfinished work and come back to it later.
level: beginner        # beginner | intermediate | advanced
order: 8               # position in the tutorial list
minutes: 6
updated: 2026-12-01
---

Your content in Markdown…
```

It appears automatically on `/tutorials/`, on the home page, and in the sitemap.

## Turn on monetization

Everything lives in `src/site.config.ts`:

- `ads.provider`: `'ethicalads'` or `'carbon'`, plus your publisher ID / serve code
- `sponsor`: a direct sponsor object; it replaces any ad network site-wide
- `newsletter.action`: your Buttondown / ConvertKit form URL
- `plausibleDomain`: privacy-friendly analytics

## Deploy

Any static host works. With Cloudflare Pages or Netlify:

- Root directory: `app`
- Build command: `npm run build`
- Output directory: `dist`

Then point gitflow.com's DNS at the host.

## Structure

```
src/
  content/tutorials/   Markdown tutorials
  components/          Header, Footer, GitflowDiagram, AdSlot, Newsletter, Logo
  layouts/             Base (head/meta), Page (article + sidebar ad rail)
  pages/               Routes
  styles/global.css    Design tokens (brand colours, type) + base styles
  site.config.ts       Ads, sponsor, newsletter, analytics switches
public/                favicon, icons, OG image, robots.txt
```

Brand assets live one level up in `/brand`.
