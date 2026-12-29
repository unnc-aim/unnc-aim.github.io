---
title: "26UL_dji_referee_protocol"
description: "大疆 RoboMaster 裁判系统串口协议的 ROS 2 Humble 功能包：严格解析至 V1.3.0、每种数据一个话题、0x0301 UI 绘制节点、Glob 话题配置与自动波特率重连。由周立杰创建。"
maintainers:
  - 周立杰（Lijie Zhou）
  - Robert He（何思源）
  - Xiaoyan Gong
---

## 功能

- 串口读取节点（115200 波特率，CH340 / CP2102 适配器），严格解析大疆 RoboMaster 裁判系统官方协议——以 `SOF 0xA5` 开头的 5 字节帧头、帧头 CRC8、命令码、数据段与 CRC16——并将每类数据以自定义消息发布为独立话题。
- 协议覆盖：19 个 `/referee/common/*` 原始话题（0x0001 至 0x020E：比赛状态、机器人血量与表现、热量、射击数据、哨兵与雷达决策同步），4 个地图数据话题（0x0303 至 0x0308）与 6 个雷达无线链路话题（0x0A01 至 0x0A06）。仓库附带官方 PDF《RoboMaster 2026 机甲大师高校系列赛通信协议 V1.3.0（20260327）》与 `protocol.md`。
- 独立的 `referee_ui_node`，生成并发送 0x0301 UI 绘制帧，用于操作手端的客户端界面。
- 支持 glob 规则（`/referee/common/*`、`enemy_*`、`**`）的 YAML 话题配置决定发布哪些话题；另有解析后的约束状态话题（`/referee/parsed/common/constraints`：热量、功率、允许开火、速度上限）与自身颜色。
- 自动波特率扫描与串口故障后自动重连的看门狗；附带一个不依赖 ROS 2 的串口测试工具。面向 ROS 2 Humble 与 Python 3.10 及以上。

## 维护人员

- [Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie)——2026 年 3 月 9 日创建该功能包；话题测试脚本、glob 配置优先级修复，以及升级到协议 V1.3.0（8 次提交）。
- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——串口与串口节点增强、约束话题、自定义 ROS 2 消息、glob 话题配置（"open topics required by nav"），以及 Pull Request #1 的合并（15 次提交，2026 年 3 月至 6 月）。
- [Xiaoyan Gong（Calc1te）](https://github.com/Calc1te)——话题配置默认值、"custom UI beta"（0x0301 UI 节点）、自瞄显示与重新初始化（6 次提交）。
- [Hang XU（hangx05）](https://github.com/hangx05)——针对 0327 版协议的修复（1 次提交）。

package.xml 中仍是 ROS 模板的占位维护者字段；以上名单依据公开的提交历史。还有一个未关闭的 Issue 跟踪裁判系统 v3.27 的更新。

## 所属

算法组：新生课程 README 把"裁判系统协议"归入算法组，并将本包列为该组的典型仓库。"open topics required by nav" 这条提交表明导航组同样在使用它。

## 状态

维护中（`main` 分支 30 次提交；最近推送于 2026 年 9 月 25 日，`main` 上最近一次提交为 6 月 3 日；1 star）。README 记录的协议版本为 V1.2.0（2026 年 2 月 9 日），仓库此后已升级至 V1.3.0。

## 致谢与许可证

README 致谢大疆 RoboMaster 组委会、ROS 2 社区与所有贡献者。附带的协议 PDF 为大疆的文档，版权归大疆所有。

README 徽章与 `package.xml` 写的是 MIT，但仓库中没有许可证文件，GitHub 因此未检测到许可证。在补充 `LICENSE` 文件之前，应将其视为"源码公开"（source-available），而非 MIT 许可。

仓库：[unnc-aim/26UL_dji_referee_protocol](https://github.com/unnc-aim/26UL_dji_referee_protocol)
