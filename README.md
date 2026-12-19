# vincent65.github.io

Personal site and blog for Vincent Yip.
Built with [Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions.

## Develop

Requires Node 22.23.4 or newer (Homebrew's `node` works).

```bash
npm install
npm run dev      # http://localhost:4321 (drafts are visible here)
npm run check    # type-check
npm run build    # production build into dist/
```

## Where things live

| What | File |
| --- | --- |
| Bio text | `src/pages/index.astro` |
| Name, links, projects, reading list | `src/data/site.ts` |
| Photo | `src/assets/vincent.jpg` (social preview image: `public/og.jpg`) |
| Blog posts | `src/content/blog/*.md` or `*.mdx` |
| Colors (light and dark) and fonts | `src/styles/global.css` |

The site defaults to light mode.
The toggle in the header switches to dark and remembers the choice.

## Writing a post

Create `src/content/blog/my-post.md`:

```markdown
---
title: 'My post'
description: 'One or two sentences. Used in the blog list, Google results, and link previews.'
date: 2026-12-20
tags: ['ML Systems']
cover: ./images/my-post-cover.png   # optional, shows as a thumbnail in the list
coverAlt: 'Describe the image'
draft: true                         # remove or set false to publish
---

Post body in Markdown.
```

The file name becomes the URL: `/blog/my-post`.

## Deploy

1. Push this project to the `main` branch of `github.com/vincent65/vincent65.github.io`.
2. In that repo, open Settings > Pages and set Source to "GitHub Actions".
3. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.

## Getting found on Google

Already built in: per-page titles and descriptions, canonical URLs, Open Graph and Twitter cards, `Person` and `BlogPosting` structured data, `sitemap-index.xml`, `robots.txt`, and an RSS feed.

After the first deploy:

1. Add the site in [Google Search Console](https://search.google.com/search-console) (URL-prefix property `https://vincent65.github.io/`), verify with the HTML-tag method, and submit `sitemap-index.xml`.
2. Link to the site from your LinkedIn (Contact info > Website), GitHub profile (Website field), X bio, and any paper or project pages.
3. Write posts on topics people search for, and publish regularly.
4. Optional: buy a custom domain (e.g. `vincentyip.com`), add it in Settings > Pages, put it in `public/CNAME`, and update `site` in `astro.config.mjs`.
