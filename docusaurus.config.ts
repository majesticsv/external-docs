import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// Roda no Node.js: nada de código de navegador (APIs do browser, JSX...) aqui.

// Fundo dos blocos de código no modo escuro: um cinza neutro, mais perto do fundo da página do que
// o azulado padrão do One Dark.
const darkCodeTheme = {
  ...prismThemes.oneDark,
  plain: { ...prismThemes.oneDark.plain, backgroundColor: "#1a1a1d" },
};

const config: Config = {
  title: "Majestic Docs",
  tagline: "Documentação da Majestic Servers",
  favicon: "img/favicon.svg",

  url: "https://docs.mjsv.io",
  baseUrl: "/",

  // Deploy pelo GitHub Pages (workflow .github/workflows/deploy.yml).
  organizationName: "majesticsv",
  projectName: "external-docs",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "pt-BR",
    locales: ["pt-BR"],
  },

  headTags: [
    {
      tagName: "link",
      attributes: { rel: "preconnect", href: "https://fonts.googleapis.com" },
    },
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
    },
  ],

  stylesheets: [
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          // As docs são o site inteiro: servidas na raiz, sem o prefixo /docs.
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      "@docusaurus/plugin-client-redirects",
      {
        // URLs antigas, de quando as docs moravam em /docs.
        redirects: [
          // Tutoriais antigos de SSH e SFTP, substituídos pelos guias de VPS e de servidores de jogos.
          { from: "/docs/category/tutoriais", to: "/" },
          { from: "/docs/category/conexões-ssh", to: "/vps/acesso" },
          { from: "/docs/how-to/SSH/ssh-client", to: "/vps/acesso" },
          { from: "/docs/how-to/sftp-client", to: "/servidores-de-jogos/arquivos-e-sftp" },
          // Rascunhos que chegaram a ser publicados (hoje em docs/_rascunhos).
          ...[
            "/docs/category/api",
            "/docs/api/access",
            "/docs/api/endpoints",
            "/docs/category/plataforma",
            "/docs/platform/access",
            "/docs/platform/orgs",
            "/docs/platform/users",
          ].map((from) => ({ from, to: "/" })),
        ],
        // Toda página nova em /<caminho> também responde em /docs/<caminho>.
        createRedirects(existingPath: string) {
          if (existingPath.endsWith(".html")) {
            return undefined;
          }
          if (existingPath === "/") {
            return ["/docs", "/docs/intro"];
          }
          return [`/docs${existingPath}`];
        },
      },
    ],
  ],

  themeConfig: {
    image: "img/social-card.png",
    colorMode: {
      defaultMode: "dark",
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: "Docs",
      logo: {
        alt: "Majestic Servers",
        src: "img/logo.svg",
      },
      items: [
        {
          to: "/primeiros-passos",
          label: "Guias",
          position: "left",
        },
        {
          to: "/cli",
          label: "CLI",
          position: "left",
        },
        {
          href: "https://mjsv.io",
          label: "Site",
          position: "right",
        },
        {
          href: "https://mjsv.io/dashboard",
          label: "Painel",
          position: "right",
        },
        {
          href: "https://github.com/majesticsv/mjsv-cli",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Documentação",
          items: [
            { label: "Primeiros passos", to: "/primeiros-passos" },
            { label: "VPS", to: "/vps" },
            { label: "Servidores de jogos", to: "/servidores-de-jogos" },
            { label: "CLI", to: "/cli" },
          ],
        },
        {
          title: "Majestic",
          items: [
            { label: "Site", href: "https://mjsv.io" },
            { label: "Desenvolvedores", href: "https://mjsv.io/desenvolvedores" },
            { label: "Status", href: "https://status.mjsv.io" },
            { label: "Discord", href: "https://discord.gg/DTtEnAfBac" },
          ],
        },
        {
          title: "Legal",
          items: [
            { label: "Termos de uso", href: "https://mjsv.io/usage-terms" },
            { label: "EULA", href: "https://mjsv.io/eula" },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Majestic Hospedagem de Servidores LTDA`,
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: darkCodeTheme,
      additionalLanguages: ["bash", "toml", "powershell"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
