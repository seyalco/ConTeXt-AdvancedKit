import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://seyalco.github.io",
  base: "/ConTeXt-AdvancedKit",
  integrations: [
    starlight({
      title: "ConTeXt AdvancedKit",
      description:
        "Multilingual ConTeXt LMTX book & document starter kit — English LTR & Persian RTL, variable fonts, color emoji, tag-driven builds, and git alp binary asset ledgers.",
      logo: {
        src: "./src/assets/logo.svg",
      },
      favicon: "/favicon.svg",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/seyalco/ConTeXt-AdvancedKit",
        },
      ],
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        {
          label: "Getting Started",
          items: [
            { label: "Quick Start (60 Seconds)", slug: "getting-started/quickstart" },
          ],
        },
        {
          label: "Publishing & Architecture",
          items: [
            { label: "Tag Folders & Architecture", slug: "guides/architecture" },
            { label: "Customization Guide", slug: "guides/customization" },
          ],
        },
        {
          label: "Binary Assets (git alp)",
          items: [
            {
              label: "Asset Ledger Protocol (git alp)",
              slug: "guides/asset-ledger-alp",
            },
          ],
        },
        {
          label: "Reference & Migration",
          items: [
            { label: "CLI, Watch Mode & Releases", slug: "reference/cli-and-ci" },
            { label: "Migration Guide", slug: "reference/migration" },
          ],
        },
      ],
    }),
  ],
});
