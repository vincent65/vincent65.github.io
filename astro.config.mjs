// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Canonical origin. Update this if you move to a custom domain (e.g. https://vincentyip.com).
  site: 'https://vincent65.github.io',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      // Light colors are inlined; dark colors are applied via CSS when data-theme="dark".
      themes: { light: 'github-light', dark: 'github-dark-default' },
      defaultColor: 'light',
      wrap: false,
    },
  },
});
