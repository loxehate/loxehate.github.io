---
title: "AI CLI 工具社区动态日报"
published: 2026-12-01
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-01

> 生成时间: 2026-12-01 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-01）

## 1. 生态全景

当前 AI CLI 工具生态正处于“功能扩张与稳定性修复”并行的关键期。主流工具普遍从单一对话界面向多 Agent 编排、MCP 插件生态及桌面端 GUI 演进，但跨平台兼容性（macOS Gatekeeper、Linux Wayland、Windows 沙盒）与会话状态持久化成为共性瓶颈。计费透明度、模型安全对齐及 IDE 深度集成正在从“锦上添花”转变为“用户留存”的核心指标。整体而言，Anthropic 与 Google 的商业工具迭代节奏更快，开源社区则在 SDK 标准化与协议互操作性上积极探索。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 更新 | 今日 PR 更新 | 最新版本 | 发布频次/状态 |
|------|------|-----------------|-------------|---------|--------------|
| Claude Code | anthropics/claude-code | 50 条 | 4 个 | v2.1.333 | 稳定版小版本迭代 |
| OpenAI Codex | openai/codex | 未披露总数（精选 10 条） | 10 个（合并） | rust-v0.174.0-alpha.10 | Alpha 预览版 |
| Gemini CLI | google-gemini/gemini-cli | 50 条 | 23 个 | v0.73.0-nightly.20261130 | 夜间构建版 |
| OpenCode | anomalyco/opencode | 10 条 | 50 个 | 无新版本 | 无新版本发布 |
| Hermes | NousResearch/hermes-agent | 26 条（25 关闭 / 1 开放） | 50 个 | v0.23.5+canary.20261130 | Canary 预览版 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 过去 24 小时无活动 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 过去 24 小时无活动 |

**数据读取要点**：Gemini CLI 与 Claude Code 的 Issue 更新量并列最高（50 条），反映用户基数大且反馈活跃；OpenCode 与 Hermes 的 PR 更新量均达 50 个，核心代码库处于高频重构状态；DeepSeek 两个项目今日无活动，社区关注度相对低迷。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **MCP（Model Context Protocol）生态与工具注册** | Claude Code、Gemini CLI、OpenCode、Hermes | MCP 服务器连接稳定性、工具自动注册/发现、OAuth 令牌生命周期管理、per-server 环境变量加载 |
| **跨平台桌面端稳定性** | Claude Code、OpenAI Codex、Gemini CLI、OpenClaw | macOS Gatekeeper 误杀、Linux Wayland 显示服务器兼容、Windows 沙盒/截图/本地主机名解析、Docker overlayfs 下 SQLite 损坏 |
| **会话状态与持久化一致性** | Claude Code、Gemini CLI、Hermes、OpenClaw | `/resume` 会话索引缺失、子代理状态误报（MAX_TURNS 仍返回 success）、跨端对话同步（Windows/iPhone/Web）、会话归档后本地分支残留 |
| **计费、配额与模型安全对齐** | OpenAI Codex、Claude Code、Hermes | Token 使用记账不一致、订阅层级变更影响模型访问、系统提示缺少提示词注入标记、429 配额错误被误分类为认证失败 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 多 Agent 工作流编排、本地代码评审（`/code-review` + REVIEW.md）、工作流单 Agent 停止控制 | 企业级开发团队、重代码评审与合规场景 | 商业闭源，强调与 Anthropic 模型的深度绑定，Gateway 错误码体系完善，侧重预算可程序化控制 |
| **OpenAI Codex** | IDE 级 diff 审批、Computer Use（屏幕捕获）、跨端对话同步、Guardian V3 实时安全审查 | 个人开发者、Plus/Pro 订阅用户、需要 IDE 插件集成的场景 | 商业闭源，与 OpenAI 生态（ChatGPT、API 层级）深度耦合，计费与配额透明度是社区核心痛点 |
| **Gemini CLI** | 子代理（Subagent）稳定性、AST 感知代码理解工具、MCP 工具链完善、零依赖 OS 沙箱 | AI 原生应用开发者、大型代码库维护者、需要精细 Token 控制的用户 | Google 生态，夜间构建频发，侧重模型亲和性（Bash 亲和性、AST 感知读取）与子代理编排 |
| **OpenCode** | `@opencode/ai` SDK 标准化（Standard Schema、多模态服务合并）、内置 ripgrep、TUI 性能优化、简体中文本地化 | 插件开发者、SDK 二次开发者、中文用户社区 | 开源导向，强调 AI SDK 的类型安全与中间件标准化，桌面端与 CLI 解耦，技术路线偏向可扩展性 |
| **Hermes** | 桌面端批量操作（多选归档/删除）、MCP OAuth 认证稳定性、Anthropic API 版本适配、Gateway 会话恢复 | 桌面端 AI Agent 用户、跨平台消息同步需求者 | Canary 通道迭代，侧重桌面 GUI 体验与凭证路由，安全审计（Secret 红action 绕过）是差异化关注点 |
| **DeepSeek Reasonix / Harness** | 今日无活动 | — | — |

## 5. 社区热度与成熟度

- **高热度、快速迭代**：Gemini CLI（50 Issues / 23 PR，夜间构建）、OpenCode（50 PR，SDK 重构密集）、Hermes（50 PR，Canary 版本频发）。这三个项目的核心代码库正处于活跃重构期，适合追求前沿功能的早期采用者。
- **稳定运营、用户基数大**：Claude Code（50 Issues，稳定版 v2.1.333）。Issue 讨论集中在桌面端稳定性与会话持久化，说明产品已进入成熟期，社区反馈更偏向 Bug 修复与细节打磨。
- **商业闭源、计费敏感**：OpenAI Codex（Alpha 预览版，配额与订阅问题引发 100+ 评论的 Meta Issue）。用户对计费透明度极度敏感，适合已深度绑定 OpenAI 生态的团队。
- **低活跃度**：DeepSeek Reasonix 与 Deepseek Harness 过去 24 小时无任何 Issue/PR 更新，社区关注度显著低于上述工具，决策时需评估其生态活跃度风险。

## 6. 值得关注的趋势信号

1. **MCP 正成为 AI CLI 的“标准插件层”**  
   Claude Code、Gemini CLI、OpenCode、Hermes 均在围绕 MCP 进行协议适配、OAuth 认证与工具注册的优化。开发者应优先评估自身工具链与 MCP 生态的互操作性，避免重复造轮子。

2. **桌面端 GUI 与 CLI 的功能对齐成为刚需**  
   多个工具出现“桌面端缺少 `/feedback`、Cloudflare 挑战失败、Hooks 权限决策未强制执行”等对齐问题。未来胜出的工具需要在 CLI、TUI、桌面 GUI 三端提供一致的能力与安全边界。

3. **子代理与多 Agent 编排的可靠性是下一个竞争点**  
   Gemini CLI 的子代理 MAX_TURNS 误报、Claude Code 的单 Agent 停止能力、Hermes 的子任务 OAuth 刷新缺陷，均指向多 Agent 编排尚未成熟。对企业用户而言，编排层的可观测性与容错机制比单模型能力更重要。

4. **计费透明度与模型安全对齐影响信任度**  
   OpenAI Codex 的配额争议、Claude Code 的提示词注入缺失、Hermes 的凭证泄露风险，表明用户对“看得见的成本”与“看不见的安全”愈发敏感。产品团队应尽早提供可审计的 Token 明细与安全对齐说明。

5. **跨平台碎片化仍是最大交付风险**  
   从 macOS Gatekeeper 到 Linux Wayland，再到 Windows 沙盒与 SQLite overlayfs 损坏，跨平台稳定性问题占据各工具 Top Issues 的半壁江山。选型时建议优先考虑在目标操作系统上已有验证案例的工具，并预留平台适配的运维成本。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-01）

---

## 1. 热门 Skills 排行

