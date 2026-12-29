---
title: "控制方向与 2026–27 入队考核"
description: "控制组的新生方向——从 SOEM 与 EtherCAT 原理到舵轮运动学、遥控器协议、云台与发射机构控制——及其公开的入队考核：新增支持原地小陀螺的四舵轮全向底盘控制器，以及带失控保护的 5 通道遥控 hub。"
maintainers:
  - Robert He（何思源）
  - HappyDog
---

## 内容

2026–27 学年，原"电控组"更名为控制组，其培养路线与期末考核均公开可见。

**培养路线**——新生课程仓库中的 [`Computing/Control`](https://github.com/unnc-aim/aim-2627-rookie-courses/tree/main/Computing/Control)：

- 从 SOEM 与 EtherCAT 原理出发，经速度环 / 位置环与舵轮运动学，到遥控器协议、云台控制（Stewart 六轴与普通双轴）与摩擦轮发射机构。
- 学习路线图还列出电路原理、PCB 设计与传感器；STM32 / ARM Cortex 与 FreeRTOS / RT-Thread，串行 / 网络 / 总线通信；直流与伺服电机，PID、现代控制与自适应控制，多轴协调、安全与人机接口；再到 RoboMaster 专项——轮式底盘运动学与动力分配、二轴云台与姿态控制、摩擦轮与供弹——最后是功率管理、故障诊断与性能优化。
- 推荐学习顺序：通信协议介绍（SOEM 库使用、EtherCAT 原理）、电机控制基础与进阶（速度环 / 位置环 PID、舵轮结构原理、底盘运动学正逆解算、舵轮底盘控制）、硬件连接与架构（裁判系统与电设连接），再到 RoboMaster 专项——遥控器通讯协议、云台控制（Stewart 六轴与普通双轴，1 周）、发射机构 / 摩擦轮（1 周）。
- 目标：工业通信协议应用、电机与底盘控制、硬件系统集成、系统调试，以及 README 所写的"耐心与毅力"。考核项目是完整的 RoboMaster 电控系统（底盘 / 云台 / 发射）。
- 指向的典型仓库：[suction_control](https://github.com/unnc-aim/suction_control)、[26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller) 与 [universal_controller](/projects/universal-controller)。

**入队考核**——[`aim-2627-control-final-assessment`](https://github.com/unnc-aim/aim-2627-control-final-assessment)（2026 年 12 月 24 日发布，面向寒假）：新生 fork 模板工作空间，保持仓库私有并添加考核者为协作者。模板是建立在 [EcatV2 主站](/projects/ethercat-foundation)之上、可运行的 ROS 2 工作空间：

- `EcatV2_Master` 发布 S.BUS 遥控器（`/sbus_rc`）与电机反馈；hub 控制器把 FlySky Noble NB4+ 的 S.BUS 以 500 Hz 转为 `/chassis_command`（死区；通道 5 大于 1200、接收机断联、丢帧、失控保护或 300 ms 超时均触发急停）；来自战队第二代控制器库的差速底盘控制器驱动两台 DD 电机；一份 YAML 配置 EtherCAT 从站与任务。
- 任务：新增一个矩形的四舵轮模块全向底盘控制器——转向角与轮速逆解（轴距与轮距分开设置）、最近角优化、同步限幅、全向运动与原地旋转，超时与急停时置 `enable=0`——以及一个 5 通道遥控 hub 控制器（通道 1–4 对应 x / y / 自旋，通道 5 为三档开关：急停、普通或小陀螺模式），并带完整失控保护。

## 维护人员

- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——控制方向课程的作者（`Computing/Control/README.md`，2026 年 9 月 27–28 日），新生课程仓库的主要维护者。
- [HappyDog（HappyDog060713）](https://github.com/HappyDog060713)——考核仓库的唯一作者（模板工作空间 `cw_robot_ws`，也发布在课程仓库的 `Computing/Control/cw_robot_ws` 下），也是新生提交仓库链接的考核者。

## 所属

控制组：该方向是 2026–27 课程四个方向课之一，考核由控制组自行发布。

## 状态

进行中（2026–27 学年；考核模板发布于 2026 年 12 月 24 日）。

## 许可证

GitHub 在两个仓库中均未检测到许可证文件，仓库也未声明许可证。

仓库：[unnc-aim/aim-2627-rookie-courses/Computing/Control](https://github.com/unnc-aim/aim-2627-rookie-courses/tree/main/Computing/Control) 与 [unnc-aim/aim-2627-control-final-assessment](https://github.com/unnc-aim/aim-2627-control-final-assessment)
