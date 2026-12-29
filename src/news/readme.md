---
# ============================================================
# News Frontmatter Guide (AIM Robotics)
# ============================================================
# This file is hidden from every listing (`_hidden: true`). One file per
# dated, sourced update under src/news/YYYY-MM-DD-<slug>.md, plus a
# <slug>.zh-CN.md sibling carrying the Chinese `title`, `description` and
# body (other fields are inherited from the default file).
#
# Every post cites its source page(s) and quotes the result line where there
# is one. Only publish facts verified from an official announcement, a UNNC
# News article or the team's public repositories.

_hidden: true

# title [Required]: Headline
title: "Example: a dated, sourced update"

# date [Required]: Publication date, QUOTED so YAML keeps it a string
# ('YYYY-MM-DD'). Drives ordering; the listing drops items without a string
# date. Put the SAME date in the zh-CN variant too: the layer sorts the raw
# documents before merging the locale variants, and an undated variant sorts
# first — which would put the oldest posts at the top and show Chinese titles
# on the English page.
date: "2026-01-01"

# tags [Optional]: Up to three are shown on the card
tags:
  - RMUL
  - "2026"

# description [Optional but used]: One- or two-sentence summary shown on the
# card and used as the meta description. REQUIRED in the zh-CN variant too —
# descriptions are not inherited across locale variants.
description: One or two sentences that say what happened, with the source date.
---

Body: what happened, where and when; a blockquote of the official line where
there is one; then a `Source:` (or `Sources:`) line linking the original
page(s). Markdown is fully supported (headings, lists, tables, blockquotes).
