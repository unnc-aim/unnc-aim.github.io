---
title: "哨兵决策层"
description: "哨兵的决策与路径跟踪层，全部公开：AIM 自研的覆盖战斗 / 撤退 / 恢复阶段的行为树、支撑它运行的战队 BehaviorTree.ROS2 分支、适配全向底盘与 Odin1 传感器的 Nav2 跟踪插件，以及接入 AIM 裁判系统包的 PolarBear 行为树。"
maintainers:
  - 孔子瑄（Zixuan Kong）
  - AnthonyBvvd
  - SHENJLYL
  - Robert He（何思源）
---

## 功能

在底层控制器之外，是哨兵的决策层：

- **[27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior)**——战队自研的 27UL 哨兵行为树包：BehaviorTree.CPP 插件（动作、条件、控制与装饰节点）、覆盖战斗 / 撤退 / 恢复的比赛阶段循环、连续自旋路线、多姿态就位，以及带录制的测试脚本。Nav2 与裁判系统为行为树提供输入。
- **[BehaviorTree.ROS2](https://github.com/unnc-aim/BehaviorTree.ROS2)**（战队副本）——BehaviorTree.CPP 4.6+ 在 ROS 2 Humble 及以上版本的集成，行为树运行于其上；见其单独页面 [BehaviorTree.ROS2](/projects/behaviortree-ros2)。
- **[27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller)**——面向全向底盘的 Nav2 控制器插件，以 PID 跟踪路径，按障碍物距离制动、按侧向加速度在弯道减速，并适配 Odin1 传感器方案。
- **[26UL_pb2025_sentry_behavior](https://github.com/unnc-aim/26UL_pb2025_sentry_behavior)**——2026 赛季的哨兵行为树，基于 PolarBear 的版本，`referee_topic_translator.py` 把它接到 AIM 自研的 [26UL_dji_referee_protocol](/projects/26ul-dji-referee-protocol) 包。

## 维护人员

- [Zixuan Kong（孔子瑄，LingDuColchicine）](https://github.com/LingDuColchicine)——27UL_Sentry_behavior 的主要作者（15 次提交，含比赛阶段循环）。
- [AnthonyBvvd](https://github.com/AnthonyBvvd)——27UL_Sentry_behavior 9 次提交（"follow continuous spinning routes"、"multi-pose readiness"、"refresh combat velocity at 20 Hz"），2026 赛季 PolarBear 版行为树 7 次，其导航栈 4 次。
- [SHENJLYL](https://github.com/SHENJLYL)——跟踪插件面向 Odin 的 AIM 侧调优（障碍物距离制动与到点减速，2 次提交），以及哨兵上的 Odin1 SLAM 集成。
- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——27UL_Sentry_behavior 3 次提交，2026 赛季行为树 2 次，BehaviorTree.ROS2 副本 1 次。
- [Xiaoyan Gong（Calc1te）](https://github.com/Calc1te)——BehaviorTree.ROS2 副本 5 次提交，27UL_Sentry_behavior 2 次。

以上数字为各仓库默认分支上的公开贡献者统计。

## 所属

导航组主导：行为决策、SLAM 与规划在新生课程 README 中属于导航组的职责，行为树的主要作者也是导航组成员。贡献者还包括算法组成员（AnthonyBvvd、Xiaoyan Gong）与 universal_controller 的作者（Robert He）。

## 状态

进行中（27UL_Sentry_behavior 创建于 2026 年 9 月 26 日，最近推送于 10 月 27 日；跟踪插件最近推送于 12 月 20 日）。

## 上游与许可证

行为树构建于 [BehaviorTree.CPP](https://github.com/BehaviorTree/BehaviorTree.CPP)（Davide Faconti）之上，经战队维护的 BehaviorTree.ROS2 副本接入（Apache-2.0，部分代码参考 Nav2）。`27UL_Sentry_pb_omni_pid_pursuit_controller` 是 AIM 对 SMBU-PolarBear-Robotics-Team `pb_omni_pid_pursuit_controller` 的副本（Apache-2.0；上游作者 LihanChen2004），`26UL_pb2025_sentry_behavior` 基于 PolarBear 的 `pb2025_sentry_behavior`（Apache-2.0）。AIM 自研的 27UL_Sentry_behavior 未声明许可证。

仓库：[unnc-aim/27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior)
