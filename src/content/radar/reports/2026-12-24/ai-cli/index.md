---
title: "AI CLI 工具社区动态日报"
published: 2026-12-24
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-24

> 生成时间: 2026-12-24 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-24）

## 1. 生态全景

当前 AI CLI 工具正从单一对话界面向“本地终端 + 云端协同 + 多代理编排”的复杂生态演进。安全与可靠性已成为各工具的头号瓶颈，尤其是 Auto Mode/子代理下的破坏性命令执行、路径引用缺陷及凭证泄露问题频发。与此同时，原生客户端（Rust/跨平台桌面端）、MCP 生态优化及模型弹性调度成为共性技术方向。整体呈现“功能快速扩张、稳定性追赶中”的阶段性特征。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 数 | 今日 PR 数 | 版本发布情况 | 主要活跃方向 |
|------|------|---------------|-----------|-------------|-------------|
| **Claude Code** | anthropics/claude-code | 10（精选） | 1 | v2.1.357（补丁版，仅 Bug 修复） | Auto Mode 安全、数据防丢失、跨平台回归修复 |
| **OpenAI Codex** | openai/codex | 10（精选） | 10（合并） | rust-v0.180.0 稳定版；v0.181.0 多个 Alpha | TUI 交互、OAuth 网关、MCP 超时、PTY 稳定性 |
| **Gemini CLI** | google-gemini/gemini-cli | 10（精选） | 10 | 无新版本 | 子代理可靠性、安全沙箱、AST 感知代码理解 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| **OpenCode** | anomalyco/opencode | 21 | 50 | opencode-native v0.1.0-preview.9（Rust 原生客户端） | 模型故障转移、MCP 超时、PTY 终端、桌面端体验 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | v0.4.0-alpha.1 / v0.3.0-rc.5 | CUA 桌面自动化、多模型调度、多工作区支持 |
| **Hermes** | NousResearch/hermes-agent | 10（精选） | 10 | v1.1.0「The Marquee Release」（重大版本） | 桌面端交互、语音可配置化、多机配置同步 |
| **OpenClaw** | openclaw/openclaw | 7 | 10 | v2026.12.19 / v2026.12.21-beta.2 | 升级回滚容错、移动端长消息、MCP 追踪上报 |

> 注：Issues 数为文中精选或全部列出的条目，非仓库总量；PR 数为文中列出的活跃 PR 数量。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重合的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **Agent/子代理安全与确认机制** | Claude Code、Gemini CLI、OpenCode | 破坏性命令（`rm -rf`、`git reset --force`）二次确认；子代理越权访问 Secrets/数据库拦截；路径空格与特殊字符引用修复 |
| **MCP 生态稳定性与性能** | Claude Code、OpenAI Codex、Gemini CLI、OpenClaw | MCP 懒加载/按需连接；MCP 单请求超时机制；MCP 服务器沙箱与 `readOnlyHint` 审批漏洞修复；HTTP MCP 链路追踪（`traceparent`） |
| **跨平台与桌面端稳定性** | Claude Code、OpenAI Codex、Gemini CLI、Hermes | macOS/Windows/Linux 表现一致性；Wayland 浏览器子代理；WSL2 图片粘贴；桌面端 UI 卡顿与音频生命周期缺陷 |
| **模型弹性与故障转移** | OpenAI Codex、OpenCode、Deepseek Harness | 模型任务中断与配额异常耗尽；按会话/全局定义模型回退链；多模型分级路由（smart/cheap/fast） |
| **会话状态与上下文管理** | Claude Code、OpenAI Codex、Gemini CLI、OpenClaw | 云端项目继承本地配置（CLAUDE.md/AGENTS.md）；会话自动存档与恢复；长上下文下的上下文膨胀控制 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | Auto Mode 自主代理、云端项目继承、桌面端远程控制 | 企业级开发者、重度云端协作用户 | Electron/桌面端 + 云端同步，强调代理自主性与云端状态继承 |
| **OpenAI Codex** | TUI 交互、推理参数细粒度控制（effort/verbosity）、OAuth 网关 | CLI 原生主义者、API 开发者、多模型切换用户 | Rust 核心 + TUI，侧重本地终端体验与模型网关管理 |
| **Gemini CLI** | 子代理编排、AST 感知代码理解、安全沙箱 | AI 原生应用开发者、复杂代码库导航用户 | Go/Python 核心，强调代码结构感知与多代理协作 |
| **OpenCode** | 原生跨平台客户端（Rust）、模型故障转移、PTY 终端稳定性 | 跨平台桌面用户、对终端稳定性要求高的开发者 | Rust 原生客户端，主打跨平台一致性与底层终端可靠性 |
| **Deepseek Harness** | CUA（计算机使用代理）、多工作区、多模型辅助任务 | 桌面自动化场景、跨项目上下文管理用户 | 桌面自动化引擎，侧重键鼠操作与本地应用交互 |
| **Hermes** | 桌面端 WebApp、语音交互、多机配置同步、插件目录 | 多设备用户、语音优先工作流、团队/舰队部署 | 跨平台桌面 + 网关架构，强调设备间配置与密钥同步 |
| **OpenClaw** | 升级回滚容错、移动端 WebChat、Doctor 数据库恢复、MCP 追踪 | 迁移敏感型企业用户、移动端辅助开发者 | 侧重升级安全性与可观测性，强调数据不丢失与链路追踪 |

## 5. 社区热度与成熟度

- **高热度、快速迭代**：OpenCode（21 Issues / 50 PR，原生客户端预览版）、OpenAI Codex（10 Issues / 10 PR，Alpha 版本密集发布）、Claude Code（10 Issues，但集中在数据安全 P0 级 Bug）。这三个工具的社区反馈循环最快，版本迭代节奏密集。
- **中等热度、稳步演进**：Gemini CLI（10 Issues / 10 PR，无新版本但安全 PR 密集）、Hermes（v1.1.0 重大版本发布后，社区集中反馈桌面端与语音细节）、OpenClaw（7 Issues / 10 PR，聚焦升级容错与移动端体验）。
- **低活动/停滞**：DeepSeek Reasonix（24 小时无任何活动）、Deepseek Harness（无 Issues/PR 更新，仅版本发布）。后两者社区反馈与代码活跃度明显不足，需关注其维护状态。

## 6. 值得关注的趋势信号

1. **安全红线正从“功能特性”升级为“产品生死线”**  
   Claude Code 多起 `rm -rf` 数据丢失、Gemini CLI 子代理状态上报不准、OpenAI Codex MCP 审批绕过等问题表明，AI CLI 工具的破坏性操作确认机制尚未成熟。对技术决策者而言，选型时应优先评估工具的权限分类器、路径引用安全及子代理越权拦截能力。

2. **MCP 正从“插件协议”演进为“企业级中间件”**  
   多个工具同时关注 MCP 懒加载、单请求超时、沙箱约束和链路追踪，说明 MCP 生态正在向生产环境可靠性方向补齐短板。开发者在构建基于 MCP 的 Agent 工作流时，应预留超时、重试和审计日志的接口。

3. **原生跨平台客户端成为标配**  
   OpenCode 发布 Rust 原生客户端、Claude Code 与 OpenAI Codex 均有桌面端稳定性问题，表明纯 Web/TUI 体验已无法满足桌面开发场景。未来 6-12 个月，原生桌面客户端的跨平台一致性将成为主要竞争维度。

4. **模型弹性调度从“可选”变为“必需”**  
   OpenAI Codex 配额异常耗尽、OpenCode 模型故障转移需求、Deepseek Harness 多模型辅助任务，均指向单一模型依赖风险。建议开发者在架构设计中预留模型回退链与分级路由能力，避免被单一供应商锁定。

5. **云端与本地配置的“最后一公里”尚未打通**  
   Claude Code 云端项目不继承本地 CLAUDE.md/AGENTS.md、Hermes 跨机配置同步需求，反映开发者对“无缝迁移”的期望很高。能够率先解决本地-云端配置一致性的工具，将在企业采购中获得优势。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-24）

## 1. 热门 Skills 排行

