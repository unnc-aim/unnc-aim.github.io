---
title: "控制器栈"
description: "AIM 的控制器如何组合在一起：底层是自研的两层 EtherCAT 栈，上层是一族通用控制器，以及实现每一层的公开仓库——连同它们的维护者。"
maintainers:
  - Hang XU
  - Robert He（何思源）
  - HappyDog
  - HUINAN0213
  - lv_xin（杨聿新）
---

## 整体架构

AIM 的控制器建立在一套自研的两层 EtherCAT 栈之上。底层是开源在 AIMEtherCAT 组织的 EcatV2 Master：它把 SOEM 封装成 ROS 2 节点，从站拓扑、数据长度与任务映射全部写在 YAML 里，电机、IMU、遥控接收机以模块化任务接入，并针对实时内核与 CPU 核隔离做了优化（公开的往返延迟测试均值 0.241 ms）。自研的 STM32H750 / H723 + AX58100 从站板使用同一套协议，通过 CAN 驱动大疆、LK、达妙电机，并接入 DBUS / S.BUS 遥控器、DSHOT 与 PWM。

在这条总线之上，整车软件是一族"通用控制器"：Hub 负责在遥控器、自瞄、导航与裁判系统之间仲裁，底盘、云台、发射控制器共用同一个 `BaseController` 接口。第一代 universal_controller 为步兵与哨兵运行 1000 Hz 控制环；第二代把底盘控制器做成可复用模块——目前是差速，下一步是四轮独立转向——让 RoboMaster 与 Robocon 机器人共用一套代码。2026–27 届的新生在控制方向结业时要做的正是这件事：在 EtherCAT 主站之上，用带失控保护的 5 通道 S.BUS 遥控器驱动一台支持原地小陀螺的四舵轮全向底盘。

## 各层与各仓库

| 层 | 公开仓库 | 作用 | 维护者 |
| --- | --- | --- | --- |
| EtherCAT 主站 | [EcatV2_Master](https://github.com/AIMEtherCAT/EcatV2_Master)——[页面](/projects/ethercat-foundation) | SOEM 封装为 ROS 2 节点，YAML 配置从站与任务，实时优化，安全重连；LGPL-2.1 | Hang XU（XBigRiceH），HappyDog、Robert He、Lijie Zhou 参与 |
| EtherCAT 从站 | [EcatV2_AX58100_H750_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H750_Universal)、[EcatV2_AX58100_H723_Universal](https://github.com/AIMEtherCAT/EcatV2_AX58100_H723_Universal) | STM32H750 / H723 + AX58100 从站板：SOES、FreeRTOS、动态下发任务，大疆 / LK / 达妙电机、遥控器、DSHOT、PWM | Hang XU（XBigRiceH） |
| 整车控制器（第一代） | [universal_controller](https://github.com/unnc-aim/universal_controller)——[页面](/projects/universal-controller) | 解释器 → Hub → 底盘 / 云台 / 发射控制器，1000 Hz，步兵与哨兵 | Robert He，lv_xin 与 Xiaoyan Gong 参与 |
| 排球机器人 | [26RC_Volleyball_ws](https://github.com/unnc-aim/26RC_Volleyball_ws)——[页面](/projects/26rc-volleyball-ws) | 1000 Hz 的 VolleyballHub：S.BUS、全向底盘、Stewart 平台逆解、击球与顶球状态机、失控保护 | HappyDog，Robert He 参与 |
| Robocon 2026 R1 / R2 | [26RC_R1_controller](https://github.com/unnc-aim/26RC_R1_controller)、[26RC_R1_arm_controller](https://github.com/unnc-aim/26RC_R1_arm_controller)、[26RC_R2_arm_controller](https://github.com/unnc-aim/26RC_R2_arm_controller)、[suction_control](https://github.com/unnc-aim/suction_control)——[页面](/projects/robocon-2026-controllers) | R1 主控制器、经 EtherCAT 的 R1 / R2 机械臂控制器、吸盘机构 | HUINAN0213、lv_xin、Robert He、Lijie Zhou |
| 哨兵决策 | [27UL_Sentry_behavior](https://github.com/unnc-aim/27UL_Sentry_behavior)、[BehaviorTree.ROS2](https://github.com/unnc-aim/BehaviorTree.ROS2)、[27UL_Sentry_pb_omni_pid_pursuit_controller](https://github.com/unnc-aim/27UL_Sentry_pb_omni_pid_pursuit_controller)——[页面](/projects/sentry-decision-layer) | 运行在战队 BehaviorTree.ROS2 副本上的战斗 / 撤退 / 恢复行为树；面向全向底盘的 PID 跟踪 Nav2 插件 | 孔子瑄（Zixuan Kong）、AnthonyBvvd、SHENJLYL |
| 培养 | [Computing/Control](https://github.com/unnc-aim/aim-2627-rookie-courses/tree/main/Computing/Control)、[aim-2627-control-final-assessment](https://github.com/unnc-aim/aim-2627-control-final-assessment)——[页面](/projects/control-track-2026-27) | 控制方向课程，以及在该栈之上构建四舵轮底盘控制器的入队考核 | Robert He（课程）、HappyDog（考核） |

除这些公开仓库外，战队还保留部分赛季控制器为私有；它们未在此列出。

## 所属

控制组：控制方向的子方向是 AIMEtherCat 与 STM32，控制器框架与 EtherCAT 基础也是其课程的一部分。各仓库带有跨组贡献——Robocon 机械臂控制器与哨兵决策树来自算法组与导航组成员——各页面已分别注明。

## 状态

进行中（2026–27）。EtherCAT 主站始于 2025 年 7 月；第一代控制器始于 2026 年 3 月。

## 许可证

各仓库许可证不同，已分别在对应页面注明：EtherCAT 主站与从站板为 LGPL-2.1，unnc-aim 的各控制器仓库未声明许可证。

仓库：[github.com/AIMEtherCAT](https://github.com/AIMEtherCAT) 与 [github.com/unnc-aim](https://github.com/unnc-aim)