基于 PR 更新频度与社区讨论活跃度，以下为关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | Skill / 方向 | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|:--:|---|---|---|---|---|---|
| 1 | #1742 | **mcp-builder** | 适配 `mcp>=2.0.0` 的 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迁移导致连接脚本失效，社区急需官方适配以保持 MCP 工具链可用 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 | **skill-creator** | 隔离触发评估（trigger evals），修复 Windows 管道选择失效及运行时误判 | 技能创建工具链的稳定性问题直接影响新 Skill 落地效率，跨平台兼容性是社区痛点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 | **notion-spec-to-implementation** / **quantitative-resume-auditor** | 前者将 Notion 产品/技术规格拆解为可执行任务；后者进行定量简历审计 | 企业级文档转代码与简历筛选场景需求强烈，代表社区对“规格→实现”自动化的关注 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #1980 | **webapp-testing** | 移除 `with_server.py` 中 `shell=True`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全加固，体现社区对代码执行安全边界的重视 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 5 | #1771 | **proofcore-contract-auditor** | Solidity/Rust 智能合约静态分析，并将审计证明锚定至 TON 区块链 | Web3 安全审计进入 Skills 生态，区块链存证成为新兴细分方向 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 6 | #1703 | **md2video-audio** | 基于 Marp 将 Markdown 转为带真人语音的 MP4 视频 | 零成本文档转视频，内容创作与多模态输出需求明显 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1703) |
| 7 | #525 | **pyxel** | Python 复古游戏开发、调试与帧级验证 | 游戏开发垂直领域技能，社区对娱乐/教育类技术栈的补充需求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 8 | #1615 | **scnet-hpc** | 基于 SSH 与 Slurm 的 SCNet HPC 集群操作与作业管理 | 高性能计算场景下的远程集群自动化，服务于科研与工程用户 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1615) |

> 说明：上述 PR 均处于 **OPEN** 状态，尚未合并入主分支。社区关注度不仅体现于评论数，也体现在 PR 长期未合并却持续收到更新（如 #1245、#1681 等），说明这些方向具有持续的社区诉求。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

### 2.1 新 Skill 方向
- **组织内技能共享与协作**：Issue #228 呼吁在 Claude.ai 内实现组织级 Skill 共享库，避免手动通过 Slack/Teams 传递 `.skill` 文件，提升团队协作效率。
- **智能合约与 Web3 安全审计**：Issue #412（agent-governance）与 PR #1771（proofcore-contract-auditor）显示社区对 AI Agent 治理、策略执行、审计追踪及区块链存证的需求。
- **长上下文记忆压缩**：Issue #1329 提出 `compact-memory`，用符号化记法替代冗长的 Agent 状态笔记，缓解长任务上下文压力。
- **推理质量管道**：Issue #1385 提出“预任务校准 → 对抗审查 → 交付验证”的三门质量门禁，关注 AI 输出可信度。
- **文档与文本质量**：Issue #514（document-typography）关注 AI 生成文档的孤行词、寡妇段落及编号对齐等排版质量问题。

### 2.2 基础设施与工具链改进
- **技能触发机制修复**：Issue #556、`run_eval.py` 触发率为 0%；Issue #1352 并行 worker 导致 UUID 交叉匹配，触发率统计失真。社区急需可靠的技能触发评估与调试工具。
- **技能命名空间信任边界**：Issue #492 指出社区技能冒用 `anthropic/` 命名空间，存在信任边界滥用风险，亟需官方命名空间治理与验证机制。
- **跨平台与运行时稳定性**：Issue #1298、#62 涉及 Windows 兼容性、技能文件丢失后的错误恢复等工程化问题。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，尚未合并，具有较高近期落地概率：

1. **#1245 notion-spec-to-implementation / quantitative-resume-auditor**  
   创建于 2026-06-02，持续更新至 2026-10-15，涉及企业级规格转实现与简历审计两个实用场景，社区关注度高，合并后可直接丰富文档与 HR 类技能库。

2. **#1742 mcp-builder MCP 2.0 适配**  
   修复 `mcp>=2.0.0` 的破坏性变更，影响所有依赖 MCP 连接的技能，属于基础设施级修复，优先级高。

3. **#1980 webapp-testing 安全加固**  
   消除 `shell=True` 命令注入漏洞，Web 测试技能的安全合规性是企业采用的前提，合并阻力较小。

4. **#1681 skill-creator 打包脚本修复**  
   修复 `package_skill.py` 直接执行失败及过时引用路径，直接影响社区贡献新技能的门槛，属于工具链关键路径。

5. **#1771 proofcore-contract-auditor**  
   Web3 智能合约审计与区块链存证，垂直领域明确，若社区对 Web3 安全需求持续升温，该技能可能率先落地。

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可共享、可稳定触发的企业级技能基础设施，同时在文档自动化、Web3 安全审计及长上下文记忆压缩等垂直场景加速新 Skill 落地。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-01  
**数据来源**: github.com/anthropics/claude-code  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

Claude Code 发布 v2.1.333 小版本，主要增强 `/code-review` 的 REVIEW.md 本地评审支持，并新增工作流中单个 Agent 的停止能力。社区活跃度保持高位，过去24小时内有50条 Issue 更新，其中 macOS 桌面端与 TUI 终端界面的稳定性问题（如文件访问、滚动失效、Gatekeeper 拦截）成为讨论重心；PR 侧则集中在 Issue 自动化标记脚本的修复上。

---

## 2. 版本发布

### v2.1.333

| 更新项 | 说明 |
|--------|------|
| `/code-review` 支持 REVIEW.md | 本地代码评审现在会遵循仓库默认分支根目录下的 `REVIEW.md` 配置，使评审标准与团队约定保持一致。 |
| 工作流 Agent 控制 | Claude 现在可以停止工作流中某一个运行中的 Agent，而其他 Agent 继续执行，提升多 Agent 编排的灵活性。 |
| Gateway 错误码 | 新增 `error.details.error_code: spend_limit_reached`（消费限额达标），便于程序化处理预算超限场景。 |

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.333)

---

## 3. 社区热点 Issues（Top 10）

以下按社区关注度（评论数、👍 数、问题严重性）筛选，涵盖桌面端、TUI、跨平台及模型安全等维度：

| # | 标题 | 状态 | 评论/👍 | 核心问题与社区反应 | 链接 |
|---|------|------|---------|-------------------|------|
| #22711 | Background task's output file not accessible | OPEN | 22 / 3 | macOS TUI 下后台任务输出文件无法访问，影响自动化流程可靠性，评论集中在文件权限与路径处理。 | [链接](https://github.com/anthropics/claude-code/issues/22711) |
| #79523 | Issues are labeled as duplicates without referencing the original issue | OPEN | 14 / 5 | 重复 Issue 被贴标签但未指向原始 Issue，社区反映追溯困难，维护者需改进自动去重逻辑。 | [链接](https://github.com/anthropics/claude-code/issues/79523) |
| #91447 | MacOS kills Claude and says "Malicious Script Blocked" | OPEN | 12 / 3 | macOS Gatekeeper 误杀 Claude 进程，导致桌面应用无法启动，涉及代码签名与安全策略。 | [链接](https://github.com/anthropics/claude-code/issues/91447) |
| #98725 | Claude Desktop (Linux/Wayland): renderer leaks `/dev/shm` file descriptors | OPEN | 9 / 0 | Linux/Wayland 下渲染器泄漏共享内存文件描述符，7–25 小时后窗口冻结，严重影响长时间会话稳定性。 | [链接](https://github.com/anthropics/claude-code/issues/98725) |
| #92678 | Scrolling up is broken while a long response streams | OPEN | 8 / 8 | macOS TUI 下长响应流式输出时向上滚动失效，视口重绘会重置屏幕，直接影响阅读体验。 | [链接](https://github.com/anthropics/claude-code/issues/92678) |
| #106538 | Desktop Browser pane fails Cloudflare managed challenge | OPEN | 8 / 1 | macOS 桌面端浏览器面板无法通过 Cloudflare 托管挑战，回退至手动 Turnstile，而常规 Chrome 可正常通过，指向 UA 指纹差异。 | [链接](https://github.com/anthropics/claude-code/issues/106538) |
| #75755 | @ file-mention autocomplete only searches primary cwd | OPEN | 5 / 7 | 多工作目录（`--add-dir`）下 `@` 文件提及自动补全仅搜索主工作目录，限制多仓库开发场景的使用。 | [链接](https://github.com/anthropics/claude-code/issues/75755) |
| #90925 | Setting to make `/model` selection session-only | OPEN | 3 / 3 | 请求新增 `modelPerSessionOptIn` 设置，使 `/model` 切换仅影响当前会话，不覆盖全局默认模型，与 `fastModePerSessionOptIn` 对称。 | [链接](https://github.com/claude-code/issues/90925) |
| #110943 | Claude 5.5 models missing prompt injection system prompt line | OPEN | 3 / 0 | Claude Code 向 Claude 5.5 系列模型发送的系统提示缺少“直接向用户标记提示词注入”的指令，涉及模型安全对齐。 | [链接](https://github.com/anthropics/claude-code/issues/110943) |
| #89512 | Sessions missing from `/resume` list despite existing JSONL files | OPEN | 2 / 1 | Windows 上部分历史会话不出现在 `/resume` 列表中，尽管 JSONL 文件仍在本地，涉及会话索引与持久化一致性。 | [链接](https://github.com/anthropics/claude-code/issues/89512) |

