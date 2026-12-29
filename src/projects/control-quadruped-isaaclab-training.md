---
title: "Mastiff — Quadruped Locomotion Training"
description: "Mastiff: a learning platform for quadruped locomotion control with Isaac Lab, PPO and RSL-RL for undergraduate semester projects. Set up by Fuhua-Bot, extended by Xiaoyan Gong and Lijie Zhou."
status: ongoing
year: 2026
funded: false
tags:
  - RL
  - Isaac Lab
  - PPO
  - quadruped
repo: https://github.com/unnc-aim/Control-Quadruped-Isaaclab-Training
creditType: original
owner: cross-team
maintainers:
  - Fuhua-Bot
  - Xiaoyan Gong
  - Lijie Zhou
home: true
order: 8
---

## What it does

- A reinforcement-learning platform built around Mastiff, a 12-degree-of-freedom quadruped (HAA, HFE and KFE joints on each of four legs; 10010L motors rated at 40 Nm with 120 Nm peaks, PD gains Kp 80 / Kd 2.0), designed for undergraduate semester research projects.
- Trains walking policies in NVIDIA Isaac Sim 5.1 with Isaac Lab 2.1 or newer and RSL-RL, using proximal policy optimisation (PPO) with 4096 parallel environments. Two tasks are registered: `mastiff-flat-v0` (about 48 observation dimensions, an actor of [128, 64, 32], 3000 iterations, roughly 1.5 to 2 hours on an RTX 4090) and `mastiff-terrain-v0` (about 217 dimensions including a 13 × 13 height scan, an actor of [512, 256, 128], 5000 iterations, 4 to 6 hours).
- A manager-based architecture (scene, observations, actions, commands, rewards, terminations, events, curriculum) with rewards that follow ETH RSL: `track_lin_vel_xy_exp +5.0`, `feet_air_time +1.5`, `flat_orientation_l2 −2.0`, `base_height_l2 −20.0`, `dof_acc_l2`, `dof_torques_l2`, `action_rate_l2`, `undesired_thigh_contact −10.0`.
- A velocity-adaptive terrain curriculum over pyramid stairs (forward and inverse, 20% each), random rough ground (20%) and high-frequency pyramid slopes (10% each). Domain randomisation over mass, friction and pushes is present but commented out for students to enable.
- An experimental CPG gait action space (`tasks/mdp/hexapod_cpg_action.py`), `train.py`, `play.py`, `random_agent.py` and `zero_agent.py` scripts, and tutorial sections on adding rewards, RMA-style history and teacher-student distillation.

## Maintainers

- [Fuhua-Bot](https://github.com/Fuhua-Bot) — created the repository on 5 March 2026 and set up the whole platform on the `master` branch: the scaffold, the Mastiff USD and configuration, and both tasks (3 commits).
- [Xiaoyan Gong (Calc1te)](https://github.com/Calc1te) — 26 commits on the `calcite` branch (7 March to 30 July 2026): the experimental CPG gait action space, height-scan observations moved to the critic only, OpenVINO export support and a single CPG configuration class; pull request #1 ("Mastiff Special Configured Version") is still open.
- [Lijie Zhou (周立杰, Gentle-Lijie)](https://github.com/Gentle-Lijie) — 9 commits on the `123` branch (June 2026): joint fixes, updated test scripts and the completed `zero_agent`.

Because the last two contributors' work sits on unmerged branches, GitHub's contributor graph shows only Fuhua-Bot; the credits above follow the public commit history of all branches.

## Ownership

Not stated in the README, and no GitHub team is assigned. The `Control-` repository prefix and the Control group's curriculum point to Control as the initiating group, while the follow-on contributors sit in the Algorithm group — Control-led, cross-group.

## Status

Ongoing (last push 30 July 2026). The most-starred of the team's control repositories with 6 stars and 1 fork (the rookie-course archive has more). The README's footer dates it "last updated: March 2026".

## Credits and licence

Built on NVIDIA Isaac Lab, RSL-RL and `legged_gym`; the README cites Rudin et al. (CoRL 2022), Miki et al. (Science Robotics 2022), RMA (CMU), PPO, DreamWaQ, Walk These Ways, Parkour Learning and ANYmal Parkour. The contribution guide asks for work on separate branches, configuration under `tasks/`, custom functions under `tasks/mdp/` and English comments.

GitHub detects no licence file in this repository, and none is claimed.

Repository: [unnc-aim/Control-Quadruped-Isaaclab-Training](https://github.com/unnc-aim/Control-Quadruped-Isaaclab-Training)
