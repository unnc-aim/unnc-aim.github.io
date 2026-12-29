---
title: "26RC_Volleyball_ws"
description: "ROS 2 Jazzy workspace of the Robocon 2026 volleyball robot, written by HappyDog with Robert He: the VolleyballHub controller runs a 1000 Hz loop over a 16-channel S.BUS receiver, an omnidirectional chassis, a Stewart-platform target and six-state strike and push state machines."
status: completed
year: 2026
funded: false
tags:
  - C++
  - ROS 2
  - EtherCAT
  - RoboCon
repo: https://github.com/unnc-aim/26RC_Volleyball_ws
creditType: original
owner: cross-team
maintainers:
  - HappyDog
  - Robert He
home: true
order: 7
---

## What it does

- The ROS 2 Jazzy workspace of the Robocon 2026 volleyball robot. Its `VolleyballHub` control centre runs a 1000 Hz loop that reads a 16-channel S.BUS receiver and drives an omnidirectional chassis (up to 3 m/s), a Stewart-platform target with inverse kinematics, a DM pitch motor, an LK strike motor and PWM pneumatics.
- A six-state strike state machine sequences the ball push, the large-pitch lay-down with a hard position interlock, an open-loop full-torque swing and a cascade-PID return; a separate push state machine handles the vertical toss.
- Hardware-level fail-safes stop everything on receiver loss, frame loss, fail-safe or the CH6 e-stop.
- Long-baseline stereo vision with YOLO, an aero-EKF ballistic tracker and a time-optimal interception planner plug in as submodules on top of the EtherCAT master ([EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)) and the team's second-generation controller library.

## Maintainers

- [HappyDog (HappyDog060713)](https://github.com/HappyDog060713) — author of the workspace: 22 of the 24 commits (created 6 June 2026).
- [Robert He (hnrobert)](https://github.com/hnrobert) — 2 commits.

Figures are the public contributor counts on the default branch.

## Ownership

Not stated in the README. The hub controller is the work of a Control-group member, and the workspace also pulls in vision, tracking and planning submodules — Control-led, cross-team.

## Status

Completed (Robocon 2026; last push 17 October 2026; 2 stars). Some submodules are kept private; the README documents the workspace layout. A test plan for the next season's vision system is published separately as [27RC_Volleyball_testing_criteria](/projects/27rc-volleyball-testing-criteria).

## Licence

GitHub detects no licence file in this repository, and none is claimed.

Repository: [unnc-aim/26RC_Volleyball_ws](https://github.com/unnc-aim/26RC_Volleyball_ws)
