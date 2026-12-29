---
title: "AIM 飞书 RoboMaster 助手"
description: "Robert He 用 Go 编写的飞书机器人：基于 rm-search 搜索论坛帖子、官方公告与 PDF，并由大模型生成日报、周报、月报，队员用自然语言即可订阅。"
maintainers:
  - Robert He（何思源）
---

## 功能

- 用 Go 编写的飞书机器人，把 RoboMaster 资料检索搬进战队群聊：私聊或在群里 @ 它即可用关键词检索 RoboMaster 资料。
- 搜索基于 rm-search——默认随 Compose 内置私有部署，也可指向公共实例 [search.scutbot.cn](https://search.scutbot.cn)——覆盖 RM Search 的数据源：论坛文章、问答与专栏、官网公告与 PDF 附件。结果以交互卡片返回，每页 5 条，可选大模型总结（"关闭总结" / "开启总结"）。
- 定时精选推送：队员用自然语言订阅（"订阅每日推送"、"订阅每周推送"、"订阅每天晚上9点推送"、"退订"）。日报默认 20:00，覆盖过去 24 小时与本周动态；周报周一推送，覆盖上周与本月动态；月报覆盖当月。时间窗口为空时自动放宽（本周 → 7 天 → 本月 → 30 天），卡片分为官网公告与论坛精选，由大模型挑选并生成摘要；群聊与私聊订阅均可，大模型不可用时退回原始列表。
- 通过 WebSocket 长连接接入飞书，无需公网地址。以 Docker Compose 一键部署，可连带私有 rm-search（PostgreSQL、Meilisearch 与 rm-search，镜像由战队 CI 构建并发布到 GHCR），状态存于 SQLite，日志按日轮转。

## 维护人员

[Robert He（何思源，hnrobert）](https://github.com/hnrobert)——唯一作者与维护者：2026 年 8 月 14 日至 25 日的全部 29 次提交，从最初的搜索与精选推送，到月度订阅、推送降级、时区解析、worker 池与 panic 恢复、all-in-one Compose、CI 与 Docker 镜像。发布版本 `v0.1.0`（2026 年 8 月 14 日）亦由其完成。提交遵循战队的 Conventional Commits 与 `aim-common-rules` 规范。

## 所属

算法组：新生课程 README 把飞书 RM 助手列在算法组的典型仓库之下。它是面向全队的工具。

## 状态

维护中。2026 年 8 月 14 日发布 `v0.1.0`；1 star。

## 上游与许可证

它依赖的 rm-search 搜索引擎是华南理工大学 SCUT Robot Lab 的 [scutrobotlab/rm-search](https://github.com/scutrobotlab/rm-search)（MIT；生产实例 [search.scutbot.cn](https://search.scutbot.cn)）。战队的 `unnc-aim/rm-search` 是该项目的 fork，见 [rm-search（部署）](/projects/rm-search)。

GitHub 未在该仓库中检测到许可证文件，仓库也未声明许可证。

仓库：[unnc-aim/aim-feishu-rm-assistant](https://github.com/unnc-aim/aim-feishu-rm-assistant)
