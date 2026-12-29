---
title: "RoboCon 2026 R1 机器人 workspace"
description: "RoboCon 2026 R1 机器人的 workspace：公开功能包涵盖机器人控制器与机械臂控制器，其余子模块暂未公开。"
maintainers:
  - Robert He（何思源）
  - lv_xin（杨聿新）
  - 周立杰（Lijie Zhou）
---

## 内容

- RoboCon 2026 R1 机器人的 colcon workspace：Makefile（引入 [ROS2 Systemd Manager](https://github.com/hnrobert/ros2-systemd-manager) 生成的目标 `ros2-systemd-manager.mk`）、把工作空间节点注册为 systemd 服务的 `ros2_services.yaml` 清单，以及 `src/` 子模块。
- 公开功能包：[26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller)（机器人控制器）与 [26RC_R1_arm_controller](https://github.com/unnc-aim/26RC_R1_arm_controller)（机械臂控制器），均以 C++ 编写。各功能包的介绍见 [Robocon 2026 控制器](/projects/robocon-2026-controllers)页面。

## 维护人员

公开提交历史：[Robert He（何思源，hnrobert）](https://github.com/hnrobert) 7 次提交，[lv_xin（杨聿新，lvxin1024）](https://github.com/lvxin1024) 2 次，[Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie) 1 次。

## 所属

控制组：新生课程 README 把 R1 控制器列为控制组的典型仓库。

## 状态

已完成（RoboCon 2026；最近推送于 2026 年 9 月 15 日）。其余子模块暂未公开；workspace 仓库本身没有 README。

## 许可证

GitHub 未在该仓库中检测到许可证文件。

仓库：[unnc-aim/26RC_R1_ws](https://github.com/unnc-aim/26RC_R1_ws)
