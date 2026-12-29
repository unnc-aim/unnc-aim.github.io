---
title: "Sentry decision layer"
description: "The sentry's decision and path-following layer, all public: AIM's own behaviour tree for combat, retreat and recovery phases, the team-maintained BehaviorTree.ROS2 fork it runs on, a Nav2 pursuit plugin adapted for omnidirectional chassis and the Odin1 sensor, and the PolarBear behaviour tree rewired to AIM's referee package."
status: ongoing
year: 2026
funded: false
tags:
  - C++
  - ROS 2
  - behaviour tree
  - Nav2
repo: https://github.com/unnc-aim/27UL_Sentry_behavior
creditType: original
owner: navigation
maintainers:
  - Zixuan Kong
  - AnthonyBvvd
  - SHENJLYL
  - Robert He
---

## What it does

Around the low-level controllers sits the sentry's decision layer:

- **[27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior)** — the team's own behaviour-tree package for the 27UL sentry: BehaviorTree.CPP plugins (action, condition, control and decorator nodes), a competition phase loop covering combat, retreat and recovery, continuous spinning routes, multi-pose readiness and recorded trial scripts. Nav2 and the referee system feed the tree.
- **[BehaviorTree.ROS2](https://github.com/unnc-aim/BehaviorTree.ROS2)** (team copy) — the ROS 2 integration of BehaviorTree.CPP 4.6+ on ROS 2 Humble and newer that the tree runs on; see its own page, [BehaviorTree.ROS2](/projects/behaviortree-ros2).
- **[27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller)** — a Nav2 controller plugin for omnidirectional chassis that follows paths with PID pursuit, braking with obstacle distance and slowing in corners by lateral acceleration, adapted to the Odin1 sensor setup.
- **[26UL_pb2025_sentry_behavior](https://github.com/unnc-aim/26UL_pb2025_sentry_behavior)** — the 2026-season sentry behaviour tree, based on PolarBear's, with a `referee_topic_translator.py` that bridges AIM's own [26UL_dji_referee_protocol](/projects/26ul-dji-referee-protocol) package.

## Maintainers

- [Zixuan Kong (孔子瑄, LingDuColchicine)](https://github.com/LingDuColchicine) — lead author of 27UL_Sentry_behavior (15 commits, including the competition phase loop).
- [AnthonyBvvd](https://github.com/AnthonyBvvd) — 9 commits on 27UL_Sentry_behavior ("follow continuous spinning routes", "multi-pose readiness", "refresh combat velocity at 20 Hz"), 7 on the 2026 PolarBear-based tree and 4 on its navigation stack.
- [SHENJLYL](https://github.com/SHENJLYL) — the AIM-side tuning of the pursuit plugin for Odin (obstacle-distance braking and to-goal deceleration, 2 commits) and the Odin1 SLAM integration on the sentry.
- [Robert He (hnrobert)](https://github.com/hnrobert) — 3 commits on 27UL_Sentry_behavior, 2 on the 2026 tree and 1 on the BehaviorTree.ROS2 copy.
- [Xiaoyan Gong (Calc1te)](https://github.com/Calc1te) — 5 commits on the BehaviorTree.ROS2 copy and 2 on 27UL_Sentry_behavior.

Figures are the public contributor counts on each repository's default branch.

## Ownership

Navigation group leads: behaviour decisions, SLAM and planning are the Navigation group's remit in the rookie-course README, and the behaviour tree's lead author is a Navigation-group member. Contributors also include Algorithm-group members (AnthonyBvvd, Xiaoyan Gong) and the author of universal_controller (Robert He).

## Status

Ongoing (27UL_Sentry_behavior created 26 September 2026, last push 27 October 2026; the pursuit plugin last pushed 20 December 2026).

## Upstream and licence

The behaviour trees build on [BehaviorTree.CPP](https://github.com/BehaviorTree/BehaviorTree.CPP) (Davide Faconti) through the team-maintained BehaviorTree.ROS2 copy (Apache-2.0, code partly inspired by Nav2). `27UL_Sentry_pb_omni_pid_pursuit_controller` is AIM's copy of SMBU-PolarBear-Robotics-Team's `pb_omni_pid_pursuit_controller` (Apache-2.0; upstream author LihanChen2004), and `26UL_pb2025_sentry_behavior` is based on the PolarBear `pb2025_sentry_behavior` (Apache-2.0). The AIM-authored 27UL_Sentry_behavior declares no licence.

Repository: [unnc-aim/27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior)
