---
title: "AI CLI 工具社区动态日报"
published: 2026-12-09
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-09

> 生成时间: 2026-12-09 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-09）

## 1. 生态全景

当前 AI CLI 工具生态正从“功能探索期”转向“企业级稳定期”。各主流工具普遍将跨平台稳定性（尤其是 Windows 客户端）、会话持久性与恢复能力、MCP/插件生态隔离作为核心攻坚方向；企业管理员对策略锁定、身份认证（如 Google/Vertex AI 集成）的需求已成为标配功能。与此同时，Rust 原生客户端与多提供商协议适配成为技术路线上的共同演进方向，但会话状态丢失、资源泄漏、安全审计误报等基础缺陷仍是制约生产环境采用的关键瓶颈。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日精选 Issues | 今日 PR 数 | Release 情况 | 备注 |
|------|------|----------------|-----------|--------------|------|
| Claude Code | anthropics/claude-code | 10 条（热点精选） | 3 条 | v2.1.340（企业管理与身份认证增强） | PR 活动集中于插件基础设施修复，无核心 CLI 大型合并 |
| OpenAI Codex | openai/codex | 10 条（热点精选） | 10 条（已合并） | 8 个 Rust 端 Alpha 版本（0.176.0-alpha.40~44、0.175.0-alpha.28.1） | 高频 Alpha 迭代，核心 Rust 执行层正在快速修复回归问题 |
| Gemini CLI | google-gemini/gemini-cli | 10 条（热点精选） | 30 条（新增/更新，精选 10 条） | v0.74.0-preview.0、v0.73.0 系列夜间构建 | 版本发布节奏稳定，Docker 多阶段构建与 Web 搜索超时重试为重点 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 过去 24 小时无活动 |
| OpenCode | anomalyco/opencode | 10 条（热点精选） | 10 条（代表性） | v2.4.6；opencode-native 三个预览版（preview.1~3） | 原生 Rust 终端客户端进入加速期，Gemini 原生 API 多模态支持新增 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 过去 24 小时无活动 |
| Hermes | NousResearch/hermes-agent | 10 条（热点精选） | 10 条（精选） | v1.0.0「The Olympus Release」（稳定版，waived test 发布） | 正式进入 1.0 稳定期，但多平台适配与多模态输入缺陷集中暴露 |
| OpenClaw | openclaw/openclaw | 20 条（新增/更新，精选 10 条） | 50 条（精选 10 条） | v2026.12.6-beta.3、v2026.12.5、v2026.12.6-beta.2 | Issue 与 PR 数量最多，网关认证、macOS 客户端、数据库 Schema 迁移为高优先级 |

> 注：因各仓库未公开当日总 Issues/PR 数，上表以社区日报精选/统计的活跃条目为准，反映相对活跃度而非绝对总量。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|-------------|
| **跨平台稳定性（Windows 优先）** | Claude Code、OpenAI Codex、Gemini CLI、OpenCode | Windows UI 卡顿、启动延迟、CLI 权限拒绝、MCP 工具调用失败、原生控制与桌面端体验不一致 |
| **会话持久性与恢复能力** | Claude Code、OpenCode、OpenClaw | 远程控制会话断连后无法重连、云端会话 auto-compact 抖动导致不可用、CLI 退出后未发送草稿丢失、网关证书续期后连接中断 |
| **MCP 与多工作区隔离** | Claude Code、Gemini CLI、OpenCode | worktree 级 `.mcp.json` 被忽略、MCP 服务器配置未正确保留/展开、本地 MCP 进程会话结束后未终止导致孤儿进程累积 |
| **插件/扩展生态成熟度** | Claude Code、OpenCode、Gemini CLI | 插件路径引号问题、缺失 plugin.json 清单、插件加载并发上限、TUI 插件 API 扩展需求 |
| **安全审计与身份认证** | Claude Code、OpenClaw、Hermes | 企业级 `lockedEffortLevel` 策略锁定、Google/Vertex AI 登录、安全审计误报（合法审计任务被误杀）、Token 缺失导致网关启动失败 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 企业管理、Hooks 自动化、MCP 工作区隔离 | 企业级开发团队、Anthropic 生态用户 | TypeScript/Node.js 桌面端 + 云端会话，强调管理员策略控制与身份联邦 |
| **OpenAI Codex** | 跨平台客户端稳定性、Computer Use、沙箱执行、Responses API | OpenAI 生态开发者、桌面端自动化场景 | Rust 核心（exec-server）高频 Alpha 迭代，侧重底层传输层与沙箱权限 |
| **Gemini CLI** | 子代理（Subagent）可靠性、MCP 配置管理、浏览器代理韧性、AST 感知代码读取 | Google 生态开发者、复杂代理编排场景 | Node.js 核心，Docker 多阶段构建，侧重代理状态可见性与代码理解精度 |
| **OpenCode** | TUI 插件生态、多提供商协议（Responses API、Gemini Live）、Git 集成 | 终端 IDE 爱好者、多模型提供商切换用户 | TypeScript 核心 + Rust 原生终端客户端（opencode-native），侧重 TUI 可扩展性与 REPL 状态管理 |
| **Hermes** | 多模态输入（图片 MIME 类型）、Matrix/插件跨平台、Web 仪表盘、Kanban 自动化 | NousResearch 生态用户、自定义端点部署者 | Python 核心，v1.0.0 稳定版发布，侧重桌面端体验与自定义 Provider 适配 |
| **OpenClaw** | 网关认证启动、数据库 Schema 迁移、会话恢复、安全审计 | 自托管/企业内部部署场景、对数据主权有要求的团队 | 网关 + 客户端架构，侧重认证链路稳定性与证书续期机制 |
| **DeepSeek Reasonix / Deepseek Harness** | — | — | 过去 24 小时无社区活动，处于低活跃或维护状态 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenClaw（20 条 Issue / 50 条 PR）、Gemini CLI（30 条 PR 更新）、OpenAI Codex（8 个 Alpha 版本发布）。这三个工具的社区反馈密度最高，缺陷发现与修复循环最快。
- **快速迭代阶段**：OpenAI Codex（Rust 端高频 Alpha，核心执行层尚未稳定）、OpenCode（opencode-native 预览版连续发布，原生客户端尚未正式稳定）、Gemini CLI（preview/nightly 版本并行，核心子代理仍为 P1 缺陷）。
- **稳定发布阶段**：Claude Code（v2.1.340 企业版发布，但 Windows 性能回归问题长期未修复）、Hermes（v1.0.0 正式稳定版，但多平台适配缺陷集中暴露，适合谨慎升级）。
- **低活跃/停滞**：DeepSeek Reasonix、Deepseek Harness（过去 24 小时无任何 Issue/PR/Release 活动，建议关注其是否进入维护期）。

## 6. 值得关注的趋势信号

1. **会话状态持久化成为核心竞争力**  
   Claude Code 的远程控制断连、OpenCode 的 Responses API 会话卡死、OpenClaw 的网关证书续期中断，均指向同一行业痛点：AI CLI 工具的会话恢复能力远未达到生产级标准。开发者在选型时应重点评估目标工具的断线重连、状态检点与未发送输入恢复机制。

2. **MCP 配置隔离与生命周期管理是插件生态的下一战场**  
   Claude Code、Gemini CLI、OpenCode 均出现 MCP 服务器在 worktree/缓存位置下配置失效或进程泄漏的问题。这表明 MCP 生态正从“能连接”转向“可治理”，企业用户应关注工具对多工作区 MCP 配置隔离、孤儿进程清理及环境变量泄露防护的支持程度。

3. **原生客户端（Rust）迭代加速，跨平台一致性仍是短板**  
   OpenAI Codex 的 Rust 端 Alpha 版本高频发布、OpenCode 推出 opencode-native Rust 终端客户端，显示行业正在向原生客户端迁移以提升性能与沙箱能力。但 Windows 平台的启动延迟、权限拒绝、MCP 工具失败等问题频发，提示原生迁移初期跨平台体验不均，开发者不应过早将生产工作流完全迁移至预览版原生客户端。

4. **企业级管理功能从“锦上添花”变为“刚需”**  
   Claude Code 引入 `lockedEffortLevel` 与 Google/Vertex AI 登录，反映企业客户对推理策略锁定、统一身份认证的需求已进入主流。对技术决策者而言，具备企业管理员控制能力的工具在合规与成本管控方面具有更高采用优先级。

