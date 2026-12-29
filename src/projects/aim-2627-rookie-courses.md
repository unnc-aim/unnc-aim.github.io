---
title: "Rookie courses 2026–27"
description: "The 2026–27 rookie curriculum: a shared core (Python, Linux, C++, ROS 2) and group courses for Control, Navigation, Algorithm and Mechanic, with courseworks and final assessments. Maintained by six listed course maintainers."
status: ongoing
year: 2026
funded: false
tags:
  - courses
  - ROS 2
  - Python
  - C++
repo: https://github.com/unnc-aim/aim-2627-rookie-courses
creditType: original
owner: cross-team
maintainers:
  - Robert He
  - Xiaoyan Gong
  - Animex77
  - lv_xin
  - HappyDog
  - AnthonyBvvd
home: true
order: 11
---

## What it does

- The training curriculum every new AIM Robotics member works through in the 2026–27 year. Two directions, Computing and Mechanic, split into four groups: Control, Navigation and Algorithm under Computing, plus Mechanic.
- A shared core of `01-Python` (three lessons), `02-Linux` (two sections), `03-Cpp` (two lessons) and `04-ROS2`; group courses are numbered from `05` (for example `Algorithm/05-OpenCV`, `Navigation/05-Nav2`).
- From 2026–27 the former Electronic group is Control, Navigation is independent of Algorithm, and Algorithm focuses on vision (auto-aim and radar). The README states each group's remit: Control makes mechanisms execute precisely (motors, chassis, gimbals, launchers; C++, STM32, EtherCAT, RTOS); Navigation works out where the robot is, where it is going and how to get there (ROS 2, SLAM, planning); Algorithm covers everything else — vision, the referee-system protocol, data tooling and whole-robot integration; Mechanic designs and assembles the bodies (Inventor, mechanics, FEA).
- Courseworks are published from template repositories and graded by GitHub Actions; over the winter break each group sets a final assessment. The Control track and its assessment have their own page: [Control track & final assessment 2026–27](/projects/control-track-2026-27).

## Maintainers

The README's public maintainers list (维护人员名单) names six people:

- [Robert He (hnrobert)](https://github.com/hnrobert) — repository lead: the 2026–27 restructuring into parallel-group directories, the `01-Python` lessons, `ENV_SETUP.md`, the top-level README and every pull-request merge (44 of 67 commits).
- [Xiaoyan Gong (Calc1te)](https://github.com/Calc1te) — `Algorithm/05-OpenCV` (introduction, PnP).
- [Animex77](https://github.com/Animex77) — listed maintainer; author of the [Linux tutorial](https://github.com/Animex77/linux-tutorial) the `02-Linux` course refers to, described there as compiled by a former AIM captain.
- [lv_xin (lvxin1024)](https://github.com/lvxin1024) — `04-ROS2`, reworked for ROS 2 Jazzy.
- [HappyDog (HappyDog060713)](https://github.com/HappyDog060713) — Control coursework (`Control/cw_robot_ws`).
- [AnthonyBvvd](https://github.com/AnthonyBvvd) — listed maintainer.

Course material also comes from across the team: the `03-Cpp` course by [Lijie Zhou (Gentle-Lijie)](https://github.com/Gentle-Lijie) (content, structure, sample questions), the `02-Linux` sections by [calcury](https://github.com/calcury) (WSL fix, `cp` / `mv`, SSH tunnel, `ufw`), the object-oriented programming tutorial content by [Jiabao Cao (oxoxox-oxox)](https://github.com/oxoxox-oxox), Navigation lectures by [SHENJLYL](https://github.com/SHENJLYL) (Nav2 Lesson 0 and an offline 3D playground) and [Zixuan Kong (LingDuColchicine)](https://github.com/LingDuColchicine) (behaviour trees), and SLAM slides by an anonymous contributor.

## Ownership

Cross-team: the curriculum covers all four groups and no GitHub team is assigned. The README's maintainer list is the team's public statement of who runs the repository.

## Status

Ongoing (2026–27 academic year). The most-forked of the team's repositories — eleven forks from rookies doing coursework. The course hub is [unnc-aim/aim-rookie-courses](https://github.com/unnc-aim/aim-rookie-courses); the previous year's material is archived in [unnc-aim/aim-2526-rookie-courses](https://github.com/unnc-aim/aim-2526-rookie-courses).

## Licence

GitHub detects no licence file in this repository: the material is publicly viewable, but no licence is stated.

Repository: [unnc-aim/aim-2627-rookie-courses](https://github.com/unnc-aim/aim-2627-rookie-courses)
