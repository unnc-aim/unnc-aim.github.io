# Content Guide

This guide explains how to manage the content of the **AIM Robotics** website (a [markuxt](https://github.com/markuxt/markuxt) consumer site). Every fact published here must come from a public source — an official RoboMaster announcement, a UNNC News article or one of the team's **public** GitHub repositories — and must never include private repository names, access codes, internal addresses or personal contact details.

## Directory Structure

```bash
src/                          # Nuxt Content root (Markdown + i18n only — no code)
├── i18n/                     # UI strings (en.json, zh-CN.json — identical key sets)
├── members/                  # One profile per person with public evidence
│   ├── faculty/              #   supervising teachers
│   ├── control/              #   Control group (控制组)
│   ├── navigation/           #   Navigation group (导航组)
│   ├── algorithm/            #   Algorithm group (算法组)
│   ├── mechanic/             #   Mechanic group (机械组)
│   └── captains/             #   former team captains, as reported (dated)
├── news/                     # Dated, sourced updates
├── projects/                 # The public open-source catalogue (one file per repository, or per family)
├── positions/                # How to join (one entry)
└── public/
    ├── images/               # Badge, photographs, favicon, og:image
    └── fonts/                # Self-hosted Archivo Black (+ OFL.txt)

pages/ components/ composables/ plugins/ styles/   # Site code (repo root, never under src/)
```

Each content directory carries a `readme.md` with the full frontmatter reference for that type (`_hidden: true`, so it never appears in a listing). Copy the frontmatter from there or from an existing file.

## Content Types

### Members (`/members`)

Profiles exist **only for people whose role or work is published** — a UNNC News report, a public README maintainer list, a course README, or the commit history of a public repository. State the role exactly as the source does, with the date of the source ("as reported by UNNC News, October 2024", "(2026)" for work dated by its commits) — never infer a current title. The four group folders follow the team's 2026–27 structure; place a profile in a group only when the owner has confirmed the membership or the person's public work sits in that group's repositories, and say in the body which it is. Chinese names are printed only when they are already public.

**Key fields**: `name`, `role`, `title` (same value as `role`), `category`, `order`, `interests`

The folder name must equal `category`, which must be one of the keys declared under `appConfig.markuxt.members.categories` in `nuxt.config.ts` (`faculty`, `control`, `navigation`, `algorithm`, `mechanic`, `captains`). Profiles without an `image` get the site's CSS-drawn triangle avatar; this site does not publish photos of members without their consent. The body links the person's public GitHub profile and the project pages on this site, and ends with a `Sources:` line; never print an e-mail address.

### News (`/news`)

Every post carries its source link(s) and, where there is one, the official result line.

**Key fields**: `title`, `date` (quoted `'YYYY-MM-DD'`, identical in both locale files), `tags`, `description`

### Projects (`/projects`)

Only **public** repositories. A fork, port or vendored copy must say so (`creditType`, `credit`, `creditUrl`) and name the upstream as the origin. Every page names its maintainers and the group that owns the work, from public sources only (see "Maintainers and ownership" in the README).

**Key fields**: `title`, `description`, `status` (`open`, `ongoing`, `completed`, `maintained`), `year`, `funded` (always `false` here), `tags`, `repo`, `license` (only when GitHub detects one), `creditType` / `credit` / `creditUrl`, `owner` (`control`, `navigation`, `algorithm`, `mechanic`, `cross-team`), `maintainers` (names for the home card's "Maintained by" line), `home` + `order` (the home page's open-source highlights, at most 12). The body carries `## Maintainers` (GitHub links and evidence) and `## Ownership` sections.

### Positions (`/positions`)

One entry: the rookie programme. Contact goes through the team's public email and GitHub organisation only.

**Key fields**: `title`, `description`, `type`, `requirements`, `email`

### Publications

Not used on this site: `/publications` is excluded from prerender and returns 404. Do not add a `src/publications/` directory.

## Adding New Content

1. Create `<slug>.md` in the matching directory under `src/`.
2. Fill in the frontmatter (see the directory's `readme.md`) and write the body in Markdown.
3. Add the `<slug>.zh-CN.md` sibling for anything user-facing. Locale variants merge **per field** (current locale → default), so the Chinese file only needs the fields that differ — but `description` (news, positions) and `date` (news) must be present in it.
4. Run `pnpm run generate` and check the new page under `.output/public/`.
5. Commit and push — changes deploy automatically.

## Hiding Content

To hide a file from a listing (the `readme.md` files do this):

```yaml
---
_hidden: true
---
```

## Images

- Site images live in `src/public/images/` and are referenced as `/images/<file>` through `withBase()` in components.
- Photographs: ≤ 1600 px wide and ≤ 300 KB, JPEG; each use carries the credit "Photo: University of Nottingham Ningbo China".
- Never recolour, filter or crop the badge (`aim-logo.svg`); keep it square and render the PNG icons from it.
- Co-located assets (`assets/` next to a Markdown file) are supported by the layer but not used by this site.

## Internationalization (i18n)

The site supports English (`en`) and Simplified Chinese (`zh-CN`). Language is auto-detected from the browser and can be switched with the header control.

### UI Strings

All UI strings are stored in `src/i18n/`:

- `en.json` — English
- `zh-CN.json` — Simplified Chinese

The two files are a contract: every key must exist in both, with no empty values, and the Chinese file must contain real Chinese copy (proper nouns and technical terms excepted). Escape literal `@`, `{`, `}` and `<` in vue-i18n messages as `{'@'}` and `{'<'}`.

### Content Locale

Localize a Markdown file by adding a locale suffix:

| Filename        | Locale             |
| --------------- | ------------------ |
| `page.md`       | English (default)  |
| `page.zh-CN.md` | Simplified Chinese |

```bash
src/members/control/robert-he.md         # English (default)
src/members/control/robert-he.zh-CN.md   # Chinese name, role, interests and body
src/projects/rbm.md                       # English frontmatter + body
src/projects/rbm.zh-CN.md                 # Chinese title, description, credit and body
```

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`, which executes `pnpm run generate` and publishes `.output/public` to GitHub Pages (`https://unnc-aim.github.io/`). The same output is deployed to EdgeOne Pages (`https://aim.unnc.space`) by `.github/workflows/edgeone.yml`. The workflow path filters list `src/**` **and** the root code directories, so edits to components or styles deploy too.
