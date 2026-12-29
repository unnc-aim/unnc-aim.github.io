---
title: "27UL_Sentry_behavior"
description: "AIM 自研的 27UL 哨兵行为树：BehaviorTree.CPP 插件、覆盖战斗 / 撤退 / 恢复的比赛阶段循环、连续自旋路线与带录制的测试脚本。由 Zixuan Kong 主导，AnthonyBvvd、Robert He、Xiaoyan Gong 参与。"
credit: "启动文件基于 SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav 与 Nav2 行为树框架；行为树运行在战队维护的 BehaviorTree.ROS2 副本上。"
maintainers:
  - 孔子瑄（Zixuan Kong）
  - AnthonyBvvd
  - Robert He（何思源）
  - Xiaoyan Gong
---

## 功能

- 战队自研的 27UL 哨兵行为树包：BehaviorTree.CPP 插件（动作、条件、控制与装饰节点），由 Nav2 与裁判系统驱动。
- 覆盖战斗 / 撤退 / 恢复的比赛阶段循环、连续自旋路线与多姿态就位。
- Nav2 与行为树启动文件（`pb2025_sentry_behavior_launch_new.py`），以及用模拟裁判系统回放比赛的录制测试脚本（`run_competition_trial_recorded.sh`）；README 是这些脚本的测试记录手册。
- 与跟踪插件、2026 赛季行为树的关系见[哨兵决策层](/projects/sentry-decision-layer)页面。

## 维护人员

公开提交历史：[Zixuan Kong（LingDuColchicine）](https://github.com/LingDuColchicine) 15 次（主要作者，比赛阶段循环），[AnthonyBvvd](https://github.com/AnthonyBvvd) 9 次（"follow continuous spinning routes"、"multi-pose readiness"、"refresh combat velocity at 20 Hz"），[Robert He（何思源，hnrobert）](https://github.com/hnrobert) 3 次，[Xiaoyan Gong（Calc1te）](https://github.com/Calc1te) 2 次。

## 所属

导航组（行为决策在新生课程 README 中属于导航组的职责）；主要作者为导航组成员。

## 状态

进行中（创建于 2026 年 9 月 26 日，最近推送于 10 月 27 日）。README 是一份测试记录手册，而非功能说明。

## 上游与许可证

启动文件基于 [SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav](https://github.com/SMBU-PolarBear-Robotics-Team/pb2025_sentry_nav)（Apache-2.0）与 Nav2 行为树框架；行为树本身运行在战队维护的 [BehaviorTree.ROS2](/projects/behaviortree-ros2) 副本（[BehaviorTree.CPP](https://github.com/BehaviorTree/BehaviorTree.CPP)）之上。GitHub 未在本仓库中检测到许可证文件。

仓库：[unnc-aim/27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior)
