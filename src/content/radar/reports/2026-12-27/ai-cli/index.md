---
title: "AI CLI 工具社区动态日报"
published: 2026-12-27
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-27

> 生成时间: 2026-12-27 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-27）

## 1. 生态全景

当前 AI CLI 工具正从单一对话助手向多代理协作、跨平台远程控制和原生桌面客户端方向演进。Remote Control 状态持久化、Auto Mode 权限审批、子代理编排成为各工具共同的技术瓶颈；订阅配额透明度与跨平台稳定性（Windows/macOS/Linux/iOS）是用户最集中的痛点。整体呈现“功能快速扩展、基础稳定性待补齐”的阶段性特征，原生客户端（Rust/TS SDK）与多模态桌面交互已成为新的竞争焦点。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues（24h） | PR（24h）| Release（24h） | 核心状态 |
|------|------|--------------|---------|--------------|---------|
| Claude Code | anthropics/claude-code | 10（热点精选） | 0 | 无 | 维护期，无新版本 |
| OpenAI Codex | openai/codex | 10（热点精选） | 10（全关闭） | rust-v0.181.0-alpha.23 | 快速迭代，SDK 修复密集 |
| Gemini CLI | google-gemini/gemini-cli | 10（热点精选） | 10（全开放） | 无 | 架构扩张期，子代理与安全加固 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 长期无活动 |
| OpenCode | anomalyco/opencode | 16 | 50 | cli-rs-v0.1.0-preview.10 | 原生客户端发布，活跃度高 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 3 个（v0.4.0-rc.1 / alpha.3 / alpha.2） | 版本集中发布，社区讨论低 |
| Hermes | NousResearch/hermes-agent | 12 | 50 | 2 个 Canary（macOS Apple Silicon） | 桌面端性能优化，多平台适配 |

> 注：Issues/PR 数量为日报中披露的更新条目，部分仓库仅列出热点精选，实际总量可能略高。

## 3. 共同关注的功能方向

多个工具社区在以下维度上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **远程会话与状态持久化** | Claude Code、OpenCode | Remote Control 空闲/重启后掉线、会话状态不恢复、跨平台同步 |
| **权限审批与分类器** | Claude Code、OpenClaw | Auto Mode 误拦截已授权操作、缺乏一次性审批通道、跨会话权限不同步 |
| **跨平台稳定性** | OpenAI Codex、Claude Code、Hermes | Windows PowerShell 前缀、macOS 空闲断连/自动跳转、Linux 沙箱与 Wayland 兼容 |
| **子代理与多代理编排** | Gemini CLI、OpenAI Codex、OpenClaw | 子代理嵌套调用、资源泄漏（stdio MCP 树）、跨会话通信与 Agent 别名 |
| **订阅配额与计费透明** | OpenAI Codex、OpenCode | 免费层超限、每周配额重置不可预测、Plus 订阅权益保障 |
| **桌面端原生化** | OpenCode、Hermes | Rust 原生客户端、macOS Apple Silicon 适配、冷启动失败 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 桌面端 Remote Control、Auto Mode 自动化代理 | 多项目开发者、远程办公场景 | Electron/桌面端 + 移动端远程启动 |
| **OpenAI Codex** | 跨平台 App (Windows/macOS/iOS)、MCP 子代理、订阅分层 | 付费订阅用户、企业开发者 | TS SDK + Rust 核心，App Server 架构 |
| **Gemini CLI** | 子代理嵌套、AST 感知代码读取、安全沙箱 | 代码理解深度用户、安全敏感团队 | Go/TS 混合，PolicyEngine 钩子系统 |
| **OpenCode** | 原生终端客户端 (opencode-native)、多客户端体验 (TUI/Mini/Desktop/Web) | 终端重度用户、插件开发者 | Rust 原生客户端，HTTP/2 协商，多模型提供商适配 |
| **Deepseek Harness** | 会话全文搜索、辅助模型按任务配置、长会话性能 | 长上下文会话管理用户、插件/连接器生态 | 0.4.0 系列候选版本，侧边栏搜索与多工作区 |
| **Hermes** | 实时桌面 Copilot（语音+屏幕）、Slack/Telegram 网关、桌面 HUD | 桌面自动化、多平台消息集成用户 | macOS Apple Silicon Canary，桌面表面工具集 |
| **DeepSeek Reasonix** | 无活动 | — | — |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode（50 PR + 16 Issue）、Hermes（50 PR + 12 Issue）、OpenAI Codex（10 PR + 10 Issue）。三者均在过去 24 小时内保持高频代码提交与 Issue 讨论，处于快速迭代阶段。
- **版本发布密集**：Deepseek Harness 单日发布 3 个 0.4.0 系列版本，OpenCode 发布 Rust 原生客户端预览版，Hermes 发布 2 个 macOS Canary 版本，显示多工具正处于里程碑版本交付期。
- **社区讨论最集中**：OpenAI Codex #58530（订阅配额，272 条评论）、OpenCode #59387（免费层问题，531 条评论），计费与权益是社区情绪最高的议题。
- **低活跃/停滞**：DeepSeek Reasonix 过去 24 小时无任何活动，Deepseek Harness 虽有版本发布但 Issues/PR 为 0，社区参与度偏低。
- **成熟度梯队**：OpenAI Codex 和 OpenCode 因 SDK 与原生客户端的持续修复，处于“快速迭代期”；Claude Code 和 Gemini CLI 更多集中在架构性 Issue 讨论，处于“功能扩张期”；Deepseek Harness 处于“版本交付期但社区互动不足”。

## 6. 值得关注的趋势信号

1. **远程协作成为标配，但状态持久化是瓶颈**  
   Claude Code 的 Remote Control 问题横跨 Windows/macOS/Linux，OpenCode 也出现跨会话状态同步缺陷。说明“从手机/远程终端启动本地会话”已从锦上添花变为刚需，但会话恢复、权限同步、后台保活尚未成熟，开发者选型时应重点评估远程会话的稳定性 SLA。

2. **多代理编排进入深水区**  
   Gemini CLI 推动子代理嵌套调用，OpenAI Codex 修复 MCP 子代理资源泄漏，OpenClaw 处理 Codex 插件会话分叉。行业正从“单 Agent 执行任务”转向“多 Agent 协作编排”，但子代理状态恢复、资源隔离、嵌套深度控制等基础设施尚不完善。

3. **原生客户端取代 Web 包装成为共识**  
   OpenCode 发布 Rust 原生终端客户端，Hermes 持续发布 macOS Apple Silicon Canary 版本，表明桌面端 AI CLI 正在从 Electron/WebView 向原生实现迁移，以提升启动速度、资源占用和系统集成能力。

4. **计费透明度与免费层体验是用户留存关键**  
   OpenAI Codex 和 OpenCode 的顶级热门 Issue 均围绕订阅配额与免费层限制，评论数远超技术类 Issue。AI CLI 工具的商业模式正进入公众审视期，定价透明度和配额重置机制将直接影响用户迁移。

5. **安全沙箱与破坏性操作防护提上日程**  
   Gemini CLI 的 Git 环境变量注入防护、命令安全加固，OpenClaw 的 Codex 沙盒拷贝源授权，均指向代理自主执行时的安全边界问题。随着 Agent 获得更多文件系统与终端权限，供应链安全和破坏性命令拦截将成为企业采购的必要评估项。

**对开发者的建议**：若关注远程开发与多平台一致性，优先考察 OpenCode 和 Claude Code 的远程会话恢复能力；若构建多代理工作流，关注 Gemini CLI 的子代理嵌套与 OpenAI Codex 的 MCP 资源管理；若涉及付费团队部署，需重点评估订阅配额透明度与跨平台客户端稳定性。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-27）

## 1. 热门 Skills 排行

以下为社区关注度最高、讨论最活跃的 8 个 Skills PR（按更新时间与话题代表性综合排序）：