5. **多模态输入的供应商适配不一致**  
   Hermes 出现图片 MIME 类型误判导致 Anthropic/Bedrock 400 错误，OpenCode 出现 Claude 工具描述截断，说明不同模型提供商对多模态内容和工具定义的解析差异显著。开发者在构建跨提供商 Agent

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-09）

## 1. 热门 Skills 排行

以下按社区讨论活跃度与 PR 更新频率筛选的 8 个代表性 Skills，均处于 **OPEN（待合并）** 状态，反映了当前贡献者最集中的精力方向：

| 排名 | PR | 功能简介 | 社区讨论热点 | 当前状态 |
|------|-----|---------|-------------|---------|
| 1 | [#1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills](https://github.com/anthropics/skills/pull/1245) | `notion-spec-to-implementation` 将产品/技术规格拆解为可执行的 Notion 任务与验收标准；`quantitative-resume-auditor` 用于简历定量审计。 | 企业知识管理与 AI 辅助求职两个垂直场景的需求强烈，讨论集中在技能粒度与 Notion API 集成稳定性。 | OPEN（2026-06-02 创建，2026-10-15 更新） |
| 2 | [#1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers](https://github.com/anthropics/skills/pull/1742) | 修复 `mcp-builder` 在 MCP 2.0+ 中 `streamable_http_client` 的导入路径变更及自定义 HTTP 头配置问题。 | MCP 协议版本迭代导致现有技能失效，社区关注向后兼容性与自定义认证头支持。 | OPEN（2026-09-08 创建，2026-10-08 更新） |
| 3 | [#1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures](https://github.com/anthropics/skills/pull/1298) | 修复 `skill-creator` 触发器评估的误报/漏报，解决 Windows 下 `select()` 管道失效及运行时失败被误判为非触发的问题。 | 技能创建工具链本身的可靠性成为瓶颈，跨平台（尤其是 Windows）支持是社区痛点。 | OPEN（2026-06-10 创建，2026-09-16 更新） |
| 4 | [#1771 feat(skills): add proofcore-contract-auditor for smart contract notarization](https://github.com/anthropics/skills/pull/1771) | `proofcore-contract-auditor` 对 Solidity/Rust 智能合约进行静态分析，并通过 ProofCore 零存储 Merkle 协议将审计证明锚定至 TON 区块链。 | Web3 安全审计与链上存证是新兴热点，社区关注去中心化审计证明的可信度。 | OPEN（2026-09-15 创建，2026-09-16 更新） |
| 5 | [#1703 Add md2video-audio skill](https://github.com/anthropics/github.com/anthropics/skills/pull/1703) | `md2video-audio` 将 Markdown 文档通过 Marp 转换为带真人感 AI 语音的 MP4 视频，零成本生成演示内容。 | 内容多模态转换（文档→视频）需求上升，社区讨论语音合成质量与 Marp 渲染稳定性。 | OPEN（2026-09-01 创建，2026-09-15 更新） |
| 6 | [#525 Add pyxel skill for retro game development](https://github.com/anthropics/skills/pull/525) | `pyxel` 技能指导使用 Python Pyxel 库进行复古游戏开发、头less 输入驱动运行、帧检测与状态验证。 | 游戏开发垂直领域技能有稳定社区，但 PR 长期未合并，可能因维护者精力有限。 | OPEN（2026-03-05 创建，2026-11-01 更新） |
| 7 | [#514 Add document-typography skill](https://github.com/anthropics/skills/pull/514) | `document-typography` 针对 AI 生成文档进行排版质量控制，修复孤行词、孤段及编号错位等问题。 | AI 生成文档的“最后一公里”排版质量受到关注，社区认为这类技能对企业文档工作流价值高。 | OPEN（2026-03-04 创建，2026-03-13 更新） |
| 8 | [#1980 webapp-testing: avoid shell=True in with_server.py](https://github.com/anthropics/skills/pull/1980) | 移除 `webapp-testing` 中 `subprocess.Popen(shell=True)` 的命令注入风险（CWE-78），改用安全的参数传递方式。 | 技能脚本的安全加固成为共识，尤其是涉及 shell 调用的 Web 测试技能。 | OPEN（2026-10-06 创建，2026-11-01 更新） |

> **注意**：所有列出的 PR 均为 OPEN 状态，尚未合并至主分支。部分 PR（如 #525、#514）已悬置数月，可能需要社区催更或维护者审核。

---

## 2. 社区需求趋势

从 Issues 中提炼出四个最显著的新 Skill 方向与改进诉求：

### 2.1 工作流自动化与企业协作
- **组织内技能共享**：Issue [#228](https://github.com/anthropics/skills/issues/228) 呼吁在 Claude.ai 内实现 org-wide 技能共享，避免手动通过 Slack/Teams 传递 `.skill` 文件。
- **规格到实现的自动化**：Issue [#1245] 对应的 PR 体现了将 Notion 规格自动转为代码任务的强烈需求，指向“产品文档 → 可执行计划”的端到端自动化。

### 2.2 代码审查与安全治理
- **智能合约审计**：Issue [#412](https://github.com/anthropics/skills/issues/412) 提出 `agent-governance` 技能，聚焦 AI 代理系统的策略执行、威胁检测与审计追踪；PR [#1771] 则将此延伸至 Web3 合约静态分析与链上存证。
- **文档与资产安全**：Issue [#1734]（孤立的 docx 注释检测）与 [#1792]（docx 修订痕迹验证）显示社区对企业文档安全与合规审查的关注。

### 2.3 测试生成与质量门禁
- **触发器评估可靠性**：Issue [#556]、`#1352` 与 PR [#1298] 均指向 `run_eval.py` 触发率异常（0% 触发、并行 worker UUID 交叉匹配导致假阴性），社区急需可信的技能触发与评估基础设施。
- **推理质量门禁**：Issue [#1385] 提出“预任务校准 → 对抗审查 → 交付验证”的三级推理质量管道，反映对 AI 输出可信度的更高要求。

### 2.4 文档处理与多模态内容
- **Office 文档全栈支持**：PR [#1792]（docx）、[#2019]（xlsx 外部链接）、[#1975]（pptx 缩略图）集中在 Word/Excel/PowerPoint 的程序化处理，是文档技能的主战场。
- **文档转视频/音频**：PR [#1703]（md2video-audio）与 [#514]（排版质量控制）显示社区希望 Claude Code 不仅生成文本，还能直接输出可发布的多媒体资产。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且对齐上述社区需求，有望在近期落地：

1. **[#1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills](https://github.com/anthropics/skills/pull/1245)**  
   更新至 2026-10-15，覆盖企业知识管理与求职两个高频场景，技能定位清晰，合并后可直接丰富官方技能库的企业工作流能力。

2. **[#1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers](https://github.com/anthropics/skills/pull/1742)**  
   MCP 2.0 协议变更已导致现有技能失效，此修复具有紧迫性，合并可防止更多社区技能因协议不兼容而不可用。

3. **[#1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures](https://github.com/anthropics/skills/pull/1298)**  
   触发器评估是技能创建与验证的核心环节，修复 Windows 兼容性与运行时误判可显著提升社区自建技能的质量，属于基础设施级改进。

4. **[#1771 feat(skills): add proofcore-contract-auditor for smart contract notarization](https://github.com/anthropics/skills/pull/1771)**  
   Web3 合约审计与链上存证是差异化赛道，若合并将使官方技能库在区块链安全领域占据先机，社区关注度高。

5. **[#1703 Add md2video-audio skill](https://github.com/anthropics/skills/pull/1703)**  
   文档到视频的零成本转换契合多模态内容趋势，合并后可扩展 Claude Code 在内容创作与演示制作场景的边界。

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可共享、可跨平台运行的企业级工作流技能，并以 MCP 兼容性修复、触发器评估可靠性及 Office/文档安全处理为基础设施优先方向。**

---

# Claude Code 社区动态日报 (2026-12-09)

## 今日速览

Claude Code 昨日发布 v2.1.340，面向企业管理员引入了 `lockedEffortLevel` 锁定机制及 Google 登录（Vertex AI 组织专用）。社区活跃度持续高位，Windows 平台性能回归与远程控制会话断连问题成为今日最高优先级的 Bug；Hooks 机制、MCP 工作区隔离及无障碍支持等领域的功能需求与缺陷报告集中爆发。

---

## 版本发布

### v2.1.340

**企业管理与身份认证增强：**
- 新增 `lockedEffortLevel` 托管设置，允许组织管理员锁定全组织的推理 effort level，防止成员随意变更。
- `/login` 流程新增 Google 登录入口，面向使用 Vertex AI 且通过 Anthropic Enterprise Admin Console 管理的组织，可替代原有的 gcloud 凭据认证方式。

> 发布详情：https://github.com/anthropics/claude-code/releases/tag/v2.1.340

---

## 社区热点 Issues（精选 10 条）

以下按社区关注度、严重程度及是否可复现排序：

| # | 标题 | 状态 | 核心影响 | 链接 |
|---|------|------|----------|------|
| #26302 | Claude Desktop 1.1.3189 Windows 严重 UI 卡顿与鼠标抖动（性能回归） | OPEN | 63 条评论 / 50 👍，2 月以来持续未修复，影响 Windows 桌面端核心体验 | https://github.com/anthropics/claude-code/issues/26302 |
| #111672 | 【CRITICAL】远程控制会话在 PC 重启/崩溃后永久断开，`remote-control --session-id` 无法重新附加 | OPEN | 远程开发场景致命缺陷，会话中断后无法恢复，影响移动端/跨设备工作流 | https://github.com/anthropics/claude-code/issues/111672 |
| #109300 | Auto mode 中 PreToolUse hook 返回 `updatedInput` 后拒绝工具调用，并使整批调用失效 | OPEN | Hooks 区域回归 Bug，有复现步骤，直接影响自动化工作流稳定性 | https://github.com/anthropics/claude-code/issues/109300 |
| #105086 | Cloud sessions 出现 auto-compact 抖动循环，每次压缩后 3–4 次工具调用即再次触发，会话不可用 | OPEN | 云端会话核心缺陷，导致 TypeScript 代码库等大型项目会话频繁中断 | https://github.com/anthropics/claude-code/issues/105086 |
| #115614 | Chrome 中 Claude 提示 "Browser extension is not connected"（0 浏览器），VS Code 扩展降级无效 | OPEN | 今日新增（12-08），VS Code 扩展 2.1.339 自动更新后出现，影响浏览器集成功能 | https://github.com/anthropics/claude-code/issues/115614 |
| #94353 | Windows 桌面 Code 标签页斜杠命令菜单对 NVDA 屏幕阅读器静默 | OPEN | 无障碍（a11y）缺陷，影响视障开发者的可访问性 | https://github.com/anthropics/claude-code/issues/94353 |
| #111761 | 桌面创建的 worktrees 中，MCP 服务器在主检出运行，worktree 级 `.mcp.json` 被忽略 | OPEN | MCP 插件生态与多工作区隔离问题，有复现步骤 | https://github.com/anthropics/claude-code/issues/111761 |
| #92847 | Windows 原生安装启动时三次嵌入式 ripgrep 调用各重新启动 claude.exe，导致 ~4.5s 启动延迟 | OPEN | 性能回归，`USE_BUILTIN_RIPGREP=0` 可缓解一半，影响 agent-view 会话打开速度 | https://github.com/anthropics/claude-code/issues/92847 |
| #83573 | Linux 桌面端持续持有 "Capturing" 空闲抑制器，导致屏幕永不自动休眠 | OPEN | Linux 桌面端电源管理 Bug，长期未修复 | https://github.com/anthropics/claude-code/issues/83573 |
| #107169 | CLI 退出后未发送的输入草 Draft 丢失，`--resume` 无法恢复 | OPEN | 开发者工作流体验问题，macOS/ Ghostty 终端普遍遇到 | https://github.com/anthropics/claude-code/issues/107169 |

---

## 重要 PR 进展（共 3 条）

过去 24 小时内仓库仅有 3 条 PR 更新，均与插件系统相关：

### 1. #95698 fix(plugins): 通过带引号的路径在 bash 中运行 ralph-wiggum 和 output-style .sh hooks
- **状态**：OPEN
- **作者**：@claude[bot]
- **内容**：修复三个内置插件将 hook 注册为未加引号的裸脚本路径的问题，改为通过 `bash` 显式执行并加引号，解决路径含空格或特殊字符时的执行失败。关联 #95673 及 #78490。
- **链接**：https://github.com/anthropics/claude-code/pull/95698

### 2. #25879 Add persistent-identity plugin: 为 Claude Code 实例命名和记忆
- **状态**：CLOSED
- **作者**：@hrishikeshs
- **内容**：贡献持久身份插件，为并行运行的多个 Claude Code 实例（如 Emacs Magnus 包编排的 agent）提供持久名称与记忆文件，支持实例"复活"后恢复上下文。
- **链接**：https://github.com/anthropics/claude-code/pull/25879

### 3. #65286 fix(plugins): 为 plugin-dev 添加缺失的 plugin.json 清单
- **状态**：CLOSED
- **作者**：@tianming-1996
- **内容**：为 `plugin-dev` 插件补充 `.claude-plugin/plugin.json` 清单，修复通过常规插件机制发现与安装该插件的问题。
- **链接**：https://github.com/anthropics/claude-code/pull/65286

> **注**：今日 PR 活动集中在插件基础设施修复，未出现核心 CLI 或桌面端的大型功能合并。

---

## 功能需求趋势

从近 24 小时更新的 Issues 中提炼出以下社区关注方向：

1. **跨平台性能与稳定性（Windows 优先）**
   - UI 卡顿、启动 ripgrep 重复调用、远程控制会话断连等 Windows 平台回归问题占据热度榜首，社区强烈要求回归测试与性能回归修复。

2. **Hooks 与自动化工作流可靠性**
   - `PreToolUse` hook 返回 `updatedInput` 导致整批工具调用失效，表明开发者正在大规模使用 Hooks 构建自动化流水线，对 Hook 语义与边界情况的容错要求更高。

3. **MCP 与多工作区（Worktree）隔离**
   - 桌面端创建的 worktree 中 `.mcp.json` 被忽略，反映用户希望在单仓库多工作区场景下获得独立的 MCP 服务器配置。

4. **无障碍与国际化**
   - NVDA 屏幕阅读器支持、捷克语本地化等请求表明非英语及视障开发者群体的可见性在提升。

5. **云端会话与本地会话体验统一**
   - Cloud sessions 的 compact 抖动循环、SSH 会话浏览器 pane 工具缺失，显示用户期望云端与本地、本地与远程 SSH 之间功能对等。

---

## 开发者关注点（痛点与高频需求）

### 高频痛点
- **会话状态丢失与不可恢复**：远程控制会话断连后无法重连、CLI 未发送草稿退出后丢失、云端会话 compact 后不可用，均指向"会话持久性与恢复能力"薄弱。
- **平台差异化体验**：Windows 启动慢、Linux 屏幕不休眠、macOS SSH 浏览器工具缺失，跨平台一致性仍是短板。
- **安全防护误报**：Opus 5.5/5.1 的 cyber 安全防护频繁误杀合法的安全审计、游戏反作弊等任务，导致模型被迫切换或会话中断。

### 高频需求
- **管理员控制能力**：`lockedEffortLevel` 的加入说明企业客户对策略锁定、统一身份认证（Google/Vertex AI）的需求强烈。
- **插件生态成熟度**：插件路径引号、缺失 manifest、持久身份插件等 PR 显示社区正在积极扩展插件系统，但基础设施仍需打磨。
- **CLI 交互体验**：保留未发送输入草稿、可配置终端标题、自定义 diff 语法高亮调色板等 TUI/CLI 细节需求持续出现。

---

**数据来源**：https://github.com/anthropics/claude-code（Releases / Issues / Pull Requests，截至 2026-12-08 更新）

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-09  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去24小时，OpenAI Codex 仓库发布了多个 Rust 端 Alpha 版本（0.176.0-alpha.40 至 .44 及 0.175.0-alpha.28.1），显示团队正处于高频迭代阶段。社区侧重于 Windows 平台稳定性（Computer Use、MCP 工具、CLI 启动）、模型任务中断（GPT-6.2 SOL/Astra）以及云工作区状态同步等问题；PR 方面，20 余个已合并的改进集中在 TUI 线程管理、Windows 沙箱权限、插件加载及审批流程默认行为等底层稳定性提升上。

---

## 2. 版本发布

过去24小时内发布了以下 Rust 端 Alpha 版本，均为预发布迭代，未附详细变更日志：

| 版本 | 标签 | 发布时间 |
|------|------|----------|
| rust-v0.176.0-alpha.44 | `0.176.0-alpha.44` | 2026-12-08 |
| rust-v0.176.0-alpha.43 | `0.176.0-alpha.43` | 2026-12-08 |
| rust-v0.176.0-alpha.42 | `0.176.0-alpha.42` | 2026-12-08 |
| rust-v0.176.0-alpha.41 | `0.176.0-alpha.41` | 2026-12-08 |
| rust-v0.176.0-alpha.40 | `0.176.0-alpha.40` | 2026-12-08 |
| rust-v0.176.0-alpha.39 | `0.176.0-alpha.39` | 2026-12-08 |
| rust-v0.176.0-alpha.38 | `0.176.0-alpha.38` | 2026-12-08 |
| rust-v0.175.0-alpha.28.1 | `0.175.0-alpha.28.1` | 2026-12-08 |

> **分析**: 短期内集中发布多个 0.176.0-alpha 版本，说明 Rust 核心（Codex CLI / exec-server）正在快速修复回归问题，建议关注后续稳定版发布节奏。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心指标 | 关注理由 |
|---|------|----------|----------|
| [#57101](https://github.com/openai/codex/issues/57101) | Windows Computer Use: 截图后捕获访问权限及金色/黄色显示边框未关闭 | 94 评论 · 16 👍 | 评论数远超其他 Issue，涉及 Windows 端 Computer Use 插件的资源泄露与 UI 残留，直接影响桌面端可用性，社区讨论活跃。 |
| [#36650](https://github.com/openai/codex/issues/36650) | Codex Desktop: 为侧边对话添加“提升为聊天”按钮 | 4 评论 · 20 👍 | 高赞功能需求。用户希望将侧边对话中的重要工作（架构、调研、调试）提升为独立聊天，反映会话管理体验亟待优化。 |
| [#63434](https://github.com/openai/codex/issues/63434) | GPT-6.2 SOL 反复在任务未完成前停止 | 12 评论 · 11 👍 | 模型行为类问题，用户反馈在剩余可执行工作的情况下模型提前中断，影响自动化任务可靠性。 |
| [#65302](https://github.com/openai/codex/issues/65302) | Dots 定时工作：云工作区状态不一致，吞吐量下降 | 12 评论 | 涉及云工作区检点与恢复状态不同步，可能导致长时间运行的工作流输出质量下降，对企业/定时任务用户影响大。 |
| [#56421](https://github.com/openai/codex/issues/56421) | Windows: 应用控制在 MCP 下失败 (-32000)，原生控制正常 | 10 评论 | Windows 平台 MCP 工具调用稳定性问题，原生 Codex 对话正常但 Work 会话下失败，指向跨平台工具集成缺陷。 |
| [#46792](https://github.com/openai/codex/issues/46792) | Windows 桌面版：新建聊天时“实时语音”按钮缺失 | 9 评论 · 11 👍 | Windows 客户端在 ChatGPT Projects 下缺少语音入口，影响多模态交互体验，社区关注度较高。 |
| [#63138](https://github.com/openai/codex/issues/63138) | GPT-6.2 Astra 使用配额自 11 月 22 日起异常快速消耗 | 7 评论 · 2 👍 | 配额/计费类问题，用户在可比工作负载下观测到约 5 倍消耗速度，可能涉及计量或模型路由异常。 |
| [#66044](https://github.com/openai/codex/issues/66044) | iOS: Codex 聊天出现在常规 ChatGPT 历史记录中 | 5 评论 · 3 👍 | 跨平台会话隔离问题，iOS 端 Codex 对话与主 App 历史混淆，影响远程办公场景下的对话管理。 |
| [#51283](https://github.com/openai/codex/issues/51283) | Windows: Codex CLI 0.160.1 启动失败，提示“拒绝访问” | 5 评论 · 4 👍 | CLI 在 Windows 上的权限/启动问题，os error 5 直接阻断开发者使用，属高优先级客户端缺陷。 |
| [#66322](https://github.com/openai/codex/issues/66322) | 所有模型均显示满载，服务端指引等待 300–373 秒 | 2 评论 | 服务容量瓶颈，Pro 订阅用户也遇到长时间排队，反映近期模型服务端压力或配额分配问题。 |

---

## 4. 重要 PR 进展（精选 10 条）

以下 PR 均于 2026-12-08 创建并合并（CLOSED），主要由 `copyberry[bot]` 提交，侧重于稳定性、权限管理与底层基础设施：

| # | 标题 | 功能/修复说明 |
|---|------|---------------|
| [#66480](https://github.com/openai/codex/pull/66480) | 默认启用人工审批 | 将审批请求默认路由至用户，包括具有工作区写入权限的 OpenAI 会话；自动审批仅通过显式 `approvals_reviewer` 设置或托管要求启用，增强安全默认值。 |
| [#66489](https://github.com/openai/codex/pull/66489) | 重构 TUI 线程切换并修复流式计划合并 | 修复流式计划片段在警告间未合并的问题，防止中断计划吸收早期片段，提升 TUI 多线程体验。 |
| [#66496](https://github.com/openai/codex/pull/66496) | 允许直接 Noise 客户端恢复仍附加的 exec-server 会话 | 解决重连时 exec-server 拒绝恢复已附加会话的问题，改进客户端断线重连可靠性。 |
| [#66492](https://github.com/openai/codex/pull/66492) | 批量 Windows 读取拒绝 glob 匹配 | 优化 Windows 读取检查性能，一次性准备候选路径并编译不区分大小写的拒绝 glob，减少重复路径归一化。 |
| [#66488](https://github.com/openai/codex/pull/66488) | 支持通过文件描述符固定 Linux 沙箱助手 | 防止 Bubblewrap 内部 seccomp 助手路径在沙箱启动后被替换，提升 Linux 沙箱启动安全性。 |
| [#66491](https://github.com/openai/codex/pull/66491) | 选择 Windows Shell 时遵循 `CODEX_POWERSHELL_PATH` | 优先使用配置的绝对路径 PowerShell 可执行文件，修复默认发现机制可能遗漏捆绑可执行文件的问题。 |
| [#66483](https://github.com/openai/codex/pull/66483) | 移除插件加载并发上限 | 使用 `FuturesOrdered` 替代 8 个插件的缓冲限制，允许所有插件并发加载，缩短启动等待时间。 |
| [#66482](https://github.com/openai/codex/pull/66482) | 为插件存档验证遥测添加目录范围 | 在远程包验证中携带目录范围（市场/工作区/用户插件），便于区分不同来源插件的验证结果。 |
| [#66499](https://github.com/openai/codex/pull/66499) | 重试瞬时 Apple 公证读取 | 对公证状态轮询和开发者日志元数据查询增加最多 3 次重试与退避，避免临时 API 失败中断发布。 |
| [#66505](https://github.com/openai/codex/pull/66505) | 为 Code Mode 捕获转折点关键路径时序 | 将内置 `exec` 和 `wait` 调用作为单个工具阶段计时，完善 Code Mode 的性能分析数据。 |

---

## 5. 功能需求趋势

从 Issues 中提炼出的社区关注方向：

1. **跨平台客户端稳定性（Windows 优先）**  
   大量 Issue 集中在 Windows 桌面端：Computer Use 资源残留（#57101）、MCP 工具调用失败（#56421）、语音按钮缺失（#46792）、CLI 启动权限错误（#51283）、Spaces 视图异常（#66506）。Windows 是当前社区反馈最集中的平台。

2. **会话与工作区管理体验**  
   用户希望更好地组织 Codex 对话，如“侧边对话提升为独立聊天”（#36650）、iOS 与主 App 历史隔离（#66044）、远程多机项目分组同

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-09)

## 今日速览

Gemini CLI 今日发布了 v0.74.0-preview.0 预览版及 v0.73.0 系列夜间构建，重点修复了 Web 搜索超时重试问题并优化了 Docker 多阶段构建。社区围绕 Subagent 稳定性、MCP 配置管理及浏览器代理韧性展开广泛讨论，P1 级别的子代理挂起与状态误报问题成为今日最高优先级关注点。

## 版本发布

### v0.74.0-preview.0
- **fix(core)**: 为 Web 搜索增加时间限制，并在中止时停止重试，避免无效请求拖慢响应。  
  [PR #30415](https://github.com/google-gemini/gemini-cli/pull/30415)
- **refactor(docker)**: 将打包的 CLI 迁移至干净的多阶段 Node 22 运行时，优化镜像体积与构建流程。  
  [PR #30415](https://github.com/google-gemini/gemini-cli/pull/30415)

### v0.73.0 / v0.73.0-nightly.20261208.g1de1add13
- 自动化版本号 bump 与 Changelog 生成，为后续夜间发布做准备。  
  [PR #30426](https://github.com/google-gemini/gemini-cli/pull/30426) | [PR #30428](https://github.com/google-gemini/gemini-cli/pull/30428)
- **chore(gcp)**: 为被替换的沙箱镜像添加 `update-available` 生命周期标签，便于运维追踪镜像状态。  
  [PR #30629](https://github.com/google-gemini/gemini-cli/pull/30629)

## 社区热点 Issues

以下选取过去24小时内更新活跃、优先级较高或社区讨论度显著的 10 个 Issue：

| # | 标题 | 优先级 | 评论/👍 | 关注理由 | 链接 |
|---|------|--------|---------|----------|------|
| #22323 | Subagent recovery after MAX_TURNS 报告为 GOAL 成功，掩盖中断 | P1 | 14 / 2 | 子代理在达到最大轮次后仍错误上报成功，导致用户无法感知任务实际失败，严重影响代理可靠性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent 挂起 | P1 | 8 / 8 | 通用代理在处理简单操作（如创建文件夹）时无限期挂起，用户需手动取消，是当前核心稳定性痛点。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | 通过零依赖 OS 沙箱与后执行意图路由利用模型 Bash 亲和力 | P2 | 9 / 1 | 提议增强模型对原生 POSIX 工具的调用能力，属于大型增强功能，关注度高。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | 评估 AST 感知文件读取、搜索与映射的影响 | P2 | 7 / 1 | 探索基于 AST 的代码精准读取与导航，有望大幅减少 Token 浪费与读取偏差。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini 使用技能与子代理的频率不足 | P2 | 7 / 0 | 用户反馈模型不会主动调用自定义技能和子代理，需显式指令才能触发，影响自动化体验。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22232 | 增强 browser_agent 弹性：自动会话接管与锁恢复 | P3 | 6 / 0 | 浏览器代理在遇到锁定配置文件时采用 fail-fast 策略，缺乏自动恢复机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22267 | Browser Agent 忽略 settings.json 覆盖（如 maxTurns） | P2 | 5 / 0 | 全局/项目级配置被浏览器代理忽略，导致自定义参数失效，属于配置一致性 Bug。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #20079 | ~/.gemini/agents/filename.md 若为符号链接则不被识别为代理 | P2 | 5 / 0 | 符号链接代理无法被加载，限制了用户通过 dotfiles 管理代理的灵活性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/20079) |
| #23571 | 模型频繁在随机位置创建 tmp 脚本 | P2 | 4 / 0 | 模型生成的临时脚本分散在多个目录，增加工作区清理与提交难度。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22672 | 代理应阻止/劝阻破坏性行为 | P2 | 4 / 1 | 涉及 `git reset --force` 等高风险操作，社区呼吁增加安全确认与替代方案提示。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |

## 重要 PR 进展

今日新增/更新的 30 个 PR 中，以下 10 个对核心功能与稳定性影响最为直接：

| # | 标题 | 大小 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #30691 | fix(core): 保留覆盖下的 agent mcp_servers 并应用工具覆盖 | size/l | 修复 `AgentRegistry.applyOverrides()` 因重建代理定义而丢失自定义代理的 `mcp_servers` 配置问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30691) |
| #30692 | fix(cli): 当未知标志在命令前时拒绝 mcp add | size/m | 修复 `gemini mcp add` 在未知标志前仍打印成功并写入空 `command` 的问题，现改为明确报错。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30692) |
| #30690 | fix(cli): 在 mcp add/remove 时保留其他 MCP 服务器的 $VAR 占位符 | size/l | 防止 `settings.json` 中其他 MCP 服务器的环境变量占位符被错误展开并持久化到磁盘，避免泄露密钥。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30690) |
| #30689 | fix(cli,core): 将用户输入路径中的 ~ 展开为真实家目录 | size/m | 修复 `GEMINI_CLI_HOME` 设置时 `~` 错误展开至 CLI 存储根目录而非用户家目录的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30689) |
| #30473 | fix(core): 从免检索字节预算中排除被驱逐的二进制负载 | size/m | 修复旧检索回合字节大小计算逻辑，避免单张旧图片 `read_file` 导致预算异常。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30473) |
| #30551 | fix(core): 在 safeJsonStringify 中保留共享非循环引用 | size/s | 修复全局 `WeakSet` 回溯未清理导致共享非循环引用（如 OpenTelemetry 复用的数组）被错误处理的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30551) |
| #30686 | fix(core): 不将嵌套 gitignore 目录模式锚定至单层 | size/s | 修复嵌套 `.gitignore` 中目录模式仅匹配一层的问题，防止深层 vendored 树被错误忽略。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30686) |
| #30677 | fix(sdk): 在会话恢复时重建遗留工具调用历史 | size/l | 使用 `convertSessionToClientHistory()` 替代仅映射原始消息内容，保留遗留元数据工具调用及其响应。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30677) |
| #30678 | fix(core,cli): 设置失败时清理 mkdtemp 目录 | size/l | 在 `fs.mkdtemp` 分配后设置抛出异常时清理临时目录，避免磁盘残留。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30678) |
| #30675 | fix(core): 在为 Windows PowerShell ACL 检查生成进程时剥离 PSModulePath | size/m | 修复从 PowerShell 7 启动 Gemini CLI 时，因 `PSModulePath` 导致 `Get-Acl` 失败的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30675) |

## 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **子代理（Subagent）可靠性与可见性**  
   多个 P1/P2 Issue 指向子代理状态误报（#22323）、通用代理挂起（#21409）、技能与子代理调用不足（#21968），以及子代理轨迹可见性（#22598）。社区期望子代理在失败时能准确上报，并提供更透明的执行轨迹。

2. **MCP（Model Context Protocol）配置管理**  
   今日多个 PR 集中于 MCP 服务器配置的保留、验证与路径展开（#30691、#30692、#30690、#30689），说明 MCP 生态正在快速成熟，配置一致性与安全性成为核心诉求。

3. **浏览器代理韧性**  
   浏览器代理在锁恢复（#22232）、配置覆盖（#22267）、Wayland 环境失败（#21983）等方面存在问题，社区希望其在异常环境下具备自动恢复能力。

4. **代码理解精

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-09)

## 今日速览

OpenCode 今日发布 v2.4.6 版本，新增 Gemini 原生 API 的音视频文件读取能力；同时 `opencode-native` Rust 终端客户端连续发布三个预览版，标志着原生客户端迭代进入加速期。社区围绕 MCP 进程泄漏、Responses API 会话卡死、TUI 插件 API 等核心问题展开活跃讨论，稳定性与跨平台体验成为当前开发者关注的重点。

## 版本发布

### v2.4.6
- **音视频文件读取**：通过 `read` 工具直接读取支持的音频和视频文件，适用于 Gemini 原生 API（`generate-content` 和 `interactions`），配备专用滚动媒体预算和压缩大小估算。
- [查看发布详情](https://github.com/anomalyco/opencode/releases/tag/v2.4.6)

### opencode-native 预览版 (cli-rs)
连续发布 `v0.1.0-preview.1`、`v0.1.0-preview.2`、`v0.1.0-preview.3` 三个版本：
- 新的 Rust 编写终端客户端，外观和操作与 `opencode` TUI 一致，复用同一后端服务器。
- 当前已在 Linux x64 上验证运行；macOS、Windows 和 Linux arm64 构建方式相同，但仍为预览版。
- [preview.3](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.3) | [preview.2](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.2) | [preview.1](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.1)

## 社区热点 Issues

以下选取过去24小时内更新、评论活跃或影响较大的 10 个 Issue：

| # | 标题 | 状态 | 关注点 | 链接 |
|---|------|------|--------|------|
| #55378 | Assistant 以仅推理（reasoning only）结尾的回合会被静默结算，导致 Agent 停止 | OPEN | 严重 Bug，Agent 连续性中断，18 条评论，社区持续跟进 | [链接](https://github.com/anomalyco/opencode/issues/55378) |
| #50363 | 本地 MCP 服务器进程在会话结束后未终止，孤儿进程累积 | OPEN | 资源泄漏，长期运行会导致进程数异常增长，14 条评论 | [链接](https://github.com/anomalyco/opencode/issues/50363) |
| #68981 | 切换到 Responses-API 模型后，"Missing function_call_output" 导致会话卡死 | OPEN | 会话不可用，影响多提供商迁移场景，8 条评论 | [链接](https://github.com/anomalyco/opencode/issues/68981) |
| #37844 | 缓存位置会导致 MCP 子进程数量倍增 | OPEN | 核心性能问题，单服务下出现多组重复 MCP 进程，9 条评论 | [链接](https://github.com/anomalyco/opencode/issues/37844) |
| #67371 | TUI 中解释 "*" 外部目录提示，供 shell 扫描器无法分析的命令使用 | OPEN | 可用性与权限提示明确性，9 条评论，近期被重新定性为功能需求 | [链接](https://github.com/anomalyco/opencode/issues/67371) |
| #39736 | TUI 中中断后，对已接纳消息的撤销操作失败 | OPEN | TUI 交互稳定性，7 条评论 | [链接](https://github.com/anomalyco/opencode/issues/39736) |
| #62732 | 桌面端启动时 shell 环境探测超时，导致整个会话使用最小 PATH | OPEN | 跨平台环境变量问题，影响 Homebrew、nvm 等工具链可用性，3 条评论 | [链接](https://github.com/anomalyco/opencode/issues/62732) |
| #66729 | Claude Agent 提供商将工具描述截断至 2048 字符 | OPEN | 模型感知的工具信息不完整，影响复杂工具（如 subagent）的使用 | [链接](https://github.com/anomalyco/opencode/issues/66729) |
| #69236 | Responses 回放在助手回合以文本结尾时，破坏 function_call/function_call_output 配对 | OPEN | 新创建，与 #68981 同类会话卡死问题，需关注 | [链接](https://github.com/anomalyco/opencode/issues/69236) |
| #69260 | Code Mode REPL 恢复失败时会删除已保存状态 | OPEN | 新创建，数据安全风险，已有对应修复 PR #69261 | [链接](https://github.com/anomalyco/opencode/issues/69260) |

## 重要 PR 进展

选取 10 个具有代表性的合并候选或活跃 PR：

| # | 标题 | 类型 | 主要内容 | 链接 |
|---|------|------|----------|------|
| #69261 | fix(core): keep saved REPL state when a restore fails | Bug fix | 修复 Code Mode REPL 恢复失败时误删除已保存行、Blob 引用和孤儿 Blob 的问题，仅在真正成功恢复时才清理状态 | [链接](https://github.com/anomalyco/opencode/pull/69261) |
| #69239 | feat(ai): pooled WebSocket mode for OpenAI Responses | Feature | 为 `@opencode/ai` 包新增 OpenAI Responses 的池化 WebSocket 模式，为后续 Core 层迁移奠定基础 | [链接](https://github.com/anomalyco/opencode/pull/69239) |
| #69255 | refactor(core): run Session WebSocket transport on the AI package's pool | Refactor | 将 Session WebSocket 传输迁移至 AI 包的连接池，与 #69239 堆叠，旨在统一传输层 | [链接](https://github.com/anomalyco/opencode/pull/69255) |
| #69229 | feat(core): move Claude Agent into the Anthropic provider | Feature | 将 Claude Agent 移入 Anthropic 提供商，使连接 Anthropic 时可直接使用 "Claude Agent"，类似 OpenAI 的 ChatGPT 登录集成 | [链接](https://github.com/anomalyco/opencode/pull/69229) |
| #69258 | feat(vcs): add a read-only Git Graph tab | Feature | 新增只读 Git Graph 标签页，支持 `Ctrl+Shift+G` 打开，通过实验性 API 读取位置历史 | [链接](https://github.com/anomalyco/opencode/pull/69258) |
| #68999 | fix(core): only advance instruction state for sources the model was told about | Bug fix | 修复 `InstructionState.commit` 在未向模型渲染文本变更时仍推进状态值，导致状态与模型认知不一致 | [链接](https://github.com/anomalyco/opencode/pull/68999) |
| #68798 | fix(core): rebuild the Code Mode catalog as blocks with exact updates | Bug fix | 重构 Code Mode 目录构建为基于块的精确更新，修复工具固定/取消固定不一致、签名中途发送等问题 | [链接](https://github.com/anomalyco/opencode/pull/68798) |
| #69253 | refactor(core): keep cold pending lists, restart shell sweep, and automation list Location-free | Refactor | 避免重启服务器或轮询后台标签/自动化时意外启动空闲项目文件夹 | [链接](https://github.com/anomalyco/opencode/pull/69253) |
| #69250 | refactor(core): recover persistent shells in background and defer output cleanup | Refactor | 项目打开后不再等待持久 Shell 守护进程或立即执行输出文件清理，提升启动响应速度 | [链接](https://github.com/anomalyco/opencode/pull/69250) |
| #69024 | fix(core): stop Git Bash from truncating long commands on Windows | Bug fix | 修复 Windows 上 Git Bash/MSYS2 截断长命令或多行命令的问题（8186 字符限制、换行分割等） | [链接](https://github.com/anomalyco/opencode/pull/69024) |

## 功能需求趋势

从近期 Issues 和 PR 中可观察到以下社区关注方向：

1. **TUI 插件生态扩展**：多个 Issue 请求增强 TUI 插件能力，包括内联提示建议（#65338）、鼠标选中读取与插入（#69254）、外部目录提示说明（#67371），表明社区希望将 OpenCode 打造为可扩展的终端 IDE。
2. **跨平台桌面体验**：Windows 下 Git Bash 命令截断（#69024）、macOS/Linux 桌面端外部链接横幅重复询问（#66476）、集成终端位置设置（#69252），桌面端平台适配成为高频需求。
3. **多提供商与模型协议支持**：Responses API 兼容性（#68981、#69236）、Gemini Live 语音选择（#69251）、Claude 工具描述长度限制（#66729），开发者期望在不同模型提供商之间获得一致且稳定的体验。
4. **MCP 与子进程生命周期管理**：孤儿 MCP 进程累积（#50363）、缓存位置导致子进程倍增（#37844），资源清理与进程隔离是基础设施稳定性的核心痛点。
5. **Agent 与后台任务协调**：子报告在后台工作仍在运行时不应唤醒父进程（#69256）、推理仅回合导致 Agent 静默停止（#55378），Agent 工作流的鲁棒性与状态同步受到广泛关注。

## 开发者关注点

- **会话稳定性**：Responses API 切换后的 `Missing function_call_output` 错误会导致会话不可用（#68981、#69236），是当前最高优先级的 Bug 之一。
- **资源泄漏**：本地 MCP 服务器进程在会话结束后未被终止（#50363），长期运行会累积孤儿进程，影响系统资源。
- **Agent 中断与恢复**：推理仅回合导致 Agent 静默停止（#55378），以及中断后撤销操作失败（#397

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-09  
**仓库**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 正式发布 **v1.0.0「The Olympus Release」**，标志着产品进入稳定版阶段，但随之而来的是多平台适配与多模态输入的集中暴露期。社区近24小时集中反馈了大量围绕 **图片 MIME 类型误判导致 Anthropic/Bedrock 400 错误**、**macOS 上 Matrix 插件随更新失效**、以及 **配置保存与会话修复误报** 的核心缺陷，开发侧正通过多个 PR 同步修复视觉输入字节检测、Kanban 校验逻辑及桌面端体验问题。

---

## 2. 版本发布

### Hermes Agent v1.0.0 — The Olympus Release
- **发布说明**: 首个稳定版发布，标志着 Hermes Agent 正式进入 1.0 时代。
- **已知问题**: 本次发布因测试管线部分用例未通过而以 waived test 形式发布。具体包括：
  - Full CI pipeline / Python tests / e2e 为红灯状态；
  - core Gemini e2e 预期的提供者已随 #166103 移至 google 插件并移除；
  - 存在一次性 meta-ai 目录刷新出站抖动（#166114）；
  - Windows x64 应用内更新路径已验证成功。
- **建议**: 生产环境升级前建议先确认所使用的 Provider 插件与 v1.0.0 的兼容性，并关注后续补丁版本。

[查看 Release 详情](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0)

---

## 3. 社区热点 Issues（精选 10 条）

以下 Issue 均在 2026-12-08 更新，代表社区当前最活跃的问题反馈：

| # | 标题 | 严重度/标签 | 核心摘要 | 为何值得关注 |
|---|------|------------|---------|-------------|
| [#139253](https://github.com/NousResearch/hermes-agent/issues/139253) | `browser_exec` 将 JPEG 截图标记为 `image/png`，导致 Anthropic 400 | P2, comp/tools, tool/browser, tool/vision, provider/anthropic | `browser_exec` 硬编码 `mime_type="image/png"`，忽略文件实际格式，导致 Anthropic 拒绝请求并中断对话。 | 多模态输入的核心缺陷，直接影响 Anthropic 用户的浏览器自动化场景，已有 5 条社区讨论。 |
| [#134265](https://github.com/NousResearch/hermes-agent/issues/134265) | Matrix extra 仅限 Linux，导致 macOS 非加密 Matrix 每次更新后中断 | CLOSED, P2, comp/cli, comp/plugins, platform/matrix, area/config | `matrix` 额外依赖被限制在 `sys_platform == 'linux'`，macOS 缺少 `python-olm` 轮子导致每次 `hermes update` 后 Matrix 适配器无法启动。 | 跨平台兼容性问题，macOS 用户反复受影响，已关闭但社区仍在追踪回归。 |
| [#55429](https://github.com/NousResearch/hermes-agent/issues/55429) | Bedrock Converse 从 MIME 子类型推导图片格式，`image/jpg` 变为 `"jpg"` 被拒绝 | P2, comp/agent, tool/vision, provider/bedrock | `_convert_content_to_converse` 直接从 media type subtype 推导 `format`，`image/jpg` 产生非法值 `"jpg"`，被 AWS Bedrock 拒绝。 | 影响 Bedrock 供应商的视觉能力，属于跨供应商多模态适配的一致性问题。 |
| [#158537](https://github.com/NousResearch/hermes-agent/issues/158537) | Desktop 对 compacted 消息提供 Branch，但网关返回 `invalid_params` | P2, comp/desktop, area/sessions, area/compression | 桌面端仍允许对已压缩/非活跃助手消息发起 Branch，网关拒绝边界但前端仅显示通用 `invalid_params`。 | 桌面端交互与后端状态不同步，影响会话管理体验。 |
| [#131425](https://github.com/NousResearch/hermes-agent/issues/131425) | macOS `matrix` 额外依赖仅限 Linux，每次更新丢失 base mautrix | P2, comp/cli, comp/plugins, platform/matrix, area/config, os/macos | 与 #134265 类似，macOS 27 上每次更新后所有配置文件的 Matrix 均停止工作。 | 重复报告表明该问题在 macOS 用户群中广泛存在，优先级较高。 |
| [#161915](https://github.com/NousResearch/hermes-agent/issues/161915) | Web dashboard 拒绝配置了 `custom` 端点的模型切换 | P2, comp/cli, area/config, comp/dashboard | 在 Docker 官方镜像中，针对 OpenAI 兼容端点的模型切换被 Web 面板拒绝。 | 影响自定义端点用户的日常使用，涉及 Web 面板与后端模型 catalog 的同步。 |
| [#163457](https://github.com/NousResearch/hermes-agent/issues/163457) | `default-plugins.settled` 仅匹配一个 profile 的 catalog 副本，其他 profile 每次启动重读整个 catalog | type/perf, P2, comp/cli, area/profiles, cause/fallout | 启动时快路径比较安装级标记与单个 profile 的 catalog 副本，导致其他 profile 每次启动都重新读取完整 catalog。 | 性能回归（v0.23.5 引入），多 profile 用户启动变慢，属于启动性能热点。 |
| [#140025](https://github.com/NousResearch/hermes-agent/issues/140025) | Kanban PR 接受将 SKIPPED 必需检查视为失败，卡片无法完成 | P3, comp/cli, comp/cron, comp/plugins | GitHub 允许必需检查结论为 `skipped`/`neutral`，但 Hermes 的 `collect_acceptance` 将其归类为 `infra`，导致 `kanban_complete` 拒绝。 | 自动化看板流程被阻塞，影响 CI/CD 集成场景。 |
| [#166276](https://github.com/NousResearch/hermes-agent/issues/166276) | `save_config()` 可能用默认值 + 调用者编辑替换整个 `config.yaml` | P3, comp/cli, area/config | 当读取返回空设置时，保存逻辑未与现有文件内容比较，可能导致用户配置被意外覆盖。 | 新创建的高风险配置缺陷，涉及数据丢失风险，需尽快修复。 |
| [#166342](https://github.com/NousResearch/hermes-agent/issues/166342) | Windows MSIX 版 `browser_exec` 无法导入 bundled `cdp_use.hpkg` | P3, comp/tools, tool/browser, os/windows | v1.0.0 稳定版 MSIX 分发中，嵌入式 Python 运行时无法导入 `cdp_use.hpkg`，导致浏览器工具不可用。 | 影响 Windows 商店分发渠道用户，与 v1.0.0 发布直接相关。 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心内容 | 链接 |
|---|------|------|---------|------|
| [#166473](https://github.com/NousResearch/hermes-agent/pull/166473) | fix(cli): quote shell-special characters in `.env` values | Bug fix | 修复 `.env` 写入时未对 shell 特殊字符（`$`、反引号等）进行引号处理，防止 `source ~/.hermes/.env` 时发生意外展开或命令执行。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/166473) |
| [#161627](https://github.com/NousResearch/hermes-agent/pull/161627) | fix(desktop): clip transcript only behind sticky prompts | Bug fix | 修复桌面端聊天中置顶提示下方的转录剪辑问题，解决回复文本穿透提示卡片的显示缺陷。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/161627) |
| [#146149](https://github.com/NousResearch/hermes-agent/pull/146149) | docs: migrate to Fumadocs in `apps/docs` | Docs | 将文档应用从 `website/` 迁移至 `apps/docs`，替换 Docusaurus 为 Next.js + Fumadocs，建立独立安装与静态发布流水线。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/146149) |
| [#166340](https://github.com/NousResearch/hermes-agent/pull/166340) | feat: add locked coordinator dispatch tool | Feature | 为 `coordinator_dispatch` 增加只读 Factory 中继握手，验证所有者标记、YAML 可解析性、Factory 路由集及 Launcher SHA-256，协议版本化。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/166340) |
| [#166470](https://github.com/NousResearch/hermes-agent/pull/166470) | feat(desktop): add a custom accent colour picker with live preview | Feature | 桌面端设置新增自定义强调色选取器，支持实时预览、吸色器，八种预设色保持不变。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/166470) |
| [#149251](https://github.com/NousResearch/hermes-agent/pull/149251) | feat(catalog): add Multi Chat Web Dashboard plugin | Feature | 目录新增多聊天 Web 仪表盘插件，改用特性检测替代精确版本/提交门槛，并提供公开只读 PTY 状态接口。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/149251) |
| [#164561](https://github.com/NousResearch/hermes-agent/pull/164561) | feat(dashboard): add a read-only GET /api/pty/status | Feature | 新增只读 PTY 状态查询接口，允许仅附着客户端在不触发重新附着的情况下判断 PTY 是否存活。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/164561) |
| [#166469](https://github.com/NousResearch/hermes-agent/pull/166469) | fix(catalog): update Ando platform to v0.2.16 for Hermes 1.0 | Bug fix | 将 Ando 平台目录锁定从 v0.2.4 更新至 v0.2.16

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-09)

## 1. 今日速览

OpenClaw 今日发布了 **v2026.12.6-beta.3** 与 **v2026.12.5** 两个版本，重点修复了会话可靠性、网关证书续期及重启后对话恢复等核心问题。社区活跃度较高，24 小时内新增/更新 20 条 Issue 与 50 条 PR，其中多个 P0/P1 级别问题集中在 macOS 客户端、网关认证启动、数据库 Schema 迁移及安全审计误报等方面，亟待后续版本跟进。

## 2. 版本发布

| 版本 | 发布时间 | 核心更新 |
|------|----------|----------|
| **v2026.12.6-beta.3** | 2026-12-08 | **更可靠的会话**：新建云端会话保留首条排队消息；子进程等待在请求方完成后保持关闭；大型会话列表返回完整分页。([#214186](https://github.com/openclaw/openclaw/issues/214186), [#213880](https://github.com/openclaw/openclaw/issues/213880), [#212095](https://github.com/openclaw/openclaw/issues/212095)) |
| **v2026.12.5** | 2026-12-08 | **网关证书续期保持客户端连接**：在替换证书链尚未生效、已过期或不适用于服务器身份验证时，网关继续提供最后可用证书。([#212733](https://github.com/openclaw/openclaw/issues/212733), [#212837](https://github.com/openclaw/openclaw/issues/212837), [#212941](https://github.com/openclaw/openclaw/issues/212941), [#213287](https://github.com/openclaw/openclaw/issues/213287), [#213851](https://github.com/openclaw/openclaw/issues/213851), [#213953](https://github.com/openclaw/openclaw/issues/213953)) |
| **v2026.12.6-beta.2** | 2026-12-08 | **重启后对话延续**：保留已确认的后续消息和子代理结果，恢复的工作仍在原请求方访问权限范围内。([#211352](https://github.com/openclaw/openclaw/issues/211352), [#212145](https://github.com/openclaw/openclaw/issues/212145), [#212137](https://github.com/openclaw/openclaw/issues/212137)) |

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 关注理由 | 链接 |
|---|------|-------------|----------|------|
| #216401 | macOS App 在每次登录时显示错误的客户端凭据恢复通知（网关以 LaunchAgent 运行时） | P0, ux-release-blocker | 影响 macOS 首次登录体验，属于发布阻塞级 UX 问题，需尽快修复。 | [查看](https://github.com/openclaw/openclaw/issues/216401) |
| #214403 | 更新失败：database-schema-preflight (2026.11.2) | P0, ux-release-blocker | 涉及数据库 Schema 预检失败，直接阻止用户从 2026.11.2 版本升级，影响面广。 | [查看](https://github.com/openclaw/openclaw/issues/214403) |
| #216203 | CLI 忽略 `~/.config/openclaw/gateway.env`，除非 `~/.openclaw/.env` 也存在 | P2, impact:auth-provider | 认证配置回退路径缺陷，导致仅存放在文档化回退文件中的网关密码不可用。 | [查看](https://github.com/openclaw/openclaw/issues/216203) |
| #216232 | Cron 任务在无法验证状态数据库所有权时丢失已完成运行 | P2, impact:data-loss | 定时任务结果丢失，涉及数据可靠性，对自动化工作流影响较大。 | [查看](https://github.com/openclaw/openclaw/issues/216232) |
| #216384 | 修改自动化公告频道后仍保留原频道账号 | P2, impact:message-loss | 自动化路由配置不生效，导致报告发送到错误通道，存在消息丢失风险。 | [查看](https://github.com/openclaw/openclaw/issues/216384) |
| #216424 | macOS Bun 安装器在下载期间重新启用已禁用的网关 | P2 | 安装器生命周期与网关状态不同步，可能导致意外的服务启动。 | [查看](https://github.com/openclaw/openclaw/issues/216424) |
| #216421 | `security audit` 在未保存 Token 时报告 `gateway.auth.mode="none"` 及未认证访问 | security | 安全审计误报，可能引发误导性的安全告警，需澄清运行时 Token 行为。 | [查看](https://github.com/openclaw/openclaw/issues/216421) |
| #216371 | 当 `gateway.auth.token` 为缺失变量的 env SecretRef 时，网关无法启动 | P2, impact:auth-provider | 环境变量未注入导致网关启动失败，且“重试 secrets reload”提示无法执行，形成死锁。 | [查看](https://github.com/openclaw/openclaw/issues/216371) |
| #216428 | `security audit --fix` 修复后仍按修复前的配置报告发现项 | security | 修复后审计结果未刷新，固定问题仍显示为严重，影响安全运维可信度。 | [查看](https://github.com/openclaw/openclaw/issues/216428) |
| #201884 | 通过 LiteLLM 路由时，流式调用间歇性丢失 Token 用量 | P2, regression | 回归性 Bug，导致 `usageReport: unavailable`，影响计费与使用量统计准确性。 | [查看](https://github.com/openclaw/openclaw/issues/201884) |

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 主要修复或功能 | 链接 |
|---|------|-------------|----------------|------|
| #216422 | fix: 切换频道时保持自动化报告正常工作 | docs, gateway, P1 | 修复自动化完成报告从 Telegram 切换到 Slack 时仍保留原 Telegram 账号的问题，关联 #216384。 | [查看](https://github.com/openclaw/openclaw/pull/216422) |
| #215709 | fix: 允许本地模型回答新的仪表盘消息 | docs, agents, P2 | 修复本地模型无法响应新仪表盘消息的问题，CI 与 ClawSweeper 审查已通过。 | [查看](https://github.com/openclaw/openclaw/pull/215709) |
| #216419 | fix: 新消息到达时保留压缩摘要 | docs, gateway, cli, agents, P2 | 修复手动 `/compact` 生成摘要后因新转录事件到达而被丢弃的问题，涉及会话状态一致性。 | [查看](https://github.com/openclaw/openclaw/pull/216419) |
| #216358 | fix(sqlite): 忽略隐藏虚拟表列类型在 Schema 漂移中 | size: S, P1, crash-loop | 适配 SQLite 3.55.0 对 FTS5 隐藏列类型的变更，避免 Schema 比对误报导致崩溃循环。 | [查看](https://github.com/openclaw/openclaw/pull/216358) |
| #216423 | fix: 允许长 Lobster 工作流在 Codex 下完成 | extensions: lobster, codex, P2 | 修复 Codex 动态工具看门狗在 Lobster 自有超时前终止长时间工作流的问题。 | [查看](https://github.com/openclaw/openclaw/pull/216423) |
| #216398 | fix: 当必需 Secret 阻止网关启动时建议离线审计 | docs, app: web-ui, gateway, P2 | 启动失败时不再建议执行需要网关运行的 `secrets reload`，并修复日志末尾重复句号。 | [查看](https://github.com/openclaw/openclaw/pull/216398) |
| #216392 | fix(macos): Talk orb 忽略点击和拖拽 | app: macos, P2 | 修复 macOS Talk orb 无法响应单击（暂停）、双击（停止）和拖拽，恢复核心语音控制。 | [查看](https://github.com/openclaw/openclaw/pull/216392) |
| #216411 | fix(worktrees): Git 远程编辑后复用模板 | docs, agents, P2 | 修复添加/更新 Git 远程后，工作树模板因指纹包含远程 URL 而被错误拒绝的问题。 | [查看](https://github.com/openclaw/openclaw/pull/216411) |
| #216414 | fix: 在聊天推荐卡片上显示完整插件名称 | docs, app: web-ui, P3 | 修复插件推荐卡片名称被截断（如 "Gmail (powered by C…"）的问题，提升可读性。 | [查看](https://github.com/openclaw/openclaw/pull/216414) |
| #216249 | UI: 更清晰的更新恢复消息 | app: web-ui, P3, ux-friction | 区分断开连接、不确定结果与历史失败，避免误导用户认为保存失败。 | [查看](https://github.com/openclaw/openclaw/pull/216249) |

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中，社区关注度呈现以下趋势：

1. **网关认证与启动稳定性**：多个 Issue 涉及 `gateway.auth.token` 解析失败、SecretRef 缺失导致启动中断、安全审计误报等，认证模块成为当前最高优先级的稳定性短板。
2. **跨平台客户端体验（macOS/iOS）**：macOS 安装器、LaunchAgent 服务、Talk orb 交互、iOS 离

:::
