
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://jg-corregido.jericoh1717.workers.dev",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});
