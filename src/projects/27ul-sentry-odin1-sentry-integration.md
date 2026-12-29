---
title: "27UL_Sentry_odin1_sentry_integration"
description: "Three ROS 2 packages that put an Odin lidar / visual SLAM unit on the sentry: the vendor's SDK driver, point-cloud filtering, odometry and TF adaptation, native mapping, global localisation and Nav2."
status: ongoing
year: 2026
funded: false
tags:
  - ROS 2
  - SLAM
  - sentry
repo: https://github.com/unnc-aim/27UL_Sentry_odin1_sentry_integration
license: Apache-2.0
creditType: vendored
credit: "Built on manifoldsdk/odin_ros_driver, the Odin SDK driver (Apache-2.0); the AIM-side commits add the sentry bring-up and navigation integration."
creditUrl: https://github.com/manifoldsdk/odin_ros_driver
owner: navigation
maintainers:
  - SHENJLYL
  - Xiaoyan Gong
---

## What it does

- Three ROS 2 packages that put an Odin lidar / visual SLAM unit on the sentry robot, keeping the original package names and node interfaces: `odin_ros_driver` (the Odin SDK driver: images, point clouds, odometry and the native map service), `odin_sentry_bringup` (point-cloud filtering, de-distortion, odometry and TF adaptation) and `odin_3d_test` (native mapping, global localisation, navigation terrain and the hand-over to Nav2).
- The launch files and usage notes for running the sentry's SLAM mapping, navigation and relocalisation, described in the repository's README and `USAGE.md`.

## Maintainers

Most of the repository's history is the vendor's driver. The public contributor list shows mt-lifan (11 commits), oliveiratang (5) and manifoldsdk (2) — the authors of the upstream `odin_ros_driver` — beside the AIM-side commits by [SHENJLYL](https://github.com/SHENJLYL) (6) and [Xiaoyan Gong (Calc1te)](https://github.com/Calc1te) (1), which adapt the unit to the sentry. The upstream authors are not AIM members and are not credited as such.

Figures are the public contributor counts on the default branch.

## Ownership

Navigation group: SLAM, localisation and planning are the Navigation group's remit in the 2026–27 rookie-course README, and the AIM-side work is by the author of the Navigation group's Nav2 lesson (see the [Sentry decision layer](/projects/sentry-decision-layer) page).

## Status

Ongoing (created 19 October 2026, last push 27 October 2026).

## Upstream and licence

The driver `odin_ros_driver` comes from [manifoldsdk/odin_ros_driver](https://github.com/manifoldsdk/odin_ros_driver) ("The ros driver for the Odin product", Apache-2.0) and wraps the vendor's Odin SDK; the repository's `MIGRATION.md` names the upstream and states that the driver's original licence and source files are kept with the directory. GitHub detects Apache-2.0 in this repository through that root `LICENSE` file.

Repository: [unnc-aim/27UL_Sentry_odin1_sentry_integration](https://github.com/unnc-aim/27UL_Sentry_odin1_sentry_integration)
