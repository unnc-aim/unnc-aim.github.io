---
title: "rbm v0.1.0-beta.2 and beta.3 released"
date: "2026-12-28"
tags:
  - rbm
  - release
description: "ROS Boot Manager, the team's Rust-written service manager for ROS workspaces, shipped v0.1.0-beta.2 on 27 December and v0.1.0-beta.3 on 28 December 2026."
---

ROS Boot Manager (rbm), the team's service manager for ROS workspaces, shipped `v0.1.0-beta.2` on 27 December 2026 and `v0.1.0-beta.3` on 28 December 2026.

One `rbm.toml` declares a ROS 2 workspace; rbm turns it into system services that start on boot and restart after a failure — systemd units on Linux, launchd daemons on macOS. It is written in Rust and packaged as `.deb`, `.rpm`, `.apk` and Arch packages for x86_64 and aarch64. The companion VS Code extension [vscode-rbm](https://github.com/unnc-aim/vscode-rbm) adds language support for `rbm.toml` and CodeLens buttons to manage the services from the editor.

Sources: [unnc-aim/rbm](https://github.com/unnc-aim/rbm) and its [releases](https://github.com/unnc-aim/rbm/releases)
