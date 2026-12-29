---
title: "vscode-rbm"
description: "VS Code 扩展，把 rbm.toml 变成一门语言：高亮、补全、诊断，以及在本机或 Remote-SSH 上管理 ROS 服务的 CodeLens 按钮。"
---

## 功能

- 把 `rbm.toml` 注册为一门语言（"RBM Config"）：语法高亮、大纲、补全、用 rbm 自身术语表述的诊断、悬停提示与格式化。
- 提供 CodeLens 按钮（Apply、Update、Build、Status、Start、Stop、Restart、Logs），无需离开编辑器即可管理 ROS 服务。
- 支持 Remote-SSH：在本地 VS Code 窗口里管理远程机器上的服务。

## 状态

维护中，当前版本 `v0.1.0`。扩展尚未发布到 Marketplace，请从仓库中的 VSIX 安装；需要 VS Code 1.100 及以上，以及带 systemd 的 Linux。

## 许可证

Apache-2.0。仓库：[unnc-aim/vscode-rbm](https://github.com/unnc-aim/vscode-rbm)
