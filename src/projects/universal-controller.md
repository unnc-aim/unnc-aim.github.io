---
title: "universal_controller"
description: "First-generation open-source robot controller for RoboMaster infantry and sentry robots: remote interpreters, a Hub that arbitrates between remote control, auto-aim, navigation and the referee system, and chassis, gimbal and fire controllers in a 1000 Hz loop. Principal author: Robert He."
status: maintained
year: 2026
funded: false
tags:
  - C++
  - ROS 2
  - EtherCAT
  - control
repo: https://github.com/unnc-aim/universal_controller
creditType: original
owner: control
maintainers:
  - Robert He
  - lv_xin
  - Xiaoyan Gong
home: true
order: 4
---

## What it does

- The team's first-generation, open-source robot-level controller for RoboMaster infantry and sentry robots (launch argument `robot_type: infantry` or `sentry`). It is the first version of the architecture described on the [Controller stack](/projects/controller-stack) page.
- Two interpreter nodes, `VTMInterpreter` and `NDJInterpreter`, turn the VT13 and DJI remote receivers into one `UnifiedInput` message at 100 Hz, with switch detents, long and short presses, wheels and triggers all mapped in YAML.
- A `Hub` fuses the remote controllers by priority (with zero-value pass-through on the analog sticks), subscribes to the auto-aim command on `/sp_vision/autoaim_command`, Nav2's `/cmd_vel` and the referee-system constraints and game status, arbitrates `EMERGENCY_STOP` / `NAVIGATION` / `AUTOAIM` / `MANUAL` independently per subsystem, and dispatches to three controllers.
- `ChassisController`: four-wheel swerve kinematics, the gimbal-to-chassis frame transform, spin-rate suppression, DJI or LK motors. `GimbalController`: DJI pitch and LK yaw, IMU feedback, cascade PID with feed-forward. `FireController`: friction wheels and trigger, an `IDLE → LOADING → READY` state machine, referee constraints, single or burst fire.
- The main loop runs at 1000 Hz; every gain, encoder zero, topic and priority lives in one `controller_params.yaml`. Motors and sensors are reached only through EtherCAT topics, so the same code runs on any robot whose bus is described by the [EcatV2 master](/projects/ethercat-foundation).

## Maintainers

Public commit history (66 commits on `main`, 22 March to 3 April 2026):

- [Robert He (hnrobert)](https://github.com/hnrobert) — principal author, 48 commits.
- [lv_xin (Yuxin Yang, lvxin1024)](https://github.com/lvxin1024) — 8 commits.
- [Xiaoyan Gong (Calc1te)](https://github.com/Calc1te) — 7 commits.
- [Jiabao Cao (oxoxox-oxox)](https://github.com/oxoxox-oxox) — 2 commits; [AnthonyBvvd](https://github.com/AnthonyBvvd) — 1 commit.

Branches carry season work, among them `27UL_Sentry` (last commit 26 September 2026: navigation gimbal following and the auto-aim switch), `infantry`, `feature/chassis-power-limit`, `feat/rmsim-navigation-follow` and `test/odin-nav`.

## Ownership

Control group: the rookie-course README lists universal_controller ("通用控制器接口架构（第一版）") among the Control group's typical repositories.

## Status

Maintained as the first-generation controller (3 stars; last push 20 December 2026). A second generation turns the chassis controllers into reusable modules; it is described on the [Controller stack](/projects/controller-stack) page.

## Licence

GitHub detects no licence file in this repository, and none is claimed.

Repository: [unnc-aim/universal_controller](https://github.com/unnc-aim/universal_controller)