---

## 4. 重要 PR 进展

过去24小时内共更新 4 个 PR，主要集中在 Issue 自动化维护脚本的修复，未见核心功能合并：

| # | 标题 | 状态 | 作者 | 功能/修复说明 | 链接 |
|---|------|------|------|--------------|------|
| #65344 | fix(scripts): correct premature return in `markStale` and add `--debug` flag to auto-close-duplicates | OPEN | @FrancescoCastaldi | 修复 `scripts/sweep.ts` 中 `markStale()` 的过早 `return` 逻辑缺陷；为 `scripts/auto-close-duplicates.ts` 增加 `--debug` 标志，改善日志可观测性。 | [链接](https://github.com/anthropics/claude-code/pull/65344) |
| #112684 | Comment on issues when the sweep marks them stale | CLOSED | @bpasero-ant | 自动化 sweep 在添加 stale 标签时现在会在 Issue 下发表评论，单次运行最多标记 100 个 Issue；由 Claude Code 自动生成。 | [链接](https://github.com/anthropics/claude-code/pull/112684) |
| #82981 | Claude/automatizar inventario insumos w4n98s | OPEN | @Eduardo-neira | 摘要为空，疑似测试或误提交，暂无实质性变更。 | [链接](https://github.com/anthropics/claude-code/pull/82981) |
| #58673 | s | OPEN | @sjbrenchley89 | 摘要仅为 "s"，内容缺失，无法判断用途。 | [链接](https://github.com/anthropics/claude-code/pull/58673) |

> **注意**: 今日 PR 数量偏少且多为仓库自动化脚本相关，未观察到核心产品功能的合并活动。

---

## 5. 功能需求趋势

从近期 Issue 中提炼出社区最关注的四个功能方向：

1. **跨平台桌面端稳定性**  
   macOS Gatekeeper 误杀、Linux/Wayland 文件描述符泄漏、Windows WSL 路径处理等问题频发，开发者期望桌面应用在不同操作系统上达到与 CLI 一致的稳定性。

2. **会话与状态持久化**  
   `/resume` 列表缺失、任务面板不重读 `~/.claude/tasks`、归档会话遗留本地 Git 分支等反映出会话索引与本地状态同步机制存在缺陷。

3. **模型与权限控制细化**  
   会话级模型选择（`modelPerSessionOptIn`）、MCP 服务器启动时的指令等待、PreToolUse Hook 权限决策在桌面端的执行差异，表明开发者需要更精细的模型行为与工具调用管控。

4. **桌面端与 Web/CLI 功能对齐**  
   桌面端 Code  tab 缺少 `/feedback` 反馈入口、浏览器面板 Cloudflare 挑战失败、Hooks 权限决策未强制执行等，均指向桌面应用与 CLI/Web 版功能不一致的痛点。

---

## 6. 开发者关注点（痛点与高频需求）

| 类别 | 具体痛点 | 涉及 Issue 示例 |
|------|---------|----------------|
| **TUI/终端界面** | 长响应流式时滚动失效、后台任务输出文件不可访问、滚动条被 Session Rail 遮挡 | #92678, #22711, #102513 |
| **桌面应用 (macOS/Windows/Linux)** | Gatekeeper 误杀、Cloudflare 挑战失败、Wayland 内存泄漏、关闭/最小化按钮消失 | #91447, #106538, #98725, #102643 |
| **会话管理** | 历史会话不出现在 `/resume`、归档后本地分支残留、任务计划与磁盘异步 | #89512, #102546, #102568 |
| **模型安全与对齐** | Claude 5.5 系统提示缺少提示词注入标记行、成本面板与 Token 统计不一致 | #110943, #95837 |
| **IDE/编辑器集成** | VSCode 使用限制警告横幅无法隐藏、文件路径在 Windows/WSL 间转换冲突 | #65396, #102717 |

---

**总结**: 2026-12-01 的 Claude Code 社区以稳定性修复和跨平台兼容性问题为主线，v2.1.333 的发布虽带来实用增强，但社区高频反馈仍集中在桌面端崩溃、TUI 交互缺陷及会话状态同步上。建议关注团队对 macOS Gatekeeper、Linux Wayland 内存泄漏以及 `/resume` 会话索引问题的后续修复进度。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-01  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

Codex 社区今日围绕 **配额计费异常**、**跨平台同步稳定性** 以及 **IDE 级差异审批** 展开广泛讨论。发布侧仅推送了 Rust 端 `0.174.0-alpha.10` 预览版，仓库活跃度主要集中在 MCP 插件、Guardian 审查机制及 TUI 交互细节的持续打磨上。Windows 与 macOS 平台的多个桌面端 Bug 仍是社区反馈的高频痛点。

---

## 2. 版本发布

| 版本 | 发布时间 | 备注 |
|------|----------|------|
| `rust-v0.174.0-alpha.10` | 2026-11-30 | Codex Rust 端最新 Alpha 预览版，具体变更日志未在数据中详细列出。 |

