---
title: "AIMEtherCAT — the EtherCAT foundation"
description: "The team's own two-sided EtherCAT stack, open-sourced under the AIMEtherCAT organisation: EcatV2_Master wraps SOEM into a ROS 2 node configured from YAML, STM32H750 / H723 slave boards with an AX58100 ESC drive the motors and receivers, and TaskEditor writes the configuration."
status: maintained
year: 2025
funded: false
tags:
  - EtherCAT
  - ROS 2
  - SOEM
  - STM32
repo: https://github.com/AIMEtherCAT/EcatV2_Master
license: LGPL-2.1
creditType: original
owner: control
maintainers:
  - Hang XU
  - HappyDog
  - Robert He
  - Lijie Zhou
home: true
order: 6
---

## What it does

The EtherCAT layer beneath every AIM controller is the team's own work, published under the [AIMEtherCAT](https://github.com/AIMEtherCAT) organisation ("AIM EtherCAT").

- **[EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)** — an EtherCAT master wrapper library based on ROS 2 and SOEM 1.4.0, provided by AIM at the University of Nottingham Ningbo China and verified on ROS 2 Humble and Jazzy. Slave topology, data lengths and task mapping come from YAML, so hardware changes need no recompile. Built-in driver tasks cover DJI, DM and LK motors, DBUS and S.BUS receivers, HIPNUC IMUs, DSHOT and PWM. It is tuned for a real-time kernel with CPU isolation (published round-trip test: mean 0.241 ms, max 0.414 ms) and reconnects safely after bus faults with keep-last or reset-to-default behaviour. 21 stars, 6 forks.
- **Slave boards** — [EcatV2_AX58100_H750_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H750_Universal) (9 stars) and [EcatV2_AX58100_H723_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H723_Universal): EtherCAT slaves on an STM32H750 or STM32H723 with an AX58100 ESC, running SOES and FreeRTOS with task lists loaded dynamically from the master, driving LK, DM and DJI motors over CAN and reading DBUS / S.BUS receivers, DSHOT, PWM and a HIPNUC IMU.
- **Expanders** — [hipnucimu](https://github.com/AIMEtherCAT/hipnucimu), a HIPNUC-IMU forwarding board as an EtherCAT expansion module over CAN at 1 Mbit/s, and [servo_controller](https://github.com/AIMEtherCAT/servo_controller), a 16-channel servo control board over UART at 921600 baud.
- **[TaskEditor](https://github.com/AIMEtherCAT/TaskEditor)** — a Vue web app, hosted at [aimethercat.github.io/TaskEditor](https://aimethercat.github.io/TaskEditor/), that generates the EcatV2_Master configuration YAML from a list of modules and serial numbers.
- **[EasyCAT_Board](https://github.com/AIMEtherCAT/EasyCAT_Board)** and the **[Compatible-Device-List](https://github.com/AIMEtherCAT/Compatible-Device-List)** — an EtherCAT slave implementation provided by HyperBot and Impulse for the AIM EtherCAT project, and the list of supported devices.

## Maintainers

- [Hang XU](https://github.com/XBigRiceH) — maintainer of the whole stack, named "Hang" in the EcatV2_Master README. The commits sit under two accounts that both display the name "Hang XU", [XBigRiceH](https://github.com/XBigRiceH) and [hangx05](https://github.com/hangx05): 8 and 82 on EcatV2_Master, 13 and 36 on the H750 slave board, 13 on the H723 board, 1 and 9 on hipnucimu, 4 and 36 on TaskEditor, 1 and 2 on servo_controller, and 2 on EasyCAT_Board.
- [HappyDog (HappyDog060713)](https://github.com/HappyDog060713) — 5 commits on EcatV2_Master and 3 on TaskEditor.
- [Robert He (hnrobert)](https://github.com/hnrobert) — 1 commit on EcatV2_Master; a public member of the AIMEtherCAT organisation together with Hang XU.
- [Lijie Zhou (周立杰, Gentle-Lijie)](https://github.com/Gentle-Lijie) — 1 commit on TaskEditor.
- [Fuhua-Bot](https://github.com/Fuhua-Bot) — 2 commits on EasyCAT_Board and the Compatible-Device-List.

Figures are the public contributor counts on each repository's default branch.

## Ownership

Control group: the 2026–27 rookie-course README lists "AIMEtherCat 以太猫" as a Control sub-track and EtherCAT among the group's stack, and the Control track starts from SOEM and EtherCAT basics (see [Control track & final assessment 2026–27](/projects/control-track-2026-27)).

## Status

Maintained (EcatV2_Master created 28 July 2025, last push 25 November 2026).

## Upstream and licence

EcatV2_Master wraps [SOEM](https://github.com/OpenEtherCATsociety/SOEM) (Simple Open EtherCAT Master) 1.4.0 as a submodule; the slave boards run SOES. EcatV2_Master and both slave-board repositories are LGPL-2.1, TaskEditor is MIT and EasyCAT_Board is GPL-3.0, as detected by GitHub; the other repositories declare no licence.

Repository: [AIMEtherCAT/EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)