| 排名 | Skill / PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|-----------|---------|------------|------|------|
| 1 | **mcp-builder** (#1742) | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 的导入变更及自定义 HTTP 头配置，解决 MCP 连接脚本兼容性问题 | MCP 协议版本迭代导致官方 Skill 失效，社区急需适配最新 MCP SDK | Open | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | **skill-creator** (#1298) | 隔离触发评估（trigger evals），修复 Windows 下子进程管道 `select()` 失败及运行时误判问题 | 技能创建工具本身的稳定性与跨平台支持是社区反复关注的基础设施问题 | Open | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 3 | **notion-spec-to-implementation + quantitative-resume-auditor** (#1245) | 新增两个技能：将 Notion 产品/技术规格拆解为可执行任务；定量简历审计 | 企业知识库（Notion）到代码实现的自动化流程，以及简历筛选等 HR 自动化场景需求强烈 | Open | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 4 | **pyxel** (#525) | 为复古游戏开发框架 Pyxel 新增技能，涵盖 2D 游戏、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发领域进入 Claude Code Skills 生态，受到独立开发者与教育场景关注 | Open | [#525](https://github.com/anthropics/skills/pull/525) |
| 5 | **xlsx** (#2019) | 修复 `external_links_at_risk` 中工作表级定义名称与外部链接别名的误报问题 | 企业级 Excel 自动化中外部链接风险排查的准确性，直接影响财务/数据审计场景 | Open | [#2019](https://github.com/anthropics/skills/pull/2019) |
| 6 | **webapp-testing** (#1980) | 移除 `with_server.py` 中 `subprocess.Popen(shell=True)`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全加固，社区对代码执行安全性的敏感度提升 | Open | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 7 | **proofcore-contract-auditor** (#1771) | 新增 Web3 智能合约审计技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计进入官方技能仓库，代表垂直领域合规需求 | Open | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 8 | **docx** (#1792) | 将 LibreOffice 超时上报为错误，并验证输出 DOCX 不再包含修订痕迹（`w:ins`/`w:del` 等） | 文档自动化流程中对异常处理与输出可靠性的要求，避免静默失败 | Open | [#1792](https://github.com/anthropics/skills/pull/1792) |

> 注：所有上述 PR 均处于 **Open** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **技能共享与分发机制**
   - 组织内技能直接共享（Issue #228）：用户希望无需手动下载 `.skill` 文件并通过 Slack/Teams 转发，而是直接在 Claude.ai 内完成组织级技能分发。
   - 命名空间信任边界（Issue #492）：社区技能被分发至 `anthropic/` 命名空间存在冒充官方技能的信任漏洞，亟需官方对社区技能来源进行签名或标识。

2. **技能创建与评估工具链**
   - `skill-creator` / `run_eval.py` 稳定性（Issue #556、#1352）：触发率统计为 0%、多 worker 下 UUID 交叉匹配导致假阴性，社区强烈希望改进技能触发评估的可靠性。
   - 技能创建最佳实践（Issue #202）：现有 `skill-creator` 偏向教育文档而非可执行技能，社区期待其更新为符合最佳实践的操作型技能。

3. **垂直领域专用技能**
   - 文档自动化（Issue #189、#1329）：去重、紧凑记忆（symbolic notation for compact agent state）、长文档排版质量控制等。
   - 代理治理与安全（Issue #412）：AI Agent 系统的策略执行、威胁检测、信任评分与审计追踪。
   - 推理质量管道（Issue #1385）：Pre-task Calibration → Adversarial Review → Delivery Verification 三门质量闸，用于保障 Agent 输出质量。

4. **平台账户与工作空间管理**
   - 账户邮箱变更（Issue #1143）：防止工作空间数据丢失，社区呼吁增加账户主邮箱修改功能（参考 OpenAI/Codex）。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且修复了明确的功能缺陷或引入了新领域能力，极有可能在近期合并：

| PR | 技能 | 合并潜力理由 | 状态 | 链接 |
|----|------|------------|------|------|
| #2019 | xlsx | 最近更新（2026-12-26），修复外部链接检测的核心逻辑缺陷，影响企业级 Excel 审计场景 | Open | [#2019](https://github.com/anthropics/skills/pull/2019) |
| #2215 | slack-gif-creator | 最近更新（2026-12-22），修复 numpy 帧转 RGB 崩溃，Slack 机器人开发场景实用性强 | Open | [#2215](https://github.com/anthropics/skills/pull/2215) |
| #2214 | web-artifacts-builder | 针对 `react-resizable-panels` v4 破坏性变更的依赖锁定修复，Web 工件构建技能的稳定性关键 | Open | [#2214](https://github.com/anthropics/skills/pull/2214) |
| #2212 | pdf | 修复可填充字段 `/Kids` 子节点被跳过的问题，PDF 表单处理的完整性修复 | Open | [#2212](https://github.com/anthropics/skills/pull/2212) |
| #2211 | mcp-builder | 修复评估运行不完整时的崩溃/误评分问题，MCP 构建器评估流程的鲁棒性提升 | Open | [#2211](https://github.com/anthropics/skills/pull/2211) |
| #2119 | pdf | 修复复选框字段缺失 `checked_value`/`unchecked_value` 时的 KeyError，PDF 填充技能的容错性 | Open | [#2119](https://github.com/anthropics/skills/pull/2119) |
| #1977 | algorithmic-art | 修复 `wrapAround()` 负数边界处理，创意编程技能的基础算法修正 | Open | [#1977](https://github.com/anthropics/skills/pull/1977) |

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在扩展垂直领域能力（如文档自动化、Web3 审计、复古游戏开发）的同时，优先修复技能创建与评估工具链的稳定性，并建立可信的社区技能分发与命名空间隔离机制。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-27  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，也无新的 Pull Request 更新。社区活动集中在 Issue 讨论上，**桌面端 Remote Control（远程控制）的稳定性**与**Auto Mode 权限分类器的误拦截**成为两大核心争议点，跨平台（Windows/macOS/Linux）的会话断连与权限同步问题引发开发者广泛关注。

---

## 2. 版本发布

过去 24 小时内无新版本发布，本节省略。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数及问题影响范围）筛选：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #100284 | [FEATURE] Desktop Remote Control: 允许超过 6 个文件夹从移动端启动会话 | 移动端远程启动本地会话时，文件夹数量上限限制为 6 个，影响多项目开发者的手机办公流程。 | 13 条评论，37 👍，是当前讨论最活跃的功能增强请求。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/100284) |
| #102534 | [BUG] Desktop: Remote Control 空闲会话掉线，需从 Mac 发消息才能重新启用 | macOS 桌面端 Remote Control 在空闲后自动断开，且无法远程重新启用，必须回到本机操作。 | 10 条评论，11 👍，多用户确认同现象，严重影响“手机办公”场景。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/102534) |
| #106525 | [BUG] 进度思考摘要在日语会话中错误渲染为简体中文 | Opus 5.5 桌面端，思考摘要语言与会话语言不匹配，出现第三语言（简体中文）干扰。 | 10 条评论，3 👍，属于国际化/i18n 回归问题，涉及多语言用户体验。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/106525) |
| #109419 | [BUG] Desktop (Windows): Remote Control 离开后自动关闭 | Windows 桌面端开启“默认启用远程控制”且禁用睡眠后，离开一小时返回发现所有会话 Remote Control 均已关闭且无法远程重启。 | 9 条评论，跨平台与 #111057、#113321 形成同类问题集群。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/109419) |
| #109847 | [FEATURE] 支持 Remote Control 会话中的 Code Mode | CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1 目前与 Remote Control 互斥，远程驱动时无法使用 Code Mode。 | 5 评论，5 👍，高级用户对“远程 + 代码模式”组合需求强烈。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/109847) |
| #106314 | Auto Mode 分类器阻止跨会话消息中用户已授权的操作 | 协调器/父会话转发的用户指令，在子会话中被服务端分类器拦截，缺乏一次性审批通道。 | 6 评论，5 👍，涉及多代理协作（multi-agent）架构下的权限传递缺陷。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/106314) |
| #111226 | 项目协调器批准未传递到 Remote Control 线程会话 | 项目聊天中给协调器的批准未同步到 Remote Control 会话，RC 会话忽略 bypassPermissions 默认值。 | 3 评论，3 👍，反映跨会话权限上下文不同步的系统性问题。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/111226) |
| #115999 | [BUG] Auto Mode 分类器拒绝用户在聊天中明确批准的操作 | 用户在聊天中显式回复“Approve publishing”，模型执行后仍被分类器拒绝，形成死循环。 | 3 评论，直接指向 Auto Mode 审批机制与分类器状态不同步。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/115999) |
| #116655 | [BUG] Windows 重启后 Remote Control 不恢复于现有 Code 会话 | 桌面应用或 PC 重启后，所有已有 Code 会话的 Remote Control 均重置为关闭，需逐个手动重启。 | 4 评论，与 #113321（Linux）和 #113033（Windows）同属“重启/睡眠后丢失远程连接”类。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/116655) |
| #113321 | [BUG] Desktop (Linux): 每次应用重启后 Remote Control 全部掉线且不恢复 | Linux 无应用内更新器，每次外部更新即重启，导致远程控制状态无法持久化。 | 4 评论，2 👍，Linux 桌面用户的特定痛点，与跨平台 Remote Control 稳定性相关。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/113321) |

---

## 4. 重要 PR 进展

过去 24 小时内仓库无 Pull Request 更新（共 0 条），本节暂无可报道内容。建议关注后续合并与 Remote Control、权限分类器相关的修复 PR。

---

## 5. 功能需求趋势

从近 24 小时更新的 Issues 中，可提炼出以下社区关注方向：

1. **Remote Control 远程会话稳定性（最高频）**  
   占据 Issue 列表的大半壁江山，涵盖 Windows/macOS/Linux 全平台。核心诉求包括：空闲/睡眠/重启后自动重连、跨会话保持连接状态、移动端启动文件夹数量上限提升、支持 Code Mode 等。说明远程协作已成为 Claude Code 桌面端的核心使用场景，但当前状态持久性较弱。

2. **Auto Mode 权限分类器与审批机制**  
   多个 Issue 反映分类器拦截用户已显式授权的操作，且缺乏“一次性批准”或“覆盖分类器”的通道。在跨会话（协调器 → 子会话）和 Remote Control 场景下，权限上下文传递尤为薄弱，影响自动化代理的可用性。

3. **桌面端本地化与国际化（i18n）**  
   思考摘要语言错误渲染（日语会话出现简体中文）等问题，提示多语言支持仍需打磨。

4. **插件与项目作用域生命周期管理**  
   如项目目录删除后 `installed_plugins.json` 中的条目未被清理，反映用户对配置漂移和磁盘空间（如 Cowork VM 根分区填满）的关注开始增加。

---

## 6. 开发者关注点（痛点总结）

- **Remote Control 状态不持久**：无论是空闲掉线、系统睡眠、应用重启还是 PC 重启，远程控制开关均容易重置，且缺乏一键恢复机制，严重依赖远程办公的开发者体验受损。
- **Auto Mode 审批死循环**：用户在聊天中显式批准后，分类器仍拒绝执行，且无法针对单次操作覆盖，只能退出 Auto Mode 或手动编辑允许规则，降低了自动模式的实用性。
- **跨会话权限不同步**：协调器/主会话的授权未能正确传递到 Remote Control 线程或子会话，导致多代理协作场景下频繁中断等待审批。
- **平台差异化问题**：Windows 缺乏应用内更新导致每次重启都丢失远程连接；Linux 缺乏内置 updater 使每次外部更新都变成完整重启；macOS 存在空闲断连后需本机交互才能恢复的限制。

---

**报告生成时间**: 2026-12-27  
**数据截止**: 2026-12-26 24 小时内更新内容

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-27  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

2026 年 12 月 27 日，OpenAI Codex 社区围绕 **订阅配额与访问权限**、**跨平台稳定性（Windows/macOS/iOS）** 以及 **MCP 子代理资源管理** 展开激烈讨论。TypeScript SDK 持续收到一批由自动化机器人提交的修复 PR，主要聚焦 App Server 生命周期、权限继承与通知机制；Rust 侧则发布了 `0.181.0-alpha.23` 预览版。

---

## 2. 版本发布

| 版本 | 发布时间 | 说明 |
|------|---------|------|
| `rust-v0.181.0-alpha.23` | 2026-12-27 | Rust 侧预览版发布，版本号 `0.181.0-alpha.23`。具体变更未在发布说明中详细列出，建议开发者关注后续 Changelog。 |

> 暂无其他稳定版本发布，社区主要活动集中在 Issue 讨论与 TypeScript SDK 的增量修复上。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数、代表性）筛选，涵盖订阅、安全误报、跨平台稳定性与 MCP 架构等核心议题。

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #58530 | December 2026 usage limits: preserve access to ChatGPT High and Codex/Work on Plus | Plus 订阅用户呼吁保留对 ChatGPT High 及 Codex/Work 的访问权限，避免被新配额政策边缘化。 | **最高热度**：272 条评论、270 👍，社区对订阅分层与权益保障高度敏感。 | [查看 Issue](https://github.com/openai/codex/issues/58530) |
| #67539 | The massive false-positive cybersecurity flags | Codex App (v0.177.3, ArchLinux) 在合法开发场景中频繁触发网络安全误报，影响 Pro 订阅用户正常使用。 | 24 条评论，安全误报成为 CLI/App 使用的主要痛点。 | [查看 Issue](https://github.com/openai/codex/issues/67539) |
| #17574 | Subagents leak stdio MCP helper trees in Codex App | 子代理（Subagents）在 macOS 上泄漏 stdio MCP 辅助进程树，`xcodebuildmcp` 和 `chrome-devtools-mcp` 无限期累积，导致资源占用。 | 17 条评论，MCP 架构的资源泄漏问题引发开发者对长期运行稳定性的担忧。 | [查看 Issue](https://github.com/openai/codex/issues/17574) |
| #67707 | [Regression] Preserve legacy Goal mode for models that do not support Persistent | 近期 PR 移除了 TUI 新会话中的传统 Goal 工作流，使用不支持 Persistent 模式的模型时，`/goal` 命令强制切换模型。 | 15 条评论、17 👍，TUI/CLI 用户对工作流回归（Regression）反应强烈。 | [查看 Issue](https://github.com/openai/codex/issues/67707) |
| #8537 | Codex in PowerShell should handle a command prefix correctly | Windows PowerShell 中，Codex CLI 无法正确处理命令前缀，用户需逐条批准 `dotnet` 等操作，严重影响交互效率。 | 9 条评论、16 👍，Windows 终端兼容性问题持续存在。 | [查看 Issue](https://github.com/openai/codex/issues/8537) |
| #60521 | Windows: Chrome 157 password and cookie imports fail | Windows 版 Codex App (MSIX 26.1103.7773.0) 导入 Chrome 157 密码与 Cookie 时失败，提示 "unsupported Chrome key data"。 | 8 条评论，跨浏览器数据迁移在 Windows 上仍不稳定。 | [查看 Issue](https://github.com/openai/codex/issues/60521) |
| #68046 | Stop unpredictable weekly quota resets and implement a fixed reset schedule | 付费用户反馈每周配额重置时间不可预测，建议实施固定重置计划，避免出行等场景下配额浪费。 | 7 条评论，配额透明度与可预测性是付费用户关注焦点。 | [查看 Issue](https://github.com/openai/codex/issues/68046) |
| #63099 | TUI image sidebar shows “Image preview unavailable” in Windows Terminal on WSL | Windows Terminal + WSL 环境下，TUI 侧边栏图片预览因 `TIOCGWINSZ` 返回零像素尺寸而不可用。 | 7 条评论、5 👍，WSL 下的终端兼容性与媒体预览功能需改进。 | [查看 Issue](https://github.com/openai/codex/issues/63099) |
| #55329 | macOS desktop repeatedly navigates from active conversation to New Chat | macOS 桌面应用 (v26.1013.40934) 每隔约 10 秒自动从当前对话跳转至“新建对话”，会话状态丢失。 | 5 条评论，更新于 12-27，macOS 稳定性问题近期仍在持续。 | [查看 Issue](https://github.com/openai/codex/issues/55329) |
| #70190 | [Dots][iOS/iPadOS] Push notifications suddenly stopped since December 19, 2026 | iOS/iPadOS 上 Dots 推送通知自 12 月 19 日起突然停止，macOS 端正常，用户未删除或重建设备。 | 5 条评论、4 👍，移动端推送可靠性成为新近关注点。 | [查看 Issue](https://github.com/openai/codex/issues/70190) |

---

## 4. 重要 PR 进展（精选 10 条）

过去 24 小时内更新的 PR 多为 TypeScript SDK 的增量修复，由 `@copyberry[bot]` 提交，均已关闭（CLOSED），说明正在快速迭代 SDK 稳定性。

| # | 标题 | 功能/修复说明 | 状态 | 链接 |
|---|------|-------------|------|------|
| #70985 | Launch the TypeScript SDK app server from the caller’s directory | 从调用者目录启动 App Server，避免相对启动器路径解析异常；显式传递目录可防止旧服务器持久化项目信任。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70985) |
| #70984 | Keep command sessions alive across TypeScript SDK turns | 修复每轮结束后关闭 `codex app-server` 导致运行中命令中断的问题；保留会话 ID 后可恢复进程。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70984) |
| #70980 | Guard workspace logins against inherited API keys in the TypeScript SDK | 防止继承的 `CODEX_API_KEY` 静默切换工作区登录及其策略；修复 keyring 登录不可用时的签出状态报告。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70980) |
| #70978 | Expose typed turn notifications in the TypeScript SDK | 暴露类型化的轮次通知，包含实时命令输出、终端交互与重试详情（如 `params.willRetry`）。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70978) |
| #70979 | Preserve TypeScript SDK permissions across symlinks and thread resumes | 修复 `workingDirectory` 为软链接时，App Server 在目标目录启动导致写入授权解析错误的问题。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70979) |
| #70977 | Preserve final answers and streamed item state in the TypeScript SDK | 避免将评论误作为最终答案；防止流式条目被消费者意外变更导致答案重复发送。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70977) |
| #70974 | Keep Markdown rendered for line-only jumps in the TUI sidebar | 修复 TUI 侧边栏打开 Markdown 行号链接时切换到源码视图的问题；追踪源码位置与渲染位置的映射。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70974) |
| #31045 | Defer MCP auth discovery until startup failure | 将网络依赖的 OAuth 发现从会话初始化中移出，仅在启动失败时执行，防止可选 HTTP MCP 服务器不可用时阻塞线程创建。 | OPEN | [查看 PR](https://github.com/openai/codex/pull/31045) |
| #70850 | Use `ExtensionMetrics` for the web search payload size histogram | 将可选指标提供方传递给 `WebSearchTool`，记录序列化结果大小，移除 Web Search 扩展对 `codex-otel` 的直接依赖。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70850) |
| #70849 | Fix a race in the Sixel preview tests | 修复 Sixel 预览测试中的竞态条件，通过 `thread_source` 匹配请求，确保标题与图像分别正确分配给 `thread_title` 和 `user`。 | CLOSED | [查看 PR](https://github.com/openai/codex/pull/70849) |

---

## 5. 功能需求趋势

从近 24 小时及历史更新的 Issues 中，可提炼出以下社区关注方向：

1. **订阅配额与权益透明化**  
   用户强烈要求固定每周配额重置时间（#68046），并保留 Plus 订阅对高级模型与 Codex/Work 的访问（#58530）。付费用户对配额不透明、重置不可预测的不满情绪集中爆发。

2. **跨平台稳定性（Windows / macOS / iOS）**  
   Windows 侧集中在 PowerShell 命令前缀（#8537）、Chrome 凭据导入（#60521）、沙盒进程创建失败（#70981）及 Skydive 鼠标注入死锁（#70973）；macOS 侧关注会话自动跳转（#55329）、Work 会话沙盒权限失效（#65393）及桌面应用与 CLI 守护

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-27)

## 今日速览

今日 Gemini CLI 社区围绕 **子代理（Subagent）架构增强** 与 **安全加固** 展开密集活动。虽然过去 24 小时无新版本发布，但社区提交了多个 P1/P2 级别的修复 PR，涉及会话数据保护、Git 环境变量注入防护、沙箱路径读取等核心稳定性问题；同时，关于子代理嵌套调用、AST 感知代码读取、浏览器代理弹性等功能的 Issue 持续获得关注，反映出开发者正在推动 CLI 从简单助手向更自主、更安全的代理平台演进。

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（Top 10）

| # | 标题 | 优先级/类型 | 评论 | 核心看点 |
|---|------|-------------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 / Bug | 14 | 子代理在达到最大轮次后仍错误上报 `status: "success"`，掩盖任务中断，直接影响代理可靠性与任务追溯。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 / Enhancement | 9 | 提出零依赖 OS 沙箱，以更安全地释放模型对原生 POSIX 工具（grep/sed/awk 等）的亲和性，是安全与能力的平衡尝试。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / Feature | 8 | 浏览器代理在持久会话锁定时采用“快速失败”策略，社区期望自动接管与锁恢复机制以提升可用性。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 探索 AST 感知的文件读取/搜索/代码映射，旨在减少上下文膨胀并提升代码定位精度。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 模型很少主动调用自定义技能与子代理，仅在显式指令下才使用，影响自动化编排体验。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 5 | Wayland 环境下浏览器子代理失效，涉及桌面环境兼容性，对 Linux 桌面用户影响明显。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型在工作区随机位置生成临时脚本，增加清理与提交负担，亟需输出路径约束。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / Customer Issue | 4 | 代理可能执行 `git reset --force` 等破坏性操作，社区呼吁增加安全拦截与替代方案提示。 |
| [#21000](https://github.com/google-gemini/gemini-cli/issues/21000) | Experiment with using native file tools for creating and maintaining the task tracker | P3 / Bug | 4 | 当前任务追踪依赖上下文内存，导致会话间记忆丢失与 Token 浪费，提议改用持久化文件 CRUD。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过阈值时触发 400 错误，反映工具作用域限制与上下文管理仍需优化。 |

---

## 重要 PR 进展（Top 10）

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#31078](https://github.com/google-gemini/gemini-cli/pull/31078) | feat(core): allow subagents to invoke subagents with bounded depth | OPEN | 允许子代理调用其他子代理（或自身递归），通过 frontmatter 选择加入，并保留默认工具隔离、PolicyEngine 规则及嵌套深度上限，是子代理编排能力的重要扩展。 |
| [#31074](https://github.com/google-gemini/gemini-cli/pull/31074) | fix(cli): protect retained sessions from short-ID suffix expansion during cleanup | OPEN (P1) | 修复会话清理时因短 ID 前缀冲突导致有效会话被误删的数据丢失 Bug，直接关系用户对话历史安全。 |
| [#31070](https://github.com/google-gemini/gemini-cli/pull/31070) | fix(core,cli): strip execution-affecting GIT_* env vars in internal git and workspace .env | OPEN (P1, Security) | 清理内部 Git 操作与工作区 `.env` 中的 `GIT_*` 环境变量，防止注入攻击，强化供应链与执行安全。 |
| [#31073](https://github.com/google-gemini/gemini-cli/pull/31073) | fix(hooks): intersect BeforeToolSelection allowlists and stop sequential hooks on block | OPEN | 钩子聚合器改为对 `allowedFunctionNames` 取交集而并集，防止单个钩子扩大限制范围，并支持阻塞后续钩子，提升钩子系统可预测性。 |
| [#31008](https://github.com/google-gemini/gemini-cli/pull/31008) | fix(sandbox): read denied paths with spaces and non-ASCII letters in full | OPEN | 修复沙箱拒绝路径中包含空格或非 ASCII 字符时被截断的问题，避免访问请求误指向更广泛目录（如家目录）。 |
| [#30926](https://github.com/google-gemini/gemini-cli/pull/30926) | fix(core): harden uniq output operand and rg option checks in commandSafety | OPEN | 对 `uniq` 命令输出操作数与 ripgrep 参数进行更严格的安全校验，拒绝危险参数与工作区逃逸路径。 |
| [#30961](https://github.com/google-gemini/gemini-cli/pull/30961) | fix(acp): show checkpoint names in the restore list | OPEN | 修复 ACP `/restore list` 显示 `Unknown` 与 1970 年日期的问题，现正确列出检查点名称，改善恢复体验。 |
| [#31068](https://github.com/google-gemini/gemini-cli/pull/31068) | fix(core): support BOM-encoded memory files when loading GEMINI.md | OPEN | 加载 `GEMINI.md` 及其 `@` 导入时支持 BOM 编码（UTF-16/UTF-32/UTF-8 BOM），修复多语言环境下的内存文件解析失败。 |
| [#31069](https://github.com/google-gemini/gemini-cli/pull/31069) | feat(cli): add --prompt-interactive-fd to read initial prompt from an fd | OPEN | 新增 `--prompt-interactive-fd` 参数，允许启动器通过文件描述符传入初始交互提示，同时保持 stdin 用于终端交互与授权对话。 |
| [#30786](https://github.com/google-gemini/gemini-cli/pull/30786) | fix(core): preserve oversized single-line background output | OPEN | 修复后台进程日志读取时丢失单超长行输出的问题，确保单行超大日志不会返回空内容。 |

---

## 功能需求趋势

从近期 Issue 与 PR 可归纳出以下社区关注方向：

1. **子代理编排与自主性增强**  
   子代理嵌套调用（#31078）、主动使用技能与子代理（#21968）、子代理轨迹可见与共享（#22598）、本地子代理后台化（#22741）等需求集中，表明开发者希望构建更复杂的多代理工作流。

2. **代码理解精度与上下文效率**  
   AST 感知的文件读取/搜索/映射（#22745、#22746、#22747）、战术性提取（Tactful Extraction，#19561）、原生文件工具维护任务追踪（#21000、#18836），均指向降低 Token 浪费、提升代码定位精度的需求。

3. **安全沙箱与破坏性操作防护**  
   零依赖 OS 沙箱（#19873）、Git 环境变量注入防护（#31070）、命令安全加固（#30926）、阻止破坏性 Git 操作（#22672），体现社区对代理自主执行安全边界的高度关注。

4. **跨平台与环境兼容性**  
   Wayland 下浏览器代理失效（#21983）、Cloud Shell Lab 账户 API 错误（#18062），反映在非标准桌面环境与云终端中的适配仍是短板。

5. **会话与状态持久化**  
   会话清理误删（#31074）、检查点名称显示（#30961）、持久化任务追踪（#18836），说明用户对跨会话记忆与状态可恢复性的期待在提升。

---

## 开发者关注点（痛点与高频需求）

- **子代理可靠性**：子代理在达到 `MAX_TURNS` 后仍上报成功（#22323），导致中断被掩盖，是当前最高优先级的稳定性缺陷之一。
- **工具数量上限导致错误**：工具超过阈值时出现 400 错误（#24246），开发者期望更智能的工具作用域限制。
- **工作区污染**：模型在随机位置生成大量临时脚本（#23571），增加清理负担，亟需输出路径约束或沙箱隔离。
- **破坏性命令缺乏拦截**：代理可能执行 `git reset --force` 等危险

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-27)

## 今日速览

OpenCode 今日发布了 Rust 编写的原生终端客户端 `opencode-native` 预览版（v0.1.0-preview.10），标志着桌面端客户端生态向原生实现迈出重要一步。社区活跃度保持高位，16 个 Issue 与 50 个 PR 在过去 24 小时内更新，其中免费层限制问题（#59387）持续引发广泛讨论，多个核心模块（Anthropic 流处理、自动化时间解析、MCP 工具签名）的 Bug 已通过 Contributor PR 快速修复并合入。

## 版本发布

**cli-rs-v0.1.0-preview.10 — opencode-native 0.1.0-preview.10**

- 发布全新终端客户端 `opencode-native`，使用 Rust 编写，界面与操作逻辑沿用现有 `opencode` TUI，并内置相同的后端服务器。
- 当前为预览版，已在 Linux x64 上验证，并在 Linux 与 Windows CI 中运行完整测试套件；macOS 与 Windows 支持情况尚在持续跟进中。

[查看 Release 详情](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.10)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #59387 | [zen] Free tier issues: read this first | 免费层使用量超限、订阅提示、免费消息不重置等问题的主汇总楼 | 评论 531 条，👍 38，社区高度关注订阅与计费体验 | [链接](https://github.com/anomalyco/opencode/issues/59387) |
| #52297 | [FEATURE]: Inter session communication | 请求实现跨会话聊天与 Agent 别名，支持会话间通信 | 评论 9 条，👍 7，属于长期功能需求 | [链接](https://github.com/anomalyco/opencode/issues/52297) |
| #60312 | plugin: local plugin stuck on stale failed load after rebuild | 本地插件通过 `tsc` 重建后卡在“加载失败”，报错引用已不存在的代码 | 评论 5 条，已复现，影响插件开发体验 | [链接](https://github.com/anomalyco/opencode/issues/60312) |
| #76476 | [FEATURE]: mini: add slash commands for Ctrl+P actions | 为 Mini 客户端添加与主 TUI 同名的斜杠命令（如 `/models`） | 评论 4 条，新创建的功能请求 | [链接](https://github.com/anomalyco/opencode/issues/76476) |
| #76486 | console: enabled NVIDIA BYOK image models return disabled in /api/v2/config | NVIDIA BYOK 图像模型在 UI 显示启用，但配置接口返回 `disabled: true`，导致模型不可见 | 评论 3 条，影响 NVIDIA 模型用户 | [链接](https://github.com/anomalyco/opencode/issues/76486) |
| #76217 | Desktop: loopback and HTTPS tunnel to the same backend duplicate Recent and Projects | 桌面端本地连接与 HTTPS 隧道指向同一后端时，最近会话与项目出现重复 | 评论 2 条，Windows 平台特定问题 | [链接](https://github.com/anomalyco/opencode/issues/76217) |
| #76483 | cli: opencode stats prints 1000k instead of 1m | `opencode stats` 数值单位选取在四舍五入之前进行，导致 999,950~999,999 显示为 `1000k` | 评论 2 条，已有修复 PR 跟进 | [链接](https://github.com/anomalyco/opencode/issues/76483) |
| #76488 | Ending Anthropic Messages streams at message_stop drops HTTP/1.1 keep-alive | 在 `message_stop` 处提前结束 Anthropic 流会导致 HTTP/1.1 保持连接丢失，为回归问题 | 评论 2 条，已关闭，相关 PR 已回滚有问题的提交 | [链接](https://github.com/anomalyco/opencode/issues/76488) |
| #76481 | core: automation times ending in GMT are read in the automation's time zone | 以 GMT 结尾的自动化时间被错误按本地时区解析，导致触发时间偏移 | 评论 2 条，已复现，Windows 平台报告 | [链接](https://github.com/anomalyco/opencode/issues/76481) |
| #76479 | codemode: tool signature is unknown when the input schema has anyOf of required | Code Mode 中工具输入 schema 同时包含 `properties` 与 `anyOf/oneOf` 的 `required` 时，模型看到的签名为 `unknown` | 评论 2 条，影响 MCP/Code Mode 工具调用准确性 | [链接](https://github.com/anomalyco/opencode/issues/76479) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #76494 | feat(ai-rs): enable HTTP/2 negotiation on default reqwest transport | CLOSED | 为 `opencode-ai` 默认 `ReqwestTransport` 启用 HTTP/2 协商（TLS ALPN，自动回退 HTTP/1.1） | [链接](https://github.com/anomalyco/opencode/pull/76494) |
| #76449 | fix(ai): close overlapping Anthropic Messages fragments in order | OPEN | 修复 Gemini on Vercel AI Gateway 在思考块与摘要块重叠时导致会话失败的问题 | [链接](https://github.com/anomalyco/opencode/pull/76449) |
| #76493 | fix(cli): pick the stats number unit after rounding | OPEN | 修复 `opencode stats` 单位选取逻辑，先四舍五入再选择单位，避免 `1000k`/`1000m` 异常显示 | [链接](https://github.com/anomalyco/opencode/pull/76493) |
| #76491 | fix(ai): read Anthropic Messages streams to EOF to keep HTTP/1.1 keep-alive | CLOSED | 回滚 #75889，恢复读取 Anthropic 流至 EOF，修复 keep-alive 连接丢失问题 | [链接](https://github.com/anomalyco/opencode/pull/76491) |
| #76489 | fix(ai): revert ending Anthropic replies at message_stop | CLOSED | 回滚提交 `ccc677e3`，不再在 `message_stop` 时提前终止 Anthropic 回复 | [链接](https://github.com/anomalyco/opencode/pull/76489) |
| #76490 | fix(core): read automation times ending in GMT or UTC as instants | OPEN | 修复 `parseTime` 将 GMT/UTC 结尾时间错误按本地时区解析，改为按瞬间处理 | [链接](https://github.com/anomalyco/opencode/pull/76490) |
| #76487 | fix(codemode): keep properties beside required-only anyOf/oneOf | OPEN | 保留 `properties` 与仅包含 `required` 的 `anyOf/oneOf` 并存时的属性定义，避免工具签名显示为 `unknown` | [链接](https://github.com/anomalyco/opencode/pull/76487) |
| #76484 | fix(cli): round stats numbers up to the next unit | OPEN | 修复 `opencode stats` 数值四舍五入后单位选取问题，统一显示逻辑 | [链接](https://github.com/anomalyco/opencode/pull/76484) |
| #76482 | fix(core): keep the offset of GMT automation times | OPEN | 修复 GMT 结尾自动化时间被当作墙上时钟时间处理，保留时区偏移量 | [链接](https://github.com/anomalyco/opencode/pull/76482) |
| #76480 | fix(codemode): keep properties beside required-only unions | OPEN | 修复工具输入 schema 中 `properties` 与 `anyOf/oneOf` 的 `required` 列表共存时，模型无法看到参数名与类型的问题 | [链接](https://github.com/anomalyco/opencode/pull/76480) |

---

## 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **跨会话与多客户端体验**  
   #52297（跨会话通信/Agent 别名）与 #76476（Mini 斜杠命令）表明用户希望在不同会话、不同客户端（TUI/Mini/Desktop/Web）之间获得一致的操作体验与信息流转能力。

2. **桌面端原生化与多平台适配**  
   `opencode-native` 的发布配合 #76217（Desktop 重复会话问题）与 #76481（Windows 自动化时区问题），显示社区正在推动桌面客户端从 Web 包装向原生实现过渡，并修复 Windows/WLS 平台特有的网络与时区兼容性问题。

3. **模型提供商与协议稳定性**  
   #76486（NVIDIA BYOK 模型配置不一致）、#76488/#76489（Anthropic 流处理回滚）、#76494（HTTP/2 协商）反映出对多模型提供商（NVIDIA、Anthropic、Gemini）适配及流式传输稳定性的高度关注。

4. **插件与 MCP 工具链成熟度**  
   #60312（插件重建后加载失败）与 #76479/#76487（Code Mode 工具签名解析）显示插件开发者与 MCP 工具使用者正在暴露 schema 解析、热重建、缓存失效等痛点。

---

## 开发者关注点

1. **免费层与订阅计费体验**  
   #59387 作为社区讨论最活跃的 Issue（531 条评论），持续收集免费额度超限、订阅状态不同步、重置机制失效等反馈，是当前社区情绪最集中的痛点。

2. **核心模块回归问题**  
   Anthropic Messages 流处理（#76488）的回滚提醒团队：对流式协议的微小改动可能引发连接保持（keep-alive）等底层网络回归，需更严格的端

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报

**日期**: 2026-12-27  
**数据来源**: [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

---

## 1. 今日速览

过去 24 小时，Deepseek Harness 发布了 3 个版本（`v0.4.0-rc.1`、`v0.4.0-alpha.3`、`v0.4.0-alpha.2`），集中在 0.4.0 系列的迭代。核心更新聚焦于会话全文搜索、辅助模型配置、多工作区支持以及长会话界面性能优化。同期社区 Issues 和 Pull Requests 更新为 0，未出现新的社区讨论或代码合并活动。

---

## 2. 版本发布

### dsh-v0.4.0-rc.1（0.4.0 系列首个候选版本）

作为自 `v0.3.0-rc.5` 以来的主要版本，本次 RC 版本汇总了大量用户与开发者相关变更：

**新增功能**
- **会话全文搜索**：侧边栏支持搜索会话标题、正文、思考过程及工具调用内容，并接入模型搜索工具。贡献者：[@Magolor](https://github.com/Magolor)
- **辅助模型配置**：可在标题、翻译、时间线和自动审查等功能中按任务选择模型，迁移方式详见升级指南。贡献者：[@tianyicui](https://github.com/tianyicui)
- **工作区多目录支持**：工作区现支持配置多个本地目录。贡献者：[@LegGasai](https://github.com/LegGasai)

**体验优化**
- 长会话界面在输入、加载、切换侧栏时的流畅度得到改善。

### dsh-v0.4.0-alpha.3

**体验优化**
- 改善长会话界面在输入、加载、切换侧栏时的流畅度。贡献者：[@imccyu](https://github.com/imccyu)

**问题修复**
- 修复上下文压缩摘要请求未沿用当前会话推理档位，导致提示缓存失效的问题。贡献者：[@grllll](https://github.com/grllll)

**其他变更**
- 调整自定义消息来源 `MessageSourceMap` 合并声明来源为 `@deepseek-ai/dsh-llm/types`，请按升级指南迁移。贡献者：[@imccyu](https://github.com/imccyu)

### dsh-v0.4.0-alpha.2

**新增功能**
- 会话全文搜索（同上，侧边栏可搜索标题、正文、思考和工具调用内容，并接入模型搜索工具）。贡献者：[@Magolor](https://github.com/Magolor)

**体验优化**
- 改善长会话界面在滚动、输入、输出、切换时的流畅度。贡献者：[@imccyu](https://github.com/imccyu)
- 改善插件与连接器推荐卡布局、间距、图标和异常处理。贡献者：[@Yifffan](https://github.com/Yifffan)
- 聊天文本引用优化引用检测机制，保留正文的 Markdown 格式。贡献者：[@yudshj](https://github.com/yudshj)
- 新会话沿用智能体团队协作开关状态。

---

## 3. 社区热点 Issues

**过去 24 小时内无 Issues 更新（共 0 条）。**

由于该时间窗口内没有新增或更新的 Issue，无法列出社区热点 Issues。建议关注仓库的 [Issues 页面](https://github.com/deepseek-ai/deepseek-harness/issues) 以获取后续社区讨论动态。

---

## 4. 重要 PR 进展

**过去 24 小时内无 Pull Requests 更新（共 0 条）。**

同期未有新的 Pull Request 提交或合并，代码变更主要通过上述 Release 版本集中发布。可通过 [Pull Requests 页面](https://github.com/deepseek-ai/deepseek-harness/pulls) 跟踪后续代码合并进度。

---

## 5. 功能需求趋势

基于本次 0.4.0 系列版本的发布内容，可推断社区及开发团队当前关注的功能方向如下：

| 趋势方向 | 具体体现 | 相关贡献者 |
|---------|---------|-----------|
| **会话管理与检索能力** | 会话全文搜索（标题、正文、思考、工具调用）、多工作区目录支持 | @Magolor, @LegGasai |
| **模型配置灵活性** | 辅助模型按任务选择（标题、翻译、时间线、自动审查）、推理档位与提示缓存修复 | @tianyicui, @grllll |
| **长会话性能优化** | 界面滚动、输入、加载、侧栏切换流畅度优化；上下文压缩摘要缓存修复 | @imccyu |
| **插件与连接器生态** | 推荐卡布局、间距、图标及异常处理优化 | @Yifffan |
| **智能体协作体验** | 新会话沿用智能体团队协作开关状态；聊天文本引用 Markdown 格式保留 | @yudshj |

---

## 6. 开发者关注点

从本次发布的变更和修复中，可提炼出以下开发者痛点与高频需求：

1. **长会话下的界面卡顿与缓存失效**：多个版本反复优化长会话的滚动、输入、加载流畅度，并修复了因推理档位不一致导致的提示缓存失效问题，说明长上下文场景下的性能与缓存一致性是开发者关注的核心痛点。
2. **多模型协作与任务隔离**：辅助模型配置的引入，表明开发者希望在同一会话中为不同子任务（标题生成、翻译、审查等）灵活指定模型，以降低成本并提升效果。
3. **会话数据的可检索性与组织性**：全文搜索覆盖思考过程和工具调用内容，以及多工作区目录支持，反映出开发者在处理大量会话时，对检索效率和数据组织方式的需求日益增长。
4. **插件/连接器集成体验**：推荐卡的布局与异常处理优化，显示社区对第三方插件与模型连接器的集成稳定性和交互体验有明确改进诉求。

---

> **说明**：本日报基于 GitHub 仓库 `deepseek-ai/deepseek-harness` 在 2026-12-27 过去 24 小时内的公开 Release、Issues 和 Pull Requests 数据生成。由于该时间窗口内 Issues 和 PR 更新数量均为 0，相关章节暂无具体条目，趋势分析基于发布版本的变更内容进行推断。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-27  
**仓库**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 12 月 26 日连续发布两个 Canary 版本（v1.1.1+canary），主要面向 macOS Apple Silicon 桌面端用户。社区活跃度保持高位，12 个 Issue 与 50 个 PR 在过去 24 小时内更新，核心讨论集中在 **桌面端冷启动失败、上下文压缩锁竞争、Slack 消息重放、以及实时桌面 Copilot 功能** 等方向。性能优化与稳定性修复成为当前开发主线。

---

## 2. 版本发布

过去 24 小时发布了两个 Canary 版本，均基于 `v1.1.1`：

| 版本标签 | 发布时间 | 平台 | 下载 |
|---------|---------|------|------|
| `canary.20261226T205946Z-v1.1.1` | 2026-12-26 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousresearch.com/...) |
| `canary.20261226T064437Z-v1.1.1` | 2026-12-26 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousresearch.com/...) |

> 注：当前仅展示 macOS 桌面端下载链接，具体变更日志未在 Release 描述中详细列出，建议关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（精选 10 条）

以下 Issue 按社区关注度（评论数、点赞数、严重程度）及技术影响力筛选：

| # | 标题 | 核心内容 | 为何重要 | 链接 |
|---|------|---------|---------|------|
| #131743 | Codex 长任务首次进度停滞，与压缩相关 | 长时间、工具密集型 Codex 会话出现 300 秒首次实质性进度停滞，初始流事件正常但未识别为实质性进度，导致取消重试。 | 涉及长任务稳定性与上下文压缩机制，评论数最高（17 条），直接影响复杂编码工作流。 | [查看](https://github.com/NousResearch/hermes-agent/issues/131743) |
| #170370 | 实时桌面 Copilot（语音 + 实时屏幕），Skydive 风格 | 请求新增“实时桌面 Copilot”模式：通过语音与 Hermes 交互，同时它能近实时观察并操作屏幕，支持 macOS/Windows/Linux。 | 社区点赞数最高（5 👍），代表用户对多模态桌面自动化的强烈需求，已有多个相关 PR 跟进。 | [查看](https://github.com/NousResearch/hermes-agent/issues/170370) |
| #118349 | Slack 线程父消息重放为新用户轮次 | Slack Socket Mode 下，网关重启后父消息的 `message_changed` 事件会被重新当作新用户消息处理。 | 涉及多平台消息网关的状态一致性，评论数 10 条，对 Slack 集成用户影响显著。 | [查看](https://github.com/NousResearch/hermes-agent/issues/118349) |
| #161692 | Windows 桌面冷启动在 ~75s 确认截止处几乎总是失败 | Windows 冷启动后首次启动桌面应用几乎必然失败，显示“网关启动（截止）”覆盖层，但重试即可成功。 | P2 级别 Windows 特有启动缺陷，影响首次用户体验，评论 7 条。 | [查看](https://github.com/NousResearch/hermes-agent/issues/161692) |
| #175771 | 准备压缩延迟导致轮次以“压缩锁被其他路径持有”结束 | 12 月 23 日更新后，长工具使用轮次可能以 `compression_deferred` 软回复结束，提示会话压缩锁已被占用。 | 与最近合并的 PR #175249 直接相关，属于回归风险，P2 级别，评论 7 条。 | [查看](https://github.com/NousResearch/hermes-agent/issues/175771) |
| #172750 | v1.0.7 Docker 镜像记录 py<3.14 限定的 neutts 依赖 | Docker 镜像在 Python 3.14 环境中记录了仅限 Python <3.14 的 `neutts` 依赖，导致阶段 2 依赖刷新失败，`honcho-ai` 等插件依赖丢失。 | 影响 Docker 部署与插件生态，P2 级别，评论 5 条。 | [查看](https://github.com/NousResearch/hermes-agent/issues/172750) |
| #161921 | 网关 /model：自定义端点在未提供 api_key 时探测模型列表 | Telegram 等平台上，`provider: custom` 端点的 `/model` 命令因未携带 `model.api_key` 而无法获取模型列表，尽管推理正常。 | 涉及网关认证与自定义提供商配置，P2 级别，评论 3 条。 | [查看](https://github.com/NousResearch/hermes-agent/issues/161921) |
| #173308 | CLI 右箭头在轮次后输入时无响应 | 经典 CLI 编曲器中，第一轮代理回合完成后，右箭头键在文本存在时不再移动插入符，因绑定读取了未分配的 `_input_area`。 | CLI 交互缺陷，P2 级别，影响终端用户日常输入体验，评论 3 条。 | [查看](https://github.com/NousResearch/hermes-agent/issues/173308) |
| #176977 | 密文脱敏不识别 Cloudflare 前缀 API 令牌 | `security.redact_secrets` 未包含 Cloudflare 令牌前缀（`cfat_`, `cfut_`, `cfk_`, `cfast_`），导致令牌泄露至模型上下文和会话存储。 | 安全类缺陷（P3），直接涉及敏感信息泄露风险，需尽快修复脱敏规则。 | [查看](https://github.com/NousResearch/hermes-agent/issues/176977) |
| #169310 | HUD 表面注释未传递至桌面会话模型 | 桌面 HUD 模式下的每轮注释未到达模型，网关路径缺失来自 #127701 的延迟工具修复。 | 已关闭，但反映桌面 HUD 与模型上下文集成的持续问题，值得关注后续回归。 | [查看](https://github.com/NousResearch/hermes-agent/issues/169310) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复说明 | 状态 | 链接 |
|---|------|------|--------------|------|------|
| #174476 | 修复桌面：为 TUI 来源会话的桌面轮次提供客户端表面工具集 | Bug 修复 | 修复 TUI 创建的会话在桌面端继续时，未合并客户端表面工具集（`desktop_ui`, `catalog`），导致缺少 `desktop_*` 工具。 | Open | [查看](https://github.com/NousResearch/hermes-agent/pull/174476) |
| #154467 | 桌面 i18n：完成俄语桌面本地化（挽救 #123391） | 功能 | 补全俄语桌面 UI 本地化，当前约 1,370 个键缺失，61 个键与英文相同，显著提升俄语用户体验。 | Open | [查看](https://github.com/NousResearch/hermes-agent/pull/154467) |
| #176984 | 网关性能：空闲网关携带多个代理时 CPU 使用减半 | 性能 | 空闲网关不再每隔几秒打开每个代理的数据库轮询，仅在数据库变化时访问。40 个代理场景下空闲 CPU 使用减半。 | Open | [查看](https://github.com/NousResearch/hermes-agent/pull/176984) |
| #176970 | 仪表盘性能：一次性读取设置以加速消息页面加载 | 性能 | 消息页面加载不再为每个聊天平台重复读取整个设置文件，大型设置文件下页面加载从 3.3 秒大幅缩短。 | Open | [查看](https://github.com/NousResearch/hermes-agent/pull/176970) |
| #176987 | 桌面：在 Gemini Live 通话中共享屏幕 | 功能 | 新增“与 Gemini 共享屏幕”可选控件，为实时 Copilot 提供屏幕输入能力，不包含桌面控制。 | Open | [查看](https://github.com/NousResearch/hermes-agent/pull/176987) |
| #176986 | 上下文性能：粘贴模型文件或存档链接不再阻塞消息 | Bug 修复 | 粘贴模型文件/存档链接不再导致消息阻塞超过一分钟，代理会被告知该链接为可通过工具获取的二进制下载。 | Open | [查看](https://github.com/NousResearch/hermes-agent/pull/176986) |
| #67736 | MCP：序列化 stdio 生成窗口以防止跨服务器 PID 错误归属 | Bug 修复 | 修复多个 MCP stdio 服务器并发启动时，子进程 PID 被错误归属的问题，影响 `gbrain`、`context7` 等服务器。 | Closed | [查看](https://github.com/NousResearch/hermes-agent/pull/67736) |
| #176800 | HUD：在桌面端传递 HUD 模式注释，使代理偏好 computer_use | Bug 修复 | 修复桌面 HUD 模式下消息注释未到达模型的问题，使代理更倾向于使用 `computer_use` 而非自有浏览器。 | Closed | [查看](https://github.com/NousResearch/hermes-agent/pull/176800) |
| #176982 | 网关性能：不为不欠消息的启动等待 | 性能 | 消息平台（Telegram、Discord 等）网关启动不再固定暂停 1 秒，仅在有“重启”消息需发送时才等待，启动快约

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-27  
**数据来源**: github.com/openclaw/openclaw  

---

## 1. 今日速览

今日社区活跃度保持高位，共更新 6 个 Issue 和 50 个 Pull Request。核心关注点集中在 **Gateway 稳定性（崩溃后重启、PID 冲突）**、**Claude Code / Codex 会话状态同步** 以及 **移动端（iOS/Android）用户体验** 上。当前无新版本发布，开发以 Bug 修复和体验优化为主。

---

## 2. 版本发布

过去 24 小时内无新版本 Release。

---

## 3. 社区热点 Issues（精选 6 条）

以下为过去 24 小时内更新的全部 Issue，均值得开发者关注：

| # | 标题 | 优先级/标签 | 核心问题 | 链接 |
|---|------|------------|---------|------|
| #233740 | iOS release qualification can fail during gateway setup dismissal | P2, 🦞 diamond lobster | iOS 发布资格测试在网关设置关闭后可能立即失败，测试应验证聊天界面是否就绪并报告 XCTest 失败原因。 | [查看](https://github.com/openclaw/openclaw/issues/233740) |
| #233733 | After /reset, old conversation comes back as separate chat under Claude Code | P2, 🦞 diamond lobster, session-state | 使用 Claude CLI 时，`/reset` 后旧对话未清除，反而以独立聊天形式重新出现，影响会话状态一致性。 | [查看](https://github.com/openclaw/openclaw/issues/233733) |
| #233720 | Plugin session forks on Claude CLI chats run at different effort | P2, 🦞 diamond lobster | 插件会话分叉（如 Advisor）以 `effort: medium` 运行，而主聊天可能使用不同等级，导致缓存消息未被命中。 | [查看](https://github.com/openclaw/openclaw/issues/233720) |
| #233743 | Android Overview says to review the Gateway when the problem is elsewhere | Bug | Android 概览页网关行会因任何需要关注的事项变为琥珀色并提示“审查高亮项目”，即使网关本身正常，误导用户排查。 | [查看](https://github.com/openclaw/openclaw/issues/233743) |
| #205113 | Telegram: scheduled edits intermittently fail | P2, stale, 🐚 platinum hermit, message-loss | Telegram 定时编辑间歇性失败，报错“Plugin telegram alias authority is no longer active”，导致消息丢失风险。 | [查看](https://github.com/openclaw/openclaw/issues/205113) |
| #206375 | WebChat: one plain-text final reply appears both as assistant bubble and Message card | P2, stale, 🦪 silver shellfish, ux-friction | WebChat 中单条纯文本回复同时以助手气泡和 Message 卡片两种形式重复显示，影响界面整洁度。 | [查看](https://github.com/openclaw/openclaw/issues/206375) |

**社区反应**：上述 Issue 均处于 OPEN 状态，部分标记为 `stale`（如 #205113、#206375），亟待维护者复现或补充信息；#233740、#233733、#233720 均标记为 `diamond lobster` 最高评级，建议优先跟进。

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 主要修复内容 | 链接 |
|---|------|------------|-------------|------|
| #233744 | fix: don't stop an agent's run because another chat was saved | P2 | 修复因其他聊天保存而导致 Agent 运行意外中断的问题，日志会出现“Session transcript changed during context read”。 | [查看](https://github.com/openclaw/openclaw/pull/233744) |
| #233732 | fix: let the Gateway start after a crash when another program reuses its process ID | P2 | 解决 Gateway 崩溃后因 PID 被其他程序占用而无法重启的问题，避免“Another OpenClaw process is using your data”误报。 | [查看](https://github.com/openclaw/openclaw/pull/233732) |
| #233583 | fix: keep Codex chats' prompt cache when a helper returns its result | P2, session-state/security | 修复 Codex 聊天中 helper 返回后，结果回合在独立临时 Codex 线程中运行导致提示词缓存失效的问题。 | [查看](https://github.com/openclaw/openclaw/pull/233583) |
| #233655 | fix(codex): authorize canonical copy sources | P2, security | 修复 Codex 沙盒中 `fs/copy` 仅校验源路径字符串的问题，防止通过工作区符号链接绕过受限文件系统读取策略。 | [查看](https://github.com/openclaw/openclaw/pull/233655) |
| #233681 | fix: let the requester steer revised, Claude CLI and Discord image deliveries | P2, ux-friction | 允许请求者在修订图像、Claude CLI 图像或 Discord 服务器图像投递过程中进行引导（Steer），避免修正需等待下一轮。 | [查看](https://github.com/openclaw/openclaw/pull/233681) |
| #233116 | fix: stop Codex chats from re-reading cached tokens on every request | P2, session-state | 解决 Codex 聊天每次请求都重新读取应由提示词缓存提供的 Token，导致用户配额消耗过快的问题。 | [查看](https://github.com/openclaw/openclaw/pull/233116) |
| #226388 | fix(ios): start new chats with an agent the user can access | P2, iOS, session-state | 修复 iOS 当网关默认 Agent 超出用户角色时，可能打开错误聊天并向无权限 Agent 发送消息的问题。 | [查看](https://github.com/openclaw/openclaw/pull/226388) |
| #233531 | fix(cron): report partial work consistently across failure notifications | P2, ux-friction | 统一失败自动化的进度与重试指导，确保主 Webhook、警报和回复中一致报告部分工作，避免共享失败 URL 丢失警告。 | [查看](https://github.com/openclaw/openclaw/pull/233531) |
| #233734 | fix: show one Notifications row per person when several messages wait for review | P2, ux-friction | 修复通知中同一人的多条待审核消息显示为多行重复项，优化通知列表布局。 | [查看](https://github.com/openclaw/openclaw/pull/233734) |
| #233742 | fix: stop telling people to restart the Gateway after changing session discovery | P3, docs | 修正 Codex 和 Claude Code 会话发现的帮助文本，默认重载模式下无需重启 Gateway，避免用户无效重启。 | [查看](https://github.com/openclaw/openclaw/pull/233742) |

---

## 5. 功能需求趋势

从本日 Issues 与 PR 中提炼，社区最关注的功能方向如下：

1. **会话状态与缓存一致性**  
   Claude Code / Codex 聊天中的会话重置、缓存命中、提示词缓存保留等问题频繁出现，用户期望跨会话、跨工具的状态更加稳定。

2. **移动端（iOS/Android）体验优化**  
   iOS 发布资格测试、Android 概览页误报、iOS Agent 访问权限等移动端问题集中爆发，说明移动端是当前用户反馈的重灾区。

3. **Gateway 可用性与恢复能力**  
   崩溃后重启、PID 冲突、节点重装配置切换等与 Gateway 生命周期相关的问题较多，运维和可用性是核心痛点。

4. **多模态与图像投递交互**  
   修订图像、Discord 图像、附件 MEDIA 指令等涉及图像/文件投递的体验问题，用户希望在投递过程中能实时引导与纠错。

5. **定时任务与自动化通知**  
   Cron 失败通知、Telegram 定时编辑等自动化流程的可靠性与通知清晰度受到关注。

---

## 6. 开发者关注点

- **高优先级 Bug 堆积**：#233740、#233733、#233720 均标记为 `diamond lobster` 且为 P2，建议社区维护者尽快安排复现与修复。
- **Stale Issue 清理**：#205113、#206375 等已标记 `stale`，需要补充复现步骤或维护者审核，避免重要问题被长期搁置。
- **安全边界与合并风险**：多个 PR 标记了 `merge-risk: 🚨 security-boundary`、`compatibility`、`availability`（如 #233710、#233655、#233531），合并前需加强安全审查与回归测试。
- **等待作者响应**：多个重要 PR 处于 `⏳ waiting on author` 状态（如 #233583、#233531、#210387），社区可通过评论催促作者补充证明或修改。
- **文档与误导信息**：#233742 这类文档修正 PR 表明，现有帮助文本与实际行为存在偏差，建议统一检查 Settings 相关说明。

---

**报告生成时间**: 2026-12-27  
**数据覆盖范围**: 过去 24 小时内更新的 Issues 与 Pull Requests

:::
