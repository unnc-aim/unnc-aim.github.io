---
title: "AIM Agentic Skills"
description: "Agent skills for Claude Code, Cursor and Codex: the team's repository and code standards, an SSH ControlMaster helper, an offline DJI referee-system protocol lookup and a Feishu notifier. Started by Lijie Zhou, maintained by Robert He."
status: maintained
year: 2026
funded: false
tags:
  - AI agents
  - standards
  - skills
repo: https://github.com/unnc-aim/aim-common-agentic-skills
license: MIT
creditType: original
owner: cross-team
maintainers:
  - Robert He
  - Lijie Zhou
home: true
order: 9
---

## What it does

- `aim-common-rules`: the team's repository-naming decision tree (season, academic-year or reusable), branching and Conventional Commits rules, formatting standards for Python (autopep8, isort, line length 79), C++ (`.clang-format`, `.clang-tidy`), TypeScript (Prettier, ESLint, pnpm), Go (gofmt), CMake and Markdown / YAML / JSON, VS Code baselines, and the rules that keep AI agents from committing or pushing on their own: no `git commit` or `git push` unless the user asks in the current task, `gh` reads free but writes need permission, no AI co-author trailer, and a suggested single-line commit message at the end of a task.
- `remote-exec`: an SSH ControlMaster helper for running commands on remote machines over persistent connections, with several hosts.
- `dji-referee`: a zero-dependency, offline lookup of the DJI RoboMaster referee-system serial protocol over 104 prebuilt document slices — by keyword or by command code such as `0x0003`.
- `feishu-notify`: post a webhook notification to Feishu when a task finishes.

Install with `npx skills add unnc-aim/aim-common-agentic-skills --skill aim-common-rules -g`. Contributions add a directory under `.agent/skills/` with a `SKILL.md` frontmatter; contact is through GitHub issues and pull requests.

## Maintainers

- [Robert He (hnrobert)](https://github.com/hnrobert) — current lead maintainer: 25 commits from 8 August to 7 October 2026, including the `aim-common-rules` skill, the licence, the TypeScript / Go / CMake / docs standards, the AI-agent git-behaviour rules, the repository-naming updates and all merges.
- [Lijie Zhou (周立杰, Gentle-Lijie)](https://github.com/Gentle-Lijie) — founded the repository on 8 March 2026 and wrote the first three utility skills: `remote-exec`, `dji-referee` (including its zero-dependency version) and `feishu-notify` (11 commits).

No maintainers section exists; the roles above follow the public commit history.

## Ownership

Cross-team tooling: no group is assigned, and the standards originate from the organisation-wide `.github` profile that every repository follows.

## Status

Maintained (36 commits; last push 7 October 2026). No releases.

## Licence

MIT (licence file present, under the British spelling `LICENCE`). Repository: [unnc-aim/aim-common-agentic-skills](https://github.com/unnc-aim/aim-common-agentic-skills)
