---
title: "2026–27 新生课程"
description: "2026–27 新生课程：共同核心课（Python、Linux、C++、ROS 2）与控制、导航、算法、机械方向课，附考核作业与入队考核。由六位公开列名的课程维护者维护。"
maintainers:
  - Robert He（何思源）
  - Xiaoyan Gong
  - Animex77
  - lv_xin（杨聿新）
  - HappyDog
  - AnthonyBvvd
---

## 内容

- AIM Robotics 战队 2026–27 学年全体新成员的培训课程。设计算与机械两个方向，下分四个组：计算方向下的控制、导航、算法，以及机械方向。
- 共同核心课：`01-Python`（三讲）、`02-Linux`（两节）、`03-Cpp`（两讲）与 `04-ROS2`；方向课从 `05` 起编号（例如 `Algorithm/05-OpenCV`、`Navigation/05-Nav2`）。
- 自 2026–27 起，电控组更名为控制组，导航从算法组独立，算法组聚焦视觉方向（自瞄 / 雷达）。README 写明各组职责：控制让机构精确执行动作（电机、底盘、云台、发射机构；C++、STM32、EtherCAT、RTOS）；导航让机器人知道在哪、要去哪、怎么走（ROS 2、SLAM、规划算法）；算法负责除导航和控制之外的全部——视觉、裁判系统协议、数据工具与整车集成；机械负责设计与组装本体（Inventor、机械原理、有限元）。
- 考核作业以模板仓库发布、由 GitHub Actions 评分；寒假期间各组发布入队考核。控制方向及其考核有单独页面：[控制方向与 2026–27 入队考核](/projects/control-track-2026-27)。

## 维护人员

README 公开的维护人员名单列出六人：

- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——仓库负责人：2026–27 学年按平行组目录的重构、`01-Python` 各讲、`ENV_SETUP.md`、顶层 README 以及全部 Pull Request 的合并（67 次提交中的 44 次）。
- [Xiaoyan Gong（Calc1te）](https://github.com/Calc1te)——`Algorithm/05-OpenCV`（cv introduction、PnP）。
- [Animex77](https://github.com/Animex77)——列名维护者；`02-Linux` 课程引用的 [Linux 教程](https://github.com/Animex77/linux-tutorial)的作者，课程中称其"由 UNNC-AIM 前队长整理"。
- [lv_xin（杨聿新，lvxin1024）](https://github.com/lvxin1024)——`04-ROS2`，面向 ROS 2 Jazzy 重做。
- [HappyDog（HappyDog060713）](https://github.com/HappyDog060713)——控制组课程作业（`Control/cw_robot_ws`）。
- [AnthonyBvvd](https://github.com/AnthonyBvvd)——列名维护者。

课程内容同样来自全队：`03-Cpp` 课程由 [Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie) 编写（内容、结构与例题），`02-Linux` 各节由 [calcury（蒋圣钦）](https://github.com/calcury) 编写（WSL 修复、`cp` / `mv`、SSH 隧道、`ufw`），面向对象编程教程内容由 [Jiabao Cao（曹佳宝，oxoxox-oxox）](https://github.com/oxoxox-oxox) 提供，导航组课程来自 [SHENJLYL](https://github.com/SHENJLYL)（Nav2 第 0 讲与离线 3D Playground）与 [Zixuan Kong（孔子瑄，LingDuColchicine）](https://github.com/LingDuColchicine)（行为树），SLAM 课件由一位匿名贡献者提供。

## 所属

跨组：课程覆盖全部四个组，GitHub 上未指定团队。README 的维护人员名单即是战队对仓库负责人的公开说明。

## 状态

进行中（2026–27 学年）。它是战队被 fork 最多的仓库——11 次 fork，来自新队员的课程作业。课程总览见 [unnc-aim/aim-rookie-courses](https://github.com/unnc-aim/aim-rookie-courses)；上一学年资料归档于 [unnc-aim/aim-2526-rookie-courses](https://github.com/unnc-aim/aim-2526-rookie-courses)。

## 许可证

GitHub 未在该仓库中检测到许可证文件：资料公开可见，但未声明许可证。

仓库：[unnc-aim/aim-2627-rookie-courses](https://github.com/unnc-aim/aim-2627-rookie-courses)
