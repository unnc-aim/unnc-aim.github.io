---
title: "Control track & final assessment 2026–27"
description: "The Control group's rookie track — from SOEM and EtherCAT basics to swerve kinematics, RC protocols, gimbal and launcher control — and its public final assessment: add a four-swerve omnidirectional chassis controller with spin mode and a five-channel remote hub with fail-safe."
status: ongoing
year: 2026
funded: false
tags:
  - courses
  - EtherCAT
  - ROS 2
  - control
repo: https://github.com/unnc-aim/aim-2627-control-final-assessment
creditType: original
owner: control
maintainers:
  - Robert He
  - HappyDog
---

## What it does

In 2026–27 the former "electronic control" group became the Control group (控制组), and both its curriculum and its final assessment are public.

**The track** — [`Computing/Control`](https://github.com/unnc-aim/aim-2627-rookie-courses/tree/main/Computing/Control) in the rookie-course repository:

- Runs from SOEM and EtherCAT basics through speed and position loops and swerve kinematics to remote-controller protocols, gimbal control (Stewart and two-axis) and friction-wheel launchers.
- A learning map that also lists circuit fundamentals, PCB design and sensors; STM32 / ARM Cortex with FreeRTOS or RT-Thread and serial, network and bus communication; DC and servo motors with PID, modern and adaptive control; and RoboMaster specifics — wheeled chassis kinematics and power allocation, two-axis gimbals and attitude control, friction wheels and ammunition feed — then power management, fault diagnosis and performance tuning.
- A recommended study order: communication protocols (the SOEM library and EtherCAT principles), motor control and swerve chassis (speed / position PID, steering-module kinematics, forward and inverse chassis kinematics), hardware architecture (referee system and electronics wiring), then RoboMaster topics — RC protocols, gimbal control (Stewart and ordinary two-axis, one week), launcher and friction wheels (one week).
- Goals: applying an industrial communication protocol, motor and chassis control, hardware integration, system debugging — and, in the README's words, patience and perseverance. The assessment project is a complete RoboMaster control system (chassis, gimbal, launcher).
- Typical repositories it points to: [suction_control](https://github.com/unnc-aim/suction_control), [26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller) and [universal_controller](/projects/universal-controller).

**The final assessment** — [`aim-2627-control-final-assessment`](https://github.com/unnc-aim/aim-2627-control-final-assessment) (published 24 December 2026, for the winter break): rookies fork a template workspace, keep their repository private and add the assessor as a collaborator. The template is a working ROS 2 workspace on the [EcatV2 master](/projects/ethercat-foundation):

- `EcatV2_Master` publishes the S.BUS receiver (`/sbus_rc`) and motor feedback; a hub controller turns the FlySky Noble NB4+ S.BUS into `/chassis_command` at 500 Hz (deadband; e-stop on channel 5 above 1200, receiver loss, frame loss, fail-safe or a 300 ms timeout); a differential chassis controller from the team's second-generation controller library drives two DD motors; a YAML file configures the EtherCAT slaves and tasks.
- The task: add a rectangular four-swerve-module omnidirectional chassis controller — steering-angle and wheel-speed inverse kinematics with separate wheelbase and track, nearest-angle optimisation, synchronous limiting, omnidirectional motion and in-place spin, with timeout and e-stop raising `enable=0` — and a five-channel remote-controller hub (channels 1–4 to x / y / spin, channel 5 as a three-position switch: e-stop, normal or spin mode) with full fail-safe.

## Maintainers

- [Robert He (hnrobert)](https://github.com/hnrobert) — author of the Control track (`Computing/Control/README.md`, 27–28 September 2026) and lead maintainer of the rookie-course repository.
- [HappyDog (HappyDog060713)](https://github.com/HappyDog060713) — sole author of the assessment repository (the template workspace `cw_robot_ws`, also published under `Computing/Control/cw_robot_ws` in the course repository) and the assessor rookies send their repository link to.

## Ownership

Control group: the track is one of the four group tracks of the 2026–27 curriculum and the assessment is the Control group's own.

## Status

Ongoing (2026–27 academic year; assessment template published 24 December 2026).

## Licence

GitHub detects no licence file in either repository, and none is claimed.

Repositories: [unnc-aim/aim-2627-rookie-courses/Computing/Control](https://github.com/unnc-aim/aim-2627-rookie-courses/tree/main/Computing/Control) and [unnc-aim/aim-2627-control-final-assessment](https://github.com/unnc-aim/aim-2627-control-final-assessment)
