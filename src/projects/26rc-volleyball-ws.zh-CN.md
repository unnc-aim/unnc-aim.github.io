---
title: "26RC_Volleyball_ws"
description: "Robocon 2026 排球机器人的 ROS 2 Jazzy 工作空间，由 HappyDog 编写、Robert He 参与：VolleyballHub 控制器以 1000 Hz 循环读取 16 通道 S.BUS 遥控器，驱动全向底盘、Stewart 平台靶面，并运行六状态的击球与顶球状态机。"
maintainers:
  - HappyDog
  - Robert He（何思源）
---

## 功能

- Robocon 2026 排球机器人的 ROS 2 Jazzy 工作空间。其中的 `VolleyballHub` 控制中心以 1000 Hz 循环读取 16 通道 S.BUS 遥控器，驱动全向底盘（最高 3 m/s）、带逆解的 Stewart 平台靶面、大俯仰 DM 电机、击球 LK 电机与气动 PWM。
- 六状态的击球状态机依次完成顶球、带硬件位置互锁的大俯仰倒伏避让、开环全扭矩挥拍以及串级 PID 收拍；独立的顶球状态机负责垂直上抛。
- 接收机断联、丢帧、失控保护或 CH6 急停都会触发硬件级联锁，整车立即停机。
- 长基线双目 + YOLO 视觉、气动 EKF 弹道跟踪与时优拦截规划以 submodule 形式接入，底层是 EtherCAT 主站（[EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)）与战队的第二代控制器库。

## 维护人员

- [HappyDog（HappyDog060713）](https://github.com/HappyDog060713)——工作空间的作者：24 次提交中的 22 次（创建于 2026 年 6 月 6 日）。
- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——2 次提交。

以上数字为默认分支上的公开贡献者统计。

## 所属

README 未注明。主控制器出自控制组成员之手，工作空间同时接入了视觉、跟踪与规划子模块——由控制组主导、跨组协作。

## 状态

已完成（Robocon 2026；最近推送于 2026 年 10 月 17 日；2 star）。部分子模块暂未公开；README 记录了 workspace 的结构。下一赛季的视觉系统测试方案另见 [27RC_Volleyball_testing_criteria](/projects/27rc-volleyball-testing-criteria)。

## 许可证

GitHub 未在该仓库中检测到许可证文件，仓库也未声明许可证。

仓库：[unnc-aim/26RC_Volleyball_ws](https://github.com/unnc-aim/26RC_Volleyball_ws)
