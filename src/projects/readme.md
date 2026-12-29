---
# ============================================================
# Project Frontmatter Guide (AIM Robotics)
# ============================================================
# This file is hidden from every listing (`_hidden: true`). One file per
# PUBLIC repository under src/projects/<slug>.md, plus a <slug>.zh-CN.md
# sibling carrying the Chinese `title`, `description`, `maintainers`,
# `credit` (when present) and body — every other field is inherited from the
# default file. Never list or describe a private repository.
#
# A page may also cover a FAMILY of repositories (the EtherCAT foundation, the
# Robocon 2026 controllers, the sentry decision layer, the control track, the
# controller stack): link every member repository in the body and set `repo:`
# to the most representative one.

_hidden: true

# title [Required]: Project name (the repository name, or a descriptive name)
title: Example Project

# description [Optional but used]: One- or two-sentence summary shown on the
# card and used as the meta description. Chinese goes in the zh-CN variant.
description: One or two sentences that say what the project does.

# status [Optional]: One of
#   open       — open for new contributors (none on this site yet)
#   ongoing    — actively developed
#   completed  — finished; code kept for reference
#   maintained — stable and still maintained
status: maintained

# year [Optional]: Number. Only when the season / year is known from the README.
year: 2026

# funded [Optional]: This site sets `false` everywhere — no project claims funding.
funded: false

# image [Optional]: Cover image (16:9). Leave unset for repositories without one.
# image:

# --- fields read by the home page's open-source strip ---------------
# tags [Optional]: String array; the strip shows the first four.
tags:
  - ROS 2

# repo [Optional]: Canonical repository URL. Only public repositories.
repo: https://github.com/unnc-aim/example

# license [Optional]: SPDX id, ONLY when GitHub's licence API detects one
# (https://api.github.com/repos/unnc-aim/<repo>/license). Omit otherwise —
# never state a licence the repository does not declare. When a README claims
# a licence but no file exists, say so in the body ("source-available").
# license: Apache-2.0

# creditType / credit / creditUrl [Optional]: Required for anything that is
# not entirely AIM's own work.
#   creditType: original | fork | vendored
#   credit:     one sentence naming the upstream and what was done
#               (Chinese sentence in the zh-CN variant)
#   creditUrl:  the upstream repository
# creditType: fork
# credit: "Ported from owner/upstream (MIT)."
# creditUrl: https://github.com/owner/upstream

# owner [Optional]: The group that owns the work — exactly what the public
# sources support (the rookie-course README's "各组典型仓库" lists, the
# repository's own README). One of:
#   control | navigation | algorithm | mechanic | cross-team
# Use `cross-team` when no group is stated, for team-wide tooling, and for
# Control-led work with cross-group contributors (explain in the body).
# Rendered as an ownership tag on the home page's cards.
# owner: control

# maintainers [Optional]: Names shown on the home page card's "Maintained by"
# line (first three, then "+n more"). Use public names — the romanised name
# or the handle the person publishes under; the zh-CN variant may add public
# Chinese names ("周立杰（Lijie Zhou）"). Never handles-only entries for
# people whose name is public, never e-mail addresses. The body's
# "## Maintainers" section carries the full list with GitHub links and the
# evidence (commit counts, README sections).
# maintainers:
#   - Robert He

# home / order [Optional]: `home: true` shows the project in the home page's
# open-source highlights, ordered by `order` (number). At most 12 highlights.
# home: true
# order: 1
---

Body (English in `<slug>.md`, Chinese in `<slug>.zh-CN.md`):

- **What it does** — two to four bullets taken from the repository README.
- **Maintainers** — who wrote and maintains it, with GitHub links and the
  public evidence (commit history, README maintainer sections, course
  READMEs). Credit work on unmerged branches as such.
- **Ownership** — the group that owns the work and the public source for that
  (or "not stated in the README", then say who led it).
- **Status** — the current state and any dated releases.
- **Upstream and licence** — for forks, ports and vendored code: name the
  upstream as the origin, link it, and state the licence that GitHub detects.

RoboMark is described as a platform only: never copy demo accounts, passwords,
access codes, internal addresses or private submodule names into this site.
Private repositories are never named or linked; at most one sentence says
that some season controllers stay private.
