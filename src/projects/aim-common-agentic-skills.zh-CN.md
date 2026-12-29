---
title: "AIM Agentic Skills"
description: "面向 Claude Code、Cursor 与 Codex 的 agent skills：战队仓库与代码规范、SSH ControlMaster 工具、零依赖的 DJI 裁判系统协议查询与飞书通知。由周立杰创建，Robert He 维护。"
maintainers:
  - Robert He（何思源）
  - 周立杰（Lijie Zhou）
---

## 功能

- `aim-common-rules`：战队的仓库命名决策树（赛季 / 学年 / 可复用）、分支与 Conventional Commits 规则，Python（autopep8、isort、行宽 79）、C++（`.clang-format`、`.clang-tidy`）、TypeScript（Prettier、ESLint、pnpm）、Go（gofmt）、CMake 与 Markdown / YAML / JSON 的格式规范，VS Code 基线配置，以及约束 AI 代理不得自行提交或推送的规则：未经用户当次任务明确要求绝不 `git commit` / `git push`，`gh` 读取自由但写入需授权，禁止 AI 署名，任务结束时给出单行提交信息建议。
- `remote-exec`：基于 SSH ControlMaster 的持久连接远程执行工具，支持多主机。
- `dji-referee`：零依赖、离线的 DJI RoboMaster 裁判系统串口协议查询，内置 104 份预构建文档切片——可按关键词或 `0x0003` 之类的命令码查询。
- `feishu-notify`：任务完成后向飞书 webhook 推送通知。

安装：`npx skills add unnc-aim/aim-common-agentic-skills --skill aim-common-rules -g`。贡献方式是在 `.agent/skills/` 下新增一个带 `SKILL.md` frontmatter 的目录；联系通过 GitHub Issue 与 Pull Request。

## 维护人员

- [Robert He（何思源，hnrobert）](https://github.com/hnrobert)——现任主要维护者：2026 年 8 月 8 日至 10 月 7 日的 25 次提交，包括 `aim-common-rules` skill、许可证、TypeScript / Go / CMake / 文档规范、AI 代理 git 行为规则、仓库命名更新以及全部合并。
- [Lijie Zhou（周立杰，Gentle-Lijie）](https://github.com/Gentle-Lijie)——2026 年 3 月 8 日创建仓库，并编写了前三个工具类 skill：`remote-exec`、`dji-referee`（含零依赖版本）与 `feishu-notify`（11 次提交）。

仓库没有维护人员章节；以上分工依据公开的提交历史。

## 所属

跨组工具：未指定所属组；规范源自全组织共用的 `.github` profile，所有仓库都遵循它。

## 状态

维护中（36 次提交；最近推送于 2026 年 10 月 7 日）。暂无发布版本。

## 许可证

MIT（含许可证文件，采用英式拼写 `LICENCE`）。仓库：[unnc-aim/aim-common-agentic-skills](https://github.com/unnc-aim/aim-common-agentic-skills)