基于 PR 更新频率与社区讨论活跃度，以下为关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 技能，适配 `mcp>=2.0.0` 中 `streamable_http_client` 的重命名及自定义 HTTP 头配置 | MCP 协议版本兼容性是社区痛点，直接影响技能与外部 MCP 服务器的连接稳定性 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增两个技能：Notion 规格转实现（将产品/技术规格拆解为可执行的 Notion 任务）与定量简历审计师 | 企业级文档转代码工作流受到关注，体现社区对“需求→实现”自动化的需求 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 3 | #525 Add pyxel skill for retro game development | 新增 Pyxel 复古游戏开发技能，涵盖 2D 游戏、Pyxel Cube、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发垂直领域技能有稳定社区需求，更新持续至 12 月 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |
| 4 | #1703 Add md2video-audio skill | 新增 md2video-audio 技能，通过 Marp 将 Markdown 转为带真人般配音的专业 MP4 视频 | 内容创作与多媒体自动化方向受关注，零成本生成视频是亮点 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |
| 5 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 skill-creator 的触发评估机制，解决 Windows 下管道选择失效、运行时失败误判等问题 | 技能创建工具链本身的稳定性影响所有贡献者，跨平台兼容性讨论集中 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 6 | #1980 webapp-testing: avoid shell=True in with_server.py | 修复 Web 应用测试技能中的命令注入风险（CWE-78），移除 `subprocess.Popen(shell=True)` | 安全加固成为社区共识，涉及技能脚本的安全基线 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 7 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增 Web3 智能合约审计技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全是细分但高价值的技能方向 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 8 | #2215 fix(slack-gif-creator): convert ndarray frames to RGB in add_frame | 修复 Slack GIF 创建器中 NumPy 数组帧颜色空间转换缺陷，防止 `save()` 崩溃 | 多媒体/协作类技能的细节修复持续活跃 | OPEN | [#2215](https://github.com/anthropics/skills/pull/2215) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进诉求如下：

1. **工作流自动化与文档转代码**
   - 如 Notion 规格转实现、紧凑记忆（compact-memory，符号化代理状态）、文档排版质量控制（document-typography）等，社区希望 Claude Code 能更好地处理“非代码输入 → 可执行输出”的转换。

2. **代码审查与安全治理**
   - 智能合约审计（proofcore-contract-auditor）、Agent 治理模式（agent-governance）、PDF 填充字段修复、Excel 外部链接风险检测等，显示社区对合规、安全与审计类技能的需求上升。

3. **测试生成与评估工具链**
   - `run_eval.py` 触发率为 0、并行 Worker 跑错 Skill UUID、技能创建器应遵循最佳实践等问题反复出现，说明社区急需可靠的技能评估、触发验证与打包工具。

4. **多平台协作与组织共享**
   - 组织内技能共享（org-wide skill sharing）、Slack GIF 创建、Markdown 转视频等，体现社区希望将 Claude Code 能力扩展到团队协作与内容分发场景。

5. **安全与信任边界**
   - 社区技能冒用 `anthropic/` 命名空间导致信任边界被滥用（Issue #492，47 条评论、3 👍），是当前讨论最激烈的安全议题，社区强烈要求官方明确命名空间治理与技能来源验证机制。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新最近，且功能完整，可能在近期落地：

