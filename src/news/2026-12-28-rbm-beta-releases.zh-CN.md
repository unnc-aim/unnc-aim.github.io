---
title: "rbm 发布 v0.1.0-beta.2 与 v0.1.0-beta.3"
date: "2026-12-28"
description: "战队用 Rust 编写的 ROS 工作区服务管理器 rbm 于 2026 年 12 月 27 日发布 v0.1.0-beta.2，次日发布 v0.1.0-beta.3。"
---

战队的 ROS 工作区服务管理器 ROS Boot Manager（rbm）于 2026 年 12 月 27 日发布 `v0.1.0-beta.2`，并于 12 月 28 日发布 `v0.1.0-beta.3`。

用一个 `rbm.toml` 声明 ROS 2 工作区，rbm 就会把它变成开机自启、故障后自动重启的系统服务——Linux 上的 systemd unit 与 macOS 上的 launchd 守护进程。它使用 Rust 编写，并提供 x86_64 与 aarch64 的 `.deb`、`.rpm`、`.apk` 与 Arch 软件包。配套的 VS Code 扩展 [vscode-rbm](https://github.com/unnc-aim/vscode-rbm) 为 `rbm.toml` 提供语言支持，并用 CodeLens 按钮在编辑器内管理服务。

来源：[unnc-aim/rbm](https://github.com/unnc-aim/rbm) 及其 [releases](https://github.com/unnc-aim/rbm/releases)
