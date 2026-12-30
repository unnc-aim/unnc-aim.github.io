---
# ============================================================
# Member Frontmatter Guide (AIM Robotics)
# ============================================================
# This file is hidden from every listing (`_hidden: true`).
#
# One profile per person at src/members/<category>/<handle>.md, plus a
# <handle>.zh-CN.md sibling that carries the Chinese `name`, `role`, `title`,
# `interests` and body (other fields are inherited from the default file).
#
# The folder name MUST equal the `category:` below. The route of a profile is
# /members/<category>/<handle>; a flat src/members/<handle>.md would be served
# at /members/<handle>, which the layer reserves for category pages, and the
# profile would 404 ("Member category not found").

_hidden: true

# name [Required]: Display name (the person's public name or GitHub handle)
name: Example Member

# role [Required in practice]: The published statement, WITH its date.
# Keep it exactly as the source states it — never infer a current title.
role: Example role (as reported by Source, Month Year)

# title [Required in practice]: Set it to the SAME value as `role`. The
# profile page prints `title || role`, and when `title` is absent Nuxt Content
# derives one from the filename ("Cf Kwong"), which would then replace the
# dated role. Never put an invented academic title here.
title: Example role (as reported by Source, Month Year)

# email / scholar / orcid [Optional]: Only when the person publishes them.
# email:
# scholar:
# orcid:

# image [Optional]: Profile photo. Leave unset: profiles without a photo get the
# site's CSS-drawn triangle avatar, and this site does not publish photos of
# members without their consent.
# image:

# category [Required]: One of the keys declared in nuxt.config.ts
# (appConfig.markuxt.members.categories):
#   - faculty   : supervising teachers
#   - control   : Control group (控制组)
#   - navigation: Navigation group (导航组)
#   - algorithm : Algorithm group (算法组)
#   - mechanic  : Mechanic group (机械组)
#   - operations: Operations group (运营组) — everything around the robot
#   - captains  : former team captains, as reported (dated)
# The four technical groups follow the team's 2026–27 structure (see the
# rookie-course README); Operations runs alongside them. Every category except `faculty` is `groupByRole: true`: each
# member carries their own dated `role`, so a category page shows one
# role-headed section per person (a horizontal card under a mono heading).
# Only write a profile for someone with PUBLIC evidence: a UNNC News report,
# a public README maintainer list, a public course README, or the commit
# history of a public repository. Never guess a group; never publish a
# Chinese name that is not public; never print an e-mail address.
category: control

# order [Optional]: Sort order within the category (lower = earlier)
order: 99

# interests [Optional]: Chips shown under "Focus" (degree programme, the
# repositories they maintain, etc.). The card shows the first three.
interests:
  - Example interest
---

Body: what the person's public work is (link the repository pages on this
site with paths like `/projects/<slug>` and the GitHub profiles with
`https://github.com/<handle>`), then a `Source:` (or `Sources:`) line linking
the public page(s) the statements come from, and a dating clause ("as
published on …"). Markdown is fully supported.
