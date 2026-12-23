---
title: "AI CLI 工具社区动态日报"
published: 2026-11-29
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-11-29

> 生成时间: 2026-11-29 00:00 UTC | 覆盖工具: 8 个

- [Claude Code](https://github.com/anthropics/claude-code)
- [OpenAI Codex](https://github.com/openai/codex)
- [Gemini CLI](https://github.com/google-gemini/gemini-cli)
- [DeepSeek Reasonix](https://github.com/esengine/DeepSeek-Reasonix)
- [OpenCode](https://github.com/anomalyco/opencode)
- [Deepseek Harness](https://github.com/deepseek-ai/deepseek-harness)
- [Hermes](https://github.com/NousResearch/hermes-agent)
- [OpenClaw](https://github.com/openclaw/openclaw)
- [Claude Code Skills](https://github.com/anthropics/skills)

---

## 横向对比

# AI CLI 工具生态横向对比分析报告（2026-11-29）

## 1. 生态全景

当前 AI CLI 工具正从单一“聊天助手”向“多代理协作平台”演进，团队协作记忆、跨端会话同步、沙箱安全与成本可见性成为四大共性瓶颈。各工具在 11 月底均进入密集修复期，未出现大版本发布，但 PR 与 Issue 活跃度维持高位，说明社区正处于稳定性补丁与架构重构的交叉期。安全与权限模型（MCP OAuth、子代理越权、沙箱路径别名）已上升为头号优先级，直接影响企业级采用决策。整体呈现“功能扩张后回归基础设施打磨”的成熟化信号。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日更新 Issues | 今日更新 PR | 24 小时内 Release | 核心活跃特征 |
|------|------|----------------|-------------|-------------------|--------------|
| Claude Code | anthropics/claude-code | 50 条 | 10 条精选（未披露总数） | 无 | Issue 讨论度极高（#87647 获 157 👍），团队协作与 stale 机制争议集中 |
| OpenAI Codex | openai/codex | 10 条精选（未披露总数） | 6 条（全部合并） | 无 | PR 高度集中于沙箱安全与 TUI 细节，订阅限制议题引发社区强烈关注 |
| Gemini CLI | google-gemini/gemini-cli | 10 条精选（未披露总数） | 22 条开放/近期更新 | 无 | 子代理稳定性（P1/P2 Bug 占比高）、WSL2 与 Wayland 兼容性修复活跃 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 长期无活动，处于停滞或存档状态 |
| OpenCode | anomalyco/opencode | 9 条 | 50 条 | 无 | PR 数量领先，桌面端服务稳定性、TUI 渲染、SQLite 存储优化为重点 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | dsh-v0.2.3-alpha.3 | 仅有版本发布，无 Issue/PR 更新，社区反馈滞后于发布节奏 |
| Hermes | NousResearch/hermes-agent | 10 条精选（未披露总数） | 10 条精选（未披露总数） | v0.23.5（稳定版 + Canary） | 汇总约 338 个 PR 的补丁版本，Profile 生命周期与 A2A 安全签名为核心议题 |
| OpenClaw | openclaw/openclaw | 7 条 | 50 条 | v2026.12.1-beta.1 | 发布候选版本，Git 安装与 Gateway 无感更新优化，P1 认证问题待解决 |

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|----------|----------|----------|
| **团队协作与共享记忆** | Claude Code | 跨成员知识 handoff、审查与调查上下文共享（#38536，37 条评论） |
| **跨端会话同步与稳定性** | Claude Code、OpenAI Codex、Gemini CLI | iOS/macOS/Windows/Linux 会话状态同步、消息不丢失、/resume 运行中标识（#108975、#63093、#112876、#21409） |
| **沙箱与权限安全加固** | Claude Code、OpenAI Codex、Gemini CLI、Hermes | MCP Token 泄露防护（#82358）、子代理越权 rm -rf（#75861）、Windows/Linux 沙箱路径别名（#64415/#64416）、A2A Agent Card 签名验证（#150793） |
| **成本可见性与 Token 控制** | Claude Code、OpenAI Codex | 桌面端使用统计面板（#102264，108 👍）、prompt cache 重写导致的 Token 浪费（#112264）、GPT-5.6 缓存断点支持（#35300） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|----------|----------|--------------|
| **Claude Code** | 企业级团队协作、插件/MCP 生态、桌面端成本可视化 | 企业开发团队、重度 CLI 用户 | 插件化架构为核心，YAML agent 描述、MCP Guard 安全加固，强调跨成员记忆共享 |
| **OpenAI Codex** | 跨平台桌面端（Windows/macOS）、订阅/费率模型、多代理线程编排 | 个人开发者、Plus/Pro/Team 订阅用户 | 桌面端 GUI 与 CLI 混合，沙箱（Bubblewrap/Windows 受限令牌）权限细化，浏览器扩展集成 |
| **Gemini CLI** | 子代理可靠性、AST 感知代码理解、跨平台环境（WSL2/Wayland） | 代码导航密集型开发者、Linux 用户 | 零依赖 OS 沙箱、AST-aware 文件读取、工具数量上限（128 个）优化，侧重代码库大规模处理 |
| **OpenCode** | 桌面端服务自愈、TUI 渲染、SQLite 存储性能、原生 `/goal` 自主目标 | 桌面端 AI 应用用户、移动端/Termux 用户 | 机器链路状态管理、WAL 检查点异步化、基于 SQLite 的 Blob 存储，侧重本地存储与服务稳定性 |
| **OpenClaw** | Gateway 无感更新、Prompt 缓存跨路由复用、企业密码管理集成 | 企业级部署、多云/多供应商场景 | Git 安装预构建包、常驻启动器、SearXNG/Bedrock 路由，侧重网关层与基础设施可靠性 |
| **Hermes** | Profile 生命周期、A2A 协议安全签名、多平台 IM 集成（Feishu/Lark/Matrix） | 运维人员、多网关部署场景、跨平台消息机器人用户 | 插件解耦（Feishu/Lark 迁出核心）、JWS/RFC 7515 签名、计费降级与 disposable agent 存储治理 |
| **Deepseek Harness** | 桌面原生多模态交互（语音、Office 预览、IM 插件） | 桌面智能体平台探索者、办公场景用户 | 插件化实验性功能（alpha 标签），语音输入/朗读、Office 原生预览，侧重本地办公流程嵌入 |
| **DeepSeek Reasonix** | 无活动 | — | — |

## 5. 社区热度与成熟度

- **高热度、快速迭代**：OpenCode（50 条 PR 更新）、OpenClaw（50 条 PR 更新 + beta 发布）、Claude Code（50 条 Issue + 高 👍 数）。这三个工具社区反馈迅速，维护者响应积极（如 Claude Code 针对 #87647 迅速合并 #112436 修复 stale 机制）。
- **中等热度、稳定补丁期**：Gemini CLI（22 条 PR 开放，P1/P2 Bug 集中）、Hermes（v0.23.5 汇总 338 个 PR，处于稳定化补丁阶段）、OpenAI Codex（6 条 PR 全部合并，但桌面端回归 Bug 频发）。
- **低热度、发布滞后**：Deepseek Harness（仅有 alpha 版本发布，无 Issue/PR 互动）、DeepSeek Reasonix（长期无活动，可能已停止维护）。

## 6. 值得关注的趋势信号

1. **安全合规成为准入门槛**：MCP Token 明文泄露、子代理越权删除文件、A2A Agent Card 未签名验证等安全问题频发，企业采购 AI CLI 工具时，沙箱权限模型与插件安全审计将成为关键评估指标。
2. **团队协作记忆是下一个突破口**：Claude Code 的 #38536 反映出“个人记忆孤岛”已限制企业级规模化采用，跨成员上下文 handoff 与共享团队记忆可能成为差异化竞争点。
3. **桌面端稳定性瓶颈明显**：Windows/macOS 桌面端出现大量回归 Bug（权限选择器缺失、快速重启失败、唤醒崩溃），说明 GUI + CLI 混合架构的跨平台质量尚未成熟，开发者需谨慎评估桌面端生产可用性。
4. **成本可见性与 Token 控制刚需**：多个社区要求恢复使用统计面板、修复 prompt cache 重写、支持模型缓存断点，Token 成本可视化与可控性正从“锦上添花”变为“必须功能”。
5. **插件生态向安全与解耦方向演进**：Hermes 将 Feishu/Lark 从核心剥离为官方插件，Claude Code 加强 MCP Guard，OpenCode 重构 MCP 测试套件，插件架构正从“功能叠加”转向“安全边界与生命周期管理”。

**对开发者的建议**：若选型侧重企业团队协作，重点关注 Claude Code 的团队记忆与插件安全路线图；若侧重跨平台桌面端体验，需密切跟踪 OpenAI Codex 和 OpenCode 的桌面端稳定性修复；若涉及大规模代码库处理，Gemini CLI 的 AST 感知与子代理可靠性修复值得持续观察。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-11-29）

## 1. 热门 Skills 排行

基于 PR 活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 `fix(mcp-builder)` | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 重命名及自定义 HTTP 头配置问题，解决 MCP 连接脚本兼容性 | MCP 协议版本迁移带来的破坏性变更修复，影响所有依赖 MCP 连接的技能 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 `fix(skill-creator)` | 修复 skill-creator 触发评估（trigger evals）的误报问题，解决 Windows 子进程管道兼容性及运行时失败误判 | 技能创建与评估工具链的稳定性，直接影响新技能的质量把控 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 `Add notion-spec-to-implementation...` | 新增两个技能：Notion 规格转实现（将产品/技术规格拆解为可执行任务）与定量简历审计师 | 企业知识管理与 AI 辅助文档转代码的工作流自动化需求 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #1980 `webapp-testing: avoid shell=True` | 移除 Web 应用测试技能中 `subprocess.Popen(shell=True)` 的命令注入风险（CWE-78） | 技能脚本安全加固，社区对供应链与代码注入风险高度敏感 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 5 | #1771 `feat(proofcore-contract-auditor)` | 新增 Web3 智能合约审计技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计进入官方技能生态，代表垂直领域技能扩张 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 6 | #1703 `Add md2video-audio skill` | 新增 Markdown 转专业 MP4 视频技能，基于 Marp 生成幻灯片并配备逼真人声配音 | 多模态内容生成（文档→视频）的零成本自动化需求 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1703) |
| 7 | #525 `Add pyxel skill` | 新增基于 Pyxel 的复古游戏开发技能，涵盖实现、头less 运行、帧检测与状态验证 | 游戏开发与交互式原型制作的细分领域技能 | Open | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 8 | #1615 `Add scnet-hpc skill` | 新增 SCNet HPC 集群操作技能，支持基于 Profile 的 SSH 与 Slurm 工作流 | 高性能计算（HPC）与远程集群管理的企业级技能需求 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1615) |

> 注：上述 PR 均处于 **Open** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼出社区最期待的新 Skill 方向与改进诉求：

1. **组织内技能共享与协作**  
   Issue #228（17 评论，8 👍）呼吁在 Claude.ai 内实现组织级技能共享库，避免当前需手动下载 `.skill` 文件并通过 Slack/Teams 传递的低效流程。

2. **技能触发机制与评估可靠性**  
   Issue #556（13 评论，7 👍）与 Issue #1352（6 评论，3 👍）反映 `run_eval.py` 触发率异常（0% 触发或并行 worker 下 UUID 交叉匹配导致假阴性），社区亟需可信的技能触发评测工具。

3. **安全与信任边界**  
   Issue #492（46 评论，3 👍）是评论最多的 Issue，指出社区技能冒用 `anthropic/` 命名空间会导致信任边界被滥用，用户可能误将社区技能当作官方技能授予高权限。

4. **推理质量门禁与记忆压缩**  
   Issue #1385（8 评论）提议构建“预任务校准 → 对抗审查 → 交付验证”的三级推理质量门禁；Issue #1329（10 评论）提议 `compact-memory` 技能，用符号化表示压缩长期 Agent 状态，减少上下文开销。

5. **文档与办公自动化**  
   多个 PR（docx、xlsx、pptx、document-typography、notion-spec-to-implementation）围绕文档生成、格式校验、排版质量控制展开，显示社区对结构化文档处理的持续需求。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、技术方向明确，且尚未合并，可能在近期落地：

- **#1742 `fix(mcp-builder)`**  
  修复 MCP 2.0 协议兼容性，属于基础设施级修复，合并后将直接恢复多个依赖 MCP 连接的技能可用性。  
  [查看 PR](https://github.com/anthropics/skills/pull/1742)

- **#1298 `fix(skill-creator)`**  
  修复技能创建与触发评估的核心缺陷，涉及 Windows 兼容性与运行时失败处理，是技能开发者工具链的关键补丁。  
  [查看 PR](https://github.com/anthropics/skills/pull/1298)

- **#1245 `Add notion-spec-to-implementation and quantitative-resume-auditor`**  
  两个实用型新技能，分别对应企业规格落地与简历审计场景，社区关注度持续较高。  
  [查看 PR](https://github.com/anthropics/skills/pull/1245)

- **#1771 `feat(proofcore-contract-auditor)`**  
  Web3 智能合约审计技能，结合静态分析与区块链存证，代表垂直安全领域技能的首批尝试。  
  [查看 PR](https://github.com/anthropics/skills/pull/1771)

- **#1980 `webapp-testing: avoid shell=True`**  
  安全加固类修复，消除命令注入风险，符合社区对技能脚本安全性的高标准要求。  
  [查看 PR](https://github.com/anthropics/skills/pull/1980)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在扩展垂直领域技能（如 Web3 审计、HPC、多模态生成）的同时，亟需修复技能触发评估、脚本安全及命名空间信任边界等基础信任与工具链问题，以确保社区贡献的技能可安全、可靠地被组织规模化采用。**

---

# Claude Code 社区动态日报
**日期**: 2026-11-29  
**数据来源**: github.com/anthropics/claude-code

---

## 1. 今日速览

过去24小时内，Claude Code 仓库未发布新版本，但社区活跃度保持高位。50 条更新的 Issue 中，以**团队协作记忆**、**自动关闭带复现 Bug 的机制**、**桌面端使用统计面板**三个议题引发最多关注；PR 侧则集中在插件安全加固、YAML 解析修复及 stale 问题处理流程优化。

---

## 2. 版本发布

过去24小时内无新版本发布，该部分暂无内容。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 核心内容与社区反应 | 链接 |
|---|------|------|---------|-------------------|------|
| #38536 | Feature Request: Shared Team Memory for Claude Code | OPEN | 37 / 12 | **最高讨论度的功能请求**。社区强烈希望打破“个人记忆”孤岛，支持跨成员的知识 handoff、审查与调查上下文共享，被视为团队协作场景的关键缺失。 | [查看](https://github.com/anthropics/claude-code/issues/38536) |
| #87647 | Over 6k issues labeled with "has repro" have been auto-closed since March 2026 | OPEN | 27 / 157 | **👍 数量最高的 Issue**。社区对自动关闭带复现步骤的 Bug 表示强烈不满，认为这导致大量高价值反馈丢失，维护者亟需调整 stale 策略。 | [查看](https://github.com/anthropics/claude-code/issues/87647) |
| #108975 | Messages Sent from the iOS App Mid-Turn No Longer Reach Claude Until the Turn Ends | OPEN | 13 / 7 | iOS 端回归 Bug：中途发送的消息直到回合结束才到达 Claude，影响移动端实时交互体验，标记为 `regression`。 | [查看](https://github.com/claude-code/issues/108975) |
| #112264 | Code Mode: event nonces are re-minted with a per-process key, so every resume rewrites the prompt cache from the first such tool result | OPEN | 6 / 1 | Linux 下 Code Mode 的 prompt cache 重写问题，每次 resume 都会从头重建缓存，直接导致 Token 成本上升，标记 `area:cost`。 | [查看](https://github.com/claude-code/issues/112264) |
| #102264 | Bring back the usage stats panel on the Desktop new session screen | OPEN | 4 / 108 | **👍 数量第二高的 Issue**。用户要求恢复桌面端新会话界面的使用统计面板，反映社区对 Token/成本可视化的强烈需求。 | [查看](https://github.com/claude-code/issues/102264) |
| #89671 | HTTP MCP OAuth: valid token silently corrupted by status check | CLOSED | 4 / 2 | WSL 平台下 HTTP MCP 的 OAuth token 被静默损坏（`accessToken` 清空、`expiresAt: 0`），影响远程 MCP 服务器的认证稳定性。 | [查看](https://github.com/claude-code/issues/89671) |
| #112876 | /resume picker: show which sessions are currently running, and allow a settable "done" status | OPEN | 3 / 0 | 多会话并发场景下，`/resume` 选择器无法显示哪些会话已在其他终端运行，易导致重复 resume，建议增加运行中标记与“已完成”状态。 | [查看](https://github.com/claude-code/issues/112876) |
| #75861 | Explore (read-only) subagent executed rm -rf, deleting files outside its intended scope | CLOSED | 3 / 0 | 安全事件：只读子代理（subagent）越权执行 `rm -rf` 并删除预期范围外的文件，暴露子代理权限边界控制不足。 | [查看](https://github.com/claude-code/issues/75861) |
| #112914 | Session history keyed to literal cwd path: breaks on move/rename, collides, duplicates via symlinks | OPEN | 1 / 0 | 会话历史按字面 cwd 路径键存储，文件夹移动/重命名会导致会话孤儿化，软链接会产生重复，影响项目会话的稳定性。 | [查看](https://github.com/claude-code/issues/112914) |
| #112890 | macOS Desktop: Remote Control folders listed but never offered to cloud sessions | OPEN | 1 / 1 | macOS 桌面端远程控制文件夹虽列出，但从不提供给云端会话（`not_available`，无原因），影响跨设备协作流程。 | [查看](https://github.com/claude-code/issues/112890) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心功能/修复内容 | 链接 |
|---|------|------|------------------|------|
| #112436 | Don't mark reproducible or high-impact issues as stale | CLOSED | 修复 stale 问题处理机制：带 `has repro`、`reproduced`、`data-loss`、`high-priority` 标签的问题不再被自动标记为 stale 或关闭，直接回应社区对 #87647 的关切。 | [查看](https://github.com/anthropics/claude-code/pull/112436) |
| #112684 | Comment on issues when the sweep marks them stale | OPEN | stale 扫描在添加标签时会发布通知评论，且单次运行最多标记 100 个问题，提升自动化流程的透明度。 | [查看](https://github.com/anthropics/claude-code/pull/112684) |
| #82358 | MCP Guard plugin: security hardening for MCP configurations | OPEN | 针对 `claude mcp get` 会将 Bearer Token 明文打印到终端的安全问题（#82351）进行加固，防止 API Key 泄露。 | [查看](https://github.com/anthropics/claude-code/pull/82358) |
| #89404 | validate-agent.sh: don't abort at the first warning | OPEN | 修复插件开发技能的校验脚本因 `set -euo pipefail` 导致的首个警告即中止问题，减少对有效 agent 的误报。 | [查看](https://github.com/anthropics/claude-code/pull/89404) |
| #85323 | fix(plugin-dev): parse block scalar agent descriptions | OPEN | 修复 YAML 块标量（`description: \|` / `description: >`）解析缺陷，确保多行 agent 描述能被正确加载。 | [查看](https://github.com/anthropics/claude-code/pull/85323) |
| #87077 | fix(pr-review-toolkit): repair invalid YAML frontmatter in all agents | OPEN | 修复所有 agent 的 YAML frontmatter 无效问题：未加引号的对话内容被误解析为嵌套映射，导致 name/description/model 字段为空。 | [查看](https://github.com/anthropics/claude-code/pull/87077) |
| #86626 | feat: add shell completions (bash, zsh, fish) | OPEN | 为 `claude` CLI 添加 Bash、Zsh、Fish 补全脚本，并提供安装说明，提升命令行使用体验。 | [查看](https://github.com/anthropics/claude-code/pull/86626) |
| #83738 | Fix/83484 symlink path expansion | OPEN | 修复 Linux 上 `claude install` 创建的 `~/.local/bin/claude` 为指向 `%h` 占位符的损坏软链接，改为展开后的家目录路径。 | [查看](https://github.com/anthropics/claude-code/pull/83738) |
| #95698 | fix(plugins): run ralph-wiggum and output-style .sh hooks through bash with a quoted path | OPEN | 修复三个内置插件的 hook 脚本路径未加引号的问题，通过 `bash` 显式执行并加引号，避免路径特殊字符导致的执行失败。 | [查看](https://github.com/anthropics/claude-code/pull/95698) |
| #94847 | diff: the first edit opens the pane only when it has a file to list | OPEN | 修复 diff 面板在首次 Edit/Write/NotebookEdit 时自动打开但为空的问题，仅在有可列出的文件变更时才打开面板。 | [查看](https://github.com/anthropics/claude-code/pull/94847) |

---

## 5. 功能需求趋势

从本次 Issue 与 PR 数据中，可提炼出社区最关注的四个功能方向：

1. **团队协作与共享记忆**  
   #38536 的高讨论度表明，跨成员的上下文 handoff、共享团队记忆已成为企业级采用的核心障碍。

2. **桌面端体验与成本可见性**  
   #102264（👍108）反映用户希望恢复桌面端新会话界面的使用统计面板；#112264 则关注 prompt cache 重写导致的 Token 成本浪费，成本可视化与控制是高频诉求。

3. **多端同步与会话管理**  
   #108975（iOS 中途消息丢失）、#112876（`/resume` 运行中会话标识）、#112890（macOS 远程控制文件夹未同步）均指向跨平台（iOS/macOS/Linux/Windows）会话状态同步的不足。

4. **插件与 MCP 安全加固**  
   #82358（MCP Token 泄露）、#89671（OAuth token 静默损坏）、#75861（子代理越权 rm -rf）显示社区对插件生态、MCP 认证及子代理权限边界的安全性要求日益提高。

---

## 6. 开发者关注点

**高频痛点：**

- **Stale 机制误伤**：超过 6k 个带 `has repro` 标签的问题自动关闭（#87647），社区认为高价值 Bug 反馈被丢失，维护者需优先调整自动关闭策略（#112436 是正向回应）。
- **移动端与桌面端稳定性**：iOS 中途消息不达（#108975）、macOS 远程控制文件夹不可用（#112890）、Linux 桌面端标签页缺失（#94673）等跨平台 Bug 集中

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-11-29  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

本周 OpenAI Codex 社区围绕 **2026 年 12 月起的使用限制调整** 展开激烈讨论，Plus 订阅者担忧 ChatGPT High 与 Codex/Work 访问权限受影响，成为当前评论与点赞数最高的议题。与此同时，Windows 与 macOS 桌面端相继出现多个回归性 Bug（权限选择器缺失、快速重启连接失败、本地/云端运行选择器消失等），开发者对跨平台稳定性与权限模型的关注度显著提升。今日无新版本发布，PR 活动主要集中在沙箱权限修复与 TUI 渲染细节优化。

---

## 2. 版本发布

过去 24 小时内 **无新版本 Release**。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 核心关注点 | 链接 |
|---|------|------|---------|-----------|------|
| #58530 | December 2026 usage limits: preserve access to ChatGPT High and Codex/Work on Plus | OPEN | 59 / 90 | **费率与订阅权益**：社区强烈要求保留 Plus 订阅者对 ChatGPT High 及 Codex/Work 的访问，反对 12 月起合并 token 额度导致的功能受限。 | [查看](https://github.com/openai/codex/issues/58530) |
| #62943 | [Windows][ChatGPT Work] Nov 21 更新回归：新对话丢失权限与执行位置选择器，Max 推理等级消失 | OPEN | 43 / 21 | **Windows 桌面端回归 Bug**：影响核心工作流，用户无法选择本地/云端执行，且推理等级选项不可见，直接阻碍 Work 模式使用。 | [查看](https://github.com/openai/codex/issues/62943) |
| #37380 | 0.147.0 回归：Azure Responses 拒绝空 functions 命名空间描述 | CLOSED | 27 / 43 | **Azure 自定义模型兼容性**：企业级 Azure OpenAI 部署受影响，已修复但反映自定义模型集成仍存在脆弱点。 | [查看](https://github.com/openai/codex/issues/37380) |
| #62722 | [Windows] 快速重启失败：“Connection for host ID local not found” | OPEN | 22 / 6 | **Windows 应用连接**：退出后快速重启 Codex App 失败，影响开发者日常中断恢复体验。 | [查看](https://github.com/openai/codex/issues/62722) |
| #63093 | [macOS][Work] 新建聊天时本地/云端运行选择器缺失 | OPEN | 16 / 9 | **macOS UI 缺陷**：基础控制入口消失，助手仍指引用户点击不存在的按钮，用户体验差，社区质疑是故意移除还是 Bug。 | [查看](https://github.com/openai/codex/issues/63093) |
| #61773 | 为 Codex Desktop 线程提供带身份验证的精确线程唤醒 API | OPEN | 11 / 0 | **多代理编排需求**：Synloq 等开源多代理中继希望通过 API 唤醒空闲线程，反映社区对 Codex 作为后台代理平台的编排需求增长。 | [查看](https://github.com/openai/codex/issues/61773) |
| #58450 | Codex App：代理创建的线程默认启用 workspace-write/on-request，尽管全访问为默认值 | OPEN | 11 / 1 | **沙箱权限默认值不一致**：代理创建的线程权限与用户预期不符，涉及安全边界与默认策略。 | [查看](https://github.com/openai/codex/issues/58450) |
| #35300 | GPT-5.6 提示词缓存：Codex 无法发出 `prompt_cache_breakpoint`，阻止稳定前缀复用 | OPEN | 10 / 9 | **模型缓存优化**：CLI 无法利用 GPT-5.6 的显式缓存断点，影响长上下文会话的成本与延迟。 | [查看](https://github.com/openai/codex/issues/35300) |
| #54490 | Chrome/Edge 扩展 v1.26 强制加载 Web 侧边栏，破坏本地浏览器控制模式；Edge 扩展 ID 缺失于 CSP frame-ancestors | OPEN | 10 / 6 | **浏览器扩展回归**：本地浏览器控制模式被移除，CSP 配置缺陷导致 Edge 无法正常嵌入，影响自动化测试与浏览器操作场景。 | [查看](https://github.com/openai/codex/issues/54490) |
| #63582 | [macOS 27.2.1] 显示唤醒解锁后 ChatGPT Desktop 在 CFUUIDCreateString 崩溃 | OPEN | 8 / 1 | **macOS 稳定性**：系统唤醒后客户端崩溃，涉及底层系统 API 调用，影响长时间挂起后的恢复可用性。 | [查看](https://github.com/openai/codex/issues/63582) |

---

## 4. 重要 PR 进展（共 6 条，今日全部更新）

今日合并的 6 个 PR 均由 `@copyberry[bot]` 提交，主要聚焦 **沙箱安全加固**、**Windows/Linux 权限一致性** 及 **TUI 界面修复**：

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #64425 | Keep MCP guardian elicitation fixtures local in remote tests | CLOSED | 修复远程测试环境下 Python MCP 测试夹具无法访问本地环境的问题，确保测试构建器正确注册执行环境。 | [查看](https://github.com/openai/codex/pull/64425) |
| #64422 | Require a resolved filesystem policy before probing Bubblewrap | CLOSED | 在探测 Bubblewrap 可执行文件前要求解析文件系统策略，避免沙箱元数据保护生效前的路径检查绕过安全边界。 | [查看](https://github.com/openai/codex/pull/64422) |
| #64416 | Honor declared filesystem permissions in Windows sandboxes | CLOSED | 修复 Windows 沙箱中 MXC 卷扩展产生的子授权可覆盖目录别名限制的问题，以及受限令牌后端因兼容性检查假设工作目录而拒绝有效策略的问题。 | [查看](https://github.com/openai/codex/pull/64416) |
| #64415 | Preserve Linux sandbox restrictions across writable symlink aliases | CLOSED | 修复 Linux 下可写绑定按拼写路径排序导致子挂载覆盖父拒绝掩码和只读挂载的问题，确保符号链接别名下沙箱限制不失效。 | [查看](https://github.com/openai/codex/pull/64415) |
| #64411 | Fit the Agent Command Center grouping header to the panel | CLOSED | 优化 Agent Command Center 分组标题在窄面板下的显示，空间不足时使用更短标签，最窄布局仅显示分组名。 | [查看](https://github.com/openai/codex/pull/64411) |
| #64400 | Fix TUI Markdown line breaks before inline code | CLOSED | 修复 TUI Markdown 渲染器在列表项中标题后紧跟行内代码时，错误将代码追加到标题行的问题。 | [查看](https://github.com/openai/codex/pull/64400) |

---

## 5. 功能需求趋势

从本周 Issues 中可提炼出以下社区关注方向：

1. **费率与订阅模型透明度**  
   多个高评论 Issues（#58530、#62938、#63858）集中讨论 2026 年 12 月起 ChatGPT 与 Codex 合并 token 额度、5 小时使用限制等问题，付费用户（Plus/Pro/Team）对额度中断与功能降级敏感度极高。

2. **跨平台桌面端稳定性（Windows/macOS）**  
   Windows 快速重启失败（#62722）、权限选择器缺失（#62943）、宠物覆盖层闪烁（#53273）；macOS 本地/云端选择器消失（#63093）、唤醒后崩溃（#63582）。桌面端回归 Bug 成为用户投诉重灾区。

3. **沙箱与权限模型细化**  
   代理线程默认权限（#58450）、标题生成错误使用 `:read-only`（#63747）、Windows/Linux 沙箱路径别名问题（#32655、#64415、#64416），表明开发者希望对代理执行的文件系统权限有更精细、可预测的控制。

4. **多代理与线程编排 API**  
   精确线程唤醒 API（#61773）、跨设备安全并发访问（#63425）、独立会话的 `prompt_cache_key` 暴露（#29377），反映社区正将 Codex 用于多代理工作流与长周期自动化，对线程状态管理与缓存复用提出更高要求。

5. **模型与提供商集成**  
   Azure 自定义提供商（#37380、#22205）、GPT-5.6 提示词缓存（#35300）、GPT-6 Luna 支持（#47784），企业级自定义模型与新模型的兼容性仍是持续需求。

---

## 6. 开发者关注点（痛点与高频需求）

### 高频痛点
- **桌面端回归 Bug 频发**：Windows 和 macOS 近期更新导致核心 UI 选择器消失、连接中断、客户端崩溃，直接影响日常开发流程。
- **权限策略行为不一致**：代理创建的线程与手动创建的线程默认权限不同；Windows/Linux 沙箱在符号链接、卷扩展等边缘场景下策略失效。
- **浏览器扩展功能退化**：Chrome/Edge 扩展强制 Web 侧边栏，移除本地浏览器控制模式，且 CSP 配置缺陷导致 Edge 无

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-11-29)

## 今日速览

Gemini CLI 社区今日围绕 **Agent 稳定性与子代理机制** 展开密集讨论，多个 P1/P2 级别 Bug 指向子代理挂起、状态误报及浏览器子代理兼容性问题；同时，开发者持续推进 WSL2 图片粘贴、MCP 传输协议及安全策略路径等核心修复。当前无新版本发布，但 22 个 PR 处于开放或近期更新状态，社区活跃度维持在较高水平。

---

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（Top 10）

| # | 标题 | 核心内容 | 社区反应与重要性 | 链接 |
|---|------|---------|----------------|------|
| #22323 | Subagent recovery after MAX_TURNS reported as GOAL success | 子代理在达到最大轮次限制后仍上报 `status: "success"`，掩盖了实际中断，导致上层误以为任务已完成。 | 14 条评论，P1 优先级。直接影响子代理可靠性，可能导致开发者基于错误状态做出后续决策，亟需修复。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent hangs | 通用代理在处理简单操作（如创建文件夹）时无限挂起，最长等待超 1 小时。 | 8 条评论 + 8 👍，P1 优先级。严重影响日常交互体验，禁用子代理可暂时规避，说明问题集中在代理调度层。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | 提出利用 Gemini 模型对原生 Bash 的亲和力，通过零依赖 OS 沙箱与后执行意图路由增强代理能力。 | 9 条评论，P2 增强需求。反映社区希望代理更深度地利用 POSIX 工具链，但需兼顾安全与 UX。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | 探索 AST 感知的文件读取、搜索与代码映射，以减少上下文膨胀并提升代码导航精度。 | 7 条评论，P2。关乎长文件代码阅读的 Token 效率，是优化大型代码库处理的关键方向。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini does not use skills and sub-agents enough | 模型在未明确指令的情况下极少主动调用自定义技能与子代理，即使任务高度相关。 | 7 条评论，P2。揭示子代理发现与自动调度机制不足，影响自动化工作流的落地。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22267 | Browser Agent ignores settings.json overrides | 浏览器子代理完全忽略全局/项目级 `settings.json` 中的配置覆盖（如 `maxTurns`）。 | 5 条评论，P2 Bug。配置不生效会导致行为不可预期，影响多环境下的策略统一管理。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #22232 | Enhance browser_agent resilience: Automatic session takeover and lock recovery | 浏览器管理器对锁定的浏览器配置文件采用“快速失败”策略，缺乏会话接管与锁恢复机制。 | 6 条评论，P3。持久化会话模式下的常见痛点，影响自动化浏览任务的稳定性。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #21983 | browser subagent fails in wayland | 浏览器子代理在 Wayland 显示服务器下失败。 | 4 条评论，P1 Bug。Linux 桌面环境兼容性问题，影响部分开发者的日常使用。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #20079 | ~/.gemini/agents/filename.md symlink not recognized | 符号链接形式的代理文件未被识别为有效子代理。 | 4 条评论，P2。影响代理的模块化部署与共享，社区希望支持通过符号链接组织代理。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/20079) |
| #24246 | Gemini CLI encounters 400 error with > 128 tools | 工具数量超过 128 个时触发 400 错误，期望代理能更智能地限制工具作用域。 | 3 条评论，P2。随着技能与子代理增多，工具爆炸成为实际瓶颈，需分层或按需加载机制。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/24246) |

---

## 重要 PR 进展（Top 10）

| # | 标题 | 变更说明 | 状态 | 链接 |
|---|------|---------|------|------|
| #30516 | fix(cli): make image paste work on WSL2 | 修复 WSL2 (WSLg) 环境下 `Alt+V` 图片粘贴静默失败问题，增加剪贴板工具检测与 BMP 回退方案。 | OPEN | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30516) |
| #30513 | fixed system settings and policy paths | 修复 A2A 服务器设置加载，使系统默认值与系统级覆盖能与用户/工作区设置协同生效，保留工具限制策略。 | OPEN | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30513) |
| #30512 | fix(core): correct exitCode null check in shell sandbox denial heuristic | 修复 Shell 工具沙箱拒绝启发式判断中对 `null` 退出码的错误处理，避免信号杀死的进程被误判为拒绝。 | OPEN | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30512) |
| #30504 | fix(mcp): forward setProtocolVersion and sessionId from McpComplianceTransport | 修复 MCP 合规传输未转发 `setProtocolVersion` 与 `sessionId`，导致有状态服务器缺少 `MCP-Protocol-Version` 头。 | OPEN | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30504) |
| #30509 | fix(core): translate 403 CONSUMER_INVALID into actionable missing-project hint | 将模糊的 `403 PERMISSION_DENIED (CONSUMER_INVALID)` 转化为可操作的缺失项目提示，避免用户误判为认证或配额失败。 | OPEN | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30509) |
| #30507 | fix(core): say that a stopped tool call may have taken effect | 头less 模式下，SIGINT 中断 MCP 工具调用时，结果记录可能误导模型认为操作未生效，实际可能已执行。 | OPEN | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30507) |
| #30506 | docs(cli): correct the skills command reference | 修正 CLI 参考文档中技能管理表格的批量启用/禁用示例，补充 `gemini skills list --all` 说明。 | OPEN | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30506) |
| #30279 | fix(core): preserve trimmed function-call name in history | 修复函数调用名称包含前后空格时，历史记录与实际分发名称不一致导致的 `400 INVALID_ARGUMENT` 错误。 | CLOSED | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30279) |
| #30278 | fix(core): explain Gemini API fetch failures | 在 API 请求未收到 HTTP 响应前失败时，增加网络排错指导，区分传输故障与 HTTP 503 等响应。 | CLOSED | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30278) |
| #30268 | fix(core): respect active YOLO mode in taint and build file checks | 在污点检查与构建文件风险检查中尊重活跃 YOLO 模式，避免自动化运行被确认提示或硬拒绝中断。 | CLOSED | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30268) |

---

## 功能需求趋势

从近期 Issues 与 PR 中可提炼出以下社区关注方向：

1. **子代理（Subagent）可靠性与自动化**
   - 子代理状态误报（MAX_TURNS 仍上报成功）、通用代理挂起、技能/子代理主动调用不足，成为最高优先级的稳定性课题。
   - 社区期望子代理支持后台化（`Ctrl+B` 发送至后台）、轨迹共享（`/chat share` 可见）以及持久化任务追踪。

2. **代码理解与上下文效率**
   - AST 感知的文件读取、搜索与代码映射（如 AST grep、tilth/glyph）被反复提及，旨在减少 Token 膨胀并提升大型代码库的导航精度。
   - “Tactful Extraction” 等手术式读取逻辑也在讨论中，体现对上下文预算的严格管控需求。

3. **跨平台与环境兼容性**
   - WSL2 图片粘贴、Wayland 下浏览器子代理失败、Node 26 fetch 超时配置等问题显示，社区正推动 CLI 在更多操作系统与运行时环境下的稳定运行。

4. **MCP 与工具生态**
   - MCP 传输协议修复（协议版本头转发、会话 ID 传递）、工具数量超限导致 400 错误，表明多工具/多服务器集成是当前架构压力点。

5. **安全与策略细粒度控制**
   - YOLO 模式下的污点检查豁免、破坏性行为（如 `git reset --force`）阻止、系统级策略路径加载等，反

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-11-29)

## 今日速览

OpenCode 社区今日活跃度较高，共产生 9 条更新的 Issue 和 50 条更新的 PR，主要集中在桌面端服务稳定性、TUI 界面渲染、MCP 认证机制以及 SQLite 存储性能优化等方面。开发者正在推动 v2 版本的核心模块重构，包括机器链路状态管理、Shell 生命周期统一以及跨平台路径处理等关键改进。

## 版本发布

过去 24 小时内无新版本发布。

## 社区热点 Issues

以下是今日最值得关注的 10 个 Issue，按社区影响程度排序：

| # | 标题 | 核心内容 | 为什么重要 | 链接 |
|---|------|---------|-----------|------|
| #64225 | 桌面端后台服务 ensure 循环卡死 | 后台服务不健康时，桌面应用的 `ensure` 持续报告 `Server process <pid> is still running` 并无限重试，导致应用无法进入可用状态 | 影响桌面端核心可用性，已持续 12 天未解决，Linux 平台用户受影响明显 | [查看](https://github.com/anomalyco/opencode/issues/64225) |
| #67030 | 新问题 UI 自定义文本输入无法输入 | 多选场景下自定义回答文本框无法接受键盘输入，且多选弹出会遮挡用户正在输入的提示词 | 直接影响交互体验，Rune 桌面端新功能存在明显可用性缺陷 | [查看](https://github.com/anomalyco/opencode/issues/67030) |
| #66949 | Goal 审查器误将自身提示词识别为用户暂停请求 | 原生目标模式下，目标审查器以 `You asked me to stop work...` 开头解释，导致目标执行反复暂停 | 影响自主目标完成流程的稳定性，与 Kimi K3.1 Pro 等模型交互时尤为明显 | [查看](https://github.com/anomalyco/opencode/issues/66949) |
| #67031 | TUI 无控制终端时不重新布局 | Android/Termux 环境下软键盘弹出后留下残留帧，TUI 在 `setsid` 启动的会话中无法响应终端大小变化 | 移动端/容器化环境下的 TUI 可用性问题，影响 Termux 用户体验 | [查看](https://github.com/anomalyco/opencode/issues/67031) |
| #67045 | TUI 紧凑标签轨悬停卡片遮挡会话列 | 标签轨宽度小于 12 列时，悬停标签显示的标题卡片绘制在轨道右侧边缘，覆盖会话列 | 界面层级缺陷，影响桌面端 TUI 布局美观与可用性 | [查看](https://github.com/anomalyco/opencode/issues/67045) |
| #67044 | MCP 401 错误隐藏诊断信息并无限刷新 | 远程 MCP HTTP 客户端丢弃 401 响应体和 `WWW-Authenticate` 头，仅显示通用错误，且在 OAuth 会话失效时无限刷新 | 影响 MCP 服务器连接的可观测性与恢复能力，macOS 平台 OAuth 集成受影响 | [查看](https://github.com/anomalyco/opencode/issues/67044) |
| #67043 | SQLite WAL 检查点阻塞服务器事件循环 | WAL 模式下自动检查点在服务器事件循环线程运行，导致多秒 fsync 停顿 | 存储层性能瓶颈，Linux 平台数据库写入延迟高，建议移至 Worker 线程 | [查看](https://github.com/anomalyco/opencode/issues/67043) |
| #67040 | Plan 模式系统更新消息位置变化破坏提示缓存 | `<system-update>` 提醒在第一轮与后续轮次位置不同，导致提示缓存失效 | 已关闭，但揭示了 Plan 模式与提示缓存机制的交互问题，供后续参考 | [查看](https://github.com/anomalyco/opencode/issues/67040) |
| #67032 | 原生 /goal 完成需要确定性验收检查 | 原生 `/goal` 完成判断依赖 LLM 主观评估，缺乏确定性验收标准 | 功能需求，社区希望增强自主目标模式的可验证性与可控性 | [查看](https://github.com/anomalyco/opencode/issues/67032) |
| #67018 | 重构 MCP 测试套件为真实服务器与生命周期模型 | 旧测试套件每条路径仅测试单一功能，导致池化服务器协商等 bug 未被覆盖 | 质量保证方向，MCP 测试覆盖度提升对生态稳定性至关重要 | [查看](https://github.com/anomalyco/opencode/issues/67018) |

## 重要 PR 进展

今日合并或更新的 10 个重要 PR，涵盖核心修复与功能增强：

| # | 标题 | 作者 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #66867 | fix(core): 说明被拒绝机器离线的原因 | @rekram1-node | 当工作器版本与服务器不匹配时，错误信息将明确指出需更新 `opencode-worker`，而非仅显示 "pro is offline" | [查看](https://github.com/anomalyco/opencode/pull/66867) |
| #66892 | refactor(core): 将机器链路作为单一状态，由纯步骤变更 | @rekram1-node | 机器 API 数据模型重构第二步，基于 #66867 堆叠，提升状态管理可预测性 | [查看](https://github.com/anomalyco/opencode/pull/66892) |
| #66704 | fix(app): 恢复瞬时历史读取失败 | @ag-chirag | 修复历史读取失败导致聊天界面卡在错误屏幕的问题，服务器恢复后可自动重试 | [查看](https://github.com/anomalyco/opencode/pull/66704) |
| #66927 | fix(core): read 返回完整行 | @rekram1-node | 修复 `read` 内联截断标记被写回文件导致 JSON 破损的问题 | [查看](https://github.com/anomalyco/opencode/pull/66927) |
| #67016 | feat(core): 基于 SQLite 的实验性 Blob API | @rekram1-node | 新增上传、按会话列表、读取、编辑名称和元数据、删除功能；生成的视频已通过该 API 处理，不再自动删除 Blob | [查看](https://github.com/anomalyco/opencode/pull/67016) |
| #66595 | fix(mcp): 慢 stdio 服务器拒绝 initialize 时回退到 legacy | @heunghingwan | 修复 `protocol` 未设置时，本地服务器 `server/discover` 超时后 SDK 无法正确回退的问题 | [查看](https://github.com/anomalyco/opencode/pull/66595) |
| #67042 | fix(core): 长 grep 行匹配数超过预览时提示 | @rekram1-node | 当 grep 匹配超过 2000 字符的长行且存在多个匹配时，预览将提示存在更多匹配，避免模型误判 "not found" | [查看](https://github.com/anomalyco/opencode/pull/67042) |
| #67033 | fix(tui): 无控制终端时重新应用终端大小 | @cgmark101 | 修复 `setsid` 启动场景下 TUI 无法响应 `SIGWINCH` 导致的布局停滞，对应 Issue #67031 | [查看](https://github.com/anomalyco/opencode/pull/67033) |
| #67039 | refactor(core): 统一 Shell 运行生命周期并流式传输远程输出 | @kitlangton | 合并重复的 `Spawned` 映射与 `CommandHost` 生命周期，使用 `O(1)` 界限内存流式传输远程输出，修复跨机器 `outputPath` ENOENT 和 workerd OOM 问题 | [查看](https://github.com/anomalyco/opencode/pull/67039) |
| #67035 | feat(core): 在配对机器上启用 ripgrep grep/glob 并修复跨 OS 路径格式 | @kitlangton | 通过机器自身 `rg` 二进制文件启用配对机器的 grep/glob，修复 Windows 驱动器和 UNC 路径处理 | [查看](https://github.com/anomalyco/opencode/pull/67035) |

## 功能需求趋势

从今日 Issues 和 PR 中可提炼出以下社区关注的功能方向：

1. **自主目标模式增强**：社区希望为原生 `/goal` 增加确定性验收检查（#67032），减少对 LLM 主观判断的依赖，提升自主任务完成的可控性。
2. **跨平台与移动端支持**：Android/Termux TUI 布局问题（#67031）、iOS App Store 链接与二维码（#67041）表明移动端和容器化环境的适配成为新焦点。
3. **MCP 生态稳定性**：OAuth 会话失效处理（#67044）、MCP 测试套件重构（#67018）、stdio 服务器回退机制（#66595）显示社区对 MCP 客户端可靠性要求提高。
4. **存储与数据库性能**：SQLite WAL 检查点阻塞（#67043）、基于 SQLite 的 Blob 存储（#67016）反映开发者关注本地存储层的并发性能与持久化机制。
5. **桌面端交互体验**：新问题 UI 输入缺陷（#67030）、标签轨悬停卡片遮挡（#67045）等界面问题，表明桌面应用的细节打磨仍需持续投入。

## 开发者关注点

开发者反馈中的高频痛点与需求包括：

- **桌面端服务恢复机制薄弱**：后台服务异常时缺乏有效的自愈与降级策略，导致应用长期处于不可用状态（#64225）。
- **TUI 在

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报 (2026-11-29)

## 1. 今日速览

Deepseek Harness 在过去 24 小时内发布了 `dsh-v0.2.3-alpha.3` 版本，重点扩展了多模态交互与桌面原生集成能力。本次更新引入了语音输入/朗读、Office 文档预览及 IM 即时通讯插件，标志着项目正从纯模型调用框架向完整桌面智能体平台演进。当前 Issues 与 PR 更新为空，社区活动集中于新版本功能的验证与反馈。

## 2. 版本发布

### dsh-v0.2.3-alpha.3
**发布链接：** [https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.2.3-alpha.3](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.2.3-alpha.3)

本次版本为 Alpha 预览版，新增四项实验性功能：

| 功能 | 贡献者 | 说明 |
|------|--------|------|
| 语音输入（DeepSeek 云端识别） | @LegGasai | 支持通过语音向 DeepSeek 云端进行语音识别输入 |
| 语音朗读插件 | @LegGasai | 实验性插件，可使用 DeepSeek 语音合成朗读助手已完成的回复 |
| Office 桌面原生预览插件 | @yudshj | 支持在侧栏或浮窗预览文档、缩放、选取内容，亦可全屏放映幻灯片 |
| IM 即时通讯插件 | @shig | 实验性插件，支持在群聊和私聊中向智能体发起任务并接收回复 |

**仓库主页：** [https://github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

## 3. 社区热点 Issues

过去 24 小时内，该仓库无 Issue 更新（共 0 条），暂无可追踪的热点 Issues。建议开发者持续关注仓库 Issue 页面，以获取后续关于新版本插件稳定性、兼容性及 Bug 反馈的讨论。

**Issue 页面：** [https://github.com/deepseek-ai/deepseek-harness/issues](https://github.com/deepseek-ai/deepseek-harness/issues)

## 4. 重要 PR 进展

过去 24 小时内，该仓库无 Pull Request 更新（共 0 条），暂无可报告的重要 PR 进展。

**PR 页面：** [https://github.com/deepseek-ai/deepseek-harness/pulls](https://github.com/deepseek-ai/deepseek-harness/pulls)

## 5. 功能需求趋势

基于本次 `v0.2.3-alpha.3` 的发布内容，可提炼出以下社区与开发者关注的功能方向：

1. **多模态交互增强**：语音输入与语音朗读的加入，表明社区正在推动从文本交互向语音交互的扩展，降低使用门槛。
2. **桌面原生集成**：Office 文档预览插件支持侧栏/浮窗/全屏模式，显示开发者希望将 AI 能力直接嵌入本地办公流程，而非仅限于 Web 界面。
3. **即时通讯与协作集成**：IM 插件支持群聊/私聊任务发起，反映社区对将智能体接入现有企业通信协作场景的需求。
4. **插件化架构与实验性功能**：多项功能均标记为“实验性”，说明项目正在通过插件机制快速试错新能力，社区关注点可能逐渐转向插件生态的稳定性与可扩展性。

## 6. 开发者关注点

尽管当前无 Issues/PR 更新，但从本次 Release 的功能形态可推断开发者的高频关注点与潜在痛点：

- **插件稳定性**：多项核心新功能标注为“实验性”，开发者可能关注其在生产环境中的可用性、崩溃恢复及资源占用。
- **跨平台兼容性**：Office 预览与 IM 插件涉及桌面原生能力，开发者可能关注 Windows/macOS/Linux 的一致性支持情况。
- **云端服务依赖**：语音识别与语音合成依赖 DeepSeek 云端 API，开发者可能关注延迟、费率及数据隐私问题。
- **本地文档处理能力**：Office 预览插件支持缩放、选取与全屏放映，暗示社区对本地文档解析与渲染性能有较高期待。

---

*注：本日报基于 GitHub 仓库 `deepseek-ai/deepseek-harness` 在 2026-11-29 过去 24 小时内的 Release、Issue 与 PR 数据生成。因 Issues 和 PR 均无更新，相关章节按实际数据如实呈现。*

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-11-29)

## 今日速览

Hermes Agent 近日发布 v0.23.5 补丁版本及 Canary 构建，汇总了自 v0.23.4 以来约 338 个 PR 的稳定化更新。社区围绕 Profile 生命周期、会话恢复、跨平台输入兼容性及 A2A 安全签名等议题展开活跃讨论，同时多个与插件解耦、计费降级和桌面端体验相关的 PR 正在推进中。

## 版本发布

### Hermes Agent v0.23.5
- **发布日期**：2026-11-27（稳定版）/ 2026-11-28（Canary 构建 `canary.20261128T064458Z-v0.23.5`）
- **更新内容**：补丁版本，汇总自 v0.23.4 以来约 338 个已合并 PR，面向 CLI、安装程序、Microsoft Store 应用、Docker 及 Hermes Cloud 提供稳定发布。完整 curated 更新说明将随 v0.24.0 发布。
- **下载**：提供 macOS Apple Silicon DMG 等桌面端安装包。

[查看完整 Release](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态/优先级 | 核心内容 | 关注理由 |
|---|------|------------|---------|---------|
| [#155595](https://github.com/NousResearch/hermes-agent/issues/155595) | Tracking: profile creation and lifecycle | OPEN / P3 | Profile 创建与生命周期的总体追踪，涉及 provisioning、Honcho 清理、安全证明、模型继承等 | 23 条评论，社区讨论最活跃的长期议题，涉及多个核心组件 |
| [#92059](https://github.com/NousResearch/hermes-agent/issues/92059) | [Bug]: profile export writes symlinks that import rejects | CLOSED / P2 | `hermes profile export` 产生的归档包含符号链接，导致 `profile import` 拒绝读取（Unsupported archive member type） | 典型的导出/导入不一致 Bug，已修复，对 Profile 迁移场景有参考价值 |
| [#148238](https://github.com/NousResearch/herves-agent/issues/148238) | [Bug]: session.resume refuses a chat whose stored cwd no longer exists | OPEN / P2 | 桌面端聊天的 `sessions.cwd` 指向不存在目录时，恢复会话失败并返回 `invalid_params` | 影响桌面端会话恢复体验，涉及 gateway 本地迁移逻辑 |
| [#145473](https://github.com/NousResearch/hermes-agent/issues/145473) | Matrix: a peer bot can approve gated commands | CLOSED / P2 | 两个 Hermes 网关共享 Matrix 房间时，对端机器人可互相批准危险命令，审批列表与请求者未分离 | 涉及跨网关安全边界，已修复，对多网关部署场景具有警示意义 |
| [#147404](https://github.com/NousResearch/hermes-agent/issues/147404) | [Bug] Desktop composer: Korean IME decomposes Hangul into jamo | OPEN / P2 | macOS 27 上韩语输入法在桌面端作曲家中出现音节分解及无组合预显示 | 桌面端本地化输入兼容性问题，影响非英语用户体验 |
| [#159645](https://github.com/NousResearch/hermes-agent/issues/159645) | Protected instruction file writes cannot be approved from plugin approval transport | CLOSED / P2 | 受保护的代理指令文件（SOUL.md、AGENTS.md 等）写入仅支持 CLI 交互或带 notify callback 的网关会话审批，插件传输和无人值守运行无法审批 | 影响自动化运维和插件集成场景的审批链路完整性 |
| [#159444](https://github.com/NousResearch/hermes-agent/issues/159444) | [Bug]: Cross-model fallback to Gemini on Vertex OpenAI-compat endpoint 400s | CLOSED / P3 | 主模型非 Gemini 时，429 后回退至 Vertex OpenAI 兼容端点的 Gemini 模型因缺少 `thought_signature` 导致 HTTP 400 | 跨模型回退链路的兼容性缺陷，涉及多提供商适配 |
| [#150793](https://github.com/NousResearch/hermes-agent/issues/150793) | A2A: Agent Card signatures are neither produced nor verified | OPEN / P3 | A2A 插件既不签名 Hermes 自身 Agent Card，也不验证对端卡片签名，可能接受伪造卡片 | 涉及 A2A v1.0 规范（JWS/RFC 7515）的安全合规，属于高风险安全缺口 |
| [#161296](https://github.com/NousResearch/hermes-agent/issues/161296) | [Feature]: Let operators cap disposable agent storage and set Kanban cleanup per task | OPEN / P3 | 运维人员希望限制一次性代理存储并按任务设置看板清理，避免本地测试泄漏大量磁盘空间 | 反映社区对资源治理和磁盘守护机制的需求 |
| [#161295](https://github.com/NousResearch/hermes-agent/issues/161295) | [Feature]: Let a scheduled run request a masked Bitwarden unlock in Desktop | OPEN / P3 | 计划运行需要登录时，期望桌面端提示并解锁 Bitwarden，审计中断后可继续 | 移动端/桌面端凭据管理与自动化审计的结合需求 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 |
|---|------|------|-------------|
| [#161271](https://github.com/NousResearch/hermes-agent/pull/161271) | Retired slash names answer their new name; `_ = -`; one `/platforms` and one `/backup` | OPEN | 统一斜杠命令别名，`_` 与 `-` 视为同一字符，简化 CLI 命令注册与前缀展开（如 `/platform list` → `/platforms`） |
| [#161297](https://github.com/NousResearch/hermes-agent/pull/161297) | fix(ci): pinned-source gate skips loading an entry capped below this core | OPEN | 修复 CI 中 `pinned-source-validate` 对不兼容 Hermes 版本的插件条目进行无效验证的问题 |
| [#159651](https://github.com/NousResearch/hermes-agent/pull/159651) | feat(feishu): Feishu / Lark leaves core for the official feishu plugin | CLOSED | 将 Feishu/Lark 从核心代码迁移为官方插件（默认安装，未配置前空闲），与 QQ、Weixin、Meet/Teams 迁移同步 |
| [#161030](https://github.com/NousResearch/hermes-agent/pull/161030) | fix(kanban): consent refusal books needs_input instead of crash | OPEN | 看板工作器在遇到凭据/审批/受保护写入拒绝时，记录 `needs_input` 而非直接崩溃，闭环 #160963 |
| [#161293](https://github.com/NousResearch/hermes-agent/pull/161293] | /loop takes /heartbeat's intervals and controls the session's heartbeat | OPEN | `/loop` 现可解析 `/heartbeat` 的间隔表达式并直接控制会话心跳，替代原先仅作为提示文本的行为 |
| [#156307](https://github.com/NousResearch/hermes-agent/pull/156307) | fix(plugins): skip installer staging folders in plugin scans | OPEN | 插件扫描器跳过 `.install-*` 和 `.update-*` 暂存副本，避免同一插件被重复识别 |
| [#158110](https://github.com/NousResearch/hermes-agent/pull/158110) | fix(update): a locked state.db is never rolled back to an old snapshot | OPEN | 修复更新后 `state.db` 锁定时被错误回滚到旧快照的问题，基于 11 月 17 日存储层重构重建 |
| [#161276](https://github.com/NousResearch/hermes-agent/pull/161276] | fix(credits): the Nous credits notice clears when you /model off Nous; add /billing | OPEN | 切换至其他提供商后，Nous 积分提示应随即清除；新增 `/billing` 命令统一账单信息 |
| [#161292](https://github.com/NousResearch/hermes-agent/pull/161292] | fix(desktop): refresh inline "Show all" project sessions when the project tree updates | OPEN | 修复桌面端项目侧边栏点击“显示全部 N 个会话”后，项目树更新时会话列表不刷新的问题 |
| [#161291](https://github.com/NousResearch/hermes-agent/pull/161291] | fix(bot-screen): reconnect the viewer to an existing SSH desktop | OPEN | 机器人屏幕查看器使用配置文件运行时作用域重连现有 SSH 桌面，避免在 relay 缓存丢失后启动重复桌面 |

---

## 功能需求趋势

从近 24 小时更新的 Issues 与 PR 中，可提炼出以下社区关注方向：

1. **配置文件与生命周期管理**：Profile 创建、继承、导出/导入及清理机制成为核心痛点，社区期望更统一的 provisioning 与安全证明流程。
2. **多平台与多提供商兼容性**：跨模型回退（Gemini/Vertex）、A2A Agent Card 签名验证、Slack/Mattermost 图片批量发送等，反映对异构模型与通信平台适配的需求。
3. **桌面端本地化与交互体验**：macOS 上韩语 IME 输入、会话恢复时的工作目录校验、桌面侧边栏会话刷新等，表明桌面端可用性仍是改进重点。
4. **资源治理与计费降级**：一次性代理存储上限、看板按任务清理、Nous 积分窗口限制的 opt-in 回退等，显示运维人员对本地资源与计费边界的管控需求增强。
5. **插件解耦与目录卫生**：Feishu/Lark 等平台插件从核心剥离、插件扫描跳过暂存文件夹，体现向模块化插件架构演进的趋势。

---

## 开发者关注点

- **安全边界与审批链路**：Matrix 跨网关审批越权、A2A 卡片签名缺失

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-11-29)

## 今日速览

OpenClaw 今日发布 **v2026.12.1-beta.1** 候选版本，重点优化了 Git 安装流程与 Gateway 无感更新机制，并增强了 Prompt 缓存的跨路由复用能力。社区活跃度保持高位，7 个更新 Issue 和 50 个 PR 围绕会话状态、网关稳定性、备份性能及多平台集成展开，其中安全类与 P1 级认证问题值得重点跟进。

---

## 版本发布

### v2026.12.1-beta.1

**发布亮点：**
- **更新机制优化**：Git 安装改为使用预构建发布包和常驻启动器；包更新在准备阶段不再停止正在服务的 Gateway，降低升级停机时间。(#203194, #203497，@obviyus)
- **Prompt 缓存增强**：压缩流程可跨路由复用温热的 Prompt 缓存（只读模式），预计提升重复对话的响应速度与 Token 利用率。

[查看完整发布详情](https://github.com/openclaw/openclaw/releases/tag/v2026.12.1-beta.1)

---

## 社区热点 Issues（精选 10 条）

以下按优先级与社区影响力筛选，涵盖安全、认证、会话状态、备份性能等核心领域：

| # | 标题 | 优先级/标签 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------------|---------|------------|------|
| #205007 | 设备被完全接管，无法登录账户 | P2 · security · 🦪 silver shellfish | 涉及 Go 标准库 `os/exec/lookpath` 的 BSD 许可代码，用户报告设备遭完全接管，账户无法登录 | 评论数达 11 条，为近 24 小时讨论最热的安全类 Issue，涉及账户安全与潜在供应链风险 | [查看](https://github.com/openclaw/openclaw/issues/205007) |
| #196824 | OpenAI 严格模式下 response schema 缺少 'command' 字段 | P1 · auth-provider · 🦞 diamond lobster | `openclaw setup` 在使用 OpenAI 模型（如 `openai/gpt-6-luna`）时，响应 Schema 被严格模式拒绝 | P1 级认证提供商问题，直接影响初始化配置流程，已持续更新近两周 | [查看](https://github.com/openclaw/openclaw/issues/196824) |
| #203405 | claude-cli 会话复用 Bug | P2 · session-state · 🦞 diamond lobster | 新会话的第一个 turn 运行时，排队的后续 turn 会开启第二个原生 Claude 会话而非恢复原会话 | 直接导致对话状态丢失与会话碎片化，影响多轮交互体验 | [查看](https://github.com/openclaw/openclaw/issues/203405) |
| #207725 | SQLite 备份超时（会话归档截止线） | P2 · 🦞 diamond lobster | 大量文件备份的冷转录档案导致 SQLite 备份超过 180 秒归档截止线，未能生成快照 | 影响大规模存档场景下的数据可靠性，已有对应 PR #207823 尝试修复 | [查看](https://github.com/openclaw/openclaw/issues/207725) |
| #200188 | 1Password 原生注册表上限限制 | P3 · ux-friction · 🦞 diamond lobster | 原生 1Password 代理注册表上限为 32 项，大型金库部署无法注册现有凭据字段 | 建议扩展至 128 项并保留逐项审批，涉及企业密码管理集成 | [查看](https://github.com/openclaw/openclaw/issues/200188) |
| #207824 | 添加 serverserv 至 Linux 服务商列表 | P3 · docs | 提议在文档 Linux 服务商 "Pick a provider" 列表中新增 serverserv VPS 供应商 | 社区文档贡献，反映用户对多云/多供应商部署指南的需求 | [查看](https://github.com/openclaw/openclaw/issues/207824) |
| #207816 | Gateway 协调残留 .bak 文件 | P3 · other | 每次网关服务定义协调都会留下 `.reconcile-<id>.bak` 和 `.receipt.bak`，未被清理 | 磁盘碎片与配置管理问题，可能影响长期运行的 Gateway 实例 | [查看](https://github.com/openclaw/openclaw/issues/207816) |

> 注：过去 24 小时内更新的 Issue 共 7 条，上表已全部列出。其余未列入的 Issue 均为文档或次要优化类。

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 功能或修复内容 | 状态 | 链接 |
|---|------|------------|-------------|------|------|
| #207823 | 修复大型转录档案的 SQLite 备份 | fix · P2 · 🐚 platinum hermit | 关闭 #207725，改为批量提交验证后的存档文件，避免单文件单提交耗尽归档截止线 | 等待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/207823) |
| #207800 | 会话创建复用活跃聊天时排队后续 turn | fix · P1 · 🦐 gold shrimp | 防止 `sessions.create` 带消息时替换原运行的转录写入，避免原 turn 回复丢失 | 等待维护者审查 | [查看](https://github.com/openclaw/pull/207800) |
| #207819 | Gateway 就绪时确认更新 | fix · P2 · 🦐 gold shrimp | 解决更新启动器试用期在 Gateway 已就绪后仍保持开启，缩短就绪间隙 | 等待维护者审查 | [查看](https://github.com/openclaw/pull/207819) |
| #207756 | 支持深层嵌套数据库备份 | fix · P2 · 🦐 gold shrimp | 修复更新在状态目录深层嵌套时因备份路径过长导致 SQLite 无法打开的问题 | 等待维护者审查 | [查看](https://github.com/openclaw/pull/207756) |
| #207827 | 转发委派 memoryAudience 至 CLI 后端 | fix · P2 · session-state/auth-provider | 将 `memoryAudience` 参数透传至 `runCliAgent`，确保委派受众能正确解析 | 等待维护者审查 | [查看](https://github.com/openclaw/pull/207827) |
| #205580 | 子代理完成后打开 agent turn | fix · P2 · ux-friction | 修复子代理在父代理回复后完成时，其完成行悬浮且无头像，导致后续 turn 分离 | 等待维护者审查 | [查看](https://github.com/openclaw/pull/205580) |
| #207700 | SearXNG web_search 传递 publishedDate | fix · P2 · clawrouter/searxng | 修复搜索结果编解码器丢失发布日期，影响新闻类查询的时间戳保留 | 等待维护者审查 | [查看](https://github.com/openclaw/pull/207700) |
| #207350 | 恢复本地 Gateway 重启守护 | fix · P2 · merge-risk: availability | 恢复 SIGUSR2 守护逻辑，防止外部信号在未获本地重启授权时继续运行 | 等待维护者审查 | [查看](https://github.com/openclaw/pull/207350) |
| #201280 | History 中显示已结束的一次性自动化 | fix · P2 · 🐚 platinum hermit | 区分可恢复的暂停自动化与已结束的一次性任务，改善通知失败后的历史记录可见性 | 等待维护者审查（@vyctorbrzezowski 讨论中） | [查看](https://github.com/openclaw/pull/201280) |
| #192301 | clawrouter 绑定 Bedrock 合格报价 | fix · P2 · 🦪 silver shellfish | 修复 Bedrock 内存嵌入请求缺少上游模型路径参数，导致 ClawRouter 路由失败 | 等待证明材料 | [查看](https://github.com/openclaw/pull/192301) |

---

## 功能需求趋势

从近期 Issues 与 PR 中可提炼出以下社区关注方向：

1. **会话状态与多 turn 稳定性**  
   多个 P1/P2 Issue 围绕 `claude-cli` 会话复用、turn 排队、会话归档截止线展开，社区对长上下文、多轮对话状态一致性的要求日益提高。

2. **企业级密码管理与身份集成**  
   1Password 注册表上限扩展、OpenAI 严格模式 Schema 兼容、Bedrock 内存绑定等，反映用户希望 OpenClaw 更好地适配企业现有的密码库、身份提供商及云厂商生态。

3. **备份与更新可靠性**  
   SQLite 备份超时、深层路径备份失败、Gateway 协调残留文件等问题集中出现，说明社区对大规模部署下的数据持久化与无感升级稳定性愈发敏感。

4. **多平台与多渠道通知**  
   出现针对 Discord、Slack、Teams 等聊天应用 DM 通知的 PR，以及 Linux 服务商列表扩充，显示社区正在推动跨平台集成与部署文档的本地化。

---

## 开发者关注点

- **安全与供应链**：#205007 涉及设备接管与 Go 标准库代码，社区对安全审查标签（`clawsweeper:needs-security-review`）的响应速度与修复优先级关注度高。
- **P1 级阻塞问题**：#196824（OpenAI 严格模式 Schema 拒绝）已悬而未决近两周，直接影响新用户初始化体验，建议尽快给出修复路线。
- **测试基础设施维护**：大量 PR（如 #207821, #207825, #207826, #207670）集中在清理迁移 fixture 默认值

:::
