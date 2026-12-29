---
title: "rbm — ROS Boot Manager"
description: "ROS Boot Manager：用一个 rbm.toml 声明 ROS 工作区，生成开机自启、故障自恢复的系统服务（Linux systemd / macOS launchd）。由 Robert He 编写并维护。"
maintainers:
  - Robert He（何思源）
---

## 功能

- 用一个 `rbm.toml` 声明 ROS 2 工作区，生成开机自启、故障后自动重启、按依赖顺序启动的系统服务：Linux 上为 systemd unit，macOS 上为 launchd 守护进程。`apply` 会让服务管理器与文件保持一致，且只移除由该文件接管的服务。
- 命令行流程：`init`、`add`（针对工作区软件包的交互式向导）、`build`（对服务运行的软件包执行 colcon build）、`install` / `apply` / `uninstall` / `prune`、`start` / `stop` / `restart` / `enable` / `disable`、`status` / `logs` / `list`、`submodule` 与 `set`，并为 bash、zsh、fish 提供动态 shell 补全。
- `set ros2` 让 shell 的 DDS 环境变量（`ROS_DOMAIN_ID`、`RMW_IMPLEMENTATION`、`ROS_LOCALHOST_ONLY`）与服务保持一致；`upgrade` 支持 `--beta` 或 `--release` 自升级。
- 安全性：每个生成的单元都带校验和，支持 `--dry-run`，且只执行 root 或请求用户拥有的文件。
- 单一静态二进制（musl），提供 x86_64 与 aarch64 的 `.deb`、`.rpm`、`.apk` 与 Arch 软件包，在 Ubuntu 22.04 / 24.04、Debian 12、Fedora 41、Rocky 9、openSUSE 15、Arch、Alpine 3.21 与 macOS 11+ 上测试。支持 ROS 2 Jazzy（其他版本预期可用）与 ROS 1 Noetic。

## 维护人员

由 [Robert He（何思源，hnrobert）](https://github.com/hnrobert) 独立设计、开发与维护，是 `main` 分支 77 次提交的唯一作者（2026 年 12 月；其中一次版本号提交来自 CI 机器人）。仓库没有维护人员章节或 CODEOWNERS 文件，`## Contributing` 一节欢迎贡献。

## 所属

跨组基础设施。README 与 GitHub 均未指定所属组；rbm 是全队共用的工具——任何在机器人或开发机上运行 ROS 工作区的组都可以使用——由一人编写。

## 状态

维护中。已发布 `v0.1.0-beta.2`（2026 年 12 月 27 日）与 `v0.1.0-beta.3`（2026 年 12 月 28 日）；仓库创建于 2026 年 12 月 12 日，开发在 `develop` 分支进行并经 Pull Request 合并。

## 上游与许可证

rbm 是同一作者的 [ROS2 Systemd Manager](https://github.com/hnrobert/ros2-systemd-manager) 的第二代：后者用 Python 与生成的 Makefile 完成同样的工作；迁移指南见 `docs/migrations/20261224-ros2-systemd-manager.md`。构建于 `clap` / `clap_complete`、`anstyle`、`toml_edit`、`serde`、`crossterm`、`uzers`、`time`、`indexmap`、`shlex` 与 `unicode-width` 之上。

Apache-2.0（含许可证文件；`Cargo.toml` 声明 `Apache-2.0`）。仓库：[unnc-aim/rbm](https://github.com/unnc-aim/rbm)
