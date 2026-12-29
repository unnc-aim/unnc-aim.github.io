---
title: "vscode-rbm"
description: "VS Code extension that makes rbm.toml a language: highlighting, completion, diagnostics and CodeLens buttons to manage ROS services locally or over Remote-SSH."
status: maintained
year: 2026
funded: false
tags:
  - TypeScript
  - VS Code
  - ROS 2
repo: https://github.com/unnc-aim/vscode-rbm
license: Apache-2.0
creditType: original
home: true
order: 2
---

## What it does

- Registers `rbm.toml` as a language ("RBM Config") with syntax highlighting, an outline, completion, diagnostics written in rbm's own words, hover information and formatting.
- Adds CodeLens buttons — Apply, Update, Build, Status, Start, Stop, Restart and Logs — so ROS services can be managed without leaving the editor.
- Remote-SSH aware: the buttons manage the services of a remote machine from a local VS Code window.

## Status

Maintained, at version `v0.1.0`. The extension is not published to the Marketplace; install it from the VSIX in the repository. It requires VS Code 1.100 or newer and Linux with systemd.

## Licence

Apache-2.0. Repository: [unnc-aim/vscode-rbm](https://github.com/unnc-aim/vscode-rbm)
