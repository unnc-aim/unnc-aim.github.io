---
title: "Mastiff — 四足机器人运动控制学习平台"
description: "Mastiff：基于 Isaac Lab、PPO 与 RSL-RL 的四足机器人运动控制学习平台，面向本科生学期研究项目。由 Fuhua-Bot 搭建，Xiaoyan Gong 与周立杰扩展。"
maintainers:
  - Fuhua-Bot
  - Xiaoyan Gong
  - 周立杰（Lijie Zhou）
---

## 功能

- 围绕 12 自由度四足机器人 Mastiff（四条腿各含 HAA、HFE、KFE 关节；10010L 电机额定 40 Nm、峰值 120 Nm，PD 参数 Kp 80 / Kd 2.0）搭建的强化学习平台，面向本科生学期研究项目。
- 在 NVIDIA Isaac Sim 5.1 与 Isaac Lab 2.1 及以上环境中，用 RSL-RL 的近端策略优化（PPO）训练行走策略，并行环境 4096 个。注册了两个任务：`mastiff-flat-v0`（约 48 维观测，Actor [128, 64, 32]，3000 次迭代，RTX 4090 上约 1.5–2 小时）与 `mastiff-terrain-v0`（约 217 维观测，含 13 × 13 高度扫描，Actor [512, 256, 128]，5000 次迭代，4–6 小时）。
- 基于 Manager 的架构（Scene / Observations / Actions / Commands / Rewards / Terminations / Events / Curriculum），奖励沿用 ETH RSL：`track_lin_vel_xy_exp +5.0`、`feet_air_time +1.5`、`flat_orientation_l2 −2.0`、`base_height_l2 −20.0`、`dof_acc_l2`、`dof_torques_l2`、`action_rate_l2`、`undesired_thigh_contact −10.0`。
- 速度自适应地形课程：金字塔楼梯（正向与反向各 20%）、随机粗糙地面（20%）与高频金字塔斜坡（各 10%）。质量、摩擦与外力扰动的域随机化已写好但注释掉，留给学生自行开启。
- 实验性的 CPG 步态动作空间（`tasks/mdp/hexapod_cpg_action.py`），`train.py`、`play.py`、`random_agent.py` 与 `zero_agent.py` 脚本，以及关于添加奖励、RMA 风格历史观测与教师—学生蒸馏的教程章节。

## 维护人员

- [Fuhua-Bot](https://github.com/Fuhua-Bot)——2026 年 3 月 5 日创建仓库，并在 `master` 分支上搭起整个平台：工程骨架、Mastiff 的 USD 与配置、两个任务（3 次提交）。
- [Xiaoyan Gong（Calc1te）](https://github.com/Calc1te)——`calcite` 分支上的 26 次提交（2026 年 3 月 7 日至 7 月 30 日）：实验性 CPG 步态动作空间、高度扫描观测改为仅 Critic 可见、OpenVINO 导出支持与单一 CPG 配置类；Pull Request #1（"Mastiff Special Configured Version"）尚未合并。
- [Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie)——`123` 分支上的 9 次提交（2026 年 6 月）：关节修复、测试脚本更新与完成的 `zero_agent`。

由于后两位贡献者的工作位于尚未合并的分支，GitHub 的贡献者图只显示 Fuhua-Bot；以上署名依据全部分支的公开提交历史。

## 所属

README 未注明，GitHub 上也未分配团队。仓库前缀 `Control-` 与控制组的课程方向都指向控制组是发起方，而后续贡献者属于算法组——由控制组主导、跨组协作。

## 状态

进行中（最近推送于 2026 年 7 月 30 日）。战队 star 数最多的控制类仓库，6 star、1 fork（新生课程归档仓库的 star 更多）。README 页脚注明"最后更新：2026 年 3 月"。

## 致谢与许可证

构建于 NVIDIA Isaac Lab、RSL-RL 与 `legged_gym` 之上；README 引用 Rudin 等（CoRL 2022）、Miki 等（Science Robotics 2022）、RMA（CMU）、PPO、DreamWaQ、Walk These Ways、Parkour Learning 与 ANYmal Parkour。贡献指南要求在独立分支上工作、配置放在 `tasks/`、自定义函数放在 `tasks/mdp/`，并使用英文注释。

GitHub 未在该仓库中检测到许可证文件，仓库也未声明许可证。

仓库：[unnc-aim/Control-Quadruped-Isaaclab-Training](https://github.com/unnc-aim/Control-Quadruped-Isaaclab-Training)