[查看 Release 详情](https://github.com/openai/codex/releases/tag/rust-v0.174.0-alpha.10)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #41220 | [Meta] Abnormal Codex usage/quota depletion and usage-accounting inconsistencies | 用户反馈 Codex 订阅额度/购买积分消耗速度异常，且与本地 Token 记录不一致，形成跟踪汇总。 | 评论 110，👍 22，社区高度关注计费透明度。 | [查看](https://github.com/openai/codex/issues/41220) |
| #9203 | Please make "/undo" back | 请求恢复 `/undo` 命令，用于撤销 Codex 未跟踪或未提交的文件修改/删除。 | 评论 104，👍 509，点赞数遥遥领先，是社区最渴望的功能回归之一。 | [查看](https://github.com/openai/codex/issues/9203) |
| #2998 | IDE-integrated diff / approval | 希望在 IDE 中直接获得终端级的红绿 diff 与审批/拒绝体验，而不仅限于 TUI。 | 评论 71，👍 245，IDE 集成需求强烈。 | [查看](https://github.com/openai/codex/issues/2998) |
| #58530 | December 2026 usage limits: preserve access to ChatGPT High and Codex/Work on Plus | 请求保留 Plus 订阅者对 ChatGPT High 及 Codex/Work 的访问权限，涉及 2026 年 12 月使用限制调整。 | 评论 68，👍 101，订阅计划变更引发用户担忧。 | [查看](https://github.com/openai/codex/issues/58530) |
| #49383 | Windows Computer Use screenshot capture fails | Windows 端 Computer Use 截图捕获出现 `FrameArrived` 超时与 `E_INVALIDARG` 错误，导致无法可靠捕获应用窗口。 | 评论 63，👍 3，Windows 平台特定 Bug。 | [查看](https://github.com/openai/codex/issues/49383) |
| #10601 | Sandbox setup error on Windows | Windows 上 Codex CLI 沙盒设置失败，涉及 `codex-cli 0.95.0` 与 `gpt-5.2-codex xhigh`。 | 评论 48，👍 14，开发环境搭建受阻。 | [查看](https://github.com/openai/codex/issues/10601) |
| #59546 | Built-in automation restriction blocks monitoring tasks | 桌面端内置自动化限制与计划任务文档冲突，阻止对外部 Web 系统的监控任务。 | 评论 31，👍 29，自动化场景受限。 | [查看](https://github.com/openai/codex/issues/59546) |
| #35659 | Computer Use leaves ScreenCaptureKit stream running | macOS 上 Computer Use 会话结束后 ScreenCaptureKit 流残留，以 ~56 FPS 运行，导致 WindowServer GPU 占用飙升。 | 评论 17，性能与资源泄露问题。 | [查看](https://github.com/openai/codex/issues/35659) |
| #60941 | Windows-created chats missing from web and iPhone | Windows 客户端创建的 ChatGPT 对话在 Web 和 iPhone 上不可见，跨平台同步失效。 | 评论 12，跨端数据一致性问题。 | [查看](https://github.com/openai/codex/issues/60941) |
| #63226 | "A temporary limit is preventing this chat from loading" error blocks all existing chats on Pro | Pro 用户自 2026-11-22 起打开现有对话时出现临时限制错误，导致全部历史对话无法加载。 | 评论 11，服务端限制直接影响可用性。 | [查看](https://github.com/openai/codex/issues/63226) |

---

## 4. 重要 PR 进展（精选 10 条）

今日合并的 PR 多为自动化机器人 `@copyberry[bot]` 提交的代码质量与功能完善，涵盖 MCP、Guardian 审查、TUI 交互及遥测等领域：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #64829 | Preserve read-only permissions across repeated thread resumes | 线程冷恢复时保留只读权限配置，避免因路径不符导致回退。 | [查看](https://github.com/openai/codex/pull/64829) |
| #64828 | Connect plugin MCP servers over launcher-provided Unix sockets | 支持通过启动器提供的 Unix Socket 连接插件 MCP 服务器，无需单独启动子进程。 | [查看](https://github.com/openai/codex/pull/64828) |
| #64827 | Skip host skill discovery in the remote command approval test | 远程命令审批测试中跳过主机技能发现，仅在脚本读取被拒绝时检查插件归属。 | [查看](https://github.com/openai/codex/pull/64827) |
| #64826 | Add test-only JWT claim disclosure for network proxy aliases | 新增测试专用辅助函数，从可信源 JWT 读取过期声明，用于网络代理别名策略检测。 | [查看](https://github.com/openai/codex/pull/64826) |
| #64822 | Prompt before replacing an existing transcript export | `/export` 保存对话时若文件名冲突，弹出冲突选择器（另命名/替换/取消）。 | [查看](https://github.com/openai/codex/pull/64822) |
| #64821 | Use destination app-server defaults for new TUI sessions | 新 TUI 会话使用目标 App Server 默认设置，避免客户端执行参数错误覆盖服务端默认值。 | [查看](https://github.com/openai/codex/pull/64821) |
| #64820 | Preserve service tier intent when starting, resuming, and forking | 在启动、恢复和分叉时保留服务层级意图，防止被本地配置或默认值意外覆盖。 | [查看](https://github.com/openai/codex/pull/64820) |
| #64813 | Cancel Guardian V3 shadow reviews on interruption | 当实时审查或所属回合被中断时，取消 Guardian V3 影子审查，释放审查器插槽。 | [查看](https://github.com/openai/codex/pull/64813) |
| #64810 | Require fresh Guardian review after tool input rewrites | `PreToolUse` 钩子重写工具参数后，要求重新进行 Guardian 同步审查，避免使用过期风险评分。 | [查看](https://github.com/openai/codex/pull/64810) |
| #64804 | Record model attribution in persisted token usage | 持久化 Token 使用记录新增可选 `model` 字段，用于区分同一回合中模型切换前后的用量。 | [查看](https://github.com/openai/codex/pull/64804) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **IDE 深度集成**：用户希望将终端内的 diff 审批、文件撤销（`/undo`）等能力扩展到 IDE 插件与桌面 GUI，提升非终端场景下的可控性。
2. **计费与额度透明度**：配额耗尽异常、使用记账不一致以及订阅层级变更（Plus/Pro 对 High 模型的访问）成为社区最敏感的话题。
3. **跨平台与跨端同步**：Windows、macOS、iOS、Web 之间的对话同步、沙盒设置、Computer Use 截图等平台差异问题频繁出现。
4. **MCP 与插件生态成熟**：Unix Socket 连接、JWT 声明披露、状态栏编写指南等 PR 表明社区正在推动 MCP 插件的稳定性与安全性建设。
5. **自动化与后台任务**：桌面端自动化限制、计划任务冲突、ScreenCaptureKit 资源泄露等反映用户希望 Codex 在后台自动化场景中更可靠、更轻量。

---

## 6. 开发者关注点

- **计费信任危机**：#41220 等高评论 Issue 显示用户对 Codex 额度消耗机制缺乏信任，建议团队优先提供可审计的 Token 使用明细与异常消耗解释。
- **Windows 平台稳定性**：沙盒设置失败、Computer Use 截图超时、Renderer 崩溃重启等 Windows 专属 Bug 集中爆发，需加强 Windows CI 覆盖与修复优先级。
- **macOS 性能泄漏**：ScreenCaptureKit 流未释放导致 GPU 占用异高，属于典型的资源泄漏，建议在会话结束时强制清理捕获流。
- **TUI 交互细节**：鼠标滚轮滚动、帮助面板可滚动、状态标签可点击等 PR 表明终端用户体验仍在精细化打磨中。
- **Guardian 审查机制**：多个 PR 围绕 Guardian V3 的影子审查取消、输入重写后重新审查展开，说明安全审查流程的正确性与实时性是当前开发重点。

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-01)

## 今日速览

Gemini CLI 今日发布夜间版本 `v0.73.0-nightly.20261130`，主要修复 Windows 下 IDE CLI 路径引用问题。社区活跃度持续高位，50 个更新的 Issue 和 23 个 PR 集中在子代理（Subagent）稳定性、MCP 工具链完善、以及跨平台兼容性（Windows/Wayland）等核心领域。P1 级别的通用代理挂起和子代理状态误报问题仍是社区关注焦点。

---

## 版本发布

**v0.73.0-nightly.20261130.g60f8082b1**  
[Release 链接](https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0-nightly.20261130.g60f8082b1)

