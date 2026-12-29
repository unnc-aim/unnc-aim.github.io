---
name: SHENJLYL
role: 哨兵 Odin1 SLAM 与 Nav2 集成（2026）
title: 哨兵 Odin1 SLAM 与 Nav2 集成（2026）
interests:
  - Odin1
  - Nav2
  - SLAM
---

SHENJLYL（GitHub [SHENJLYL](https://github.com/SHENJLYL)，显示名"葚夕岩"）在 [27UL_Sentry_odin1_sentry_integration](https://github.com/unnc-aim/27UL_Sentry_odin1_sentry_integration) 中把 Odin1 激光 / 视觉 SLAM 单元适配到 27UL 哨兵上：在供应商的 `odin_ros_driver`（上游 [manifoldsdk/odin_ros_driver](https://github.com/manifoldsdk/odin_ros_driver)，其作者不是 AIM 成员）之上，SHENJLYL 完成了 AIM 侧的提交——用于点云滤波、里程计与 TF 适配、原生建图、全局重定位及向 Nav2 衔接的 `odin_sentry_bringup` 与 `odin_3d_test` 包、比赛导航配置与点云处理——并把这些功能包整合进该仓库。SHENJLYL 还在 [27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller)（战队持有的 PolarBear 插件副本）中，针对该传感器方案调优了全向底盘的 Nav2 PID 跟踪插件（按障碍物距离制动、到点减速）。在 2026–27 新生课程中，编写了导航组的 Nav2 第 0 讲与离线 3D Playground。这些功能包的介绍见 [27UL_Sentry_odin1_sentry_integration](/projects/27ul-sentry-odin1-sentry-integration)与[哨兵决策层](/projects/sentry-decision-layer)页面。

显示名读起来更像网名，且未公开真实姓名，因此保留该账号名。

来源：[unnc-aim/27UL_Sentry_odin1_sentry_integration](https://github.com/unnc-aim/27UL_Sentry_odin1_sentry_integration)、[unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller)、[GitHub 上的 SHENJLYL](https://github.com/SHENJLYL)
