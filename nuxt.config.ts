// https://nuxt.com/docs/api/configuration/nuxt-config
import { resolve } from "path";

// Set before markuxt's nuxt.config is evaluated
process.env.MARKUXT_ROOT_DIR = process.env.MARKUXT_ROOT_DIR || "src/";

// Deploy base, normalised to a trailing slash ('/' for both production hosts,
// '/<repo>/' for a project site); see .github/workflows.
const DEPLOY_BASE = (process.env.NUXT_PUBLIC_BASE_URL || "/").replace(
  /\/?$/,
  "/",
);

export default defineNuxtConfig({
  // Keep the app source at the repo root so site-level pages/components
  // (pages/, components/, composables/) override markuxt's defaults and stay
  // out of src/, which is the Nuxt Content root.
  srcDir: ".",

  extends: ["@markuxt/markuxt"],

  // Load styles — edit styles/main.css or individual partials to customize
  css: ["~~/styles/main.css"],

  // i18n — locales are auto-detected and registered by the markuxt layer
  // (from src/i18n/*.json); the consumer only needs defaultLocale here.
  i18n: {
    defaultLocale: "en",
  },

  app: {
    head: {
      // Preload the self-hosted display face (styles/_tokens.css declares
      // it with font-display: swap) so the hero words never flash a
      // fallback. href follows the deploy base (see .github/workflows).
      link: [
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          crossorigin: "",
          href: `${DEPLOY_BASE}fonts/archivo-black-latin.woff2`,
        },
        // Site icons: the official square badge (team brand assets). Declaring
        // our own `rel="icon"` makes the layer drop its default one; the PNG
        // renders (sharp, from the same SVG) cover browsers and home screens
        // that want a bitmap. Root-relative hrefs are base-prefixed at render
        // time by plugins/head-cleanup.ts.
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/images/aim-logo.svg",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "512x512",
          href: "/images/favicon.png",
        },
        { rel: "apple-touch-icon", href: "/images/apple-touch-icon.png" },
      ],
    },
  },

  // Content directory — content lives directly in src/ (not src/content/).
  // Binary assets (images/videos/PDFs) are excluded from the content database
  // by the @markuxt/markuxt layer (content.ignores) so their base64 bytes
  // don't bloat api/_content/cache.*.json past GitHub Pages' 25MiB single-file
  // limit.
  content: {
    sources: {
      content: {
        driver: "fs",
        base: resolve(process.cwd(), "src"),
      },
    },
    // Merged with the layer's list (binary assets). The font licence under
    // src/public/fonts/ is not content — keep it out of the content cache
    // (and silence Nuxt Content's ".txt files are not supported" warning).
    ignores: ["\\.txt$"],
  },

  // Server-render 404.html at build time instead of writing an empty SPA shell:
  // GitHub Pages (and EdgeOne Pages) serve it for every unknown URL, so
  // visitors without JavaScript get the real error page, and the Vue plugins
  // (plugins/head-cleanup.ts among them) run for it like for any other page.
  experimental: {
    prerenderErrorPages: true,
  },

  nitro: {
    prerender: {
      // Publications are not part of this site: never emit /publications/**
      // (a string entry is a prefix match in nitropack's ignore patterns).
      ignore: ["/publications"],
    },
  },

  // Runtime app config (markuxt options).
  // Field contract: see node_modules/@markuxt/markuxt/app.config.d.ts
  appConfig: {
    markuxt: {
      // The badge in the header: an ink bar in both colour modes, so
      // styles/_theme.css puts the black square on a white plate.
      // (Site icons are declared in app.head.link above.)
      logo: {
        src: "/images/aim-logo.svg",
      },
      // Header links and footer quick links. Publications are not part of
      // this site, so they are omitted (the route is excluded from prerender
      // above as well).
      navigation: [
        { to: "/", labelKey: "nav.home" },
        { to: "/members", labelKey: "nav.members" },
        { to: "/projects", labelKey: "nav.projects" },
        { to: "/news", labelKey: "nav.news" },
        { to: "/positions", labelKey: "nav.positions" },
      ],
      contact: {
        email: "admin@uonaim.tech",
        externalUrl: "https://github.com/unnc-aim",
        externalLabelKey: "footer.githubLink",
      },
      // No `carousel` and no `researchAreas`: the layer Hero and its
      // research-area cards are not used by this site's design.
      //
      // Member categories shown on the Members page. `key` matches the
      // `category:` field in each member's markdown; `labelKey` is an
      // i18n key in src/i18n/*.json. Array order = display / filter /
      // sort order. `groupByRole: true` splits a category into sections
      // headed by each member's published `role:` (the four groups hold
      // one dated role per member, so each section is one person).
      // Categories follow the 2026–27 structure (Computing: Control,
      // Navigation, Algorithm; Mechanic) plus the supervising faculty
      // and the former captains on record.
      members: {
        categories: [
          { key: "faculty", labelKey: "members.faculty" },
          { key: "control", labelKey: "members.control", groupByRole: true },
          {
            key: "navigation",
            labelKey: "members.navigation",
            groupByRole: true,
          },
          {
            key: "algorithm",
            labelKey: "members.algorithm",
            groupByRole: true,
          },
          { key: "mechanic", labelKey: "members.mechanic", groupByRole: true },
          {
            key: "operations",
            labelKey: "members.operations",
            groupByRole: true,
          },
          { key: "captains", labelKey: "members.captains", groupByRole: true },
        ],
      },
      // Page sizes of the section listings; a section not listed here
      // shows everything on one page. Needs markuxt ≥ 0.1.43.
      pagination: {
        members: 24,
        projects: 12,
        news: 10,
      },
    },
  },
});