- **fix(core)**: 修复 Windows 上 `cmd.exe` 调用 IDE CLI 命令路径未加引号的问题，解决 `/ide install` 在默认安装路径（含空格）下失败的场景。
- 伴随自动化版本号 bump（由 `gemini-cli-robot` 发布）。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/类型 | 评论 | 关注理由 | 链接 |
|---|------|------------|------|----------|------|
| #22323 | Subagent recovery after MAX_TURNS 报告为 GOAL 成功，掩盖中断 | P1 / bug | 14 | 子代理在达到最大轮次后仍返回 `status: "success"`，导致上层误以为任务完成，严重影响代理可靠性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent 挂起 | P1 / bug | 8（👍 8） | 通用代理在处理简单操作（如创建文件夹）时无限挂起，用户需手动取消，是当前 P1 级别的核心稳定性缺陷。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | 基于零依赖 OS 沙箱的模型 Bash 亲和性与后执行意图路由 | P2 / enhancement | 9 | 探索让模型更原生地使用 POSIX 工具，同时保持安全性，属于代理执行能力的重大增强方向。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | 评估 AST 感知文件读取、搜索和映射的影响 | P2 / feature | 7 | 通过 AST 感知工具精确读取方法边界，减少 Token 浪费和上下文膨胀，对大型代码库优化至关重要。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini 主动使用技能和子代理不足 | P2 / bug | 7 | 用户反馈模型不会自动调用自定义技能和子代理，需显式指令才触发，影响代理编排体验。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22267 | Browser Agent 忽略 settings.json 覆盖（如 maxTurns） | P2 / bug | 5 | 全局/项目级配置未被浏览器代理正确读取，导致配置失效，影响可配置性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #20079 | ~/.gemini/agents/ 符号链接文件不被识别为代理 | P2 / bug | 5 | 符号链接代理无法加载，限制了用户通过 dotfiles 管理代理的灵活性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/20079) |
| #21983 | browser subagent 在 Wayland 下失败 | P1 / bug | 4（👍 1） | 浏览器子代理在 Wayland 显示服务器下无法正常工作，影响 Linux 桌面用户。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #24246 | 超过 128 个工具时遇到 400 错误 | P2 / bug | 3 | 工具数量超过阈值时触发 API 400 错误，暗示工具作用域限制机制需要优化。 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |
| #22186 | get-shit-done 输出钩子导致崩溃 | P1 / bug | 3 | 输出摘要打印时触发 CLI 崩溃，影响关键工作流的可用性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22186) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #30555 | chore/release: bump version to 0.73.0-nightly.20261130.g60f8082b1 | OPEN | 自动化夜间版本发布。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30555) |
| #30554 | fix(core): preserve structuredContent in MCP tool results | OPEN | 保留 MCP 2025-06-18 `structuredContent` 载荷，避免在 `content` 缺失时丢弃数据或返回解析错误。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30554) |
| #30538 | fix(core): load symlinked .md files as agents | OPEN | 修复 `~/.gemini/agents/` 下符号链接的 `.md` 文件不被识别为代理的问题（对应 Issue #20079）。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30538) |
| #30528 | fix(cli): classify project-local installs launched from subdirectories | OPEN | 修复从子目录或单体仓库工作区启动时，项目本地安装被误判为全局 npm 安装的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30528) |
| #30519 | fix(core): abort SDK OAuth DCR fallback on revoked stored MCP tokens | OPEN | 当 MCP 服务器拒绝存储的 OAuth Token（401/403）时，中止未验证的 OAuth 发现和动态客户端注册回退，避免空 `redirect_uris` 导致异常。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30519) |
| #30521 | fix(cli): report error status and exit code in stream-json tool_result for failed shell commands | OPEN | 修复 headless `stream-json` 模式下，shell 命令非零退出码被错误标记为 `success` 且丢失错误对象的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30521) |
| #30504 | fix(mcp): forward setProtocolVersion and sessionId from McpComplianceTransport | OPEN | 修复 MCP 合规传输层未转发 `setProtocolVersion` 和 `sessionId`，导致有状态服务器缺少协议版本头的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30504) |
| #30552 | fix(core): respect active YOLO mode in taint and build file checks | OPEN | 尊重活跃的受信任 YOLO 模式（`--approval-mode=`），在污点和构建文件检查中绕过不必要的限制。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30552) |
| #30551 | fix(core): preserve shared non-circular references in safeJsonStringify | OPEN | 修复 `safeJsonStringify` 对共享非循环引用（如 OpenTelemetry 复用的数组）的错误处理，防止序列化异常。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30551) |
| #30550 | fix(mcp): preserve uri and mimeType provenance for embedded text resources | OPEN | 为嵌入式文本资源保留 `uri` 和 `mimeType` 来源信息，输出轻量级来源头，与 Blob 资源行为保持一致。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30550) |

---

## 功能需求趋势

从近期 Issue 和 PR 中可观察到以下社区关注方向：

1. **子代理（Subagent）稳定性与编排**  
   多个 P1/P2 Issue 指向子代理状态误报（#22323）、通用代理挂起（#21409）、主动调用不足（#21968）以及子代理轨迹可见性（#22598）。社区亟需更可靠的子代理生命周期管理和可观测性。

2. **AST 感知的代码理解工具**  
   #22745、#22746、#22747 等 Issue 集中探讨使用 AST 感知的文件读取、搜索和映射工具，以减少 Token 消耗并提升大型代码库的导航精度。

3. **MCP（Model Context Protocol）生态完善**  
   近期多个 PR（#30554、#30504、#30550、#30501）集中于 MCP 工具结果保留、协议版本转发、资源来源信息及超时配置，说明 MCP 集成是当前工程重点。

4. **跨平台与环境兼容性**  
   Windows 路径引用（#30390）、Wayland 浏览器代理失败（#21983）、符号链接代理加载（#20079）反映出社区对不同操作系统和桌面环境下一致体验的需求。

5. **安全与破坏性操作防护**  
   #22672 提出代理应阻止或 discourage 破坏性行为（如 `git reset --force`），#30552 涉及 YOLO 模式下的文件检查，安全边界与用户授权模型持续受到关注。

---

## 开发者关注点

- **P1 级稳定性缺陷未完全修复**：通用代理挂起（#21409）和子代理 MAX_TURNS 误报（#22323）已悬而未决数月，社区期待尽快回归测试并发布修复。
- **配置下发不一致**：浏览器代理忽略 `settings.json` 覆盖（#22267）、MCP Token

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报
**日期**: 2026-12-01  
**数据来源**: github.com/anomalyco/opencode

---

## 1. 今日速览

过去24小时 OpenCode 社区活跃度保持高位，共产生 10 条 Issue 更新和 50 条 PR 更新。核心开发团队正在推进 `@opencode/ai` 包的重构与标准化（如引入 Standard Schema、合并多模态客户端服务），同时社区反映了 macOS 网络权限、MCP 工具注册、TUI CPU 占用等跨平台问题。今日无新版本发布。

---

## 2. 版本发布

过去24小时内无新版本 Release。

---

## 3. 社区热点 Issues

以下选取 10 条最具代表性的 Issue，按社区关注度与影响范围排序：

| # | 标题 | 状态 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------|----------|--------------|------|
| #67262 | Revert Button And Agents Seemingly Hanging | CLOSED | Linux 下会话挂起后，模型与 NVIDIA 模型均无响应，中断后仍未恢复 | 涉及核心推理层稳定性，17 条评论显示社区对免费层推理可用性高度关注 | [查看](https://github.com/anomalyco/opencode/issues/67262) |
| #58080 | macOS Local Network Privacy blocks background service | OPEN | macOS 15+ 后台服务无法访问 LAN 地址，建议通过签名 .app 包修复 | 影响本地部署与跨机协作场景，已有 9 条讨论和 3 个赞 | [查看](https://github.com/anomalyco/opencode/issues/58080) |
| #67415 | MCP connected with 3 tools, but tools not registered | OPEN | Windows 下 Unreal Engine MCP 服务器显示已连接 3 个工具，但 OpenCode 会话中未注册 | MCP 生态集成是当前重点，工具不可见直接影响 AI 编程工作流 | [查看](https://github.com/anomalyco/opencode/issues/67415) |
| #62316 | FEATURE: let an MCP server pin its entry-point tools | OPEN | 建议允许 MCP 服务器在 Code Mode 目录中固定入口工具 | 涉及 MCP 工具发现与管理机制，对插件开发者有指导意义 | [查看](https://github.com/anomalyco/opencode/issues/62316) |
| #67371 | Permission ask for external directory displays only "*" | CLOSED | Windows 下外部目录权限请求只显示 "*"，而非完整路径 | 涉及权限交互透明度与用户隐私感知，已修复关闭 | [查看](https://github.com/anomalyco/opencode/issues/67371) |
| #67423 | desktop: text part missing when message contains tool calls | OPEN | 桌面端单条消息同时包含文本和工具调用时，文本部分不渲染 | 与历史缺陷 #49211 相同，影响多模态消息体验 | [查看](https://github.com/anomalyco/opencode/issues/67423) |
| #67419 | CLI machine pairing misclassifies trailing-dot localhost | OPEN | CLI 的 `isLoopback()` 无法正确识别 `localhost.` 等带尾随点的本地主机名 | 影响机器配对与本地网络通信，已有对应修复 PR #67420 | [查看](https://github.com/anomalyco/opencode/issues/67419) |
| #67418 | TUI hangs at 100% CPU due to plugin signal listener | OPEN | TUI 插件的 `focused_editor` 监听器读取信号导致 CPU 占用 100% 且内存无限增长 | 严重性能回归，影响插件开发者与 TUI 用户 | [查看](https://github.com/anomalyco/opencode/issues/67418) |
| #67414 | FEATURE: Preview themes with keyboard UP/DOWN | OPEN | 桌面端设置中主题预览仅支持鼠标点击，建议增加键盘方向键支持 | 无障碍与键盘效率改进需求 | [查看](https://github.com/anomalyco/opencode/issues/67414) |
| #67413 | FEATURE: Add Hide to tray when closing window | CLOSED | 请求在关闭窗口时隐藏至系统托盘 | 桌面端用户体验增强，已关闭 | [查看](https://github.com/anomalyco/opencode/issues/67413) |

