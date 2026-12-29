---
title: "BehaviorTree.ROS2"
description: "面向 ROS 2 的行为树节点与工具（BT.CPP 4.6+，ROS 2 Humble 及以上）——战队维护的 BehaviorTree.CPP ROS 2 集成副本，哨兵行为树运行于其上。"
credit: "BehaviorTree.CPP 的 ROS 2 集成，由 UNNC AIM 维护；上游代码参考 Nav2，保留原许可证与版权。"
maintainers:
  - Xiaoyan Gong
  - Robert He（何思源）
---

## 功能

- 面向 ROS 2 的行为树节点与工具，支持 BehaviorTree.CPP 4.6 及以上、ROS 2 Humble 及以上。
- 战队哨兵决策层所使用的行为树集成，见[哨兵决策层](/projects/sentry-decision-layer)。

## 维护人员

这是战队维护的副本，而非 AIM 自研代码：其大部分历史来自上游。AIM 侧的提交来自 [Xiaoyan Gong（Calc1te）](https://github.com/Calc1te)（5 次）与 [Robert He（何思源，hnrobert）](https://github.com/hnrobert)（1 次）；仓库描述为 "ROS 2 integration for BehaviorTree.CPP maintained by UNNC AIM"。

## 所属

导航组——依赖它的哨兵行为树是导航组的项目。

## 状态

由 UNNC AIM 维护（副本创建于 2026 年 10 月 3 日，最近推送于 10 月 21 日）。

## 上游与许可证

本仓库是 [BehaviorTree.CPP](https://github.com/BehaviorTree/BehaviorTree.CPP) 的 ROS 2 集成的引入副本（vendored），并非 GitHub Fork。其 README 说明大量代码参考或复制自 Nav2，并保留原许可证与版权；GitHub 在本副本中检测到 Apache-2.0，而 BehaviorTree.CPP 本身采用 MIT 许可证。

仓库：[unnc-aim/BehaviorTree.ROS2](https://github.com/unnc-aim/BehaviorTree.ROS2)
