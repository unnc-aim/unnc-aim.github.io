---
title: "universal_controller"
description: "战队开源的第一代整车控制器，服务 RoboMaster 步兵与哨兵：遥控解释器、在遥控 / 自瞄 / 导航 / 裁判系统之间仲裁的 Hub，以及运行于 1000 Hz 循环的底盘、云台与发射控制器。主要作者：Robert He。"
maintainers:
  - Robert He（何思源）
  - lv_xin（杨聿新）
  - Xiaoyan Gong
---

## 功能

- 战队开源的第一代整车控制器，服务 RoboMaster 步兵与哨兵（launch 参数 `robot_type: infantry` 或 `sentry`）。它是[控制器栈](/projects/controller-stack)页面所述架构的第一版。
- 两个解释器节点 `VTMInterpreter` 与 `NDJInterpreter` 把 VT13 和大疆遥控接收机的输入归一为统一的 `UnifiedInput` 消息（100 Hz），拨杆档位、长按 / 短按、滚轮与扳机全部由 YAML 定义。
- `Hub` 按优先级融合多台遥控器（模拟量支持零值穿透），同时订阅 `/sp_vision/autoaim_command` 上的自瞄指令、Nav2 的 `/cmd_vel` 以及裁判系统的热量 / 功率约束与比赛状态，对底盘、云台、发射各自独立地进行 `EMERGENCY_STOP` / `NAVIGATION` / `AUTOAIM` / `MANUAL` 模式仲裁，再分发给三个控制器。
- `ChassisController`：四舵轮运动学、云台—底盘坐标变换、小陀螺速度抑制，支持大疆或 LK 电机。`GimbalController`：大疆 Pitch + LK Yaw，IMU 反馈、带前馈的串级 PID。`FireController`：摩擦轮与拨盘，`IDLE → LOADING → READY` 状态机，受裁判约束，单发 / 连发。
- 主控制环以 1000 Hz 运行；所有增益、编码器零点、话题与优先级集中在一份 `controller_params.yaml`。电机与传感器只通过 EtherCAT 话题访问，因此只要总线在 [EcatV2 主站](/projects/ethercat-foundation)里描述好，同一套代码就能跑在任何机器人上。

## 维护人员

公开提交历史（`main` 分支 66 次提交，2026 年 3 月 22 日至 4 月 3 日）：

- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——主要作者，48 次提交。
- [lv_xin（杨聿新，lvxin1024）](https://github.com/lvxin1024)——8 次提交。
- [Xiaoyan Gong（Calc1te）](https://github.com/Calc1te)——7 次提交。
- [Jiabao Cao（曹佳宝，oxoxox-oxox）](https://github.com/oxoxox-oxox)——2 次提交；[AnthonyBvvd](https://github.com/AnthonyBvvd)——1 次提交。

各分支承载赛季工作，例如 `27UL_Sentry`（最近一次提交 2026 年 9 月 26 日：添加导航云台跟随与自瞄切换）、`infantry`、`feature/chassis-power-limit`、`feat/rmsim-navigation-follow` 与 `test/odin-nav`。

## 所属

控制组：新生课程 README 把 universal_controller（"通用控制器接口架构（第一版）"）列为控制组的典型仓库。

## 状态

作为第一代控制器维护中（3 star；最近推送 2026 年 12 月 20 日）。第二代把底盘控制器做成可复用模块，见[控制器栈](/projects/controller-stack)页面。

## 许可证

GitHub 未在该仓库中检测到许可证文件，仓库也未声明许可证。

仓库：[unnc-aim/universal_controller](https://github.com/unnc-aim/universal_controller)
