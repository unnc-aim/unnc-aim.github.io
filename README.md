# AIM Robotics — Homepage

Website of **AIM Robotics**, the RoboMaster team of the University of Nottingham Ningbo China (UNNC) — live at <https://aim.unnc.space> and mirrored at <https://unnc-aim.github.io/>. The team's code lives in the [unnc-aim](https://github.com/unnc-aim) GitHub organisation.

The site is built with [Markuxt](https://github.com/markuxt/markuxt): the pages, components and theme come from the `@markuxt/markuxt` layer, and this repository provides only content, configuration, bilingual UI strings and (at the repository root) the site's own pages, components and styles.

## Stack

- [Nuxt 4.7](https://nuxt.com/) + TypeScript
- [`@markuxt/markuxt`](https://github.com/markuxt/markuxt) 0.1.41 — layouts, pages, components, content transformers
- [Nuxt Content](https://content.nuxt.com/) v2 — Markdown content
- [`@nuxtjs/i18n`](https://i18n.nuxtjs.org/) v10 — English and 简体中文
- Node.js ≥ 24.15 and [pnpm](https://pnpm.io/) 11 locally (the workflows install pnpm 10; both read lockfile v9)

## Project structure

```bash
├── pages/ components/ composables/ plugins/ styles/   # Site code at the repo root (never under src/): custom home, overrides, theme
├── src/
│   ├── i18n/                 # UI strings: en.json, zh-CN.json (every key in both files)
│   ├── members/              # Member profiles, one folder per category (Markdown + *.zh-CN.md variants)
│   ├── projects/             # Public open-source catalogue
│   ├── news/                 # Dated, sourced updates
│   ├── positions/            # How to join
│   └── public/
│       ├── images/           # Badge, favicon, photographs (never hot-linked)
│       └── fonts/            # Archivo Black (woff2) + OFL.txt
├── nuxt.config.ts            # Navigation, contact, member categories, prerender rules, font preload
├── .github/workflows/        # deploy.yml (GitHub Pages), edgeone.yml (EdgeOne Pages)
└── package.json
```

`src/` is the Nuxt Content root: only Markdown, the i18n dictionaries and `public/` live there. Vue, TypeScript and CSS files belong at the repository root (`srcDir: '.'`), where they override or extend the layer. `src/public/_markuxt/` is regenerated on every build — never edit it by hand.

## Editing content

Each content folder holds a hidden `readme.md` that documents its frontmatter schema. One Markdown file per item, plus an optional `<name>.zh-CN.md` sibling for the Chinese `title`, `description` (and, for members, `name`, `role`, `interests`) and body; every other field is inherited from the default file.

| Folder                    | Route                                                        | Notes                                                                                                                                                                                                                                                                                                                             |
| ------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/members/<category>/` | `/members`, `/members/<key>`, `/members/<category>/<handle>` | One folder per category; the folder must equal `category:`, which must match a key in `appConfig.markuxt.members.categories` (`nuxt.config.ts`): `faculty`, `control`, `navigation`, `algorithm`, `mechanic`, `captains`. Public evidence only (see below). No photos, no e-mails.                                                |
| `src/projects/`           | `/projects`, `/projects/<slug>`                              | Public repositories only. `license:` only when GitHub's licence API detects one. `owner:` + `maintainers:` feed the home page's ownership tags and "Maintained by" lines; `home: true` + `order:` for the home page's highlights. A page may cover a family of repositories (the controller stack, the Robocon 2026 controllers). |
| `src/news/`               | `/news`, `/news/<slug>`                                      | `date:` as a quoted `'YYYY-MM-DD'` string; every post cites its source.                                                                                                                                                                                                                                                           |
| `src/positions/`          | `/positions`, `/positions/<slug>`                            | One entry: the rookie programme. `email:` renders the contact button.                                                                                                                                                                                                                                                             |

Rules this site follows:

- **Public sources only.** Roles are stated as published, with the date of the source. Private repositories, access codes, internal addresses and personal contacts never appear here. Repositories can change visibility after publication — before a release, confirm every linked repository is still public (`gh api repos/unnc-aim/<repo> --jq .private` must print `false`) and drop any that is not.
- **Bilingual by contract.** `src/i18n/en.json` and `src/i18n/zh-CN.json` must hold the same keys; a key missing from one locale renders as its raw key path.
- **Publications are not part of this site.** There is no `src/publications/`, the section is omitted from `navigation`, and `nitro.prerender.ignore` keeps `/publications` out of the build.
- **The 404 page is server-rendered and keeps the site chrome.** `experimental.prerenderErrorPages` makes `nuxt generate` render `404.html` like any other page (real content without JavaScript, plugins included), and the `error.vue` override wraps it in the layout (header, footer, `<html lang>`). `200.html` — the SPA fallback that GitHub Pages and EdgeOne Pages never serve — remains a client-only shell and keeps the layer's Google Fonts `<link>`; the client plugin removes it once the app boots.

## Maintainers and ownership

Every project page names **who maintains the work** and **which group owns it**, and the home page repeats both on its cards. Both are taken from public sources only, checked on 29 December 2026:

- **Maintainers** — the public commit history of each repository (`gh api repos/<owner>/<repo>/contributors`, default-branch counts, plus the commit lists of named branches when work sits on an unmerged branch, as for the Mastiff quadruped platform), the README maintainer sections where they exist (the rookie-course repositories carry a 维护人员名单; `EcatV2_Master` names its maintainer), and the course READMEs of `aim-2627-rookie-courses`, which record who wrote each course. People are credited under the name they publish under: the romanised name in the public maintainer lists or on their GitHub profile, otherwise the handle. Work that only exists in private repositories is described, never linked.
- **Ownership** — the 2026–27 rookie-course README, whose "各组典型仓库" lists the typical repositories of the Control (控制), Navigation (导航), Algorithm (算法) and Mechanic (机械) groups and whose sub-track diagram places AIMEtherCat under Control. Where no public source states an owner, the page says "cross-team" (or "Control-led, cross-group" when the Control prefix and curriculum point that way) instead of guessing. GitHub team membership is visible to organisation members only; the site uses it for nothing but a person's group label — a profile says so when its label rests on it ("follows the team's own group assignment") — and never for authorship, commit counts or licences, which come from the public repositories.
- **Licences** — GitHub's licence API. Where a README claims MIT but ships no licence file (RoboMark, the referee-system protocol package), the page says so and calls the code source-available.

**Adding or changing a maintainer.** In the project's `<slug>.md`, update the `maintainers:` list (names only; the home card shows the first three) and the `## Maintainers` section (name, GitHub link, what they did, the public evidence). Add the Chinese name in `<slug>.zh-CN.md` only when it is already public. If the person deserves a profile, add one under the group folder in `src/members/` following `src/members/readme.md` — again only with public evidence — and link it from the project page. Then run `pnpm run generate` and check the card on the home page and the page under `.output/public/projects/`.

UI strings live in `src/i18n/*.json`; navigation, contact details and member categories live in `nuxt.config.ts` (`appConfig.markuxt`, contract in `node_modules/@markuxt/markuxt/app.config.d.ts`).

## Theming & motion

A monochrome "Swiss poster" look derived from the team's own Marp theme (`unnc-aim/aim-style-marp-template`): ink `#111111`, paper `#ffffff`, gray `#8c8c8c`, dashed guides and no rounded corners. Dark mode is the negative print of the same poster — black canvas, white ink, white brand surfaces.

### Where things live

- `styles/_tokens.css` — non-colour tokens (fonts, spacing, zero radii, hard offset shadows, easing) and the self-hosted display face.
- `styles/_theme.css` — the light `:root` mapping, the dark mapping under `html[data-color-mode='dark']` (every colour token is redefined there, because the layer's own dark block outranks a plain `:root`), the restyle of the layer's components (header, cards, filters, badges, detail pages) and the shared home-page primitives (`.aim-sec`, `.aim-tag`, `.aim-mega`, `.aim-btn`, `.aim-table`, `.aim-photo`, `.aim-badge`, the reveal rules).
- `pages/index.vue` + `components/Aim*.vue` — the custom home (nine sections: hero, competition record, groups, robot families, controller stack, open source, training, news, join). `AimRepoCard.vue` is the one repository card used by both the open-source strip (`AimOssGrid.vue`) and the controller cluster (`AimControllers.vue`, static data in `composables/useAimHomeData.ts`): it renders the frontmatter `owner:` as an ownership tag and `maintainers:` as a "Maintained by" line. `pages/members/index.vue`, `pages/news/[...slug].vue`, `pages/publications/*.vue`, `components/AppFooter.vue`, `components/LanguageSwitcher.vue`, `components/SectionTitle.vue` (renders the listing pages' title as `<h1>`) and `error.vue` (the 404 page, wrapped in the site layout so it keeps the header and footer) are deliberate overrides of layer files (same file name replaces the layer version everywhere).
- `plugins/head-cleanup.ts` — removes the layer's render-blocking Google Fonts `<link>` (DM Sans + Fraunces) and its preconnect hints from the resolved head tags. Nothing here uses those families, and a blocking request to `fonts.googleapis.com` stalls first paint on networks where Google is unreachable. Delete the plugin to get the link back.

**Cascade note.** The layer's scoped component CSS loads _after_ `styles/`, so a restyle rule that merely ties with a scoped rule loses; the overrides in `_theme.css` are written one specificity step above the scoped rule they replace (e.g. `article.news-card.news-card`).

**Header and badge.** The header is an ink bar in both modes. The logo everywhere is the official square badge (`aim-logo.svg`, black with the white wordmark — also the source of the PNG icons), never recoloured: `AimBadge` (hero, footer) and the header rule in `_theme.css` set it on a white plate, so the black square stays visible on the ink surfaces (header bar; hero and footer in light mode) and the plate disappears on the white ones. One file, no colour-mode switching.

**Fonts.** Archivo Black (latin + latin-ext, SIL OFL 1.1, licence beside the files) is self-hosted under `src/public/fonts/` and preloaded; body and mono text use the system stacks, and CJK glyphs fall back to the system Noto Sans SC / PingFang SC / Microsoft YaHei faces. Vite rewrites the `url()` in the CSS relative to the bundle, so it works under any base path.

### Motion

- The hero's triangle field (`AimTriangleField.vue`) is a plain 2D canvas: client-only logic, DPR capped at 2, paused when the tab is hidden or the hero is off-screen, one static frame under `prefers-reduced-motion`, colours read from the `--aim-canvas-*` tokens and re-read when the colour mode changes. Without JS the canvas stays empty and the brand surface shows.
- The hero words are drawn white and blended with `difference`, so they invert over any facet in both colour modes; the lead text and buttons sit on a token-coloured scrim.
- Scroll reveal is progressive: elements are hidden only under `html.js` (`.aim-reveal`), revealed once by an `IntersectionObserver` (`composables/useReveal.ts`), and forced visible under reduced motion. Hover states never use `transform`/`opacity` on revealed elements (`.aim-hover`).
- To keep the hero black in dark mode, re-define `--surface-brand`, `--color-on-brand*` and the `--aim-canvas-*` tokens inside `html[data-color-mode='dark'] .aim-hero`; the badge needs nothing further, its plate keeps it legible on either surface.

## Develop

```bash
pnpm install --frozen-lockfile
pnpm dev            # http://localhost:3000
pnpm run generate   # static build → .output/public/
```

`nuxt generate` exits 0 even when a route errors, so scan the build log for `ERROR`, `WARN`, `request error`, `Cannot` and `undefined` before trusting a build (the Browserslist `caniuse-lite` and Vite "A comment" warnings are known and harmless).

## Deployment

- **GitHub Pages** — `.github/workflows/deploy.yml` runs `pnpm run generate` on pushes to `main` and deploys `.output/public`. Because this repository is an organisation `*.github.io` site, the workflow computes the base URL as `/`. Pages must be set to **Source: GitHub Actions** in the repository settings.
- **EdgeOne Pages** — `.github/workflows/edgeone.yml` builds the site here and uploads `.output/public` with `npx edgeone@1 pages deploy`; it needs the `EDGEONE_API_TOKEN` repository secret and takes the project name from the `EDGEONE_PROJECT_NAME` variable (default: the repository name). The custom domain `aim.unnc.space` is attached to that project; DNS is managed outside this repository.

## Sources and credits

Content is written only from public sources, checked on 28 December 2026 and re-verified (links, repository visibility) on 29 December 2026:

- Competition results — RoboMaster announcements [1830](https://www.robomaster.com/zh-CN/resource/pages/announcement/1830) (RMUL 2025 Zhejiang award list), [1842](https://www.robomaster.com/zh-CN/resource/pages/announcement/1842) (RMUL 2025 robot performance awards), [1913](https://www.robomaster.com/zh-CN/resource/pages/announcement/1913) (RMUL 2026 Shanghai award list) and [1961](https://www.robomaster.com/zh-CN/resource/pages/announcement/1961) (RMUC 2027 rules assessment); [UNNC News, 8 October 2024](https://www.nottingham.edu.cn/en/university-life/news/article.aspx?id=eb6bda17-ad8d-462d-97d5-4a9b49f8f2f8&language=en-GB) ([中文](https://www.nottingham.edu.cn/cn/university-life/news/article.aspx?id=eb6bda17-ad8d-462d-97d5-4a9b49f8f2f8&language=zh)); [ZJNU News, 17 March 2025](https://news.zjnu.edu.cn/2025/0318/c8449a511802/page.htm); [SUES News, 8 April 2026](https://www.sues.edu.cn/7f/36/c26865a294710/page.htm); the [Hello Festival 2026](https://www.nottingham.edu.cn/cn/Department-of-Campus-Life/Student-engagement/Hello-Festival-2026/Event.aspx?id=29af7762-22bb-42ef-8ef3-426df9babb72&language=zh) event page.
- Photographs — `team-2024-fujian.jpg`, `sentry-arena-2024.jpg` and `prep-session-2024.jpg` are © University of Nottingham Ningbo China, taken from the UNNC News article above and used with credit; the arena photograph carries RoboMaster marks © DJI.
- Badge — `aim-logo.svg` is the team's official square badge from the AIM Robotics brand assets; `favicon.png` and `apple-touch-icon.png` are rendered from it. © AIM Robotics.
- Competition results (ROBOCON) — the [25th ROBOCON award list](https://www.robocon.org.cn/sys-nd/124.html) (revised 30 July 2026; checked 30 December 2026).
- Open-source credits — [BehaviorTree.CPP](https://github.com/BehaviorTree/BehaviorTree.CPP) (via `BehaviorTree.ROS2`), [TongjiSuperPower/sp_vision_25](https://github.com/TongjiSuperPower/sp_vision_25), [SMBU-PolarBear-Robotics-Team/pb_nav2_plugins](https://github.com/SMBU-PolarBear-Robotics-Team/pb_nav2_plugins), [pb2025_sentry_nav](https://github.com/SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav), [pb2025_sentry_behavior](https://github.com/SMBU-PolarBear-Robotics-Team/pb2025_sentry_behavior) and [pb_omni_pid_pursuit_controller](https://github.com/SMBU-PolarBear-Robotics-Team/pb_omni_pid_pursuit_controller), [scutrobotlab/rm-search](https://github.com/scutrobotlab/rm-search), [OpenEtherCATsociety/SOEM](https://github.com/OpenEtherCATsociety/SOEM) (under [AIMEtherCAT/EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)), [hnrobert/ros2-systemd-manager](https://github.com/hnrobert/ros2-systemd-manager) (the first generation of `rbm`, and the services manifest in the Robocon 2026 R1 workspace), [manifoldsdk/odin_ros_driver](https://github.com/manifoldsdk/odin_ros_driver) (the Odin SDK driver under `27UL_Sentry_odin1_sentry_integration`), [CompPsyUnion/cpu-style-marp-template](https://github.com/CompPsyUnion/cpu-style-marp-template), [hku-mars/Point-LIO](https://github.com/hku-mars/Point-LIO).
- Maintainers and ownership — the public READMEs and commit histories of the linked repositories, the maintainer list and course READMEs of [`unnc-aim/aim-2627-rookie-courses`](https://github.com/unnc-aim/aim-2627-rookie-courses) and [`unnc-aim/aim-rookie-courses`](https://github.com/unnc-aim/aim-rookie-courses), and the public GitHub profiles linked from each profile page (checked on 29 December 2026; see "Maintainers and ownership" above).
- Font — Archivo Black, self-hosted under `src/public/fonts/` under the SIL Open Font License 1.1 (`OFL.txt` beside the font files).

Built with [Markuxt](https://github.com/markuxt/markuxt). AIM Robotics is a student team; this site is not an official University of Nottingham Ningbo China publication.

## Licence

The site code is licensed under the [Apache License 2.0](LICENSE). Photographs © University of Nottingham Ningbo China and are used here with credit; the AIM Robotics badge © AIM Robotics. RoboMaster is a trademark of DJI. The repositories listed on the Projects page keep their own licences, as stated on each project page.
