---
title: "RoboMark"
description: "Image dataset annotation and batch pre-annotation platform: manual labels, vision-inference services for candidate boxes, one review workbench, exports to YOLO, Darknet and COCO. Designed and written by Lijie Zhou."
status: ongoing
year: 2026
funded: false
tags:
  - Vue 3
  - FastAPI
  - MySQL
  - YOLO
  - VLM
repo: https://github.com/unnc-aim/RoboMark
creditType: original
owner: algorithm
maintainers:
  - Lijie Zhou
  - Robert He
home: true
order: 3
---

## What it does

- An image-annotation and batch pre-annotation platform: manage datasets, annotate by hand, call a self-hosted vision-inference service and review the candidate boxes in one workbench before exporting training labels.
- Datasets and imports: directory scan, batch import, and importers for YOLO, DJI ROCO and RC2026-wulin datasets; users and roles are JWT-based.
- Manual annotation with rectangles and four- or eight-point quads, keyboard shortcuts, undo and redo.
- Inference endpoints for vLLM, OpenAI-compatible APIs or any custom HTTP JSON service, with request templates and coordinate mapping. A background pre-annotation worker runs on a MySQL task queue with leases: a sampling validation step precedes the full batch, with cancel and retry, and prompts are reused across runs.
- Human review: saving a draft and approving are separate operations; imports are revision-checked and idempotent, and every image keeps its conversational inference trace with token and tokens-per-second metrics.
- Export to Ultralytics YOLO, Darknet and COCO with train / val / test splits as ZIP; an admin dashboard shows member-contribution statistics.
- Vue 3, Vite 7, Element Plus and Pinia on the front end; Python 3.10+ with FastAPI and PyMySQL on the back end; MySQL 8.0; `dev.sh` starts everything. A public demo is hosted at [robomark.lijie.space](https://robomark.lijie.space).

## Maintainers

- [Lijie Zhou (周立杰, Gentle-Lijie)](https://github.com/Gentle-Lijie) — architect and sole author of the application: 105 of the 109 commits, from the first commit on 29 January 2026 to 28 October 2026. The portfolio, [lijie.space](https://lijie.space), lists RoboMark among Lijie Zhou's own projects.
- [Robert He (hnrobert)](https://github.com/hnrobert) — deployment infrastructure: the nginx configuration in `sslly-nginx/` and the deploy / sync scripts (4 commits, 31 January 2026).

The repository has no maintainers section; authorship is taken from the public commit history.

## Ownership

Algorithm group: the 2026–27 rookie-course README lists RoboMark among the Algorithm group's typical repositories (各组典型仓库 › 算法组). Under the organisation's naming rule it is a reusable "branding" repository rather than a one-off season repository.

## Status

Ongoing (109 commits, last push 28 October 2026; 2 stars, 1 fork). The README notes that development happens directly on the `main` branch rather than through the pull-request flow. The roadmap lists box copy / paste, keyboard fine-tuning, auto-save, task assignment, collaboration feedback, and video and segmentation annotation. This page describes the platform only; see the repository for deployment.

## Credits and licence

Built on Vue, FastAPI, Element Plus and Ultralytics, as the README acknowledges.

The README carries an MIT badge and an "MIT License" section, but no licence file exists in the repository, so GitHub detects no licence. Until a `LICENSE` file is added, treat the code as source-available rather than MIT-licensed.

Repository: [unnc-aim/RoboMark](https://github.com/unnc-aim/RoboMark)