---

## 4. 重要 PR 进展

选取 10 个具有代表性的 PR，涵盖核心库重构、功能新增与修复：

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #67425 | refactor(ai): take fetch-typed middleware in the Promise API | CLOSED | `@opencode/ai` Promise API 将 HTTP 中间件类型从 Effect 的 `HttpClientRequest/Response` 改为 fetch 类型，避免与请求级 `http` 设置冲突 | [查看](https://github.com/anomalyco/opencode/pull/67425) |
| #67424 | refactor(ai): keep tool codecs off the public Tool object | CLOSED | `tool({...})` 返回的 `Tool` 对象不再携带内部编解码字段（`_decode`、`_encode` 等），自动补全仅显示调用者定义的内容 | [查看](https://github.com/anomalyco/opencode/pull/67424) |
| #67426 | feat(ai): accept Standard Schema for tool input and output | OPEN | `tool({...})`（Effect 和 Promise）现支持任意 [Standard Schema](https://standard-schema.io/) 作为工具输入输出模式 | [查看](https://github.com/anomalyco/opencode/pull/67426) |
| #67427 | refactor(ai): merge media client services into one AI service | OPEN | 将六个多模态客户端服务（图像、视频、语音、转录、决策、嵌入）合并为单一 `AI` Effect 服务，按模态分组操作 | [查看](https://github.com/anomalyco/opencode/pull/67427) |
| #66856 | feat(core): put ripgrep on shell PATH and bundle it in releases | OPEN | Shell 工具可在未安装 ripgrep 时运行 `rg`，发布版本内置 ripgrep 15.2.0，无需首次下载 | [查看](https://github.com/anomalyco/opencode/pull/66856) |
| #67420 | fix(cli): correctly identify localhost loopback URLs | OPEN | 修复 `isLoopback()` 不识别尾随 DNS 点（如 `localhost.`）的问题，关联 Issue #67419 | [查看](https://github.com/anomalyco/opencode/pull/67420) |
| #67428 | fix(session-ui): count a stepless script only when its group has nothing else | OPEN | 修复 `full_codemode` 下组头计数逻辑，无计数步骤的脚本（后台/启动中）不再被误计 | [查看](https://github.com/anomalyco/opencode/pull/67428) |
| #67303 | fix(gui): fill Simplified Chinese gaps in five built-in plugins | OPEN | 为浏览器、文件、评审、更新器、终端五个内置插件补充 337 条简体中文字符串，改善中文本地化体验 | [查看](https://github.com/anomalyco/opencode/pull/67303) |
| #67407 | feat(simulation): per-surface frontend protocol | OPEN | 将模拟前端协议拆分为共享 core 与每个表面（terminal、image 等）独立 schema 模块，位于 `packages/protocol/src` | [查看](https://github.com/anomalyco/opencode/pull/67407) |
| #65708 | fix(app): give notification setting switches accessible names | OPEN | 为设置 → 通知中的 Agent、权限、错误、界面开关添加可访问名称，改善无障碍支持 | [查看](https://github.com/anomalyco/opencode/pull/65708) |

---

## 5. 功能需求趋势

从本日全部 Issues 与 PR 中提炼，社区最关注的功能方向如下：

1. **MCP 生态集成与工具管理**  
   多个 Issue 围绕 MCP 服务器连接、工具注册、入口工具固定展开，表明 MCP 是 OpenCode V2 插件体系的核心增长点，社区期待更稳定的工具发现与注册机制。

2. **跨平台桌面体验（macOS / Windows）**  
   macOS 网络权限、Windows 本地主机名识别、桌面端消息渲染缺陷、托盘隐藏等需求集中，说明桌面端在不同操作系统上的兼容性与原生集成仍是短板。

3. **AI SDK 标准化与类型安全**  
   `@opencode/ai` 系列 PR 集中于 Standard Schema 支持、中间件类型统一、多模态服务合并，体现开发者对 SDK 开发体验、类型推导与多模态能力统一的高度关注。

4. **性能与资源占用**  
   TUI 100% CPU 占用、内存无限增长等性能回归问题引发关注，插件系统的响应式信号处理成为性能优化重点。

5. **本地化与无障碍**  
   简体中文插件字符串补充、通知开关可访问名称、键盘主题预览等需求显示社区在国际化与可访问性方面的持续投入。

---

## 6. 开发者关注点

**高频痛点：**
- **推理层稳定性**：会话挂起、模型无响应（尤其是免费层与 NVIDIA 模型）影响核心使用体验。
- **权限交互透明度**：外部目录权限请求显示模糊（仅显示 "*"），降低用户信任感。
- **桌面端渲染缺陷**：包含工具调用的消息中文本部分丢失，影响多模态对话可读性。
- **插件性能回归**：TUI 插件监听器导致 CPU 占用异常，需警惕响应式系统中的信号循环问题。

**开发者行动建议：**
- 关注 `@opencode/ai` 的重构系列 PR，及时适配新的中间件类型与 Standard Schema 接口。
- 针对 macOS 签名 .app 与 LAN 访问问题，评估是否在下一版本桌面端发布中纳入修复。
- 优先处理 TUI CPU 占用与 MCP 工具注册缺陷，这两项直接影响插件开发者与高级用户

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-01  
**数据来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-11-30 发布了 Canary 版本 **v0.23.5+canary.20261130T065826Z**，主要面向桌面端用户。过去 24 小时社区共更新 26 条 Issue（全部为已关闭，除 1 条开放外）和 50 条 PR，核心活动集中在 **MCP OAuth 认证稳定性**、**Anthropic 凭证路由修复**、**桌面端批量操作** 以及 **Gateway 会话恢复** 等方向。安全与认证类问题仍是社区讨论的高频主题。

---

## 2. 版本发布

**Hermes Agent v0.23.5+canary.20261130T065826Z**  
- 发布日期：2026-11-30  
- 版本类型：Canary（预览/测试通道）  
- 下载渠道：提供 Hermes Desktop 安装包，其中 macOS Apple Silicon (M-series) 支持 DMG 格式  
- 链接：[Release 页面](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261130T065826Z-v0.23.5)

