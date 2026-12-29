---
title: "26UL_dji_referee_protocol"
description: "ROS 2 Humble package for the DJI RoboMaster referee-system serial protocol: strict parsing up to V1.3.0, one topic per data type, a 0x0301 UI-drawing node, glob-configured topics and automatic baud-rate reconnect. Created by Lijie Zhou."
status: maintained
year: 2026
funded: false
tags:
  - Python
  - ROS 2
  - RoboMaster
  - referee system
repo: https://github.com/unnc-aim/26UL_dji_referee_protocol
creditType: original
owner: algorithm
maintainers:
  - Lijie Zhou
  - Robert He
  - Xiaoyan Gong
home: true
order: 5
---

## What it does

- A serial reader (115200 baud, CH340 / CP2102 adapters) that parses the official DJI RoboMaster referee-system protocol strictly — a five-byte header starting with `SOF 0xA5`, CRC8 on the header, a command id, the data block and CRC16 — and publishes each data type as its own topic with custom messages.
- Protocol coverage: 19 raw `/referee/common/*` topics (0x0001 to 0x020E: game status, robot HP and performance, robot heat, shoot data, sentry and radar decision sync), four map-data topics (0x0303 to 0x0308) and six radar wireless-link topics (0x0A01 to 0x0A06). The repository bundles the official PDF "RoboMaster 2026 机甲大师高校系列赛通信协议 V1.3.0（20260327）" and a `protocol.md`.
- An independent `referee_ui_node` that generates and sends 0x0301 UI-drawing frames for the operator-side client interface.
- YAML topic configuration with glob patterns (`/referee/common/*`, `enemy_*`, `**`) deciding which topics are published, plus a parsed constraint state (`/referee/parsed/common/constraints`: heat, power, fire allowed, speed scale) and the robot's own colour.
- Automatic baud-rate scanning and a watchdog that reconnects after serial faults; a serial test tool that runs without ROS 2. Targets ROS 2 Humble and Python 3.10 or newer.

## Maintainers

- [Lijie Zhou (周立杰, Gentle-Lijie)](https://github.com/Gentle-Lijie) — created the package on 9 March 2026; topic test script, the glob-config priority fix and the upgrade to protocol V1.3.0 (8 commits).
- [Robert He (hnrobert)](https://github.com/hnrobert) — serial and serial-node enhancements, the constraint topic, the custom ROS 2 messages, the glob topic configuration ("open topics required by nav"), and the merge of pull request #1 (15 commits, March to June 2026).
- [Xiaoyan Gong (Calc1te)](https://github.com/Calc1te) — topic-config defaults, the "custom UI beta" (the 0x0301 UI node), the auto-aim display and re-initialisation (6 commits).
- [Hang XU (hangx05)](https://github.com/hangx05) — a fix for the 0327 protocol revision (1 commit).

The package.xml still carries the ROS placeholder maintainer field; the list above follows the public commit history. An open issue tracks an update for referee system v3.27.

## Ownership

Algorithm group: the rookie-course README assigns "裁判系统协议" (the referee-system protocol) to Algorithm and lists this package among the group's typical repositories. The commit "open topics required by nav" shows the Navigation group uses it as well.

## Status

Maintained (30 commits on `main`; last push 25 September 2026, last commit on `main` 3 June 2026; 1 star). The README documents protocol version V1.2.0 (9 February 2026); the repository has since been upgraded to V1.3.0.

## Credits and licence

The README acknowledges DJI's RoboMaster organising committee, the ROS 2 community and all contributors. The bundled protocol PDF is DJI's document and remains DJI's copyright.

The README badge and `package.xml` say MIT, but no licence file exists in the repository, so GitHub detects no licence. Until a `LICENSE` file is added, treat the code as source-available rather than MIT-licensed.

Repository: [unnc-aim/26UL_dji_referee_protocol](https://github.com/unnc-aim/26UL_dji_referee_protocol)
