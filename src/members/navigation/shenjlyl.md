---
name: SHENJLYL
role: Odin1 SLAM and Nav2 integration on the sentry (2026)
title: Odin1 SLAM and Nav2 integration on the sentry (2026)
interests:
  - Odin1
  - Nav2
  - SLAM
category: navigation
order: 2
---

SHENJLYL (GitHub [SHENJLYL](https://github.com/SHENJLYL), display name 葚夕岩) adapted the Odin1 lidar / visual SLAM unit to the 27UL sentry in [27UL_Sentry_odin1_sentry_integration](https://github.com/unnc-aim/27UL_Sentry_odin1_sentry_integration): on top of the vendor's `odin_ros_driver` (upstream [manifoldsdk/odin_ros_driver](https://github.com/manifoldsdk/odin_ros_driver), whose authors are not AIM members) SHENJLYL wrote the AIM-side commits — the `odin_sentry_bringup` and `odin_3d_test` packages for point-cloud filtering, odometry and TF adaptation, native mapping, global relocalisation and the hand-over to Nav2, the competition navigation configuration and the point-cloud processing — and consolidated the packages into that repository. SHENJLYL also tuned the Nav2 PID pursuit plugin for the omnidirectional chassis under that sensor setup (braking by obstacle distance, deceleration to the goal) in [27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller), the team's copy of PolarBear's plugin. In the 2026–27 rookie curriculum SHENJLYL wrote the Navigation group's Nav2 Lesson 0 with an offline 3D playground. These packages are described on the [27UL_Sentry_odin1_sentry_integration](/projects/27ul-sentry-odin1-sentry-integration) and [Sentry decision layer](/projects/sentry-decision-layer) pages.

The display name reads like a handle and no real name is published, so the handle is kept.

Sources: [unnc-aim/27UL_Sentry_odin1_sentry_integration](https://github.com/unnc-aim/27UL_Sentry_odin1_sentry_integration), [unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller), [SHENJLYL on GitHub](https://github.com/SHENJLYL)
