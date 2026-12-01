import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.drkorelhernandez.com",
  output: "static",

  build: {
    inlineStylesheets: "auto",
  },

  vite: {
    build: {
      cssMinify: "lightningcss",
    },
  },

  integrations: [sitemap()],
});