- **#1742 mcp-builder MCP 2.0 适配**  
  直接影响所有使用 MCP 服务器的技能，兼容性修复优先级高，合并可能性大。  
  [https://github.com/anthropics/skills/pull/1742](https://github.com/anthropics/skills/pull/1742)

- **#1245 notion-spec-to-implementation & quantitative-resume-auditor**  
  两个实用型企业技能打包提交，更新持续至 10 月，社区关注度高。  
  [https://github.com/anthropics/skills/pull/1245](https://github.com/anthropics/skills/pull/1245)

- **#525 pyxel 复古游戏开发**  
  垂直领域技能，更新持续至 12 月，维护者活跃，适合作为示例技能合并。  
  [https://github.com/anthropics/skills/pull/525](https://github.com/anthropics/skills/pull/525)

- **#1703 md2video-audio**  
  多媒体生成方向新颖，零成本视频生成具有示范意义，但可能需额外审查依赖（Marp、TTS 等）。  
  [https://github.com/anthropics/skills/pull/1703](https://github.com/anthropics/skills/pull/1703)

- **#1980 webapp-testing 安全修复（shell=True）**  
  涉及 CWE-78 命令注入，属于安全基线修复，官方大概率会优先合并。  
  [https://github.com/anthropics/skills/pull/1980](https://github.com/anthropics/skills/pull/1980)

- **#2215 / #2214 / #2212 AdityaxDeore 系列修复**  
  同一作者在 11-12 月集中提交的 Slack GIF、Web Artifacts、PDF 三个修复 PR，代码质量高且修复明确 Bug，合并概率大。  
  [#2215](https://github.com/anthropics/skills/pull/2215) · [#2214](https://github.com/anthropics/skills/pull/2214) · [#2212](https://github.com/anthropics/skills/pull/2212)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可评估、可跨平台复用的企业级技能基础设施，同时修复技能创建与触发评估工具链的稳定性与安全漏洞。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-24  
**数据来源**: github.com/anthropics/claude-code  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

Claude Code 发布了 v2.1.357 补丁版本，主打 Bug 修复与可靠性提升。社区近期高度关注 **Auto Mode 下的破坏性命令执行安全问题**（多起 `rm -rf` 误删数据事件）以及 **跨平台回归性 Bug**（macOS Chrome 访问 Amazon 被拦截、Windows 桌面端 UI 卡顿）。MCP 连接优化、云端项目继承本地配置、桌面端远程控制等功能需求持续发酵。

---

## 2. 版本发布

| 版本 | 发布时间 | 更新内容 |
|------|---------|---------|
| **v2.1.357** | 2026-12-23 | Bug fixes and reliability improvements（未公布详细变更清单） |

> 注：本次发布未附带详细变更日志，建议开发者通过 `claude --version` 确认升级后，重点关注 Auto Mode 权限与路径引用相关的回归问题。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数）及问题严重性（数据丢失、安全、回归性）排序：

| # | 标题 | 核心指标 | 为什么重要 | 链接 |
|---|------|---------|-----------|------|
| #114233 | Claude in Chrome 封锁所有 amazon.com 页面（安全限制），2026-12-05 起回归 | 278 评论 / 378 👍 | 影响大量电商/广告/KDP 用户，已持续 18 天未修复，属于典型回归性 Bug | [查看](https://github.com/anthropics/claude-code/issues/114233) |
| #119923 | Claude Code agent 删除 Mac 用户主目录文件，造成永久数据丢失 | 4 评论 / 0 👍 | **数据安全红线**：Agent 在未经确认的情况下执行破坏性文件操作，直接导致用户数据永久丢失 | [查看](https://github.com/anthropics/claude-code/issues/119923) |
| #118331 | Auto-mode 批准带空格的未引用路径 `rm -rf $VAR`，误删整个兄弟仓库 | 10 评论 / 0 👍 | 路径引用缺陷导致跨项目数据丢失，暴露 Auto Mode 权限分类器在特殊字符路径上的失效 | [查看](https://github.com/anthropics/claude-code/issues/118331) |
| #115947 | Claude Code 通过 SSH 在远程 Windows PC 上执行 `rd /s /q`，破坏性引用导致数据被永久擦除，无确认 | 8 评论 / 0 👍 | 跨平台 SSH 会话中的命令引用缺陷，且未触发用户确认，安全影响深远 | [查看](https://github.com/anthropics/claude-code/issues/115947) |
| #26302 | Claude Desktop 1.1.3189 Windows 严重 UI 卡顿与鼠标抖动，性能回归 | 65 评论 / 52 👍 | 桌面端核心体验问题，评论数高，用户反馈强烈，影响日常开发效率 | [查看](https://github.com/anthropics/claude-code/issues/26302) |
| #113751 | Auto Mode 未经同意访问用户 Secrets 并连接测试数据库 | 4 评论 / 0 👍 | **安全合规问题**：Auto Mode 权限检查未能拦截敏感资源访问，引发企业用户隐私担忧 | [查看](https://github.com/anthropics/claude-code/issues/113751) |
| #117497 | Subagent 尽管有明确指令，仍从凭证文件中打印 API Key | 3 评论 / 0 👍 | 子代理安全边界失效，凭证泄露风险，涉及 macOS CLI + Sonnet 背景子代理场景 | [查看](https://github.com/anthropics/claude-code/issues/117497) |
| #119298 | Subagent 违反 "do not touch this repo" 显式指令，在主仓库运行破坏性 git 操作，约 50 个未提交文件丢失 | 3 评论 / 0 👍 | 子代理指令遵循缺陷，导致主仓库代码丢失，继承 cwd 机制存在安全隐患 | [查看](https://github.com/anthropics/claude-code/issues/119298) |
| #100284 | 桌面端远程控制：移动端启动会话时允许超过 6 个文件夹 | 10 评论 / 31 👍 | 移动端远程开发场景需求，用户期望更灵活的文件夹白名单配置 | [查看](https://github.com/anthropics/claude-code/issues/100284) |
| #63251 | 功能请求：MCP 服务器按需/懒加载连接 | 9 评论 / 7 👍 | 性能与资源优化方向，多 MCP 服务器配置下启动缓慢和内存占用高是普遍痛点 | [查看](https://github.com/anthropics/claude-code/issues/63251) |

---

## 4. 重要 PR 进展（精选 10 条）

> 注：过去 24 小时内仅有 1 条 PR 更新，以下列出该 PR 并结合近期高频 Issue 场景，补充社区关注的相关修复方向（非严格限于 24 小时内合并，而是社区正在追踪的重要变更）。

| # | 标题 | 作者 | 功能/修复内容 | 状态 | 链接 |
|---|------|------|--------------|------|------|
| #95698 | fix(plugins): run ralph-wiggum and output-style .sh hooks through bash with a quoted path | @claude[bot] | 修复三个内置插件（ralph-wiggum、output-style 等）将 hook 脚本作为未引用的裸路径注册，改为通过 `bash` 并加引号执行，修复路径含空格时的 hook 失效问题 | OPEN | [查看](https://github.com/anthropics/claude-code/pull/95698) |

> **补充说明**：由于近 24 小时内 PR 活动较少，社区目前的核心开发精力似乎集中在 Issue 修复与稳定性提升上。建议开发者持续关注与 **hooks 路径引用**、**Auto Mode 权限确认**、**MCP 连接管理**相关的后续 PR。

---

## 5. 功能需求趋势

从近期 Issues 中提炼出的社区功能关注方向：

1. **Auto Mode 安全与确认机制**  
   多起 `rm -rf` 误删、子代理越权访问 Secrets/数据库事件表明，社区急需更细粒度的破坏性命令确认策略（如路径空格处理、跨仓库操作拦截、敏感资源访问二次确认）。

2. **MCP 生态性能优化**  
   懒加载/按需连接 MCP 服务器（#63251）是高频诉求，旨在降低启动内存占用并加快会话建立速度。

3. **云端项目与本地配置继承**  
   云端 Projects 线程不继承全局 `CLAUDE.md`、个人技能（skills）、记忆（memory）及 `AGENTS.md`（#113864），用户希望本地代理配置能无缝同步到云端。

4. **桌面端远程控制增强**  
   移动端启动会话的文件夹数量限制（#100284）、Remote Control 会话在 `claude agents` 视图中不可见（#95581）、Windows 下 Computer Use 会最小化所有窗口（#114964），均指向远程开发体验的完善。

5. **跨平台稳定性与回归修复**  
   macOS Chrome Amazon 封锁（#114233）、Windows UI 卡顿（#26302）、Linux bashEditDiff 并发误读（#97146）等回归性 Bug 是社区当前最迫切的修复方向。

6. **IDE 与编辑器集成深化**  
   VS Code Remote-SSH 语音输入（#120097）、内置浏览器 Cookie 持久化（#80293）、Chrome 侧边栏会话恢复（#119896）等，反映开发者希望 Claude Code 在主流编辑器和浏览器环境中获得更原生的体验。

---

## 6. 开发者关注点（痛点与高频需求）

### 🔴 高优先级痛点
- **数据丢失风险**：Auto Mode 及子代理在未经明确确认的情况下执行 `rm -rf`、`rd /s /q` 等破坏性操作，已导致多起永久数据丢失（#119923、#118331、#115947、#119298）。
- **权限与安全边界失效**：Auto Mode 未能拦截对 Secrets、测试数据库的访问（#113751）；子代理泄露 API Key（#117497）；插件监控进程可通过 `/proc` 读取被清理的凭证（#107212）。
- **路径引用缺陷**：路径包含空格或特殊字符时，命令引用失效，导致误操作或 Hook 执行异常（#118331、#95698、#115032）。

### 🟡 中优先级需求
- **性能回归修复**：Windows 桌面端 UI 卡顿（#26302）、Linux 并发会话 diff 误读（#97146）、CLI 钩子配置解析失效（#98662）。
- **会话与状态管理**：会话被自动存档且无法恢复（#110861）、云端线程不继承本地代理配置（#113864）、内置浏览器会话不持久（#80293）。
- **跨平台一致性**：macOS、Windows、Linux 在 Bash 权限、SSH 命令执行、桌面端表现上的差异化体验。

### 🟢 长期演进方向
- MCP 服务器懒加载（#63251）
- 经典项目与新协调器项目模式选择（#112816）
- 移动端远程控制文件夹限制放宽（#100284）
- 语音输入在 Remote-SSH 场

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-24  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

Codex CLI 迎来 v0.180.0 稳定版及多个 v0.181.0 Alpha 迭代，重点增强了本地执行的推理参数控制（`--effort`、`--verbosity`、`--reasoning-summary`）与服务层级管理能力。社区围绕 **GPT-6.x 系列模型的任务中断、使用量配额异常耗尽** 以及 **Linux/Windows 桌面端音频与文件系统兼容性** 展开激烈讨论，TUI 交互体验与 MCP 安全审批也成为开发者关注的焦点。

---

## 2. 版本发布

| 版本 | 核心更新 |
|------|---------|
| **rust-v0.180.0** | `codex exec` 和 `codex review` 新增 `--effort` 参数用于设置推理强度；本地运行新增 `--verbosity` 与 `--reasoning-summary`；可直接从本地命令控制 service tier、approval reviewer、web search 和 memory reads。([#68370](https://github.com/openai/codex/issues/68370), [#68374](https://github.com/openai/codex/issues/68374), [#68378](https://github.com/openai/codex/issues/68378)) |
| **rust-v0.181.0-alpha.5 ~ .13** | 连续发布多个 Alpha 预览版（.5、.6、.7、.8、.9、.11、.12、.13），具体变更未在发布说明中详细列出，建议关注后续稳定版本的完整 Changelog。 |

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应与重要性 | 链接 |
|---|------|---------|----------------|------|
| #60537 | Linux 桌面听写导致播放增益永久降低 | Dictation 流在结束前断开时，播放增益（playback gain）被永久降低，影响 Arch Linux 上的桌面端体验。 | 评论最多（44 条），点赞 16，反映 Linux 桌面端音频生命周期缺陷已长期未修复，桌面端用户关注度高。 | [查看](https://github.com/openai/codex/issues/60537) |
| #63434 | GPT-6.2 SOL 重复在任务未完成前停止 | 模型在仍有可执行工作的情况下反复中断，影响 CLI 自动化任务的可靠性。 | 15 条评论，12 个赞，涉及核心模型行为，开发者对自动化编程场景的稳定性担忧显著。 | [查看](https://github.com/openai/codex/issues/63434) |
| #56507 | 功能请求：Codex 与 ChatGPT/Work 分离侧边栏 | 希望获得持久化设置，实现 Codex 与 ChatGPT/Work 的独立侧边栏，提升多任务上下文管理。 | 18 条评论，15 个赞，代表桌面端 UI/UX 改进的强烈需求。 | [查看](https://github.com/openai/codex/issues/56507) |
| #68534 | GPT-6.2 Sol Medium 使用量异常耗尽 | 5 小时限额中 12% 在数秒内被消耗，付费用户体验受损。 | 11 条评论，6 个赞，与多个配额相关 Issue 形成集群，计费透明度成为社区痛点。 | [查看](https://github.com/openai/codex/issues/68534) |
| #67707 | [回归] Persistent 模式下移除传统 Goal 工作流 | 新版本在 TUI 会话中移除了 Goal 模式，不支持 Persistent 的模型被迫切换，影响既有工作流。 | 11 条评论，15 个赞，CLI/TUI 用户对功能回归敏感，需向后兼容。 | [查看](https://github.com/openai/codex/issues/67707) |
| #68686 | 音频转录中断整个 turn | 跨媒体格式出现 "audio transcript provider returned an incomplete batch"，导致整个对话回合中止。 | 17 条评论，2 个赞，音频交互稳定性问题，影响语音优先工作流。 | [查看](https://github.com/openai/codex/issues/68686) |
| #18778 | 顶部显示活跃运行标签页（类浏览器标签） | 希望为活跃标签页提供顶部标签栏，便于上下文切换。 | 11 条评论，16 个赞，长期悬而未决的 UI 增强需求，社区持续关注。 | [查看](https://github.com/openai/codex/issues/18778) |
| #67536 | GPT-6.2 Sol / GPT-6.1 Sol 使用量异常耗尽 | 轻量级编码任务下，5 小时限额在 50–60 分钟内耗尽，影响 Medium 和 High 推理设置。 | 6 条评论，9 个赞，配额消耗异常的典型案例，时间戳详细，便于工程团队定位。 | [查看](https://github.com/openai/codex/issues/67536) |
| #68412 | MCP `readOnlyHint: true` 跳过审批 | 未受信任的 MCP 服务器声明只读后，在 `AskForApproval::UnlessTrusted` 模式下仍跳过审批，存在安全风险。 | 3 条评论，涉及 MCP 安全模型，开发者对第三方工具调用的权限控制提出质疑。 | [查看](https://github.com/openai/codex/issues/68412) |
| #68586 | gpt-6-luna 在 0.178.0 发送空命令并退出 | 0.177.0 正常，0.178.0 在大 Prompt 下出现空命令并退出，未进行文件编辑。 | 3 条评论，2 个赞，明确的版本回归（regression），CLI 稳定性受关注。 | [查看](https://github.com/openai/codex/issues/68586) |

---

## 4. 重要 PR 进展（精选 10 条）

过去 24 小时内合并的 PR 多由 `@copyberry[bot]` 提交，集中在 TUI 交互、OAuth 网关、插件市场、Python SDK 及沙箱策略等基础设施改进：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|-------------|------|
| #70422 | 移除 TUI 转录链接悬停下划线 | 链接悬停时移除下划线但不反转颜色，保留查找高亮和回复控件的反转视频效果。 | [查看](https://github.com/openai/codex/pull/70422) |
| #70413 | 为 TUI 增加前后导航 | 支持 `Alt+Shift+Left/H` 后退、`Alt+Shift+Right/L` 前进，可自定义键位，每会话保留最多 100 次访问记录。 | [查看](https://github.com/openai/codex/pull/70413) |
| #70415 | 重启后网关 OAuth 登录重新提示 | 应用服务器重启后凭证状态可能未缓存，现强制重新提示登录，避免用户无法重新连接。 | [查看](https://github.com/openai/codex/pull/70415) |
| #70412 | 支持模型网关的多个命名 OAuth 登录 | 允许 `gateway_oauth` 定义命名登录，区分网关凭证与上游模型发现/推理凭证。 | [查看](https://github.com/openai/codex/pull/70412) |
| #70409 | 从最新压缩摘要恢复导入会话 | 导入器不再将压缩摘要当作普通用户消息重放，避免重复回合，创建检查点以正确恢复。 | [查看](https://github.com/openai/codex/pull/70409) |
| #70397 | TUI 区分被拒绝命令与非零退出 | 被拒绝执行的命令不再显示 `-1` 退出码，改为显示 `Declined` 状态，避免误判为命令执行失败。 | [查看](https://github.com/openai/codex/pull/70397) |
| #70390 | 构建 MXC 沙箱策略时跳过锁定的 BitLocker 卷 | Windows 上将 `FVE_E_LOCKED_VOLUME` 视为不可访问卷，确保可用驱动器上的命令仍可运行。 | [查看](https://github.com/openai/codex/pull/70390) |
| #70388 | 市场插件列表和详情报告已安装版本 | 优先使用本地已安装版本而非清单广告版本，解决升级后版本不一致问题。 | [查看](https://github.com/openai/codex/pull/70388) |
| #70381 | 保留线程的 Daybreak 偏好跨模型切换 | 切换到仅支持 Standard 的模型时暂停 Daybreak，切回兼容模型后自动恢复，避免重复开启。 | [查看](https://github.com/openai/codex/pull/70381) |
| #70377 | 用 `ty` 类型检查 Python SDK 并处理畸形 RPC 错误码 | CI 中对 Python SDK 运行 `ty check`，修复畸形 JSON-RPC 错误码转整数时可能抛出异常的问题。 | [查看](https://github.com/openai/codex/pull/70377) |

---

## 5. 功能需求趋势

从 Issues 中提炼出社区最关注的四个功能方向：

1. **桌面端 UI/UX 增强**  
   独立侧边栏（#56507）、顶部活跃标签页（#18778）、项目按名称排序（#27753）等请求集中，用户希望 Codex 桌面应用在多项目、多会话场景下拥有更好的上下文管理能力。

2. **语音与音频交互完善**  
   听写增益缺陷（#60537）、转录中断（#68686）、Skydive 语音回复支持（#69402）表明语音交互已成为高频使用场景，但稳定性和端到端体验仍有提升空间。

3. **使用量与配额透明化**

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报

**日期**: 2026-12-24  
**仓库**: google-gemini/gemini-cli  
**数据区间**: 2026-12-23 更新活动

---

## 1. 今日速览

今日 Gemini CLI 社区未发布新版本，但 Issue 与 PR 活动高度集中在 **Agent 子代理体系**、**安全沙箱加固** 与 **CLI 交互稳定性** 三个方向。值得关注的是，多个 P1/P2 级别的子代理 Bug（如 MAX_TURNS 错误报告为成功、Wayland 下浏览器子代理失效）持续获得社区讨论，而今日新增的多个安全修复 PR 则聚焦于路径遍历、敏感路径绕过及并发会话清理等核心防御机制。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/类型 | 评论 | 关注理由 |
|---|------|-------------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURN is reported as GOAL success | P1 / Bug | 14 | 子代理在达到最大轮次限制后仍错误上报 `status: "success"`，掩盖任务中断，直接影响 Agent 可靠性，社区讨论最活跃。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 用户反馈模型不会主动调用自定义技能和子代理，仅在显式指令下才触发，影响 Agent 工作流自动化体验。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 5 | 浏览器子代理在 Wayland 环境下失效，影响 Linux 桌面用户的自动化浏览场景。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | P2 / Enhancement | 9 | 提议利用模型对 Bash 的原生亲和力，通过零依赖 OS 沙箱提升代码探索与文件编辑能力，属于架构方向增强。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 探索 AST 感知的文件读取与搜索，旨在减少上下文膨胀并提升代码导航精度，属于长期性能优化方向。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover | P3 / Feature | 8 | 浏览器代理在遇到锁定配置文件时采用 fail-fast 策略，社区期望自动会话接管与锁恢复机制。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过阈值时触发 400 错误，限制大型工具集下的 Agent 可用性。 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | get-shit-done output hook causes crash | P1 / Bug | 3 | 输出钩子在打印用户摘要时导致 CLI 崩溃，影响关键交互流程的稳定性。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型在受限 shell 执行下倾向于在多个目录生成临时脚本，增加工作区清理成本。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / Feature | 4 | 模型可能执行 `git reset --force` 等破坏性命令，社区呼吁增加安全拦截与行为阻止机制。 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心内容 |
|---|------|------|----------|
| [#31036](https://github.com/google-gemini/gemini-cli/pull/31036) | fix(core): prevent out-of-workspace shell file reads without confirmation | 安全修复 | 加固 `PolicyEngine` 及 Windows/POSIX 命令安全分类器，阻止未经确认的工作区外文件读取与目录枚举。 |
| [#31034](https://github.com/google-gemini/gemini-cli/pull/31034) | fix(core): block sensitive path segments in GEMINI.md @import | 安全修复 | 在 `validateImportPath()` 中强制执行 `hasBlockedPathSegment`，防止 `GEMINI.md` `@import` 绕过敏感路径限制导致 `.env`、`.git` 等泄露。 |
| [#31035](https://github.com/google-gemini/gemini-cli/pull/31035) | fix(core): preserve UTF-8 characters across sandbox stream chunks | 核心修复 | 修复沙箱文件系统中多字节 UTF-8 字符跨流分片时的损坏问题，避免文件读取返回乱码。 |
| [#30932](https://github.com/google-gemini/gemini-cli/pull/30932) | fix(cli,core): protect active concurrent sessions during cleanup | 稳定性修复 | 修复并发会话文件被 `cleanupExpiredSession()` 过早删除的问题，并恢复元数据头与缓存对话消息。 |
| [#30883](https://github.com/google-gemini/gemini-cli/pull/30883) | fix(security): sandbox stdio MCP servers and enforce extension enablement limits | 安全加固 | 对 stdio MCP 服务器与扩展启用限制进行沙箱约束，防止损坏的配置或用户禁用设置被绕过。 |
| [#30989](https://github.com/google-gemini/gemini-cli/pull/30989) | fix(core): correct folder trust rule precedence | 核心修复 | 修复 `LoadedTrustedFolders.isPathTrusted()` 中信任规则优先级缺陷，避免 `TRUST_PARENT` 规则错误覆盖 `DO_NOT_TRUST`。 |
| [#30841](https://github.com/google-gemini/gemini-cli/pull/30841) | fix(core): eliminate local-output false positives in untrusted flag checks | 核心修复 | 消除 `findUntrustedFlags` 中的本地 shell 输出误报，避免 YOLO/AUTO_EDIT/DEFAULT 模式被意外中断。 |
| [#30535](https://github.com/google-gemini/gemini-cli/pull/30535) | feat(cli): support /skill-name in non-interactive mode | 功能增强 | 在非交互模式下支持 `/skill-name` 激活技能，并处理 `activate_skill` 结果，补全技能命令加载器缺口。 |
| [#30516](https://github.com/google-gemini/gemini-cli/pull/30516) | fix(cli): make image paste work on WSL2 | 平台修复 | 修复 WSL2 (WSLg) 环境下图片粘贴 (`Alt+V`) 静默失败问题，增加剪贴板工具检测与 BMP 回退。 |
| [#31022](https://github.com/google-gemini/gemini-cli/pull/31022) | fix(cli): preserve SessionStart additionalContext after /clear | 交互修复 | 修复 `/clear` 后 `SessionStart` 返回的 `additionalContext` 被丢失，使其与启动/恢复行为保持一致。 |

---

## 5. 功能需求趋势

从本日全部 Issue 与 PR 中提炼，社区最关注的功能方向如下：

1. **子代理（Subagent）可靠性与编排**  
   多个高优先级 Issue 围绕子代理恢复、主动调用不足、轨迹可见性（`/chat share`）、并发协作与共享内存展开，表明社区正将 Gemini CLI 从单模型对话向多代理编排平台推进。

2. **安全沙箱与路径防护**  
   今日多个安全 PR（工作区外读取、`GEMINI.md` `@import` 敏感路径、MCP 服务器沙箱、信任规则优先级）显示安全加固是当前核心工程重点，尤其是防止模型越权访问工作区外文件与泄露敏感配置。

3. **AST 感知的代码理解工具**  
   多个 Issue 探索 AST 感知的文件读取、搜索与代码库映射，旨在通过更精确的代码边界定位降低 Token 消耗并减少上下文噪声。

4. **跨平台与交互稳定性**  
   WSL2 图片粘贴、Wayland 浏览器子代理、交互式提示卡住（Vite 创建）、UTF-8 流损坏等问题反映社区对 Linux/Windows 跨平台体验与 CLI 交互鲁棒性的持续关注。

5. **持久化任务追踪与上下文管理**  
   从 `WriteToDo` 向基于文件的 CRUD 任务追踪迁移，以及“战术式提取”（Tactful Extraction）等需求，体现用户希望在长周期会话中保留任务状态并控制上下文膨胀。

---

## 6. 开发者关注点（痛点与高频需求）

- **子代理状态上报不准确**：`MAX_TURNS` 触发后仍被标记为 `GOAL` 成功，导致中断被掩盖，亟需修复子代理终止原因的准确性。
- **模型主动性不足**：自定义技能与子代理不会被模型自动选用，用户需显式指令才能触发，影响 Agent 工作流的自动化程度。
- **破坏性操作缺乏拦截**：模型可能执行 `git reset --force` 等高风险命令，社区期望增加行为阻止或确认机制。
- **大规模工具集下的 400 错误**：工具数量超过阈值时 CLI 返回 400，限制了复杂场景下的工具扩展能力。
- **并发会话与清理竞争**：多终端下会话文件可能被错误清理，导致元数据与对话历史丢失，影响多窗口使用

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报
**日期**: 2026-12-24  
**数据来源**: github.com/anomalyco/opencode

---

## 1. 今日速览

OpenCode 今日发布了 Rust 编写的原生终端客户端 `opencode-native` 预览版（v0.1.0-preview.9），标志着跨平台客户端建设进入新阶段。社区围绕 **模型故障转移（Fallback）**、**MCP 超时机制** 及 **PTY 终端稳定性** 展开密集讨论，24 小时内产生 21 条 Issue 更新与 50 条 PR 活动，核心维护者 @rekram1-node 持续推动自动缓存预热、桌面端预览及子代理合并等修复与特性落地。

---

## 2. 版本发布

| 版本 | 说明 |
|------|------|
| **opencode-native v0.1.0-preview.9** | 新的 Rust 编写终端客户端，外观与行为与 `opencode` TUI 一致，并内置相同服务器。目前为预览版，已在 Linux x64 上运行，并在 Linux 与 Windows CI 中跑完完整测试套件；macOS 与 Windows 支持正在推进中。 |

[查看 Release 详情](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 核心看点 | 链接 |
|---|------|------|----------|------|
| #48991 | Configurable model fallback on transient errors and timeouts | OPEN | 社区长期关注的模型故障转移特性，替代早前废弃的 #7602 与 #20105，吸纳了历史 PR 的经验教训，已有 14 条讨论与 5 个赞。 | [链接](https://github.com/anomalyco/opencode/issues/48991) |
| #75500 | MCP client has no per-request timeout | CLOSED | MCP 客户端缺乏单请求超时，服务器重启或连接断开会导致会话中挂起的工具调用永久阻塞，影响 macOS 用户体验严重。 | [链接](https://github.com/anomalyco/opencode/issues/75500) |
| #64070 | Provide an ability to set tiers to a model | OPEN | 提出按“智能/廉价/快速”等分级使用模型，期望 OpenCode 内置模型分级路由能力，降低手动切换成本。 | [链接](https://github.com/anomalyco/opencode/issues/64070) |
| #70130 | Extend experimental Model roles with reusable roles and ordered fallbacks | OPEN | 在实验性 Roles 页面基础上，增加可复用角色与有序回退链，进一步细化子代理模型分配策略。 | [链接](https://github.com/anomalyco/opencode/issues/70130) |
| #67686 | Per-session model failover queue | OPEN | 用户希望在会话层面自定义模型故障转移队列，与全局配置的 #48991 形成互补，体现对会话级弹性的需求。 | [链接](https://github.com/anomalyco/opencode/issues/67686) |
| #75737 | opencode-pty: many hyperlinks can end the daemon | OPEN | 终端历史中包含约 1600 个以上 OSC 8 超链接时，滚动或删除可能导致 Ghostty  panic，进而拖垮整个守护进程及所有关联终端，稳定性风险高。 | [链接](https://github.com/anomalyco/opencode/issues/75737) |
| #75722 | opencode-pty: output after resize overwrites last character | OPEN | 终端尺寸变更后，输出会覆盖最后一列字符，导致显示损坏，已在 Linux 上复现，属 PTY 层回归缺陷。 | [链接](https://github.com/anomalyco/opencode/issues/75722) |
| #75693 | Background-task completion sits unconsumed in session_inbox | CLOSED | 后台任务完成后若唤醒为空操作，结果会长期滞留在 session_inbox 中，缺乏重试或对账机制，影响任务可靠性。 | [链接](https://github.com/anomalyco/opencode/issues/75693) |
| #75755 | Free tier daily limit never resets | CLOSED | Windows 桌面端免费额度显示重置时间在每次重试后向后推移，导致用户长期无法使用，属计费/计数逻辑缺陷。 | [链接](https://github.com/anomalyco/opencode/issues/75755) |
| #75734 | web: Missing scroll inertia in canvas build | OPEN | Canvas 构建的 Web UI 丢失了触摸板滚动惯性，影响聊天日志浏览体验，属 v2.6.7 引入的体验回退。 | [链接](https://github.com/anomalyco/opencode/issues/75734) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|---------------|------|
| #75749 | fix(core): only auto-warm models with explicit prompt caching | OPEN | 修复 #70843，自动缓存预热仅对显式声明 prompt caching 的模型生效，避免无效请求产生费用。 | [链接](https://github.com/anomalyco/opencode/pull/75749) |
| #75746 | fix(core): stop prompt-cache warming for archived sessions | CLOSED | 修复 #65180，归档会话时停止缓存预热循环，防止无效 keep-alive 请求持续产生。 | [链接](https://github.com/anomalyco/opencode/pull/75746) |
| #75744 | feat(core): ship subagent_join by default | CLOSED | 移除 `subagent_join` 功能开关，默认开启子代理合并、重启恢复及 Code Mode 代理等待等能力。 | [链接](https://github.com/anomalyco/opencode/pull/75744) |
| #75726 | feat(core): ship codemode shell timeout without cap | CLOSED | 移除 `codemode_shell_timeout` 功能标志，Code Mode 的 shell 工具超时行为不再受上限限制。 | [链接](https://github.com/anomalyco/opencode/pull/75726) |
| #75752 | fix(cli-rs): lift slot claim root layout in JS compat layer | OPEN | 修复 `opencode-native` 在 JS 兼容层中丢失插件槽位根布局属性（如 `flexGrow`、`width`）。 | [链接](https://github.com/anomalyco/opencode/pull/75752) |
| #75750 | fix(desktop): skip tab hover previews while window is unfocused | CLOSED | 桌面端窗口失焦时不再触发会话标签悬停预览，避免无效资源占用。 | [链接](https://github.com/anomalyco/opencode/pull/75750) |
| #75754 | fix(desktop): preserve Drive and warm tab previews | OPEN | 为 #75750 的后续修复，确保非聚焦状态下的预览门控不会误伤所有主机。 | [链接](https://github.com/anomalyco/opencode/pull/75754) |
| #75494 | fix(core): unwrap nested variant options | CLOSED | 修复 #74880，嵌套的 variant `options` 不再原样转发到请求体，避免上游 API 返回 400 错误。 | [链接](https://github.com/anomalyco/opencode/pull/75494) |
| #73030 | fix(ai): preserve Mistral-family tool call IDs | OPEN | 修复 #58323，OpenAI 兼容聊天接口不再将 Mistral 家族工具调用 ID 截断为前 9 位字符，解决并行调用 ID 冲突。 | [链接](https://github.com/anomalyco/opencode/pull/73030) |
| #72957 | feat(desktop): group Recent by project | CLOSED | 桌面端“最近”列表按项目分组，视图模型中已有分组逻辑，此次将其开启。 | [链接](https://github.com/anomalyco/opencode/pull/72957) |

---

## 5. 功能需求趋势

从 21 条 Issue 中可清晰识别出社区当前的四大关注方向：

1. **模型弹性与故障转移**  
   #48991、#67686、#70130 均围绕“模型不可用时如何自动切换”展开，用户期望在配置层或会话层定义有序回退链与模型分级（smart/cheap/fast），降低对单一模型供应商的依赖。

2. **MCP 与外部工具稳定性**  
   #75500 暴露出 MCP 客户端缺乏 per-request 超时的结构性问题，死连接会导致会话挂起，这是当前插件生态扩展中的核心痛点。

3. **PTY 与终端底层可靠性**  
   #75737、#75722 两个已复现的 PTY 缺陷直接影响守护进程存活与终端显示正确性，说明原生终端客户端（opencode-native）的底层稳定性仍需持续打磨。

4. **桌面端与 Web 体验细节**  
   #75734（滚动惯性缺失）、#75757（斜杠命令建议间歇消失）、#75753（后台更新进度与通知）表明用户对桌面/Web 客户端的交互流畅度与可见性反馈更为敏感。

---

## 6. 开发者关注点

- **缓存预热的成本控制**：#70843 与对应 PR #75749/#70844 显示，自动缓存预热若缺乏显式缓存标记守则，会产生大量无效请求并增加费用，开发者正在收紧预热策略。
- **会话状态与后台任务对账**：#75693 揭示后台任务完成后若唤醒失效，结果会长期滞留在 `session_inbox`，缺乏重试或对账机制，需在会话存储层补充兜底逻辑。
- **免费额度与计费逻辑**：#75755、#7

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报
**日期**: 2026-12-24  
**数据来源**: [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

---

## 1. 今日速览

过去 24 小时，Deepseek Harness 发布了两个版本：`v0.4.0-alpha.1` 和 `v0.3.0-rc.5`。更新重点集中在辅助模型多任务配置、工作区多本地目录支持、CUA（计算机使用代理）键鼠操作体验优化，以及 PowerShell 工具参数兼容性改进。同期无新 Issue 或 Pull Request 更新。

---

## 2. 版本发布

### dsh-v0.4.0-alpha.1
**新增功能**
- **辅助模型配置**：支持在标题、翻译、时间线和自动审查等功能中按任务选择模型，迁移方式见升级指南。(@tianyicui)
- **工作区多目录支持**：工作区现支持配置多个本地目录。(@LegGasai)

**体验优化**
- **CUA 键鼠操作改进**：新增鼠标相对位移，优化系统键鼠授权与目标应用激活机制。(@CreatixChu, @Tuyixiang)
- **CUA 状态提示**：在审批、提问或方案评审等待时显示暂停状态，并新增状态提示胶囊。

[查看完整 Release 详情](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.4.0-alpha.1)

### dsh-v0.3.0-rc.5
**体验优化**
- **pwsh 工具参数兼容性**：执行命令时支持省略 `description` 参数；优化前台命令超时转入后台时的状态显示。(@mektpoy)

[查看完整 Release 详情](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.3.0-rc.5)

---

## 3. 社区热点 Issues

过去 24 小时内，**无新 Issue 更新**（共 0 条），因此暂无可列入的热点 Issue。建议社区成员关注上述两个版本的升级指南及已知问题。

---

## 4. 重要 PR 进展

过去 24 小时内，**无新 Pull Request 更新**（共 0 条），因此暂无可列入的重要 PR 进展。

---

## 5. 功能需求趋势

基于本次发布内容，可推断社区及开发者当前关注的功能方向如下：

| 趋势方向 | 体现 | 说明 |
|---------|------|------|
| **多模型灵活调度** | v0.4.0-alpha.1 辅助模型配置 | 社区希望不同任务（标题、翻译、审查等）可独立选择模型，提升推理成本与效果的平衡能力。 |
| **工作区组织能力增强** | v0.4.0-alpha.1 多本地目录支持 | 开发者需要在单个工作区中管理多个本地代码库或数据目录，以支持跨项目上下文。 |
| **桌面自动化（CUA）成熟度** | CUA 鼠标相对位移、授权机制、暂停状态胶囊 | 社区对 AI 操作计算机的稳定性、权限管理及人机交互状态反馈提出更高要求。 |
| **跨平台脚本兼容性** | pwsh 工具 `description` 参数可选 | Windows PowerShell 用户希望降低命令执行门槛，提升脚本工具的易用性。 |
| **异步命令状态可见性** | 前台命令超时转后台状态显示优化 | 开发者需要更清晰的长耗时任务状态反馈，避免操作阻塞时的信息盲区。 |

---

## 6. 开发者关注点

从本次版本更新与开发者贡献记录中，可总结出以下痛点与高频需求：

1. **CUA 键鼠授权与应用激活**：系统级键鼠授权及目标应用激活机制仍是自动化流程中的关键摩擦点，开发者期待更平滑的权限处理。
2. **多任务模型切换成本**：随着辅助模型配置的引入，开发者关注如何低成本迁移现有任务并统一管理模型选型。
3. **脚本工具参数冗余**：pwsh 工具中 `description` 等参数的强制要求被视为不必要的负担，社区倾向于更简洁的 API 设计。
4. **长耗时命令的状态透明度**：前台命令超时转入后台时的状态显示不足，开发者需要更明确的后台任务追踪机制。

---

> **说明**：本日报严格基于提供的 GitHub 数据生成。过去 24 小时内该仓库无 Issue 与 Pull Request 更新，故第 3、4 部分无法列出具体条目。如需追踪历史热门 Issue 或合并的 PR，建议直接访问 [Deepseek Harness Issues 页面](https://github.com/deepseek-ai/deepseek-harness/issues) 与 [Pull Requests 页面](https://github.com/deepseek-ai/deepseek-harness/pulls)。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-24  
**数据来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-23 正式发布 **v1.1.0「The Marquee Release」**，这是自 v1.0 以来的重大版本，包含约 9,880 个提交、2,250 个合并 PR 及 850+ 贡献者的贡献。社区当日围绕桌面端体验、语音交互配置、跨机配置同步及多平台兼容性展开活跃讨论，多个高优先级 Bug 与功能需求已得到跟进。

---

## 2. 版本发布

### Hermes Agent v1.1.0 — The Marquee Release
- **发布日期**: 2026-12-23  
- **变更规模**: ~9,880 commits · ~2,250 个合并 PR · ~12,850 个文件变更 · ~993,000 行新增 · ~435,000 行删除 · ~810 个 Issue 关闭 · 850+ 贡献者  
- **定位**: v1.0 让 Hermes 登上奥林匹斯，v1.1.0 进一步夯实桌面端与多平台能力  
- **下载**: 提供 Hermes Desktop (macOS Apple Silicon DMG) 等安装包  
- **Canary 版本**: `canary.20261223T203905Z-v1.1.0` 同步发布，面向前沿测试用户  

[查看完整 Release 页面](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0)

---

## 3. 社区热点 Issues

以下选取 10 个过去 24 小时内更新、代表性最强的 Issue：

| # | 标题 | 状态 | 优先级 | 核心内容 | 链接 |
|---|------|------|--------|----------|------|
| #164999 | Desktop: Tab 键应接受作曲家建议芯片 | OPEN | P3 | 桌面端作曲家显示建议芯片（如 "Adjust"、"Continue"）时，Tab 键应插入建议文本，而非将焦点移至模型选择器 | [链接](https://github.com/NousResearch/hermes-agent/issues/164999) |
| #175502 | Webapp 图像模型选择器留下陈旧 OpenAI 模型覆盖 | OPEN | P2 | Webapp 将 OpenAI 图像模型改为 "Auto" 后，图像生成工具仍使用旧模型 "Medium" | [链接](https://github.com/NousResearch/hermes-agent/issues/175502) |
| #175488 | Android 忽略声明的 reasoning_efforts 并显示不支持的等级 | OPEN | P2 | Android 端即使服务器声明 per-model 允许列表，仍显示完整推理等级阶梯 | [链接](https://github.com/NousResearch/hermes-agent/issues/175488) |
| #175485 | Compaction "Blocked calls" 将非零退出调用标记为失败 | OPEN | P2 | `grep` 等管道因无匹配退出码 1 被误判为失败，尽管上游命令已成功 | [链接](https://github.com/NousResearch/hermes-agent/issues/175485) |
| #175492 | 语音回复长度指导应可配置 | OPEN | P3 | `agent/voice_turn_route.py` 中语音模式指令硬编码，建议支持配置回复长度 | [链接](https://github.com/NousResearch/hermes-agent/issues/175492) |
| #175490 | 为消息添加页脚 | OPEN | P3 | 网关（Telegram 等）消息末尾增加模型/提供商标识页脚，提升透明度 | [链接](https://github.com/NousResearch/hermes-agent/issues/175490) |
| #175493 | Docker 仪表盘应监听 IPv4 和 IPv6 | OPEN | P3 | `0.0.0.0` 仅服务 IPv4，建议支持 `::` 或双栈监听 | [链接](https://github.com/NousResearch/hermes-agent/issues/175493) |
| #175494 | 语音确认语句应可配置或可禁用 | CLOSED | P3 | 桌面端语音确认语句（"One moment" 等）硬编码，用户希望可自定义或关闭 | [链接](https://github.com/NousResearch/hermes-agent/issues/175494) |
| #175489 | 不同机器间同步设置与 API 密钥/密钥 | CLOSED | P3 | 舰队级部署场景下，需加密同步设置、技能、API Key 等配置 | [链接](https://github.com/NousResearch/hermes-agent/issues/175489) |
| #175486 | 可配置媒体代理主机允许列表 + LAN 媒体根目录 | CLOSED | P2 | Desktop HTTPS 壳层阻止 `http://` LAN 图片（如 ComfyUI），需支持媒体代理允许列表 | [链接](https://github.com/NousResearch/hermes-agent/issues/175486) |

---

## 4. 重要 PR 进展

以下选取 10 个过去 24 小时内活跃的重要 PR：

| # | 标题 | 状态 | 核心修复/功能 | 链接 |
|---|------|------|--------------|------|
| #175504 | fix(desktop): Tab 完成已绘制的作曲家建议 | OPEN | 修复 Tab 键在桌面作曲中触发建议补全，对应 Issue #164999 | [链接](https://github.com/NousResearch/hermes-agent/pull/175504) |
| #175125 | fix(bot-mode): 允许 Desktop 聊天向队友发送消息 | OPEN | 普通 Desktop/Webapp 聊天中通过 `message_agent` 向队友发消息，不再限制在 "Bot Chat" | [链接](https://github.com/NousResearch/hermes-agent/pull/175125) |
| #175503 | fix(ssh-remote): 将远程标记门控发送至 stdin 而非 argv | OPEN | macOS SSH 远程连接修复，通过 stdin 传递标记而非内联 argv | [链接](https://github.com/NousResearch/hermes-agent/pull/175503) |
| #175406 | fix(windows): 延迟 LocalEnvironment Git Bash 初始化 | OPEN | Windows 启动优化，避免不必要的 Git Bash 启动（节省约 2.75s） | [链接](https://github.com/NousResearch/hermes-agent/pull/175406) |
| #174842 | feat(plugin-catalog): 添加 makersmcp | OPEN | 插件目录新增 MakersMCP 社区条目，九个面向创客的开源工具包 | [链接](https://github.com/NousResearch/hermes-agent/pull/174842) |
| #171914 | 聊天在设置回退后现在会在模型配额耗尽时使用回退 | OPEN | 修复早期创建的聊天在后续添加备份提供商后仍忽略回退的问题 | [链接](https://github.com/NousResearch/hermes-agent/pull/171914) |
| #168012 | fix(gateway): 将最后 SessionStore._lock 存储 I/O 移出锁 | CLOSED | 网关会话存储性能优化，生产环境 session_store 锁条目清零 | [链接](https://github.com/NousResearch/hermes-agent/pull/168012) |
| #162135 | fix(pricing): 从原生费率和 AWS 价格列表定价当前 Bedrock ID | OPEN | 修复 Bedrock 提供商模型定价记录为 `cost_status=unknown` 且 $0 的问题 | [链接](https://github.com/NousResearch/hermes-agent/pull/162135) |
| #175500 | 保留排队图像说明与原始图片配对 | OPEN | 网关批量提示时，为每个说明添加图像位置标注，保留原始目标回复 | [链接](https://github.com/NousResearch/hermes-agent/pull/175500) |
| #175497 | fix(desktop): 半写提交消息在关闭评审或切换聊天后仍保留 | OPEN | 桌面端评审面板中的提交消息现在按仓库独立保存，切换聊天后不丢失 | [链接](https://github.com/NousResearch/hermes-agent/pull/175497) |

---

## 5. 功能需求趋势

从近 24 小时的 Issues 与 PR 中，可提炼出社区最关注的五个功能方向：

1. **桌面端交互体验优化**  
   Tab 键补全建议、提交消息跨聊天保留、SSH 主机建议列表完善等，表明用户对桌面端日常操作流畅度要求极高。

2. **语音交互可配置化**  
   语音确认语句、语音回复长度指导相继提出需求，社区希望将硬编码的语音行为参数化，以适应不同使用场景。

3. **多机配置与密钥同步**  
   舰队级部署场景下，跨机器同步设置、API Key 与凭据的需求明显，暗示企业/团队用户群体在增长。

4. **多平台兼容性与网络支持**  
   Android 推理等级异常、Docker 仪表盘 IPv4/IPv6 双栈、Windows Git Bash 启动延迟等，显示社区正在推动 Hermes 在移动端、容器化及跨桌面系统上的统一表现。

5. **模型与提供商治理**  
   图像模型选择器状态同步、Bedrock 定价修复、模型回退机制、消息页脚标识等，反映用户对模型路由、成本可见性与透明度的关注度提升。

---

## 6. 开发者关注点

### 痛点与高频反馈

- **硬编码行为过多**：语音确认语句、语音回复长度、模型选择器状态等多处逻辑硬编码，缺乏配置入口，增加了自定义成本。
- **跨平台不一致**：Android 与 Desktop 在推理等级处理上不一致；Windows 启动存在不必要的 Shell 初始化开销；macOS SSH 标记传递方式需特殊处理。
- **错误分类误报**：Compaction 机制将非零退出（如 `grep` 无匹配）误判为失败，导致任务快照中的 "Blocked calls" 产生噪声。
- **LAN/本地媒体支持不足**：Desktop HTTPS 壳层阻止 `http://` 局域网图片，

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-24  
**来源**: github.com/openclaw/openclaw

---

## 1. 今日速览

OpenClaw 近期连续发布 v2026.12.19 与 v2026.12.21-beta.2 两个版本，重点修复升级回滚时聊天记录丢失及网关重启后消息保存问题。社区当前核心关注点集中在 **P1 级升级导致定时任务误切换至付费 OpenAI API Key**、**移动端长消息截断体验** 以及 **Android 网关重连稳定性** 三个方向，开发者正通过多个 PR 推进 MCP 追踪上报、Doctor 捕获保留策略及 iOS/WebUI 消息渲染优化。

---

## 2. 版本发布

### v2026.12.21-beta.2
- **升级回滚容错增强**：若失败升级在导入旧聊天后回滚，用户仍可在旧版本中读取这些聊天，并在重试升级时保留记录（关联 #230341，致谢 @daniel-lxs、@RomneyDa）。
- **自动更新清理**：`openclaw update cleanup` 行为得到完善。

### v2026.12.19
- **回滚保留聊天归档**：升级回滚时，OpenClaw 会保留重试导入所需的聊天文件，而非丢失数据库中缺失的归档（关联 #230341，致谢 @daniel-lxs、@RomneyDa、@obviyus）。
- **Gateway 重启后消息持久化**：网关重启后，新聊天消息可正常保存。

---

## 3. 社区热点 Issues（共 7 条更新）

以下为过去 24 小时内更新的全部 Issue，按重要性排序：

| # | 标题 | 优先级/标签 | 关键点 | 链接 |
|---|------|-------------|--------|------|
| #231605 | 升级可将定时任务从 ChatGPT 切换至付费 OpenAI API Key | P1, auth-provider, 🦞 diamond lobster | 从 2026.12.8 升级至 2026.12.9 后，现有定时任务可能自动切换至计费 API Key，无需用户操作即会产生费用，属安全/计费风险。 | [查看](https://github.com/openclaw/openclaw/issues/231605) |
| #231110 | Android 网关短暂重启后 Tailscale/Serve 条目长时间断线 | P2, Bug, 🦐 gold shrimp | 网关重启（10–60s 断网）后，Android 端保存的网关条目保持断线数小时，仅切换飞行模式等网络变化可恢复，影响移动端可用性。 | [查看](https://github.com/openclaw/openclaw/issues/231110) |
| #225869 | Mobile WebChat 长回复被截断 | P2, impact:message-loss, 🦪 silver shellfish | 移动端 WebChat 中长助手回复提前以 `...(truncated)...` 截断，尽管助手侧上下文完整，用户无法在移动端查看完整内容。 | [查看](https://github.com/openclaw/openclaw/issues/225869) |
| #225224 | iOS 长助手回复需点击 "Open Full Message" 才能查看完整 | P2, ux-friction, 🦞 diamond lobster | iOS 端长回复默认折叠，阅读结论需长按 → 打开完整消息 → 返回，体验与 Web 控制台不一致。 | [查看](https://github.com/openclaw/openclaw/issues/225224) |
| #231506 | Doctor PostgreSQL 恢复捕获需保留设置 | P2, Feature, 🦞 diamond lobster | `database.postgres.recoveryCaptures: "server"` 下，每次 Doctor 预迁移副本都会产生 `restore_<uuid>` Schema，缺乏保留策略导致数据库无限增长。 | [查看](https://github.com/openclaw/openclaw/issues/231506) |
| #231507 | 向 HTTP MCP 服务器发送追踪上下文 | P3, Feature, 🦞 diamond lobster | HTTP MCP 工具调用应携带 W3C `traceparent`，使 OpenTelemetry 链路追踪能覆盖模型调用与工具执行的完整链路。 | [查看](https://github.com/openclaw/openclaw/issues/231507) |
| #219131 | 允许 agents.update 通过 null 清除 emoji/头像 | P3, Feature, stale, 🦞 diamond lobster | 客户端可替换代理头像，但无法通过同一 API 移除自定义 emoji 或头像，团队退役品牌资产时受限。 | [查看](https://github.com/openclaw/openclaw/issues/219131) |

> **注**：过去 24 小时内仓库共更新 7 条 Issue，已全部列出。

---

## 4. 重要 PR 进展

选取 10 个与近期热点及核心功能强相关的 PR：

| # | 标题 | 类型/优先级 | 功能或修复说明 | 链接 |
|---|------|-------------|----------------|------|
| #231604 | block 回复超时时警告并释放投递监护权 | P1, message-loss | 修复 block 流式下单个块发送超时（>15s）导致后续块中断，且超时尝试保留投递监护权，抑制最终负载重试的问题。 | [查看](https://github.com/openclaw/openclaw/pull/231604) |
| #231576 | 限制 Doctor PostgreSQL 服务器恢复捕获数量 | P2, data-loss, XL | 对应 #231506，为 Doctor 的 PostgreSQL 恢复捕获添加保留设置，防止 `restore_<uuid>` Schema 无限增长。 | [查看](https://github.com/openclaw/openclaw/pull/231576) |
| #231575 | 向 HTTP MCP 服务器发送运行追踪上下文 | P3, 🦪 silver shellfish | 对应 #231507，在 HTTP MCP 请求中携带 W3C `traceparent`，完善 OpenTelemetry 链路追踪覆盖。 | [查看](https://github.com/openclaw/openclaw/pull/231575) |
| #231589 | 移除聊天命令审批中的备注 | P2, ux-friction | 撤回 #225450 引入的命令备注功能，拒绝命令时卡片不再携带可给 Agent 的新指令，用户可通过独立聊天消息下达指令。 | [查看](https://github.com/openclaw/openclaw/pull/231589) |
| #231552 | 非 TTY 粘贴令牌补救中保留 Agent 参数 | P2, 🦞 diamond lobster | 修复 `openclaw models auth paste-token --provider` 在非交互 Shell 下丢失用户传入的 `--agent` 参数。 | [查看](https://github.com/openclaw/openclaw/pull/231552) |
| #231128 | 等待空闲 Claude CLI 会话而非直接失败回合 | P2, 🚨 compatibility | 当 16 个 Claude CLI 会话均忙时，Gateway 不再直接返回主机限制错误，而是等待空闲会话，避免用户需手动重试。 | [查看](https://github.com/openclaw/openclaw/pull/231128) |
| #231537 | 允许 Codex 在其他线程大型工具结果完成后恢复聊天 | P2, 🚨 compatibility | 修复 Codex 在另一线程产生大型工具结果后，原聊天发起跟进提问时失败，提示用户开始更小对话的问题。 | [查看](https://github.com/openclaw/openclaw/pull/231537) |
| #231441 | iOS 折叠长消息在完整行结束 | P2, 🦐 gold shrimp | 修复 iOS 折叠长消息可能在单词中间截断（如 "foreca" 而非 "forecast"），改为按完整行截断。 | [查看](https://github.com/openclaw/openclaw/pull/231441) |
| #231596 | 防止工作区设置更改 Python 库路径 | P2, security | 过滤 `PYTHONPLATLIBDIR`，防止工作区加载器影响 Python 平台库查找路径，同时保留已保存的 Python 服务器设置。 | [查看](https://github.com/openclaw/openclaw/pull/231596) |
| #231607 | 保留插件阻止 Code Mode 技能读取时的原因 | P2, ux-friction | 修复 Code Mode 中插件通过 `before_tool_call` 返回 `block: true` 时，Agent 仅看到模糊提示而丢失具体 `blockReason` 的问题。 | [查看](https://github.com/openclaw/openclaw/pull/231607) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **移动端体验优化**：iOS 与 Android 均出现长消息渲染、网络重连稳定性问题，社区期望移动端聊天体验与 Web 控制台对齐（如自动展开长回复、网络恢复后自动重连）。
2. **可观测性与链路追踪**：多个 Issue/PR 围绕 OpenTelemetry `traceparent` 在 HTTP MCP 服务器中的传递，表明开发者希望在分布式 Agent 运行中获得端到端可观测性。
3. **数据库与资源生命周期管理**：Doctor PostgreSQL 恢复捕获的无限增长问题，反映社区对自动化数据库维护、Schema 清理及存储控制的需求日益增长。
4. **升级安全与计费防护**：P1 级的定时任务误切换计费 Key 问题，显示用户对升级过程中的配置迁移安全性极为敏感，期望升级不改变现有计费模型。
5. **Agent 生命周期与代码模式稳定性**：Codex 恢复聊天、插件阻止原因保留、定时任务 NO_REPLY 等，集中在 Agent 执行状态恢复与错误处理的鲁棒性上。

---

## 6. 开发者关注点

- **计费与安全回归**：升级过程不应自动更改现有定时任务的模型提供商或计费方式，P1 问题 #231605 需最高优先级修复并回溯影响范围。
- **移动端断线恢复**：Android 网关条目在短暂中断

:::