> 注：当前为 Canary 通道版本，建议生产环境谨慎升级，优先关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 核心标签 | 关注理由 | 链接 |
|---|------|------|----------|----------|------|
| #162096 | plugin discovery read errors 导致 Dashboard 认证网关以 exit 78 停止 Gateway | OPEN | `comp/gateway`, `comp/plugins`, `area/auth`, P3 | 唯一未关闭的高可见度 Issue，涉及 Gateway 启动失败与监督进程重启循环，对部署稳定性直接影响。 | [查看](https://github.com/NousResearch/hermes-agent/issues/162096) |
| #53646 | fix(mcp): 在 CLI probe 插值前加载 per-server env_file | CLOSED | `comp/cli`, `tool/mcp`, `area/auth`, P2 | 修复 HTTP MCP 服务器 bearer 凭据在 per-server env_file 中未被正确加载的问题，影响 MCP 配置一致性。 | [查看](https://github.com/NousResearch/hermes-agent/issues/53646) |
| #91265 | fix(mcp-oauth): 新进程 mtime==0 基线与 SDK auth 锁竞争，导致 kanban worker 崩溃 | CLOSED | `comp/tools`, `tool/mcp`, `area/auth`, P2 | 涉及 `RuntimeError("current task is not holding this lock")`，头less 环境下 kanban 工作器异常退出，MCP OAuth 稳定性关键修复。 | [查看](https://github.com/NousResearch/hermes-agent/issues/91265) |
| #77369 | MCP OAuth: 未读取的 mtime(0) 被视为外部刷新，导致 re-init 循环并停用远程服务器 | CLOSED | `comp/tools`, `tool/mcp`, `area/auth`, P2 | 同为 MCP OAuth mtime 基线缺陷，导致远程服务器被意外停用，社区反映影响较大。 | [查看](https://github.com/NousResearch/hermes-agent/issues/77369) |
| #76590 | MCP OAuth 令牌在瞬时连接失败后被从磁盘删除，而非仅在显式 remove/login 时删除 | CLOSED | `comp/tools`, `tool/mcp`, `area/auth`, P2, needs-repro | 影响 Composio 等 OAuth 2.1 PKCE 服务器，定时任务依赖的令牌可能意外丢失，需手动重新认证。 | [查看](https://github.com/NousResearch/hermes-agent/issues/76590) |
| #157915 | Secret 红action 绕过：通过非允许列表读取器读取 auth.json，以及通过字面值外泄 | CLOSED | `type/security`, `comp/agent`, `comp/tools`, P3 | 安全类 Issue，`python -c`、`jq`、`base64` 等读取凭证文件的命令未被红action 允许列表覆盖，存在凭据泄露风险。 | [查看](https://github.com/NousResearch/hermes-agent/issues/157915) |
| #142796 | 准备支持 Anthropic API 版本 2026-10-21（Python SDK 2.0） | CLOSED | `comp/agent`, `provider/anthropic`, `area/auth`, P2, cause/upstream | Anthropic 官方已发布新 API 版本与 SDK 2.0，Hermes 需跟进适配，涉及模型提供商生态兼容性。 | [查看](https://github.com/NousResearch/hermes-agent/issues/142796) |
| #145275 | anthropic_messages provider 的 key_cmd 始终作为 Bearer 发送，而非 x-api-key | CLOSED | `comp/agent`, `provider/anthropic`, `area/auth`, P2 | 导致无法通过 key_cmd 向 `api.anthropic.com` 提供 Anthropic Console 密钥（sk-ant-api…），影响自定义密钥命令场景。 | [查看](https://github.com/NousResearch/hermes-agent/issues/145275) |
| #81206 | 配额耗尽(429)被错误分类为 "Provider authentication failed"，auth 正则优先于速率限制分类 | CLOSED | `comp/gateway`, `provider/openai`, `area/auth`, P2 | 错误分类缺陷导致用户收到误导性认证失败提示，掩盖真正的配额问题，影响排查效率。 | [查看](https://github.com/NousResearch/hermes-agent/issues/81206) |
| #146868 | 通过 `hermes auth add anthropic` 添加的 Anthropic OAuth 在桌面端未显示为已连接 | CLOSED | `comp/cli`, `provider/anthropic`, `area/auth`, P2 | 终端与桌面端状态不同步，用户完成浏览器登录后桌面端仍显示未连接，影响跨端体验。 | [查看](https://github.com/NousResearch/hermes-agent/issues/146868) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 优先级 | 功能/修复摘要 | 链接 |
|---|------|------|--------|--------------|------|
| #162102 | 桌面端侧边栏支持多选聊天并批量归档/删除 | OPEN | P3 | 支持在侧边栏通过 Shift 点击多选会话，从顶部小栏一次性归档或删除，替代逐条操作。 | [查看](https://github.com/NousResearch/hermes-agent/pull/162102) |
| #137392 | fix(auth): 在运行时路由中保留 Anthropic 凭证来源 | OPEN | P1 | 修复 Console API 密钥与 OAuth 凭证在进入 agent 或切换路由时丢失声明来源的问题，避免身份混淆。 | [查看](https://github.com/NousResearch/hermes-agent/pull/137392) |
| #138519 | fix(anthropic): 阻止 Claude Code user-agent 版本在发布间漂移 | OPEN | P1 | 修复未安装 Claude Code CLI 时 user-agent 报告模块常量过时的问题，保持身份标识稳定。 | [查看](https://github.com/NousResearch/hermes-agent/pull/138519) |
| #138356 | fix(agent): 阻止共享池 OAuth 401 刷新撤销兄弟令牌并在过期刷新上限处失败 | OPEN | P1 | 修复 `delegate_task` 子任务共享协调器 `CredentialPool` 时的三个 OAuth 401 恢复缺陷。 | [查看](https://github.com/NousResearch/hermes-agent/pull/138356) |
| #150540 | fix(cli): 保持版本探测仅在本地 | OPEN | P1 | 阻止桌面安装发现进入被动发布检查，保留交互式 `/version` 界面的更新状态，并添加快速版本路径回归测试。 | [查看](https://github.com/NousResearch/hermes-agent/pull/150540) |
| #145232 | fix(dashboard): 受限绑定拒绝时返回 EX_CONFIG 而非 exit 1 | OPEN | P1 | 修复无注册认证提供商时受限 Dashboard 绑定因字符串退出码为 1 导致监督进程重启循环的问题。 | [查看](https://github.com/NousResearch/hermes-agent/pull/145232) |
| #131774 | fix(discord): 将交接和 /thread 线程锚定在种子消息上 | OPEN | P1 | 修复没有起始消息的 Discord 线程在父频道中不显示的问题，影响 cron 会话交接路径。 | [查看](https://github.com/NousResearch/hermes-agent/pull/131774) |
| #138072 | cron: 每条车道一个并行池，以及看门狗触发的空闲采样 | OPEN | P1 | 修复多配置文件安装下 cron 并行任务与看门狗空闲采样缺陷，提升定时任务稳定性。 | [查看](https://github.com/NousResearch/hermes-agent/pull/138072) |
| #157038 | fix(gateway): 保持本地会话在首轮后仍可恢复 | CLOSED | P1 | 修复 Gateway 本地会话仅响应首条消息后后续消息排队直至重启的问题（#143537）。 | [查看](https://github.com/NousResearch/hermes-agent/pull/157038) |
| #162085 | 修复聊天压缩后后台进程仍留在 CLI 停靠栏和状态栏 | OPEN | P2 | 压缩聊天后，代理启动的后台进程（开发服务器、CI watcher 等）仍保留在实时工作面板和状态栏，可停止。 | [查看](https://github.com/NousResearch/hermes-agent/pull/162085) |

---

## 5. 功能需求趋势

从近 24 小时全部 26 条 Issue 及 50 条 PR 中提炼，社区关注度最高的功能方向如下：

1. **MCP OAuth 与凭证生命周期管理**  
   多条 Issue 集中于 MCP 服务器 OAuth 令牌的刷新、持久化、mtime 基线竞争以及瞬时失败导致的令牌丢失，表明社区对跨服务器认证稳定性需求强烈。

2. **Anthropic 生态适

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-01  
**数据来源**: github.com/openclaw/openclaw  

---

## 1. 今日速览

