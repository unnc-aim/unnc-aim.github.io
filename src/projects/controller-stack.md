---
title: "Controller stack"
description: "How AIM's controllers fit together: a two-layer EtherCAT stack of the team's own making underneath, a family of universal controllers on top, and the public repositories that implement each layer — with their maintainers."
status: ongoing
year: 2026
funded: false
tags:
  - control
  - EtherCAT
  - ROS 2
  - architecture
creditType: original
owner: control
maintainers:
  - Hang XU
  - Robert He
  - HappyDog
  - HUINAN0213
  - lv_xin
---

## The stack

AIM's controllers sit on a two-layer EtherCAT stack of the team's own making. At the bottom, EcatV2 Master — open-sourced under the AIMEtherCAT organisation — wraps SOEM into a ROS 2 node: the slave topology, data lengths and task mapping live in YAML, motor, IMU and receiver drivers are modular tasks, and the loop is tuned for a real-time kernel with CPU isolation (published round-trip test: mean 0.241 ms). Custom STM32H750 / H723 + AX58100 slave boards speak the same protocol and drive DJI, LK and DM motors over CAN, DBUS / S.BUS receivers, DSHOT and PWM.

On top of that bus the robot software is a family of "universal controllers": a Hub that arbitrates between remote controllers, auto-aim, navigation and the referee system, and Chassis, Gimbal and Fire controllers that share one `BaseController` interface. The first-generation universal_controller runs a 1000 Hz loop for infantry and sentry robots; the second generation turns chassis controllers into reusable modules — differential drive today, four-wheel independent steering next — so RoboMaster and Robocon robots share one code base. A 2026–27 rookie finishes the control track by building exactly that: an omnidirectional four-swerve chassis with spin mode, driven from a five-channel S.BUS receiver with fail-safe, on top of the EtherCAT master.

## Layers and repositories

| Layer | Public repository | What it does | Maintainers |
| --- | --- | --- | --- |
| EtherCAT master | [EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master) — [page](/projects/ethercat-foundation) | SOEM wrapped in a ROS 2 node, YAML-configured slaves and tasks, real-time tuning, safe reconnect; LGPL-2.1 | Hang XU (XBigRiceH), with HappyDog, Robert He and Lijie Zhou |
| EtherCAT slaves | [EcatV2_AX58100_H750_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H750_Universal), [EcatV2_AX58100_H723_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H723_Universal) | STM32H750 / H723 + AX58100 slave boards: SOES, FreeRTOS, dynamically loaded tasks, DJI / LK / DM motors, receivers, DSHOT, PWM | Hang XU (XBigRiceH) |
| Robot controller (v1) | [universal_controller](https://github.com/unnc-aim/universal_controller) — [page](/projects/universal-controller) | Interpreters → Hub → Chassis / Gimbal / Fire controllers, 1000 Hz, infantry and sentry | Robert He, with lv_xin and Xiaoyan Gong |
| Volleyball robot | [26RC_Volleyball_ws](https://github.com/unnc-aim/26RC_Volleyball_ws) — [page](/projects/26rc-volleyball-ws) | VolleyballHub at 1000 Hz: S.BUS, omni chassis, Stewart-platform IK, strike and push state machines, fail-safes | HappyDog, with Robert He |
| Robocon 2026 R1 / R2 | [26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller), [26RC_R1_arm_controller](https://github.com/unnc-aim/26RC_R1_arm_controller), [26RC_R2_arm_controller](https://github.com/unnc-aim/26RC_R2_arm_controller), [suction_control](https://github.com/unnc-aim/suction_control) — [page](/projects/robocon-2026-controllers) | R1 main controller, R1 / R2 arm controllers over EtherCAT, suction mechanism | HUINAN0213, lv_xin, Robert He, Lijie Zhou |
| Sentry decision | [27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior), [BehaviorTree.ROS2](https://github.com/unnc-aim/BehaviorTree.ROS2), [27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller) — [page](/projects/sentry-decision-layer) | Behaviour tree for combat, retreat and recovery on the team's BehaviorTree.ROS2 copy; PID pursuit Nav2 plugin for omni chassis | Zixuan Kong, AnthonyBvvd, SHENJLYL |
| Training | [Computing/Control](https://github.com/unnc-aim/aim-2627-rookie-courses/tree/main/Computing/Control), [aim-2627-control-final-assessment](https://github.com/unnc-aim/aim-2627-control-final-assessment) — [page](/projects/control-track-2026-27) | The control track and the final assessment that builds a four-swerve chassis controller on the stack | Robert He (curriculum), HappyDog (assessment) |

Alongside these public repositories the team keeps some season controllers private; they are not listed here.

## Ownership

Control group: the Control track's sub-tracks are AIMEtherCat and STM32, and the controller framework and EtherCAT basics are part of its curriculum. Individual repositories carry cross-group contributions — the Robocon arm controllers and the sentry decision tree come from Algorithm and Navigation group members — as noted on each page.

## Status

Ongoing (2026–27). The EtherCAT master dates from July 2025; the first-generation controller from March 2026.

## Licence

Licences differ per repository and are stated on each page: the EtherCAT master and slave boards are LGPL-2.1, the unnc-aim controller repositories declare none.

Repositories: [github.com/AIMEtherCAT](https://github.com/AIMEtherCAT) and [github.com/unnc-aim](https://github.com/unnc-aim)
