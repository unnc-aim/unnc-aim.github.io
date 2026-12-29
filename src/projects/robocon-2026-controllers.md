---
title: "Robocon 2026 controllers (R1 / R2)"
description: "The public ROS 2 controller packages of AIM's two Robocon 2026 robots: the R1 main controller, the R1 and R2 arm controllers over EtherCAT, the suction-mechanism controller, a ToF receiver and the R2 MoveIt configuration."
status: completed
year: 2026
funded: false
tags:
  - C++
  - ROS 2
  - EtherCAT
  - RoboCon
repo: https://github.com/unnc-aim/26RC_R1_controller
creditType: original
owner: control
maintainers:
  - HUINAN0213
  - lv_xin
  - Robert He
  - Lijie Zhou
---

## What it does

For Robocon 2026 the team built two robots, R1 and R2, and published their controller packages. The packages follow the team's naming rule — `26RC` means 2026 Robocon — and are composed into per-robot workspaces as git submodules with the competition prefix stripped (`26RC_R1_arm_controller` becomes `src/arm_controller`).

| Package | Role | Maintainers (commits) |
| --- | --- | --- |
| [26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller) | R1 main controller, "26RC R1 机器人主控制器" (C++ / ROS 2: config, include, launch, src) | [HUINAN0213](https://github.com/HUINAN0213) (3), [lv_xin](https://github.com/lvxin1024) (1) |
| [26RC_R1_arm_controller](https://github.com/unnc-aim/26RC_R1_arm_controller) | R1 manipulator controller over EtherCAT | lv_xin (3), [Lijie Zhou](https://github.com/Gentle-Lijie) (2) |
| [26RC_R2_arm_controller](https://github.com/unnc-aim/26RC_R2_arm_controller) | R2 manipulator controller over EtherCAT | lv_xin (14, sole author) |
| [suction_control](https://github.com/unnc-aim/suction_control) | Suction-mechanism controller, "吸盘机构控制"; ROS 2 with a `srv/` interface | [Robert He](https://github.com/hnrobert) (8), lv_xin (3), HUINAN0213 (1) |
| [26RC_R2_tof_receiver](https://github.com/unnc-aim/26RC_R2_tof_receiver) | Time-of-flight receiver, version 1: an ESP32 reads four VL53L0X ToF sensors through a TCA9548A I²C multiplexer and forwards the distances as ROS 2 messages (`tof_receiver/TOF`) over serial — the only package here with a README | Lijie Zhou (3), HUINAN0213 (1), lv_xin (1) |
| [26RC_R2_moveit_config](https://github.com/unnc-aim/26RC_R2_moveit_config) | MoveIt 2 configuration for R2 | lv_xin |
| [26RC_R1_ws](https://github.com/unnc-aim/26RC_R1_ws) | R1 colcon workspace mounting the packages as submodules | Robert He (7), lv_xin (2), Lijie Zhou (1) |

The volleyball robot, the third Robocon 2026 platform, has its own page: [26RC_Volleyball_ws](/projects/26rc-volleyball-ws).

## Maintainers

- [HUINAN0213](https://github.com/HUINAN0213) — R1 main controller (top author), with one commit each on suction_control and the ToF receiver.
- [lv_xin (Yuxin Yang, lvxin1024)](https://github.com/lvxin1024) — both arm controllers (sole author of the R2 arm controller), the R2 MoveIt configuration, and work on the R1 main controller and suction_control.
- [Robert He (hnrobert)](https://github.com/hnrobert) — the suction-mechanism controller and the R1 workspace.
- [Lijie Zhou (周立杰, Gentle-Lijie)](https://github.com/Gentle-Lijie) — the R1 arm controller and the ToF receiver.

Figures are the public contributor counts on each repository's default branch. Apart from the ToF receiver, whose README documents its wiring and serial protocol, none of the controller packages has a README; their roles come from the rookie-course README and the repository contents.

## Ownership

Control group: the rookie-course README lists `26RC_R1_controller` and `suction_control` among the Control group's typical repositories. The arm-controller work comes from members of the Algorithm group, so the packages are a Control-led, cross-group effort.

## Status

Completed (Robocon 2026). The packages were created between June and July 2026; the R1 workspace was last pushed on 15 September 2026. Some Robocon 2026 packages stay private and are not listed.

## Licence

GitHub detects no licence file in any of these repositories, and none is claimed.

Repository: [unnc-aim/26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller)
