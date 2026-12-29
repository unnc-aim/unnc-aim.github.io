---
title: "AIMEtherCAT — EtherCAT 基础栈"
description: "战队自研、开源在 AIMEtherCAT 组织的两端 EtherCAT 栈：EcatV2_Master 把 SOEM 封装为 YAML 配置的 ROS 2 节点，STM32H750 / H723 从站板经 AX58100 ESC 驱动电机与遥控接收机，TaskEditor 负责编写配置。"
maintainers:
  - Hang XU
  - HappyDog
  - Robert He（何思源）
  - 周立杰（Lijie Zhou）
---

## 功能

AIM 所有控制器之下的 EtherCAT 层是战队自研、发布在 [AIMEtherCAT](https://github.com/AIMEtherCAT) 组织（"AIM EtherCAT"）的开源成果。

- **[EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)**——基于 ROS 2 与 SOEM 1.4.0 的 EtherCAT 主站封装库，由宁波诺丁汉大学 AIM 提供，已在 ROS 2 Humble 与 Jazzy 上验证。从站拓扑、数据长度与任务映射全部来自 YAML，改硬件无需重新编译。内置大疆、达妙、LK 电机，DBUS / S.BUS 遥控器，超核 IMU，DSHOT 与 PWM 等驱动任务。针对实时内核与 CPU 核隔离做了优化（公开的往返延迟测试：均值 0.241 ms、最大 0.414 ms），总线故障后可自动重连，并支持 keep-last 或 reset-to-default 两种安全恢复策略。21 star、6 fork。
- **从站板卡**——[EcatV2_AX58100_H750_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H750_Universal)（9 star）与 [EcatV2_AX58100_H723_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H723_Universal)：STM32H750 或 STM32H723 搭配 AX58100 ESC 的 EtherCAT 从站，运行 SOES 与 FreeRTOS，任务列表由主站动态下发，通过 CAN 驱动 LK、达妙与大疆电机，并接入 DBUS / S.BUS 遥控器、DSHOT、PWM 与超核 IMU。
- **扩展板**——[hipnucimu](https://github.com/AIMEtherCAT/hipnucimu)：超核 IMU 转发板，经 1 Mbit/s 的 CAN 作为 EtherCAT 扩展模块；[servo_controller](https://github.com/AIMEtherCAT/servo_controller)：16 路舵机控制板，经 921600 波特率的 UART 扩展。
- **[TaskEditor](https://github.com/AIMEtherCAT/TaskEditor)**——Vue 网页应用（[aimethercat.github.io/TaskEditor](https://aimethercat.github.io/TaskEditor/)），从模块与序列号清单直接生成 EcatV2_Master 的配置 YAML。
- **[EasyCAT_Board](https://github.com/AIMEtherCAT/EasyCAT_Board)** 与 **[Compatible-Device-List](https://github.com/AIMEtherCAT/Compatible-Device-List)**——由 HyperBot 与 Impulse 为 AIM EtherCAT 项目提供的 EtherCAT 从站实现，以及兼容设备清单。

## 维护人员

- [Hang XU](https://github.com/XBigRiceH)——整套栈的维护者，EcatV2_Master README 中的 "Hang"。提交分布在两个显示名同为 "Hang XU" 的账号 [XBigRiceH](https://github.com/XBigRiceH) 与 [hangx05](https://github.com/hangx05) 下：EcatV2_Master 8 与 82 次，H750 从站板 13 与 36 次，H723 从站板 13 次，hipnucimu 1 与 9 次，TaskEditor 4 与 36 次，servo_controller 1 与 2 次，EasyCAT_Board 2 次。
- [HappyDog（HappyDog060713）](https://github.com/HappyDog060713)——EcatV2_Master 5 次提交，TaskEditor 3 次。
- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——EcatV2_Master 1 次提交；与 Hang XU 同为 AIMEtherCAT 组织的公开成员。
- [Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie)——TaskEditor 1 次提交。
- [Fuhua-Bot](https://github.com/Fuhua-Bot)——EasyCAT_Board 2 次提交，以及 Compatible-Device-List。

以上数字为各仓库默认分支上的公开贡献者统计。

## 所属

控制组：2026–27 新生课程 README 把"AIMEtherCat 以太猫"列为控制组的子方向，EtherCAT 也在该组的技术栈之列；控制方向课程从 SOEM 与 EtherCAT 原理起步，见[控制方向与 2026–27 入队考核](/projects/control-track-2026-27)。

## 状态

维护中（EcatV2_Master 创建于 2025 年 7 月 28 日，最近推送于 2026 年 11 月 25 日）。

## 上游与许可证

EcatV2_Master 以子模块形式封装 [SOEM](https://github.com/OpenEtherCATsociety/SOEM)（Simple Open EtherCAT Master）1.4.0；从站板运行 SOES。GitHub 检测到 EcatV2_Master 与两个从站板仓库为 LGPL-2.1，TaskEditor 为 MIT，EasyCAT_Board 为 GPL-3.0；其余仓库未声明许可证。

仓库：[AIMEtherCAT/EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)