OpenClaw 今日发布 **v2026.12.1-beta.3**，重点修复了网关崩溃安全模式下的 Webhook 投递可用性，并增强了 Claude 分叉的会话隔离能力。社区活跃度保持高位，13 个更新的 Issue 和 50 个 PR 中，SQLite 状态数据库损坏、Cron 调度器静默丢失任务、以及网关冷启动性能成为核心关注点。多个 P0/P1 级别问题仍未修复，建议维护团队优先处理数据完整性与调度可靠性相关缺陷。

---

## 2. 版本发布

### v2026.12.1-beta.3

**主要更新内容：**
- **Gateway recovery**：在崩溃循环安全模式暂停通道期间，保持 Webhook 投递可用（#208356，关联 #208355，致谢 @brandon-julio-t 和 @obviyus）
- **Conversation isolation**：保持 Claude 分叉及其压缩操作相互独立（内容截断，完整详情见 Release 页面）

> 注：Release 说明中 Highlights 和 Changes 部分为空，具体修复细节以 Changes 列表为准。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 核心问题 | 为何值得关注 | 链接 |
|---|------|------------|---------|------------|------|
| #139214 | SQLite 状态 DB 在 Docker Desktop macOS overlayfs 上可靠损坏 | P0, impact:data-loss/crash-loop | WAL 锁定损坏导致数据库损坏，`message send --presentation` 静默忽略 | **数据完整性最高优先级**，影响 macOS Docker 用户，可能导致消息丢失 | [查看](https://github.com/openclaw/openclaw/issues/139214) |
| #139215 | Cron 调度器自 2026.9.1 起静默吞掉计划触发 | P2, impact:other | 定时任务不触发，无错误、无运行记录，下次运行时间戳仍推进 | 直接影响定时任务可靠性，排查困难（无错误日志） | [查看](https://github.com/openclaw/openclaw/issues/139215) |
| #138629 | Codex ACP 适配器对终端失败回合返回 end_turn 而非 typed sessionFailure | P1, impact:other | 缺少 typed sessionFailure 能力的客户端会将失败误认为成功 | 协议层错误处理缺陷，可能导致客户端状态同步错误 | [查看](https://github.com/openclaw/openclaw/issues/138629) |
| #139274 | 原生 `/codex bind` 丢弃语音附件并跳过配置的 STT | P1, impact:message-loss | Telegram 语音笔记无转录也无附件引用到达 Codex | 多模态输入丢失，影响语音工作流可用性 | [查看](https://github.com/openclaw/openclaw/issues/139274) |
| #206164 | 确定性会话准备错误导致 Telegram 入站事件重试数小时 | P1, impact:message-loss | 会话归档不释放挂起事件，无法丢弃待处理事件 | 消息积压与重试风暴，严重影响即时通信体验 | [查看](https://github.com/openclaw/openclaw/issues/206164) |
| #192088 | 通过 `config.patch` 编辑 `env.vars.*` 会重启网关 | P2, impact:ux-friction | 缺少 `env` 的热重载规则，且未告知调用者重启发生 | 配置管理体验差，生产环境下意外重启风险 | [查看](https://github.com/openclaw/openclaw/issues/192088) |
| #139180 | Chrome 扩展 relay 层连接成功但浏览器控制未注册会话 | P2, impact:ux-friction | Windows 手动配对下会话注册失败 | 跨平台客户端集成问题，影响 Windows 用户上手体验 | [查看](https://github.com/openclaw/openclaw/issues/139180) |
| #139210 | OpenClaw 安装错误（Windows） | P0, impact:auth-provider/ux-release-blocker | 用户花费 8 小时仍无法在 Windows 上完成安装 | 安装门槛高，直接阻断新用户采用，属于发布阻塞级问题 | [查看](https://github.com/openclaw/openclaw/issues/139210) |
| #209676 | `backup create` SQLite 头部探测硬编码 10s 超时 | clawsweeper:intake:bug | 大型安装下备份验证失败 | 大规模部署场景下备份不可靠，影响数据灾备能力 | [查看](https://github.com/openclaw/openclaw/issues/209676) |
| #192090 | 网关冷启动在已用状态目录下耗时过长 | P2 (CLOSED), impact:other | `config.auth` ~10s、`sessions.admission` ~4s | 性能退化问题，虽已关闭但反映状态目录增长对启动时间的影响 | [查看](https://github.com/openclaw/openclaw/issues/192090) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 主要内容 | 状态 | 链接 |
|---|------|------------|---------|------|------|
| #208840 | fix(memory): 仅回填一次已恢复的会话消息 | docs, P2, impact:session-state | 避免选择性恢复的 SQLite 会话与删除归档中重复写入同一轮对话 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/208840) |
| #209672 | fix: 禁止 Doctor 为非活跃插件副本推荐更新 | docs, P2, impact:ux-friction | 修复 `doctor --post-upgrade` 误报已构建插件需要更新的问题 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209672) |
| #209667 | improve: 减少长会话的 SQLite 上下文读取时间 | size: S, P2 | 避免无提供商重放检查点的消息被重复测量，降低回退读取耗时 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209667) |
| #206159 | fix: 为密钥存储机器人令牌发送配对批准通知 | cli, P2, impact:message-loss | 修复 `openclaw pairing approve --notify` 在令牌为 SecretRef 时不发送确认 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/206159) |
| #209067 | fix: 重启后在选择器中恢复配置的提供商模型 | docs/gateway, P2, merge-risk: compatibility | 修复 Ollama Cloud 与本地 Ollama 模型列表互相覆盖后无法恢复的问题 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209067) |
| #209674 | fix: 允许就绪设备在云发现加载期间启动 | app: web-ui, P2, impact:ux-friction | 新会话不再因云配置发现挂起而阻止已配对设备显示就绪 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209674) |
| #209673 | fix: 当回复称已设置提醒但未实际调度时发出警告 | size: S, P2, impact:ux-friction | 模型虚假声称设置提醒时，用户应收到警告而非静默失败 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209673) |
| #209600 | feat: 允许插件声明持久上下文引擎将提交的 Agent 轮次 | docs/agents, XL, P2, merge-risk: compatibility | 插件可区分 `agent_end` 尝试与 `commitTurn` 实际提交的轮次 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209600) |
| #209005 | fix: 允许 Claude 分叉在父级丢失分叉点后进行压缩 | docs/gateway, L, P2, impact:session-state | 修复父级压缩后分叉首次 `/compact` 失败的问题 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209005) |
| #209665 | fix: 要求 Node 版本支持重新打开带映射 WAL 索引的 SQLite 数据库 | docs/macos/gateway/cli, P1, impact:crash-loop | 修复 Windows 上 WAL 索引映射导致的数据库重新打开 I/O 错误，阻断网关启动 | OPEN | [查看](https://github.com/openclaw/openclaw/pull/209665) |

---

## 5. 功能需求趋势

从本日更新的 Issues 和 PR 中，社区关注点呈现以下趋势：

1. **数据完整性与状态管理（最高优先级）**
   - SQLite WAL 锁定损坏（#139214）、会话归档不释放挂起事件（#206164）、备份超时（#209676）均指向状态层在异常环境下的脆弱性。

2. **调度与消息可靠性**
   - Cron 调度器静默丢失触发（#139215）、Telegram 入站事件无限重试（#206164）、语音附件丢失（#139274），反映用户对消息投递“必达”和“准时”的强烈需求。

3. **配置热重载与运维体验**
   - `env.vars` 修改触发全量重启（#192088）、云发现阻塞设备就绪（#209674）、Doctor 误报插件更新（#209672），用户希望配置变更更细粒度、运维提示更准确。

4. **跨平台与客户端集成**
   - Windows 安装失败（#139210）、Chrome 扩展会话注册（#139180）、Android 10 APK 安装失败（#209388），显示多端交付仍是痛点。

5. **性能优化**
   - 网关冷启动在已用状态目录下耗时过长（#192090）、长会话 SQLite 上下文读取耗时（#209667），性能优化持续受到关注。

---

## 6. 开

:::
