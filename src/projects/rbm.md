---
title: "rbm — ROS Boot Manager"
description: "ROS Boot Manager: declare a ROS workspace in one rbm.toml and get boot-starting, failure-restarting system services (systemd on Linux, launchd on macOS). Written and maintained by Robert He."
status: maintained
year: 2026
funded: false
tags:
  - Rust
  - ROS 2
  - systemd
  - launchd
repo: https://github.com/unnc-aim/rbm
license: Apache-2.0
creditType: original
owner: cross-team
maintainers:
  - Robert He
home: true
order: 1
---

## What it does

- Declares a ROS 2 workspace in a single `rbm.toml` and turns it into system services that start on boot, restart after a failure and come up in dependency order: systemd units on Linux, launchd daemons on macOS. `apply` reconciles the service manager with the file and removes only what the file owns.
- Command-line workflow of `init`, `add` (an interactive wizard over the workspace packages), `build` (colcon build of the package a service runs), `install` / `apply` / `uninstall` / `prune`, `start` / `stop` / `restart` / `enable` / `disable`, `status` / `logs` / `list`, `submodule` and `set`, with dynamic shell completion for bash, zsh and fish.
- `set ros2` aligns the shell's DDS environment (`ROS_DOMAIN_ID`, `RMW_IMPLEMENTATION`, `ROS_LOCALHOST_ONLY`) with the services, and `upgrade` self-updates with `--beta` or `--release`.
- Safety: a checksum in every generated unit, `--dry-run`, and only root-owned or requesting-user-owned files are executed.
- A single static binary (musl) shipped as `.deb`, `.rpm`, `.apk` and Arch packages for x86_64 and aarch64, tested on Ubuntu 22.04 / 24.04, Debian 12, Fedora 41, Rocky 9, openSUSE 15, Arch, Alpine 3.21 and macOS 11+. Supports ROS 2 Jazzy (other releases expected to work) and ROS 1 Noetic.

## Maintainers

Designed, written and maintained by [Robert He (hnrobert)](https://github.com/hnrobert), the sole author of the 77 commits on `main` (December 2026; one release bump comes from the CI bot). The repository has no maintainers section or CODEOWNERS file; its Contributing section welcomes contributions.

## Ownership

Cross-team infrastructure. No group is assigned in the README or on GitHub; rbm is a team-wide tool — every group that runs a ROS workspace on a robot or a development machine can use it — authored by one person.

## Status

Maintained. Releases `v0.1.0-beta.2` (27 December 2026) and `v0.1.0-beta.3` (28 December 2026); the repository was created on 12 December 2026, and development continues on a `develop` branch merged through pull requests.

## Upstream and licence

rbm is the second generation of [ROS2 Systemd Manager](https://github.com/hnrobert/ros2-systemd-manager), by the same author, which does the same job in Python with a generated Makefile; a migration guide ships at `docs/migrations/20261224-ros2-systemd-manager.md`. Built on `clap` / `clap_complete`, `anstyle`, `toml_edit`, `serde`, `crossterm`, `uzers`, `time`, `indexmap`, `shlex` and `unicode-width`.

Apache-2.0 (licence file present; `Cargo.toml` declares `Apache-2.0`). Repository: [unnc-aim/rbm](https://github.com/unnc-aim/rbm)
