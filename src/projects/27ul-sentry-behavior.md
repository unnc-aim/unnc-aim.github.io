---
title: "27UL_Sentry_behavior"
description: "AIM's own behaviour tree for the 27UL sentry: BehaviorTree.CPP plugins, a competition phase loop over combat, retreat and recovery, continuous spinning routes and recorded trial scripts. Led by Zixuan Kong with AnthonyBvvd, Robert He and Xiaoyan Gong."
status: ongoing
year: 2026
funded: false
tags:
  - C++
  - ROS 2
  - Nav2
  - behaviour tree
repo: https://github.com/unnc-aim/27UL_Sentry_behavior
creditType: original
credit: "Launch files build on SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav and the Nav2 behaviour-tree framework; the tree runs on the team's BehaviorTree.ROS2 copy of BehaviorTree.CPP."
creditUrl: https://github.com/SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav
owner: navigation
maintainers:
  - Zixuan Kong
  - AnthonyBvvd
  - Robert He
  - Xiaoyan Gong
---

## What it does

- The team's own behaviour-tree package for the 27UL sentry: BehaviorTree.CPP plugins — action, condition, control and decorator nodes — driven by Nav2 and the referee system.
- A competition phase loop covering combat, retreat and recovery, continuous spinning routes and multi-pose readiness.
- Nav2 and behaviour-tree launch files (`pb2025_sentry_behavior_launch_new.py`) and recorded trial scripts (`run_competition_trial_recorded.sh`) that replay a competition with a simulated referee; the README is a test-log runbook for them.
- It sits beside the pursuit plugin and the 2026-season tree described on the [Sentry decision layer](/projects/sentry-decision-layer) page.

## Maintainers

Public commit history: [Zixuan Kong (LingDuColchicine)](https://github.com/LingDuColchicine) 15 commits (lead author, competition phase loop), [AnthonyBvvd](https://github.com/AnthonyBvvd) 9 ("follow continuous spinning routes", "multi-pose readiness", "refresh combat velocity at 20 Hz"), [Robert He (hnrobert)](https://github.com/hnrobert) 3, [Xiaoyan Gong (Calc1te)](https://github.com/Calc1te) 2.

## Ownership

Navigation group (behaviour decisions are the Navigation group's remit in the rookie-course README); the lead author is a Navigation-group member.

## Status

Ongoing (created 26 September 2026, last push 27 October 2026). The README is a test-log runbook rather than a feature description.

## Upstream and licence

The launch files build on [SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav](https://github.com/SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav) (Apache-2.0) and the Nav2 behaviour-tree framework; the tree itself runs on the team's [BehaviorTree.ROS2](/projects/behaviortree-ros2) copy of [BehaviorTree.CPP](https://github.com/BehaviorTree/BehaviorTree.CPP). GitHub detects no licence file in this repository itself.

Repository: [unnc-aim/27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior)
