---
title: "AIM Feishu RM Assistant"
description: "Feishu bot written in Go by Robert He: RoboMaster keyword search over forum posts, announcements and PDFs via rm-search, plus LLM-written daily, weekly and monthly digests that members subscribe to in natural language."
status: maintained
year: 2026
funded: false
tags:
  - Go
  - Feishu
  - LLM
repo: https://github.com/unnc-aim/aim-feishu-rm-assistant
creditType: original
owner: algorithm
maintainers:
  - Robert He
home: true
order: 10
---

## What it does

- A Feishu chatbot, written in Go, that puts RoboMaster knowledge inside the team's chat: DM the bot or @-mention it in a group to search RoboMaster material with keywords.
- Search runs on rm-search — a private deployment bundled with the Compose stack by default, or the public instance at [search.scutbot.cn](https://search.scutbot.cn) — across RM Search sources: forum articles, questions and columns, official announcements and PDF attachments. Results come back as interactive cards, five per page, with an optional LLM summary ("关闭总结" / "开启总结").
- Scheduled digests: members subscribe in natural language ("订阅每日推送", "订阅每周推送", "订阅每天晚上9点推送", "退订"). Daily digests default to 20:00 and cover the past 24 hours and the week's highlights; weekly digests go out on Monday and cover the previous week and the month; monthly digests cover the month. The time window widens automatically when it is empty (this week → 7 days → this month → 30 days), cards are split into official announcements and forum picks chosen and summarised by an LLM, group and private subscriptions both work, and an LLM outage falls back to a raw list.
- Connects to Feishu over a WebSocket long connection, so no public URL is needed. Ships as Docker Compose with an optional private rm-search (PostgreSQL, Meilisearch and rm-search, images built by the team's CI), stores state in SQLite and rotates its logs daily.

## Maintainers

[Robert He (hnrobert)](https://github.com/hnrobert) — sole author and maintainer: all 29 commits from 14 to 25 August 2026, from the initial search-and-digest implementation through monthly subscriptions, the digest fallback, timezone resolution, the worker pool and panic recovery, the all-in-one Compose stack, CI and the Docker image. He also authored release `v0.1.0` (14 August 2026). The commits follow the team's Conventional Commits and `aim-common-rules` standards.

## Ownership

Algorithm group: the rookie-course README lists the Feishu RM Assistant among the Algorithm group's typical repositories (算法组). It is a tool for the whole team.

## Status

Maintained. Release `v0.1.0` on 14 August 2026; 1 star.

## Upstream and licence

The rm-search engine it builds on is [scutrobotlab/rm-search](https://github.com/scutrobotlab/rm-search) by SCUT Robot Lab (South China University of Technology; MIT; production instance at [search.scutbot.cn](https://search.scutbot.cn)). The team's `unnc-aim/rm-search` is a fork of that project; see [rm-search (deployment)](/projects/rm-search).

GitHub detects no licence file in this repository, and none is claimed.

Repository: [unnc-aim/aim-feishu-rm-assistant](https://github.com/unnc-aim/aim-feishu-rm-assistant)
