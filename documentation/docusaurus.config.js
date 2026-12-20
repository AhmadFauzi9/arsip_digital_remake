import { themes as prismThemes } from "prism-react-renderer";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Arsip Digital",
  tagline: "Panduan penggunaan dan pengembangan",
  url: "http://localhost:3003",
  baseUrl: "/",
  onBrokenLinks: "throw",
  i18n: { defaultLocale: "id", locales: ["id"] },
  markdown: { mermaid: true, hooks: { onBrokenMarkdownLinks: "throw" } },
  themes: ["@docusaurus/theme-mermaid"],
  presets: [["classic", {
    docs: { routeBasePath: "/", sidebarPath: "./sidebars.js" },
    blog: false,
    theme: { customCss: "./src/css/custom.css" },
  }]],
  themeConfig: {
    navbar: {
      title: "Arsip Digital · Dokumentasi",
      items: [{ type: "docSidebar", sidebarId: "projectSidebar", label: "Panduan", position: "left" }],
    },
    footer: { style: "dark", copyright: "Dokumentasi pengembangan Arsip Digital. Dibangun dengan Docusaurus." },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
    mermaid: { theme: { light: "neutral", dark: "dark" } },
  },
};

export default config;
