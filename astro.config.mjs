import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://svenni.dev",
  trailingSlash: "always",
  integrations: [sitemap()],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Schibsted Grotesk",
      cssVariable: "--font-schibsted-grotesk",
      fallbacks: ["system-ui", "sans-serif"],
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      display: "swap",
    },
    {
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      fallbacks: ["ui-monospace", "SFMono-Regular", "monospace"],
      display: "swap",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/JetBrainsMono[wght].woff2"],
            weight: "100 800",
            style: "normal",
          },
        ],
      },
    },
  ],
  markdown: {
    shikiConfig: {
      theme: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
