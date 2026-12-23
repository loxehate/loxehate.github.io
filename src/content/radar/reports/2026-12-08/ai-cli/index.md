---
title: "AI CLI 工具社区动态日报"
published: 2026-12-08
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-08

> 生成时间: 2026-12-08 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-08)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单轮对话助手”向“多代理、多平台、企业级自动化”演进的关键期。各主流工具普遍进入高频迭代阶段，但稳定性、安全边界与跨平台体验成为共性瓶颈。桌面端权限管理、使用限制下的优雅降级、子代理可靠性以及审批机制的安全性是社区最集中的痛点。整体呈现出“功能扩张快于基础设施稳固”的特征，企业级管控与安全合规需求正在快速上升。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 活跃度 | 今日 PR 数/状态 | Release 情况 | 核心特征 |
|------|------|-------------------|----------------|--------------|----------|
| **Claude Code** | anthropics/claude-code | 10+ 个高热度 Issue（Top 10 评论数合计约 300+） | 0（无更新） | v2.1.339（昨日发布，新增 Haiku 5.5 支持） | 商业闭源为主，社区以 Bug 反馈为主，代码贡献可见度低 |
| **OpenAI Codex** | openai/codex | 10+ 个精选 Issue，社区点赞最高达 67👍 | 50 个（全部 CLOSED，多为 Bot 自动化合并） | 9 个 Rust Alpha 预览版（0.176.0-alpha.29→.37） | 高频 Alpha 迭代，自动化合并显著，面向早期采用者 |
| **Gemini CLI** | google-gemini/gemini-cli | 10+ 个精选 Issue（多个 P1/P2 级） | 10+ 个（9 OPEN，1 CLOSED） | v0.72.1 补丁版 + v0.73.0-nightly 夜间构建 | 补丁与夜间构建并行，侧重 SubAgent 与浏览器代理稳定性 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 无活动 | 无 | 无 | 长期停滞，社区活跃度极低 |
| **OpenCode** | anomalyco/opencode | 10+ 个热点 Issue（单条最高 445 条评论） | 10+ 个（混合 OPEN/CLOSED） | 无新版本 | 免费层用户基数大，社区讨论极为活跃，企业管控需求突出 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 无活动 | 无 | 无 | 长期停滞 |
| **Hermes** | NousResearch/hermes-agent | 10+ 个 Issue（多个安全 P1/P2） | 10+ 个（多个安全修复合并） | 无新版本 | 安全加固为主，多平台（Slack/Telegram/WebApp）适配 |
| **OpenClaw** | openclaw/openclaw | 25+ 个 Issue（多个 P1 崩溃/消息丢失） | 50+ 个（部分待审查） | v2026.12.4（补丁版本） | 移动端与可穿戴设备侧重，网关重启与 ACP 子代理为核心痛点 |

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重合的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **使用限制与配额管理** | Claude Code、OpenAI Codex、OpenCode | 非交互/远程会话触发限制时的无感处理；令牌耗尽时的 Hook 与恢复时间暴露；中途 429 时的优雅降级与上下文导出 |
| **子代理/多代理稳定性** | Gemini CLI、OpenClaw、OpenAI Codex | 子代理挂起恢复、MAX_TURNS 后状态误报、ACP 子代理交接断裂、多代理编排与隔离 |
| **桌面端与跨平台稳定性** | Claude Code、OpenAI Codex、OpenCode | Windows/macOS 路径大小写、后台服务竞争、TUI 输入丢失、Computer Use 权限失效 |
| **安全审批与凭证隔离** | Hermes、Claude Code、Gemini CLI | TUI/CLI 审批提示默认允许风险、CLAUDE.md 指令未强制执行、插件凭证泄露、浏览器代码执行未纳入审批门禁 |
| **终端工作流连续性** | OpenCode、Claude Code | OSC 7577 终端重启后会话恢复、跨会话消息丢失、会话状态脆弱性 |
| **模型容量与计费透明度** | OpenAI Codex、OpenCode | Pro 500 模型容量不足、免费层内容安全误报、配额重置失效 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 模型生态集成（Bedrock/Vertex/Foundry）、跨组织会话管理、电商开发工作流 | 企业级开发者、Anthropic 模型重度用户 | 商业闭源 CLI，依赖 Anthropic 模型 API，强调多云模型支持 |
| **OpenAI Codex** | Rust SDK/CLI 高频迭代、多代理编排、MCP 与 IDE（Xcode/VS Code）集成、语音交互 | AI 原生应用开发者、多代理编排探索者 | Rust 端 Alpha 预览，TypeScript SDK 与 MCP 解耦，强调本地代理与云端协同 |
| **Gemini CLI** | SubAgent 稳定性、浏览器代理（Browser Agent）、AST 感知代码理解、Docker 沙箱精简 | Google 生态开发者、代码理解与浏览器自动化场景 | Go/TypeScript 混合，夜间构建快速迭代，侧重代理可靠性与工具调用安全边界 |
| **OpenCode** | 免费层模型服务（Nemotron VL 等）、CodeMode 核心能力、企业级远程访问管控、OSC 7577 终端集成 | 免费层用户规模大的开发者、企业内部平台团队 | 原生客户端 + 服务端架构，强调终端工作流连续性与企业安全策略 |
| **Hermes** | 多平台消息中继（Slack/Telegram/WebApp）、主动代理（Proactive Agent）、安全加固 | 团队协作场景、跨平台机器人开发者 | 插件化架构，强调审批门禁、凭证隔离与数据主权 |
| **OpenClaw** | 移动端（Android/Wear OS）、网关重启恢复、ACP 子代理交接、长期会话内存管理 | 移动端 AI 助手开发者、可穿戴设备场景 | 网关架构，侧重跨平台会话状态同步与资源受限设备适配 |
| **DeepSeek Reasonix / Harness** | 无活动 | — | — |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode（单条 Issue 445 条评论，免费层用户讨论集中）、OpenClaw（25+ Issue、50+ PR，移动端缺陷密集）、Hermes（安全修复 PR 密集，P1 级漏洞修复频繁）。
- **快速迭代阶段**：OpenAI Codex（9 个 Alpha 版本在 24 小时内发布，自动化合并机制成熟）、Gemini CLI（补丁版与夜间构建并行，P1 Bug 快速响应）。
- **稳定但社区贡献低**：Claude Code（有正式 Release，但 24 小时内无 PR 合并，社区以 Issue 反馈为主）。
- **停滞/低活跃**：DeepSeek Reasonix、Deepseek Harness（过去 24 小时无任何活动，生态边缘化）。

## 6. 值得关注的趋势信号

1. **安全审批从“可选”变为“刚需”**  
   Hermes、Claude Code、Gemini CLI 均出现审批机制绕过、凭证泄露、指令未强制执行等安全问题。对于技术决策者，选型时应重点评估工具的审批门禁、凭证隔离和审计能力，而非仅关注模型能力。

2. **免费层与付费层的服务可用性分化加剧**  
   OpenCode 免费 Nemotron VL 内容安全误报、OpenAI Codex Pro 500 模型容量不足、Claude Code 使用限制会话锁死，表明分层服务的 SLA 差异正在扩大。企业采购需关注付费层的容量保障与故障恢复承诺。

3. **子代理可靠性成为代理工作流的核心瓶颈**  
   Gemini CLI 的 SubAgent 挂起、OpenClaw 的 ACP 交接断裂、OpenAI Codex 的多代理隔离需求，均指向同一趋势：单模型对话已不足以支撑复杂任务，多代理编排的稳定性将是下一代 CLI 工具的竞争壁垒。

4. **桌面端与终端工作流的深度融合**  
   OSC 7577 会话恢复、Windows/macOS 桌面端权限、TUI 输入稳定性等问题频发，说明 AI CLI 正从终端插件向操作系统级协作入口演进。开发者应关注工具与终端复用器（tmux、wezterm）、操作系统通知中心的集成成熟度。

