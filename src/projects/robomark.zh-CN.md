---
title: "RoboMark"
description: "图像数据标注与批量预标注平台：人工标注、调用视觉推理服务生成候选框、统一审核工作台，导出 YOLO、Darknet 与 COCO 格式。由周立杰设计并主导开发。"
maintainers:
  - 周立杰（Lijie Zhou）
  - Robert He（何思源）
---

## 功能

- 图像数据标注与批量预标注平台：管理数据集、人工标注、调用自建视觉推理服务，并在同一工作台审核候选框后导出训练标签。
- 数据集与导入：目录扫描、批量导入，以及 YOLO、DJI ROCO 与 RC2026-wulin 数据集的导入器；用户与角色基于 JWT。
- 人工标注支持矩形与四点 / 八点多边形、快捷键、撤销与重做。
- 推理端点支持 vLLM、OpenAI 兼容接口或任意自定义 HTTP JSON 服务，可配置请求模板与坐标映射。后台预标注 worker 运行在带租约的 MySQL 任务队列上：先做抽样验证再跑全量批次，支持取消与重试，提示词可复用。
- 人工审核：保存草稿与明确通过是两个独立操作；导入带版本校验与幂等性；每张图像保留对话式推理轨迹及 token 与 TPS 指标。
- 导出为 Ultralytics YOLO、Darknet 与 COCO 格式，按 train / val / test 切分并打包 ZIP；管理后台提供成员贡献统计。
- 前端为 Vue 3、Vite 7、Element Plus 与 Pinia；后端为 Python 3.10+、FastAPI 与 PyMySQL；存储为 MySQL 8.0；`dev.sh` 一键启动。公开演示站：[robomark.lijie.space](https://robomark.lijie.space)。

## 维护人员

- [Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie)——应用的架构师与唯一作者：109 次提交中的 105 次，从 2026 年 1 月 29 日的首次提交到 10 月 28 日。其个人主页 [lijie.space](https://lijie.space) 上把 RoboMark 列为作品。
- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——部署基础设施：`sslly-nginx/` 中的 nginx 配置与部署 / 同步脚本（4 次提交，2026 年 1 月 31 日）。

仓库没有维护人员章节；作者信息取自公开的提交历史。

## 所属

算法组：2026–27 新生课程 README 把 RoboMark 列在算法组的典型仓库之下（各组典型仓库 › 算法组）。按战队的仓库命名规则，它属于可复用的"品牌"仓库，而非一次性的赛季仓库。

## 状态

进行中（109 次提交，最近推送于 2026 年 10 月 28 日；2 star、1 fork）。README 说明开发直接在 `main` 分支进行，不走 Pull Request 流程。路线图列出标注框复制 / 粘贴、键盘微调、自动保存、任务分派、协作反馈、视频与分割标注。本页仅介绍平台本身，部署方式请查看仓库。

## 致谢与许可证

如 README 所致谢，构建于 Vue、FastAPI、Element Plus 与 Ultralytics 之上。

README 带有 MIT 徽章和"MIT License"一节，但仓库中并不存在许可证文件，GitHub 因此未检测到许可证。在补充 `LICENSE` 文件之前，应将其视为"源码公开"（source-available），而非 MIT 许可。

仓库：[unnc-aim/RoboMark](https://github.com/unnc-aim/RoboMark)
