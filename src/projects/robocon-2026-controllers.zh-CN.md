---
title: "Robocon 2026 控制器（R1 / R2）"
description: "AIM 两台 Robocon 2026 机器人的公开 ROS 2 控制包：R1 主控制器、经 EtherCAT 的 R1 与 R2 机械臂控制器、吸盘机构控制器、ToF 接收器与 R2 的 MoveIt 配置。"
maintainers:
  - HUINAN0213
  - lv_xin（杨聿新）
  - Robert He（何思源）
  - 周立杰（Lijie Zhou）
---

## 功能

在 Robocon 2026 赛季，战队制作了 R1、R2 两台机器人，并公开了它们的控制包。这些包遵循战队命名规则——`26RC` 即 2026 Robocon——并以去掉比赛前缀的 git submodule 形式组合进各机器人的 workspace（`26RC_R1_arm_controller` 变为 `src/arm_controller`）。

| 功能包 | 作用 | 维护者（提交数） |
| --- | --- | --- |
| [26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller) | R1 主控制器，"26RC R1 机器人主控制器"（C++ / ROS 2：config、include、launch、src） | [HUINAN0213](https://github.com/HUINAN0213)（3）、[lv_xin](https://github.com/lvxin1024)（1） |
| [26RC_R1_arm_controller](https://github.com/unnc-aim/26RC_R1_arm_controller) | 经 EtherCAT 的 R1 机械臂控制器 | lv_xin（3）、[Lijie Zhou](https://github.com/Gentle-Lijie)（2） |
| [26RC_R2_arm_controller](https://github.com/unnc-aim/26RC_R2_arm_controller) | 经 EtherCAT 的 R2 机械臂控制器 | lv_xin（14，唯一作者） |
| [suction_control](https://github.com/unnc-aim/suction_control) | 吸盘机构控制器，"吸盘机构控制"；含 `srv/` 接口的 ROS 2 包 | [Robert He](https://github.com/hnrobert)（8）、lv_xin（3）、HUINAN0213（1） |
| [26RC_R2_tof_receiver](https://github.com/unnc-aim/26RC_R2_tof_receiver) | ToF 接收器，第 1 版：ESP32 经 TCA9548A I²C 多路复用器读取 4 路 VL53L0X ToF 传感器，并把距离经串口转发为 ROS 2 消息（`tof_receiver/TOF`）——本页唯一带 README 的功能包 | Lijie Zhou（3）、HUINAN0213（1）、lv_xin（1） |
| [26RC_R2_moveit_config](https://github.com/unnc-aim/26RC_R2_moveit_config) | R2 的 MoveIt 2 配置 | lv_xin |
| [26RC_R1_ws](https://github.com/unnc-aim/26RC_R1_ws) | 以 submodule 挂载各功能包的 R1 colcon workspace | Robert He（7）、lv_xin（2）、Lijie Zhou（1） |

第三个 Robocon 2026 平台——排球机器人——有单独页面：[26RC_Volleyball_ws](/projects/26rc-volleyball-ws)。

## 维护人员

- [HUINAN0213](https://github.com/HUINAN0213)——R1 主控制器（主要作者），并在 suction_control 与 ToF 接收器上各有 1 次提交。
- [lv_xin（杨聿新，lvxin1024）](https://github.com/lvxin1024)——两个机械臂控制器（R2 机械臂控制器的唯一作者）、R2 的 MoveIt 配置，以及 R1 主控制器与 suction_control 上的工作。
- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——吸盘机构控制器与 R1 workspace。
- [Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie)——R1 机械臂控制器与 ToF 接收器。

以上数字为各仓库默认分支上的公开贡献者统计。除 ToF 接收器（其 README 记录了接线与串口协议）外，这些控制包均没有 README；其作用来自新生课程 README 与仓库内容。

## 所属

控制组：新生课程 README 把 `26RC_R1_controller` 与 `suction_control` 列为控制组的典型仓库。机械臂控制器的工作来自算法组成员，因此这批功能包由控制组主导、跨组协作完成。

## 状态

已完成（Robocon 2026）。各包创建于 2026 年 6 月至 7 月；R1 workspace 最近推送于 2026 年 9 月 15 日。部分 Robocon 2026 功能包仍为私有，未在此列出。

## 许可证

GitHub 未在这些仓库中检测到许可证文件，仓库也未声明许可证。

仓库：[unnc-aim/26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller)
