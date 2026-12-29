---
title: "27UL_Sentry_odin1_sentry_integration"
description: "在哨兵上接入 Odin 激光 / 视觉 SLAM 单元的三个 ROS 2 包：供应商的 SDK 驱动、点云滤波、里程计与 TF 适配、原生建图、全局定位与 Nav2。"
credit: "基于 manifoldsdk/odin_ros_driver（Odin SDK 驱动，Apache-2.0）；AIM 侧的提交补充哨兵 bring-up 与导航集成。"
maintainers:
  - SHENJLYL
  - Xiaoyan Gong
---

## 功能

- 三个 ROS 2 包在哨兵机器人上接入 Odin 激光 / 视觉 SLAM 单元，并保留原包名与节点接口：`odin_ros_driver`（Odin SDK 驱动：图像、点云、里程计与原生地图服务）、`odin_sentry_bringup`（点云滤波、去畸变、里程计与 TF 适配）与 `odin_3d_test`（原生建图、全局定位、导航地形与向 Nav2 的衔接）。
- 运行哨兵 SLAM 建图、导航与重定位的 launch 文件与使用说明，见仓库 README 与 `USAGE.md`。

## 维护人员

仓库的大部分历史来自供应商的驱动。公开的贡献者列表为 mt-lifan（11 次提交）、oliveiratang（5 次）与 manifoldsdk（2 次）——即上游 `odin_ros_driver` 的作者——以及 AIM 侧将该单元适配到哨兵上的提交：[SHENJLYL](https://github.com/SHENJLYL)（6 次）与 [Xiaoyan Gong（Calc1te）](https://github.com/Calc1te)（1 次）。上游作者不是 AIM 成员，本站也不将其计为 AIM 成员。

以上数字为默认分支上的公开贡献者统计。

## 所属

导航组：SLAM、定位与规划在 2026–27 新生课程 README 中属于导航组的职责，AIM 侧的工作出自导航组 Nav2 课程的作者（见[哨兵决策层](/projects/sentry-decision-layer)页面）。

## 状态

进行中（创建于 2026 年 10 月 19 日，最近推送于 10 月 27 日）。

## 上游与许可证

驱动 `odin_ros_driver` 来自 [manifoldsdk/odin_ros_driver](https://github.com/manifoldsdk/odin_ros_driver)（"The ros driver for the Odin product"，Apache-2.0），封装供应商的 Odin SDK；仓库的 `MIGRATION.md` 注明了上游，并说明驱动的原许可证与来源文件随目录保留。GitHub 通过该根目录 `LICENSE` 文件在本仓库中检测到 Apache-2.0。

仓库：[unnc-aim/27UL_Sentry_odin1_sentry_integration](https://github.com/unnc-aim/27UL_Sentry_odin1_sentry_integration)