5. **长尾工具面临边缘化风险**  
   DeepSeek Reasonix 与 Deepseek Harness 长期无活动，提示在快速迭代的 AI CLI 领域，缺乏持续维护的工具将迅速失去社区信任。选型时应优先考虑具有稳定 Release 节奏和活跃 PR 合并的项目。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-08）

## 1. 热门 Skills 排行

基于 PR 更新活跃度、社区关注度及技术影响力，筛选出以下 8 个代表性 Skills：

| 排名 | Skill / PR | 功能简介 | 社区讨论热点 | 状态 | 链接 |
|------|-----------|---------|------------|------|------|
| 1 | **mcp-builder** (#1742) | 适配 `mcp>=2.0.0` 的 `streamable_http_client` 导入变更，支持自定义 HTTP 头部配置 | MCP 协议版本迁移导致技能失效，社区关注官方技能对新版 MCP SDK 的兼容性 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | **skill-creator** (#1298) | 隔离触发评估（trigger evals），修复 Windows 下 `select()` 管道失效及运行时误报问题 | 技能创建工具链本身的稳定性与跨平台支持，影响所有自定义技能的质量评估 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 3 | **notion-spec-to-implementation** (#1245) | 将产品/技术规格拆解为 Notion 可执行任务，包含验收标准与进度追踪 | 从“规格文档”到“代码实现”的端到端自动化，是企业级工作流技能的典型代表 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 4 | **webapp-testing** (#1980) | 移除 `with_server.py` 中的 `shell=True`，消除命令注入风险（CWE-78） | 技能脚本安全加固，社区对供应链安全与沙箱执行的关注度提升 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 5 | **docx** (#1792) | LibreOffice 超时改为报错，并验证输出 DOCX 无修订痕迹后再判定成功 | 文档自动化处理的可靠性问题，涉及外部依赖（LibreOffice）的异常处理 | OPEN | [#1792](https://github.com/anthropics/skills/pull/1792) |
| 6 | **proofcore-contract-auditor** (#1771) | Solidity/Rust 智能合约静态分析，并将审计证明锚定至 TON 区块链 | Web3 领域技能探索，结合零知识证明与链上存证的新型审计范式 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 7 | **md2video-audio** (#1703) | 基于 Marp 将 Markdown 转为带真人语音的 MP4 视频，零成本生成演示内容 | 内容多模态生成，文档转视频的创意类技能需求 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |
| 8 | **pyxel** (#525) | Python 复古游戏开发技能，支持头less 运行、帧检测与状态验证 | 游戏开发垂直领域技能，创建时间较早但持续获得更新，社区兴趣持续 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |

> 注：所有列出的 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼出四个最显著的新 Skill 方向：

### ① 技能治理与信任边界（Security & Trust）
- **代表 Issue**：#492（46 条评论，3 👍）—— 社区技能冒用 `anthropic/` 命名空间，导致用户可能误授予非官方技能高权限，形成信任边界漏洞。
- **趋势**：社区强烈期待官方出台技能签名、命名空间隔离或官方认证机制，区分“官方技能”与“社区技能”。

### ② 组织内技能共享与分发（Collaboration）
- **代表 Issue**：#228（17 条评论，8 👍）—— 希望在 Claude.ai 内实现组织级技能共享库，避免手动通过 Slack/Teams 传递 `.skill` 文件。
- **趋势**：企业用户对技能在团队内一键分发、版本同步和集中管理的需求迫切。

### ③ 技能触发与评估可靠性（Trigger & Eval）
- **代表 Issue**：#556（13 条评论，7 👍）、#1352（6 条评论，3 👍）—— `run_eval.py` 触发率为 0%，多 worker 下跨匹配 Skill UUID 导致误报。
- **趋势**：自定义技能的触发逻辑不稳定，社区需要更可靠的触发评估框架和跨平台（尤其是 Windows）支持。

### ④ 垂直领域专用技能（Domain-Specific Skills）
- **代表 Issue**：#1329（compact-memory，10 条评论）、#1385（Reasoning Quality Gate，8 条评论）、#412（agent-governance，6 条评论）。
- **趋势**：社区开始提出长上下文记忆压缩、AI 输出质量三级闸门、Agent 安全治理等高阶能力技能，超出传统文档/代码处理范畴。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且解决了社区共性痛点，大概率近期落地：

1. **#1742 mcp-builder MCP v2 适配**  
   MCP 是 Claude Code 生态的核心基础设施，该修复直接影响所有基于 MCP 的技能可用性，优先级最高。  
   [https://github.com/anthropics/skills/pull/1742](https://github.com/anthropics/skills/pull/1742)

2. **#1298 skill-creator 触发评估修复**  
   技能创建工具链的稳定性是社区自建技能的前提，Windows 兼容性修复覆盖大量本地开发者。  
   [https://github.com/anthropics/skills/pull/1298](https://github.com/anthropics/skills/pull/1298)

3. **#1980 webapp-testing 安全加固**  
   消除 `shell=True` 命令注入漏洞，符合当前软件供应链安全趋势，合并阻力小。  
   [https://github.com/anthropics/skills/pull/1980](https://github.com/anthropics/skills/pull/1980)

4. **#1245 notion-spec-to-implementation**  
   企业级需求明确（规格转任务），功能完整且文档清晰，是文档自动化方向的标杆技能。  
   [https://github.com/anthropics/skills/pull/1245](https://github.com/anthropics/skills/pull/1245)

5. **#525 pyxel 复古游戏开发**  
   虽然创建时间较早（2026-03），但持续获得更新（2026-11），说明社区对垂直领域技能的长期兴趣未减。  
   [https://github.com/anthropics/skills/pull/525](https://github.com/anthropics/skills/pull/525)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在扩展垂直领域技能（如文档自动化、Web3 审计、多模态生成）的同时，亟需建立技能信任边界、组织级共享机制以及更可靠的触发评估框架，以支撑从“个人实验”向“企业级规模化使用”的跨越。**

---

# Claude Code 社区动态日报 (2026-12-08)

## 今日速览

Claude Code 昨日发布 v2.1.339，新增 Haiku 5.5 在 Bedrock、Vertex 和 Foundry 上的模型支持，并优化了跨账号/组织会话的登录提示体验。社区最关注的热点集中在 **Chrome 中 amazon.com 被安全限制拦截** 的回归性 Bug（两个相关 Issue 合计近 200 条评论、200+ 赞），以及 **使用限制触发时会话锁死**、**CLAUDE.md 安全合规性** 和 **跨平台 TUI/输入稳定性** 等长期未解决的核心问题。过去 24 小时内无新 PR 合并或更新。

---

## 版本发布

### v2.1.339
- 新增 **Haiku 5.5** 至 `/model` 命令，支持 Bedrock、Vertex 和 Foundry 平台
- 新增终端提示：当对话将在与启动时不同的账号或组织下继续时，提供“退出、更改登录或在副本中继续”选项
- 新增 **“不再询问” (don't ask again)** 选项，避免重复提示

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.339)

---

## 社区热点 Issues（Top 10）

| # | 标题 | 状态 | 评论/赞 | 关注理由 |
|---|------|------|---------|----------|
| [#114233](https://github.com/anthropics/claude-code/issues/114233) | [BUG] Claude in Chrome blocks all of amazon.com with "not allowed due to safety restrictions" | OPEN | 176 / 201 | **今日最高热点**。自 2026-12-05 起，macOS Chrome 中 Claude 完全无法访问 amazon.com（含广告、KDP、商品页），而 walmart.com 等其他零售站点正常。疑似安全策略回归，影响电商开发者和卖家工作流。 |
| [#114273](https://github.com/claude-code/issues/114273) | [BUG] [Claude in Chrome] amazon.com blocked with "not allowed due to safety restrictions" | OPEN | 20 / 31 | 与 #114233 为同一问题的重复报告，进一步证实该 Bug 范围广泛，社区反应强烈。 |
| [#53223](https://github.com/anthropics/claude-code/issues/53223) | [BUG][SECURITY] CLAUDE.md/AGENTS.md instruction compliance is architecturally unenforced | OPEN | 35 / 5 | **安全类高优先级**。CLAUDE.md/AGENTS.md 中的指令在架构层面未被强制执行，已有 10+ 独立报告，涉及潜在安全后果，需关注 Anthropic 的修复计划。 |
| [#86069](https://github.com/anthropics/claude-code/issues/86069) | [BUG] Windows/MSIX 1.28929.0: cross-session messages land in composer but are never submitted | CLOSED | 42 / 8 | Windows 桌面端跨会话消息进入 Composer 但从未提交，导致会话无响应。虽已关闭，但近期仍有更新，提示可能存在回归或未完全修复。 |
| [#41502](https://github.com/anthropics/claude-code/issues/41502) | Feature request: --wait-on-usage-limit flag for non-interactive / remote-control sessions | OPEN | 21 / 5 | 非交互/远程控制会话（如移动端远程控制）触发使用限制时会出现本地交互式提示并阻塞会话，社区请求增加非交互等待标志。 |
| [#52477](https://github.com/anthropics/claude-code/issues/52477) | [MODEL] Claude overrode explicit pronouns in user memory and defaulted to male bias | OPEN | 21 / 7 | 模型记忆与偏见问题：Claude 覆盖了用户记忆中显式指定的代词，默认回退到男性偏见，涉及个性化记忆系统的可信度。 |
| [#56978](https://github.com/anthropics/claude-code/issues/56978) | Graceful handling when hitting usage limits mid-session | OPEN | 19 / 3 | Max 计划下使用 1M 上下文模型（Opus）时，中途触发 429 使用限制会直接锁定会话，无法导出上下文或优雅降级，社区呼吁优雅处理机制。 |
| [#55945](https://github.com/anthropics/claude-code/issues/55945) | [FEATURE] Hook which fires when you run out of tokens; expose time when they will be available again | OPEN | 17 / 0 | 请求在令牌耗尽时触发 Hook，并暴露令牌恢复可用时间，属于自动化与监控方向的高频需求。 |
| [#102874](https://github.com/anthropics/claude-code/issues/102874) | Routines API: firing a Project's routine returns 403 "this project is paused" although the Project is active | OPEN | 14 / 13 | API 层面 Bug：Routines API 调用返回 403，提示项目已暂停，但实际项目处于活跃状态，影响自动化定时任务。 |
| [#78818](https://github.com/anthropics/claude-code/issues/78818) | Sandbox materializes & persists .git/config.lock in linked worktrees, blocking git config writes | OPEN | 12 / 4 | WSL/Sandbox 回归 Bug：沙箱将 `.git/config.lock` 误设为只读并持久化，导致关联工作树中无法写入 git 配置，影响 Git 工作流。 |

---

## 重要 PR 进展

过去 24 小时内 **无 Pull Request 更新**（共 0 条）。社区目前主要通过 Issues 反馈 Bug 与功能需求，暂无可见的代码贡献或合并活动。

---

## 功能需求趋势

从近期 Issues 中可提炼出以下社区关注的功能方向：

1. **使用限制与配额管理**
   - 非交互/远程会话触发限制时的无感处理（#41502）
   - 令牌耗尽时的 Hook 与恢复时间暴露（#55945）
   - 中途触发 429 时的优雅降级与上下文导出（#56978）

2. **模型记忆与个性化**
   - 用户记忆中代词/偏好被模型覆盖（#52477）
   - CLAUDE.md/AGENTS.md 指令的强制合规与安全（#53223）

3. **跨平台与桌面端稳定性**
   - Windows/MSIX 跨会话消息丢失（#86069）
   - macOS TUI 输入在回合结束时被静默丢弃（#85603）
   - Chrome 浏览器端站点访问限制（#114233 / #114273）

4. **自动化与 API**
   - Routines API 权限与项目状态同步（#102874）
   - 定时任务与新布局项目兼容性（#114458）

5. **开发者体验（DX）**
   - Bash 工具共享 shell 工作目录泄漏（#82311）
   - Sandbox 对 `.git/config.lock` 的误保护（#78818）
   - 权限提示交互优化（如“永不使用数字表示否”）（#55854）

---

## 开发者关注点（痛点总结）

- **安全与合规**：CLAUDE.md/AGENTS.md 缺乏架构级强制执行，被多位开发者标记为安全隐患，亟需官方明确修复路线图。
- **使用限制体验**：无论是交互式还是远程控制会话，触发配额限制后均缺乏优雅降级方案，容易导致长时间会话中断且无法恢复上下文。
- **平台差异与回归 Bug**：Windows、macOS、WSL 及 Chrome 浏览器端均出现不同程度的回归性问题（如 amazon.com 拦截、跨会话消息丢失、TUI 输入丢失），提示跨平台发布前的回归测试覆盖不足。
- **Git 与沙箱交互**：Sandbox 对 `.git/config.lock` 的只读保护在关联工作树场景下造成阻塞，影响依赖 Git 工作流的开发者。
- **模型偏好与记忆**：模型对用户显式记忆（如代词）的覆盖行为引发个性化体验质疑，社区期望更精细的记忆控制能力。

---

*注：本日报基于 github.com/anthropics/claude-code 过去 24 小时（截至 2026-12-08）的 Releases、Issues 与 PR 数据生成，PR 部分因无更新而留空。*

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-08  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去24小时，Codex 仓库发布了 9 个 `rust-v0.176.0-alpha` 连续预览版本，显示 Rust 端正处于高频迭代期。社区侧，Windows 与 macOS 桌面端的“计算机使用（Computer Use）”权限、资源泄露及 Dot 个人资料缺失等问题持续发酵；同时，Pro 500 订阅用户反馈模型容量不足导致服务不可用，成为今日新增高频投诉。

---

## 2. 版本发布

过去24小时内共发布 9 个 Rust 预览版本，版本号从 `0.176.0-alpha.29` 递增至 `0.176.0-alpha.37`。  
由于发布说明未提供具体变更细节，推测为连续的 Alpha 迭代，主要面向 Rust SDK/CLI 的早期采用者。建议关注后续稳定版发布日志以获取完整变更清单。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心指标 | 为什么值得关注 | 链接 |
|---|------|----------|----------------|------|
| #21803 | Feature request: Cross-device sync for Codex Projects and Chats | 15 评论 / 67 👍 | 社区点赞最高的功能请求，用户期望跨 Mac 设备同步项目与会话，反映多设备工作流需求强烈。 | https://github.com/openai/codex/issues/21803 |
| #62673 | [Windows][Dots] Cloud computer entry missing from Dot profile after desktop app update | 23 评论 / 9 👍 | Windows 桌面应用更新后 Dot 个人资料中云计算机条目丢失，直接影响跨设备 Dot 使用体验。 | https://github.com/openai/codex/issues/62673 |
| #53560 | macOS desktop Work approvals immediately fail with “approval request is no longer active” | 23 评论 / 5 👍 | macOS 桌面端 Work 审批点击 Allow/Approve 后立即失败，Web 端正常，桌面端与 Web 端体验不一致。 | https://github.com/openai/codex/issues/53560 |
| #35659 | Codex Computer Use leaves ScreenCaptureKit stream running at ~56 FPS | 20 评论 / 0 👍 | macOS 上 Computer Use 会话结束后 ScreenCaptureKit 流未释放，导致 WindowServer GPU 占用飙升，属典型资源泄露问题。 | https://github.com/openai/codex/issues/35659 |
| #63226 | [ChatGPT Web] “A temporary limit is preventing this chat from loading” blocks all existing chats on Pro | 19 评论 / 0 👍 | 从 11 月 22 日起，Pro 用户无法加载历史对话，影响已有项目的连续性，属严重服务可用性回归。 | https://github.com/openai/codex/issues/63226 |
| #64238 | Codex repeatedly stops tasks with “Extra care for cybersecurity” message | 18 评论 / 0 👍 | 安全检查模糊拦截任务，未提示具体触发动作，开发者难以定位与调整，影响授权业务开发。 | https://github.com/openai/codex/issues/64238 |
| #61773 | Authenticated exact-thread wake-up API for Codex Desktop threads | 18 评论 / 0 👍 | 多代理中继场景下缺乏唤醒空闲线程的标准 API，社区有明确的自动化编排需求。 | https://github.com/openai/codex/issues/61773 |
| #63627 | Xcode MCP regression: server/discover tool-result error prevents legacy fallback | 14 评论 / 1 👍 | Apple Xcode MCP 集成回归，导致 Xcode 工具无法被 Codex 识别，影响 macOS 开发者的 IDE 联动。 | https://github.com/openai/codex/issues/63627 |
| #56576 | Sites Git DNS failure blocks private Sites on macOS | 12 评论 / 0 👍 | `git.chatgpt-team.site` 解析失败导致私有 Sites 无法同步，阻断基于 Sites 的私有代码库工作流。 | https://github.com/openai/codex/issues/56576 |
| #66251 | Pro 500: “Selected model is at capacity” across 3 models with 307–373 s retry delays on Windows | 5 评论 / 0 👍 | 新出现的 Pro 500 订阅容量瓶颈，Windows 平台多模型均受影响，付费用户服务不可用。 | https://github.com/openai/codex/issues/66251 |

---

## 4. 重要 PR 进展（精选 10 条）

今日更新的 50 个 PR 均已关闭（CLOSED），大部分由 `@copyberry[bot]` 提交，呈现出自动化合并与细粒度修复的特征。以下为功能影响较大的 10 条：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #66263 | Make TypeScript SDK declarations independent of the MCP SDK | 移除 TypeScript SDK 声明对 `@modelcontextprotocol/sdk` 的运行时依赖，改为仅开发依赖，降低消费者安装负担。 | https://github.com/openai/codex/pull/66263 |
| #66257 | Let parent agents limit child execution environments | 为 `spawn_agent` 增加可选 `environment_ids` 参数，允许父代理限制子代理仅访问特定或无执行环境，增强多代理隔离能力。 | https://github.com/openai/codex/pull/66257 |
| #66256 | Skip host skill discovery during startup prewarm | 启动预热阶段跳过主机技能发现，缩短冷启动时间，仅在完整轮次中执行发现。 | https://github.com/openai/codex/pull/66256 |
| #66252 | Expose localized voice previews in account voice settings | `account/voiceSettings/read` 支持 `spokenLanguage` 参数，语音选项新增本地化描述、口音等字段。 | https://github.com/openai/codex/pull/66252 |
| #66249 | Track access program selections on prediction source turns | 在预测源轮次中记录访问程序选择，区分显式 `standard` 选择与未选择，并在条件变化时失效缓存。 | https://github.com/openai/codex/pull/66249 |
| #66248 | Add failure reasons to Guardian shadow worker metrics | Guardian 影子 worker 指标新增失败原因标签，便于区分批次截止、提供商失败或序列化错误。 | https://github.com/openai/codex/pull/66248 |
| #66247 | Load platform trust roots once per local managed proxy launch | 本地托管代理启动时复用 OS 信任根缓存，避免 TLS 上游验证与子进程 CA 包重复读取。 | https://github.com/openai/codex/pull/66247 |
| #66239 | Keep TUI callbacks and pending input with their originating views | TUI 回调与待处理输入绑定至源视图，防止线程/后端切换后回调在错误编辑器上执行。 | https://github.com/openai/codex/pull/66239 |
| #66236 | Expose caller-supplied turn IDs in app-server notifications and history | App Server 通知与历史记录中暴露调用方提供的 turn ID，便于客户端与自身记录关联。 | https://github.com/openai/codex/pull/66236 |
| #66235 | Gracefully stop background terminals on Unix | Unix 后台终端清理时改为发送 `SIGTERM` 并等待 50 ms，给进程机会运行关闭处理程序，避免强制杀死。 | https://github.com/openai/codex/pull/66235 |

---

## 5. 功能需求趋势

从 Issues 与 PR 中提炼出的社区关注方向：

1. **跨设备与多端同步**  
   #21803（跨设备同步 Projects/Chats）获得最高点赞，用户希望在多台 Mac 之间无缝继续会话，这是桌面端体验的核心缺口。

2. **多代理（Multi-Agent）编排与隔离**  
   #61773（线程唤醒 API）、#66257（子代理执行环境限制）、#66223（子代理生成事件）表明开发者正在构建复杂的代理协作流程，对细粒度控制需求增加。

3. **桌面端稳定性与权限**  
   Windows 与 macOS 桌面端反复出现 Computer Use 权限、审批失效、输入被阻止等问题，桌面应用的可靠性是当前主要痛点。

4. **模型容量与计费透明度**  
   Pro 500 用户反馈“模型已达容量上限”及每周额度重置时间不可见（#65743），付费层的服务可用性与计费透明度成为新焦点。

5. **语音与 TUI 体验优化**  
   #66252（本地化语音预览）、#66238（缩短 Vim 模式指示器）、#66255（Codex Voice 无法返回答案）显示语音交互与终端界面正在被积极打磨。

6. **MCP 与 IDE 集成**  
   #63627（Xcode MCP 回归）、#66263（SDK 与 MCP 解耦）反映开发者希望 Codex 与原生开发工具链（Xcode、VS Code 等）更稳定地集成。

---

## 6. 开发者关注点（痛点与高频需求）

- **桌面端资源泄露与权限**：macOS ScreenCaptureKit 流未释放导致 GPU 占用异常；Windows 提权应用输入被阻止；Dot 个人资料条目丢失。  
- **安全检查误报与透明度不足**：#64238 中“Extra care for cybersecurity”拦截任务未说明具体触发点，开发者难以合规调整。  
- **付费层服务不可用**：Pro 500 / Pro 200 用户遇到模型容量不足、长时间重试延迟，影响生产力。  
- **Web 端历史对话加载失败**：#63226 导致 Pro 用户无法访问既有对话，属严重回归缺陷。  
- **CLI 与 TUI 细节打磨**：OpenBSD 剪贴板竞态（#66240）、Linux 缺少 `codex-code-mode-host` 导致工具调用失败（#66225）、Unix 后台终端优雅退出等底层问题仍在修复中。

---

**分析师总结**：Codex 社区正处于从

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-08)

## 1. 今日速览

Gemini CLI 昨日发布了补丁版本 **v0.72.1**，修复了 v0.72.0 的回归问题；同时夜间构建版本 **v0.73.0-nightly** 持续迭代。社区围绕 **SubAgent 稳定性**、**浏览器代理（Browser Agent）兼容性** 以及 **工具调用超时/安全边界** 展开了密集讨论与修复，多个 P1 级 Bug 仍待解决，核心关注点在于代理挂起、配置覆盖失效及破坏性操作防护。

---

## 2. 版本发布

| 版本 | 类型 | 更新摘要 | 链接 |
|------|------|----------|------|
| **v0.72.1** | 补丁版本 | cherry-pick 修复提交 `d2d10b9` 到 `release/v0.72.0-pr-30415`，修补 v0.72.0 并发布 0.72.1 版本。由 `gemini-cli-robot` 发布。 | [查看完整变更](https://github.com/google-gemini/gemini-cli/compare/v0.72.0...v0.72.1) |
| **v0.73.0-nightly.20261207.g8ba1fdb29** | 夜间构建 | 基于 `main` 分支的最新夜间构建，包含持续的功能与修复迭代。 | [查看完整变更](https://github.com/google-gemini/gemini-cli/compare/v0.73.0-nightly.20261206.g8ba1fdb29...v0.73.0-nightly.20261207.g8ba1fdb29) |

---

## 3. 社区热点 Issues（精选 10 条）

以下 Issues 按优先级、评论数及对核心功能的影响程度筛选：

1. **[#22323] Subagent recovery after MAX_TURNS is reported as GOAL success**  
   子代理在达到最大轮次限制后仍上报 `status: "success"`，掩盖了实际中断。P1 级 Bug，14 条评论，影响代理可靠性。  
   👉 https://github.com/google-gemini/gemini-cli/issues/22323

2. **[#21409] Generalist agent hangs**  
   通用代理在处理简单操作（如创建文件夹）时无限挂起，用户需手动取消。P1 级 Bug，8 条评论，8 👍，社区关注度高。  
   👉 https://github.com/google-gemini/gemini-cli/issues/21409

3. **[#19873] Leverage model's bash affinity via Zero-Dependency OS Sandboxing**  
   提议利用 Gemini 模型的原生 Bash 能力，通过零依赖 OS 沙箱增强代理操作系统交互。P2 级增强需求，9 条评论，方向具有前瞻性。  
   👉 https://github.com/google-gemini/gemini-cli/issues/19873

4. **[#22745] Assess the impact of AST-aware file reads, search, and mapping**  
   探索 AST 感知的文件读取、搜索与代码映射，旨在减少 Token 浪费并提升代码定位精度。P2 级 Feature，7 条评论。  
   👉 https://github.com/google-gemini/gemini-cli/issues/22745

5. **[#21968] Gemini does not use skills and sub-agents enough**  
   模型在未明确指令的情况下很少主动调用自定义技能与子代理，影响自动化体验。P2 级 Bug，7 条评论。  
   👉 https://github.com/google-gemini/gemini-cli/issues/21968

6. **[#22267] Browser Agent ignores settings.json overrides**  
   浏览器代理完全忽略全局/项目级 `settings.json` 中的配置覆盖（如 `maxTurns`），导致配置失效。P2 级 Bug，5 条评论。  
   👉 https://github.com/google-gemini/gemini-cli/issues/22267

7. **[#20079] ~/.gemini/agents/filename.md symlink not recognized**  
   符号链接形式的代理文件未被识别，影响用户通过链接管理代理的场景。P2 级 Bug，5 条评论。  
   👉 https://github.com/google-gemini/gemini-cli/issues/20079

8. **[#21983] Browser subagent fails in Wayland**  
   浏览器子代理在 Wayland 显示服务器下失败，影响 Linux 桌面用户。P1 级 Bug，4 条评论，1 👍。  
   👉 https://github.com/google-gemini/gemini-cli/issues/21983

9. **[#22672] Agent should stop/discourage destructive behavior**  
   模型可能执行 `git reset --force` 等破坏性命令，社区呼吁增加安全防护与阻止机制。P2 级，4 条评论，1 👍。  
   👉 https://github.com/google-gemini/gemini-cli/issues/22672

10. **[#24246] Gemini CLI encounters 400 error with > 128 tools**  
    当可用工具超过 128 个时出现 400 错误，涉及工具作用域限制与上下文管理。P2 级 Bug，3 条评论。  
    👉 https://github.com/google-gemini/gemini-cli/issues/24246

---

## 4. 重要 PR 进展（精选 10 条）

| PR | 标题 | 状态 | 核心内容 | 链接 |
|----|------|------|----------|------|
| #30672 | chore(docker): omit global npm/npx from default sandbox image | OPEN | 默认 Docker 沙箱镜像不再预装全局 npm/npx，仅保留 Node.js 22 和 gemini CLI，并提供 opt-in 文档。 | https://github.com/google-gemini/gemini-cli/pull/30672 |
| #30671 | fix(core): sweep orphaned projects.json tmp files on init | OPEN | 修复 `gemini --version` 等快速调用留下的零字节 `projects.json.<uuid>.tmp` 文件堆积问题。 | https://github.com/google-gemini/gemini-cli/pull/30671 |
| #30669 | fix(core): require first-seen consent for tool definitions under server-level trust | OPEN | 修复 MCP 服务器级 `trust: true` 会永久跳过所有工具确认的问题，改为按工具定义摘要（SHA-256）进行确认。 | https://github.com/google-gemini/gemini-cli/pull/30669 |
| #30590 | feat(core,cli): add configurable per-tool-call timeout | OPEN | 新增 `tools.callTimeout` 配置（秒，默认 0 禁用），为单个工具调用设置执行时限，超时返回可恢复错误。 | https://github.com/google-gemini/gemini-cli/pull/30590 |
| #30587 | fix(tools): preserve oversized single-line background log tails | OPEN | 修复后台进程日志单行超过 64KB 时 `read_background_output` 返回空载荷的问题，防止 UTF-8 乱码与行丢失。 | https://github.com/google-gemini/gemini-cli/pull/30587 |
| #30585 | fix(cli): clear saved Gemini API key on /auth signout | OPEN | 修复 `/auth signout` 未清除已保存的 Gemini API Key，仅清除了 OAuth 凭证，导致重新选择 API Key 认证时仍加载旧密钥。 | https://github.com/google-gemini/gemini-cli/pull/30585 |
| #30661 | fix(core): support deleting sessions with short or hyphenated IDs | OPEN | 修复使用 `--session-id` 创建的短 ID（<8 字符）或含连字符的会话无法通过 `--delete-session` 或 `/resume` 删除的问题。 | https://github.com/google-gemini/gemini-cli/pull/30661 |
| #30660 | fix(cli): skip terminal compatibility warnings in non-interactive mode | OPEN | 在非交互/无头模式下跳过终端兼容性警告（如 256 色支持未检测到），适用于 `--prompt` + `--output-format json` 场景。 | https://github.com/google-gemini/gemini-cli/pull/30660 |
| #30415 | fix(core): add a time limit to web search and stop retries on abort | CLOSED | 为 `google_web_search` 工具添加请求时限，防止模型请求卡死或重试导致代理长时间挂起。 | https://github.com/google-gemini/gemini-cli/pull/30415 |
| #29382 | feat(agents): ground cli_help agent in runtime reference data | OPEN | 修复 `cli_help` 子代理幻觉 CLI 标志（如推荐已弃用的 `--yolo`）与热键问题，改为基运行时参考数据。 | https://github.com/google-gemini/gemini-cli/pull/29382 |

---

## 5. 功能需求趋势

从近 24 小时更新的 Issues 与 PR 中可观察到以下社区关注方向：

1. **子代理（SubAgent）稳定性与可见性**  
   多个 P1/P2 问题集中在子代理恢复、挂起、未主动调用、轨迹不可见等方面，社区希望子代理更可靠、更易调试。

2. **浏览器代理（Browser Agent）兼容性**  
   Wayland 失败、配置覆盖失效、会话锁恢复等问题反复出现，说明浏览器自动化是当前痛点重灾区。

3. **工具调用安全与超时控制**  
   新增 `tools.callTimeout`、Web Search 时限、破坏性命令防护，表明社区正推动工具执行的可控性与安全边界建设。

4. **AST 感知的代码理解**  
   多个 Issue 探索 AST 感知的文件读取、搜索与代码映射，旨在降低 Token 消耗并提升代码定位精度。

5. **沙箱与容器化体验**  
   Docker 镜像精简（去除全局 npm/npx）、会话 ID 处理、临时文件清理等，反映用户对轻量、可预测的沙箱环境需求增加。

---

## 6. 开发者关注点

- **代理挂起与无响应**：通用代理挂起（#21409）、Web Search 无时限导致卡死（#29594/#30415）是影响日常使用的高频痛点。
- **配置不生效**：`settings.json` 覆盖在 Browser Agent 中被忽略（#22267），以及符号链接代理未被识别（#20079），反映配置系统与代理发现机制存在一致性问题。
- **破坏

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-08)

## 今日速览

OpenCode 社区今日活跃度较高，围绕免费层服务稳定性、Windows 平台兼容性及 Code Mode 核心能力展开广泛讨论。免费 Nemotron VL 视觉模型内容安全误报和 Windows 后台服务竞争问题成为今日新增高优先级 Bug；与此同时，OSC 7577 终端会话恢复、远程 MCP 连接池等功能需求持续推进，项目正朝向 v2 版本的企业级稳定性与跨平台体验演进。

## 版本发布

过去 24 小时内无新版本发布。

## 社区热点 Issues

以下 10 个 Issue 今日更新最为频繁或社区关注度最高：

| # | 标题 | 核心内容 | 社区反应/重要性 | 链接 |
|---|------|----------|----------------|------|
| #59387 | [zen] Free tier issues: read this first, then post your report here | 免费层使用量超限、重置失效、桌面版本过期等问题的主跟踪帖 | 评论数高达 445 条，👍33，是社区今日最活跃的长线议题，反映免费用户规模大且痛点集中 | [查看](https://github.com/anomalyco/opencode/issues/59387) |
| #68970 | free Nemotron VL rejects every image with "input rejected by content safety screening" | 免费 Nemotron VL 模型对所有图片（包括无害内容）均返回内容安全拒绝，导致免费视觉层不可用 | 今日新建，已有 11 条评论，直接影响多模态免费用户体验，需紧急排查内容安全过滤策略 | [查看](https://github.com/anomalyco/opencode/issues/68970) |
| #52501 | Windows path case sensitivity silently splits project identity | Windows 下路径大小写差异导致同一项目被识别为两个不同项目，引起会话列表为空及 MCP/插件重复初始化 | 评论 10 条，持续更新近两个月，是 Windows 用户的高频阻塞性问题 | [查看](https://github.com/anomalyco/opencode/issues/52501) |
| #68981 | core: "Missing function_call_output" wedges a session after switching to a Responses-API model | 切换到 Responses-API 提供商（如 SubQ）后，会话因缺少 function_call_output 而卡死，所有请求返回 400 | 今日新建，评论 4 条，涉及核心会话状态机与工具调用协议兼容性 | [查看](https://github.com/anomalyco/opencode/issues/68981) |
| #68983 | service: background service restarts repeatedly at startup when multiple clients race for it (Windows) | Windows 下多客户端启动时竞争共享后台服务，导致服务在一分钟内重复启动四次，UI 反复显示重启提示 | 今日新建，评论 3 条，影响 Windows 多实例使用场景的启动稳定性 | [查看](https://github.com/anomalyco/opencode/issues/68983) |
| #66462 | [FEATURE]: Support OSC7577 for resumption of conversations after a terminal restarts | 请求支持 OSC 7577 程序恢复协议，实现终端重启后对话会话续接 | 评论 3 条，👍7，已有对应 PR #66586 跟进，体现社区对终端工作流连续性的需求 | [查看](https://github.com/anomalyco/opencode/issues/66462) |
| #62614 | CodeMode initializes the search index during known-tool calls | CodeMode 运行时在首次已知工具调用时就急切构建发现索引，即使未使用 search/catalog 也会触发 | 评论 2 条，标记为已复现，涉及 CodeMode 启动性能优化空间 | [查看](https://github.com/anomalyco/opencode/issues/62614) |
| #44960 | Directory picker skips the last suggestion when Up is pressed initially | 目录选择器自动补全中，初始按 Up 会跳过最后一个建议 | 评论 2 条，TUI 可用性细节问题，影响键盘导航体验 | [查看](https://github.com/anomalyco/opencode/issues/44960) |
| #58287 | cli: default_agent=plan appends plan-mode reminder as a synthetic turn after the first response | default_agent=plan 时，计划模式提醒被错误追加到第一条助手回复之后而非之前，触发用户未请求的第二轮生成 | 评论 1 条，影响 CLI 代理模式的交互逻辑正确性 | [查看](https://github.com/anomalyco/opencode/issues/58287) |
| #68958 | Code Mode: a dropped fetch response sometimes blocks a suspend (GC-based detection) | CodeMode 工具挂起判定依赖 GC 检测，导致丢弃的 fetch 响应偶尔阻塞挂起，测试 flaky（失败率约 9%） | 评论 1 条，已关闭，对应修复 PR #68959，属于 CodeMode 稳定性修复 | [查看](https://github.com/anomalyco/opencode/issues/68958) |

## 重要 PR 进展

今日合并或活跃的 10 个重要 PR：

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #68984 | test(cli-rs): finish the service version check | OPEN | 完成 #68936 的遗留工作，使原生客户端仅在服务版本低于 bundled server 时才重启服务，避免不必要的服务重启 | [查看](https://github.com/anomalyco/opencode/pull/68984) |
| #66586 | feat(tui): report the session to resume after a terminal restart (OSC 7577) | OPEN | 实现 OSC 7577 程序恢复协议，关闭 #66462，支持终端重启后恢复会话 | [查看](https://github.com/anomalyco/opencode/pull/66586) |
| #68429 | feat(server): add experimental session context usage and raw endpoints | OPEN | 新增两个只读实验性 GET 端点，用于快速检查会话上下文，仅涉及 5 个核心代码导出，零写路径变更 | [查看](https://github.com/anomalyco/opencode/pull/68429) |
| #68919 | feat(core): managed policy to turn off remote access | OPEN | 新增托管策略动作 `experimental.server.pair`（拒绝 `*`），允许企业管理员关闭开发环境的远程访问，关闭 #59683 | [查看](https://github.com/anomalyco/opencode/pull/68919) |
| #68798 | fix(core): rebuild the Code Mode catalog as blocks with exact updates | OPEN | 重构 Code Mode 目录为基于块的精确更新，修复目录线性增长等三个问题，替代 #68759 | [查看](https://github.com/anomalyco/opencode/pull/68798) |
| #68982 | refactor(tui): remove timing races in session scroll tests | OPEN | 修复 TUI 会话滚动/导航测试的时序竞争，消除 Linux 和 Windows CI 中的 flaky 测试 | [查看](https://github.com/anomalyco/opencode/pull/68982) |
| #68944 | fix(cli-rs): list each slash command once and show Go usage | CLOSED | 将 TypeScript TUI 的斜杠命令去重及 Go 用法显示移植到原生客户端，修复 #52574 | [查看](https://github.com/anomalyco/opencode/pull/68944) |
| #68979 | feat(codemode): provide empty per-session globalThis in REPL | CLOSED | 在 CodeMode REPL 中为每个会话提供空 `globalThis` 绑定，隔离 REPL 环境 | [查看](https://github.com/anomalyco/opencode/pull/68979) |
| #68978 | feat(codemode): spill oversized REPL bindings immediately | CLOSED | 超大 REPL 绑定在每个单元格提交后立即溢出到 `codemode_repl_blob`，而非延迟处理，改善内存管理 | [查看](https://github.com/anomalyco/opencode/pull/68978) |
| #68959 | [contributor] fix(core): decide whether a Code Mode run holds a fetch response from its snapshot, not GC | CLOSED | 从 GC 检测改为基于快照判断 CodeMode 运行是否持有 fetch 响应，修复 #68958 的 flaky 测试 | [查看](https://github.com/anomalyco/opencode/pull/68959) |

## 功能需求趋势

从今日 Issues 和 PR 中可提炼出以下社区关注方向：

1. **终端工作流连续性**：OSC 7577 终端重启后会话恢复（#66462 / #66586）持续受到关注，表明开发者希望 OpenCode 更好地融入终端复用器（如 tmux、wezterm）工作流。
2. **企业级安全与管控**：托管策略关闭远程访问（#68919）及会话上下文只读端点（#68429）显示企业用户对数据出境和审计能力的需求增加。
3. **跨平台稳定性**：Windows 路径大小写（#52501）、后台服务竞争（#68983）等平台特定 Bug 成为阻碍桌面客户端普及的关键因素。
4. **免费层与模型可用性**：免费 Nemotron VL 内容安全误报（#68970）和免费层配额问题（#59387）反映社区对免费额度模型稳定性和透明度的高度关注。
5. **CodeMode 性能与稳定性**：搜索索引延迟初始化（#62614）、fetch 响应挂起判定（#68958/68959）等优化表明 CodeMode 作为核心能力正在经历性能打磨。

## 开发者关注点

**高频痛点：**
- **免费层服务中断**：配额重置失效、模型内容安全误拒导致免费功能不可用，社区在 #59387 中积极汇报并等待官方回应。
- **Windows 平台体验不一致**：路径大小写导致项目身份分裂、多客户端启动时后台服务重复重启，影响日常开发效率。
- **会话状态脆弱性**：切换 Responses-API 模型后会话卡死（Missing function_call_output），以及 TUI 目录选择器导航缺陷，均涉及核心交

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-08)

## 今日速览

Hermes 社区今日围绕**安全加固与调度稳定性**展开密集活动，共更新 10 个 Issue 和多个关键 PR。核心关注点包括 TUI/CLI 审批机制的安全漏洞、定时任务（Cron）与 Bot Chat 会话冲突的修复，以及多平台（Slack/Telegram/WebApp）的权限与数据隔离问题。暂无新版本发布。

---

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues

以下 10 个 Issue 为过去 24 小时内更新最活跃或影响最广的议题，建议开发者重点跟进：

| # | 标题 | 类型/优先级 | 核心内容 | 为何重要 | 链接 |
|---|------|------------|---------|---------|------|
| #158538 | Proactivity in Hermes | feature / P3 | Hermes 应在用户提及需要帮助的事项（航班、约会、截止日期等）时主动创建任务，所有新建/变更的任务需通过卡片审批后执行。 | 这是 Hermes 从“被动助手”向“主动代理”演进的关键功能方向，已有 19 条讨论，社区关注度高。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/158538) |
| #164782 | `hermes plugins install` 提示语误导 | bug / security / P3 | 安装模型提供商插件时提示“Enable '<name>' now? [y/N]”，暗示回车默认不启用，但模型提供商插件实际上会直接加载，存在安全认知偏差。 | 涉及插件安装流程的安全提示准确性，可能导致用户误判插件启用状态。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/164782) |
| #164650 | `vision_analyze` 忽略 `model.base_url` 覆盖 | bug / security / P2 | 当 profile 使用首层提供商名称但覆盖 `model.base_url` 到 OpenAI 兼容网关时，主对话正常，但 `vision_analyze` 静默走提供商内置端点并使用网关 Token，导致 401。 | 多模态能力与自定义网关配置不兼容，影响企业私有化部署场景。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/164650) |
| #165098 | `approvals.deny` 在无备份配置时不被强制执行 | bug / security / P2 | 当 `config.yaml` 无法读取且不存在最后已知良好备份时，`approvals.deny` 拒绝列表可能失效，违背“不可绕过”的安全承诺。 | 严重安全缺陷，可能导致拒绝列表被绕过，需尽快修复。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/165098) |
| #164768 | `hermes -z` 自动批准危险命令 | feature / security / P2 | 一次性命令 `hermes -z` 无论 `approvals.mode: manual` 如何都会自动批准所有标记命令，仅在 `--help` 中说明，与安全指南不一致。 | 一键命令的安全模式与配置不一致，存在误操作风险。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/164768) |
| #165213 | Catalog 条目 `chronos` 重名冲突 | bug / security / P2 | 插件目录中 `chronos` 条目与捆绑的 managed-cron 提供商名称和版本重复，无警告，导致名称影子问题。 | 插件命名冲突可能导致安装错误插件，影响可审计性和供应链安全。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/165213) |
| #165114 | Symlink 技能 provenance 错误 | bug / P3 | 技能通过 `skills.external_dirs` 下的目录软链接挂载时，`GET /api/skills` 报告 provenance 为 `"agent"` 而非 `"external"`。 | 影响技能来源追溯和审计，外部技能被误标为内置技能。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/165114) |
| #164738 | TUI 审批提示 Enter 默认允许 | bug / security / P2 | TUI 危险命令审批提示默认高亮“Allow once”，输入 `no` 后回车仍会执行危险命令，违背终端工具常规交互习惯。 | 直接的安全交互缺陷，用户易误触导致危险命令执行。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/164738) |
| #164602 | Slack 线程回复缺少“过去报告”框架 | bug / P2 | Slack 中对 Cron 交付的线程回复未获得 #26714 修复带来的“过去报告而非新指令”框架，模型可能将其误判为新指令。 | 跨平台 Cron 行为不一致，可能导致 Slack 场景下的指令混淆。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/164602) |
| #164558 | Telegram 附件全量读入内存后再检查大小 | bug / perf / security / P3 | Telegram 入库附件通过 `fetch_telegram_file` 完整读入内存，`gateway.max_inbound_media_bytes` 限制仅在读取后检查。 | 大文件攻击可能导致内存溢出或拒绝服务，需流式检查大小限制。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/164558) |

---

## 重要 PR 进展

以下 10 个 PR 为今日合并或更新最活跃的代码变更，涵盖安全修复、稳定性提升与体验优化：

| # | 标题 | 类型/优先级 | 功能或修复内容 | 链接 |
|---|------|------------|--------------|------|
| #165845 | fix(gateway,cron): 空闲 Desktop-held Bot Chat 不再阻止定时任务 | bug / P2 | 当 Desktop/后端仍加载 Bot Chat 但无实际运行时，定时任务不再因“会话写入锁定”被拒绝；被拒交付改为重试而非丢弃。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165845) |
| #159303 | fix(browser): `browser_exec` 代码执行纳入审批门禁 | security / P1 | `browser_exec` 中的 `exec()` 代码此前未经过审批门禁，现与 `execute_code` 脚本一样走审批流程，堵住主机代码执行的安全绕道。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/159303) |
| #165829 | fix(state): 重试视窗后压缩已结算的入场结果 | bug / P1 | 对超过 7 天 `RETRY_HORIZON_S` 的已结算入场结果进行压缩，控制 `state.db` (`state_meta`) 增长，保留 `final_response`。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165829) |
| #165757 | fix(terminal): 前台终端命令剥离插件声明的凭证密钥 | security / P2 | `_make_run_env` 为前台 `terminal` 工具构建子进程环境时，剥离插件声明的凭证密钥，防止凭证泄露给子进程。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165757) |
| #165250 | fix(webapp): 共享云机器上保存的连接仅对保存者可见 | security / P2 | 修复 Webapp 中个人网关连接在共享云机器上被所有队友可见、可重命名、设为默认或删除的问题，实现连接隔离。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165250) |
| #165299 | fix(dashboard): 回环地址密码登录不受速率限制 | security / P2 | 仪表盘密码登录限速不再对回环地址生效，避免同一主机上的多个 agent/CLI/MCP 进程互相 429。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165299) |
| #165808 | fix(slack): 仅 Slack 文件路由下载携带 Bot Token | security / P3 | 修复 Slack 文件下载将 Bot Token 发送到允许列表中任意主机的问题，防止伪造 `url_private` 调用任意 Web API 写方法。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165808) |
| #165669 | fix(browser): 为每个任务分配独立的 `browser_exec` harness 守护进程 | bug / P2 | 修复未命名 `browser_exec` 调用共享单个 `default` 守护进程和标签页的问题，避免并发对话间的状态污染。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165669) |
| #165570 | fix(model-switch): 切换至无密钥托管提供商时直接失败 | security / P2 | `/model` 切换至无密钥的托管提供商时不再“成功”并钉空凭证，避免后续重建时出现 `ProviderNotConfiguredError`。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165570) |
| #165688 | fix(vision): 日志中省略私有输入 | security / P3 | 视觉分析入口不再在 INFO 级别日志中记录提示文本和媒体 URL 前缀，防止私有内容或签名 URL 参数泄漏到例行日志。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/165688) |

---

## 功能需求趋势

从本日全部 Issue 中提炼，社区当前最关注的功能方向如下：

1. **主动代理能力（Proactive Agent）**
   - #158538 提出 Hermes 应基于用户提及的时间点（航班、约会、截止日期）主动创建任务，并通过审批卡片确认。这是社区对 Hermes 从“问答助手”向“主动执行代理”演进的核心期待。

2. **审批与安全策略细化**
   - 多个 Issue（#164768、#164738、#165098）围绕 `

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-08)

## 1. 今日速览

OpenClaw 今日发布 **v2026.12.4** 补丁版本，重点修复共享会话的重启恢复安全性，并扩展模型权限管控范围。社区活跃度较高，24 小时内新增/更新 25 个 Issue 和 50 个 PR，其中多个 P1 级别围绕网关重启崩溃、ACP 子代理交接及长期会话内存刷新失效展开，移动端（Android/Wear OS）与 MCP 会话转发也成为新增缺陷的集中区。

## 2. 版本发布

**v2026.12.4** (`openclaw 2026.12.4`)

- **更安全的共享聊天重启恢复**：若原始请求者未被保存且会话中已有其他人加入，中断的工作将不再以会话所有者的权限恢复，避免权限越界（#212137，@joshavant）。
- **模型权限管控扩展至聊天之外**：模型权限策略不再仅限聊天场景，详细内容因截断未完全展示，建议查看完整发布说明。

[查看完整 Release 详情](https://github.com/openclaw/openclaw/releases/tag/v2026.12.4)

## 3. 社区热点 Issues

以下 10 个 Issue 按优先级、影响范围及新近活跃度筛选，建议维护者和贡献者优先关注：

| # | 标题 | 优先级/标签 | 核心问题 | 为何重要 | 链接 |
|---|------|------------|---------|---------|------|
| #211203 | `gateway restart --safe` 在 `OPENCLAW_NO_RESPAWN=1` 下崩溃 | P1, crash-loop | 使用 systemd 托管且设置 `OPENCLAW_NO_RESPAWN=1` 时，安全重启因 `createCaptureDirectory` 缺失目录抛出 ENOENT，导致重启循环。 | 直接影响生产环境网关可用性，P1 级崩溃循环。 | [查看](https://github.com/openclaw/openclaw/issues/211203) |
| #214758 | ACP 子代理上 `resolveStrandedReplyRecovery` 与完成交接失败 | P1, message-loss | Telegram 群组/话题会话在 ACP 插件（如 `acp-antigravity`）上运行时，工具限制触发 `AgentHarnessPreflightError`，导致回复恢复与完成交接断裂。 | 涉及跨平台消息丢失与子代理协作，新创建且 P1。 | [查看](https://github.com/openclaw/openclaw/issues/214758) |
| #212774 | 长期主会话预压缩内存刷新永久失败 | P2, session-state | 累计转录超过 64 MiB 或 10,000 事件后，长期主会话触发 `"Memory flush exceeds the bounded conversation view"`，导致压缩路径阻塞。 | 影响长时间运行的会话稳定性，社区关注度高。 | [查看](https://github.com/openclaw/openclaw/issues/212774) |
| #215252 | llama.cpp 模型拒绝推理等级后静默回退为思考关闭 | P2, 新建 | Qwen4 等模型仅支持 low/high/xhigh，请求 "medium" 时 OpenClaw 静默回退为思考关闭，未提示服务器实际支持的等级。 | 新模型适配问题，影响推理质量与用户预期。 | [查看](https://github.com/openclaw/openclaw/issues/215252) |
| #215257 | Android 发布资格等待配对但未确认连接 | P2, 移动端 | 真机/KVM 模拟器下，网关就绪但配对超时，资格流程未确认连接状态。 | 影响 Android 端交付与用户上手体验。 | [查看](https://github.com/openclaw/openclaw/issues/215257) |
| #215261 | Wear OS 通知回复失败静默丢失 | P2, UX | 手表应用关闭时，模型失败后手表无任何失败指示，用户无法知晓回复未送达。 | 可穿戴设备通知可靠性缺陷，直接影响 UX。 | [查看](https://github.com/openclaw/openclaw/issues/215261) |
| #215264 | 环境组监听饱和空闲 agent 主队列 | clawsweeper:intake:bug, 新建 | `dmScope="per-channel-peer"` 且 `heartbeat=null` 时，`agent:<id>:main` 无条件注册环境组监听光标，导致队列（MAX_EVENTS=20）饱和。 | 新提交的性能/队列缺陷，影响大规模群组部署。 | [查看](https://github.com/openclaw/openclaw/issues/215264) |
| #215263 | 会话执行设置 mid-turn 漂移导致拒绝所有者转向 | clawsweeper:intake:bug, 新建 | 回复流式传输期间存储执行设置变更，导致所有者转向消息被 `MessageInjectionTargetUnavailableError` 拒绝。 | 影响会话控制一致性，新提交。 | [查看](https://github.com/openclaw/openclaw/issues/215263) |
| #215262 | `openclaw attach` 环回 MCP 会话授权缺少 requesterOrigin | clawsweeper:intake:bug, 新建 | 环回 MCP 服务器会话授权缺失 `requesterOrigin`，导致 `sessions_send(mode="steer")` 始终失败。 | 涉及 MCP 插件与会话转向核心能力，新提交。 | [查看](https://github.com/openclaw/openclaw/issues/215262) |
| #142116 | 重启恢复失败导致 Telegram 通道入口卡住 | P1, session-state, 旧但活跃 | 网关重启期间 Telegram 话题通道运行中的会话，300s 认领→采纳停滞，随后更新重新分发但无回复载荷。 | 长期未解决的 P1 问题，影响 Telegram 通道可用性。 | [查看](https://github.com/openclaw/openclaw/issues/142116) |

## 4. 重要 PR 进展

以下 10 个 PR 涵盖修复、文档与性能优化，部分已准备好等待维护者审查：

| # | 标题 | 类型/状态 | 修复内容 | 链接 |
|---|------|----------|---------|------|
| #215266 | fix: 当 llama.cpp 模型拒绝请求的推理等级时保持思考开启 | 修复, 新建 | 针对 #215252，模板拒绝时不再静默关闭思考，而是保留或按支持等级重试。 | [查看](https://github.com/openclaw/openclaw/pull/215266) |
| #215258 | fix(wear): 允许手表通知重新发送已取消的回复 | 修复, 新建 | 针对 #215214，解决 Wear OS 通知在队列被清除后“再次发送”持续失败的问题。 | [查看](https://github.com/openclaw/openclaw/pull/215258) |
| #215251 | fix: 揭示表格方程式中的 Chat Find 匹配项 | 修复, Web UI, 待维护者审查 | 修复聊天查找在表格单元格内联方程式中遗漏匹配的问题。 | [查看](https://github.com/openclaw/openclaw/pull/215251) |
| #215081 | fix: 防止插件重复完成通知 | 修复, 文档/网关/代理, 待维护者审查 | 针对 #215051，解决插件子代理后续通知与网关原生完成通知竞争及重复提交问题。 | [查看](https://github.com/openclaw/openclaw/pull/215081) |
| #215255 | fix: 遵守插件审批中的显式完全访问权限 | 修复, 安全/UX, 待维护者审查 | 选择“完全访问”后，委托 Git 插件仍被限制的问题修复，涉及安全敏感变更。 | [查看](https://github.com/openclaw/openclaw/pull/215255) |
| #215248 | fix: 空闲模型选择后重试备份 | 修复, 会话状态, 待维护者审查 | 针对 #215220，用户在空闲会话中固定模型 A 处于账单冷却时，备份模型 B 返回 503 后网关误判为切回 A。 | [查看](https://github.com/openclaw/openclaw/pull/215248) |
| #215229 | fix: 欢迎吉祥物休眠时降低内存占用 | 脚本, 等待作者 | 修复 macOS 上欢迎界面保持开启时活堆在一小时内增长约 279 MiB 的内存泄漏问题。 | [查看](https://github.com/openclaw/openclaw/pull/215229) |
| #215256 | fix: 解释会话归档被阻塞的原因 | 文档, 网关, 等待作者 | 当会话运行未停止时，归档返回通用可重试错误，此 PR 增加阻塞原因说明。 | [查看](https://github.com/openclaw/openclaw/pull/215256) |
| #215265 | chore(release): 在 main 上结束 2026.12.4 | 发布, 机器人 | 将已发布的 2026.12.4 版本元数据、tarball 及安装器工作流修复前置到 main 分支。 | [查看](https://github.com/openclaw/openclaw/pull/215265) |
| #205652 | fix: 其他聊天在搜索期间写入时保持会话召回正常 | 修复, 网关, 等待维护者审查 | 繁忙网关下 `sessions_search` 无 `sessionKey` 时间歇失败，增加范围修订捕获与重新验证。 | [查看](https://github.com/openclaw/openclaw/pull/205652) |

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **移动端与可穿戴设备体验**：Android 配对超时、Wear OS 通知回复失败、Android 应用流式推理展开（如 #215253 请求在

:::
