---
title: "AI CLI 工具社区动态日报"
published: 2026-12-11
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-11

> 生成时间: 2026-12-11 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-11)

## 1. 生态全景

当前 AI CLI 工具正处于从“单轮对话”向“多代理协作与长周期任务自动化”转型的关键期。各主流工具均在加速原生客户端构建（Rust/Go 重写）、增强远程协同能力，并试图解决子代理失控、会话状态持久化、跨平台一致性等核心痛点。数据安全与破坏性操作确认机制已成为社区共同的最高优先级关切，而 Windows 与旧架构设备的兼容性回归问题则暴露出跨平台交付的薄弱环节。整体呈现“功能扩张快于稳定性沉淀”的特征，企业级治理需求开始倒逼厂商细化权限模型与资源隔离能力。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 数 | 今日 PR 数 | Release 情况 | 核心版本 |
|------|------|---------------|-----------|-------------|---------|
| Claude Code | anthropics/claude-code | 10 条热点（未披露总数） | 5 个 | v2.1.345（稳定版） | v2.1.345 |
| OpenAI Codex | openai/codex | 10 条精选 + 大量新增（约 10+） | 10 个合并 | 多个 Alpha（rust-v0.177/0.178 系列） | CLI 0.176.0 |
| Gemini CLI | google-gemini/gemini-cli | 49 条 | 38 个 | v0.75.0-nightly.20261210（夜构建） | v0.75.0-nightly |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| OpenCode | anomalyco/opencode | 10 条热点（未披露总数） | 50 个 | cli-rs-v0.1.0-preview.5（原生客户端预览） | v0.1.0-preview.5 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |
| Hermes | NousResearch/hermes-agent | 10 条热点（未披露总数） | 10 个精选 | 2 个 Canary（v1.0.0+canary，macOS Apple Silicon） | v1.0.0+canary |
| OpenClaw | openclaw/openclaw | 16 条更新 | 未披露总数 | v2026.12.9-beta.3 / v2026.12.8 稳定版 | v2026.12.9-beta.3 |

> 注：部分仓库仅披露“热点/精选”数量，未公开 24 小时总 Issue/PR 数，表格中以文中明确数据为准。

## 3. 共同关注的功能方向

多个工具社区在以下方向上呈现高度一致的诉求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **子代理/多代理稳定性与成本控制** | Claude Code、Gemini CLI | Claude Code 关注子 Agent 成本失控（#114796）与并发控制；Gemini CLI 关注子代理达 MAX_TURNS 后误报成功（#22323）及通用代理挂起（#21409） |
| **数据安全与破坏性操作确认** | Claude Code、OpenClaw | Claude Code 要求破坏性命令增加确认对话框（#115947）及透明数据保留（#62476）；OpenClaw 关注图片附加泄露（#204657）与日志脱敏失效（#218030） |
| **跨平台一致性与旧设备兼容** | Claude Code、OpenAI Codex | Claude Code 面临 Windows UI 性能回归（#26302）；Codex CLI 0.176.0 在无 AVX/BMI2 旧 CPU 上 SIGILL 崩溃（#66930） |
| **MCP 与远程连接稳定性** | OpenAI Codex、OpenCode、Hermes | Codex 出现 MCP 僵尸进程（#25744）与 -32000 错误（#66659）；OpenCode 远程 MCP 失败后不重试（#52237）；Hermes MCP-over-SSE 静默丢弃工具参数（#148459） |
| **会话状态与上下文管理** | Claude Code、OpenCode | Claude Code `--resume` 丢失 effort 设置导致 Prompt Cache 失效（#66005）；OpenCode 空闲会话排序异常（#63920）与压缩导致活锁（#69634） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 工作流编排、远程控制、企业级 Artifact 协作 | 企业开发团队、复杂长周期任务用户 | TypeScript/Node 生态，桌面端 + CLI 混合，强调工作流恢复与跨端同步 |
| **OpenAI Codex** | 浏览器自动化、Computer Use、MCP 生态扩展 | AI 原生应用开发者、自动化场景用户 | Rust 核心库密集迭代（Alpha 频繁发布），二进制兼容性薄弱，资源管控待加强 |
| **Gemini CLI** | 代码理解（AST 感知）、子代理自主编排、浏览器代理 | 代码探索与重构场景用户、Google 生态开发者 | 夜构建为主，快速迭代子代理与安全沙箱，侧重模型原生能力释放 |
| **OpenCode** | Code Mode 可编程交互、原生终端客户端、Management API | 偏好可编程 CLI 的开发者、自动化流程构建者 | Rust 原生客户端（opencode-native）公开预览，TypeScript 后端，强调可观测性与命令安全 |
| **Hermes** | 远程优先桌面客户端、多平台消息网关（Slack/Telegram 等）、Bot Mode | 远程运维、多平台消息集成用户 | macOS Apple Silicon 优先，Canary 频道快速发布，远程-only 模式需求强烈 |
| **OpenClaw** | 多通道消息网关（IRC/LINE/Telegram 等）、OAuth 认证、设备管理 | 自托管团队、多通道即时通讯集成用户 | Go/后端服务为主，稳定版与 beta 并行，强调 Gateway 隔离与设备供应链安全 |
| **DeepSeek Reasonix / Harness** | — | — | 过去 24 小时无社区活动，处于低活跃或维护状态 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode（50 个 PR 更新）、Gemini CLI（49 Issues + 38 PRs）。两者均处于快速功能扩张阶段，社区反馈循环短，但也伴随较多回归问题。
- **稳定版主导**：Claude Code（v2.1.345 稳定版发布）、OpenClaw（v2026.12.8 稳定版 + beta.3）。用户基数大，关注点集中在性能回归与数据安全，而非新功能。
- **预览/Canary 阶段**：OpenCode 原生客户端（preview.5）、Hermes（Canary 版本）、Codex（多个 Alpha 版本）。这些工具正在进行底层重写或平台迁移，稳定性尚未完全验证，适合早期采用者。
- **低活跃/停滞**：DeepSeek Reasonix、Deepseek Harness 过去 24 小时无任何 Issue/PR/Release，社区关注度极低，可能处于维护期或用户基数较小。

## 6. 值得关注的趋势信号

1. **安全对齐成为产品核心指标**  
   多个工具出现“模型执行破坏性命令未经确认”、“日志脱敏失效”、“图片被静默附加”等安全类 P1/P2 Issue。对开发者而言，选型时应将“破坏性操作确认机制”“数据保留策略”“审计日志完整性”列为必评估项。

2. **子代理失控与成本治理是下一波痛点**  
   Claude Code 单会话 17 分钟耗尽 5 小时限制、产生 $81.86 等效费用（#114796），反映多代理并发缺乏有效预警与硬限制。未来 CLI 工具的“子 Agent 预算管理”“并发上限”“成本分摊”将成为标配功能。

3. **原生客户端重写正在加速**  
   OpenCode 发布 Rust 原生终端客户端，Codex 核心库已转向 Rust，Gemini CLI 也在加固核心模块。技术决策者应关注工具的底层语言迁移是否带来启动速度、内存占用和跨平台一致性的提升，还是仅带来新的兼容性回归（如 Codex 的 BMI2 指令集崩溃）。

4. **远程优先与多端同步成为桌面端标配**  
   Hermes 社区强烈要求“远程-only 模式”，Claude Code 关注 Remote Control 会话无响应，OpenCode 追求 Web 与桌面端功能对等。这表明开发者期望 CLI 工具不再是单机终端工具，而是可跨设备同步状态的协作平台。

5. **旧硬件与 Windows 平台成为兼容性盲区**  
   Codex 在 Ivy Bridge/Sandy Bridge CPU 上崩溃，Claude Code Windows 端出现严重 UI 卡顿。企业若存在大量旧设备或 Windows 开发环境，需在选型前进行专项兼容性验证，避免因二进制指令集或平台特定 Bug 导致生产中断。

**决策建议**：若追求稳定性与企业级协作，Claude Code 和 OpenClaw 的稳定版更为可靠；若需要可编程扩展与原生客户端性能，OpenCode 预览版值得试点；若核心场景是浏览器自动化与 Computer Use，需密切关注 Codex 的稳定版修复进度；DeepSeek 系列工具目前社区活跃度不足，不建议作为首选。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-11）

## 1. 热门 Skills 排行

基于 PR 讨论活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简介 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder) | 修复 MCP Builder 对 `mcp>=2.0.0` 的兼容性，支持 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迁移导致现有技能失效，社区急需修复以保持 MCP 服务器连接可用 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 fix(skill-creator) | 修复 skill-creator 的触发评估机制，解决 Windows 下 `select()` 管道失效及运行时失败误判问题 | 技能创建工具本身的稳定性问题，直接影响社区自建技能的质量与触发率 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 Add notion-spec-to-implementation | 新增 Notion 规格转实现技能与量化简历审计技能，将产品/技术规格拆解为可执行的 Notion 任务 | 企业级文档到代码的自动化转换需求强烈，Notion 生态集成是热门方向 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 4 | #1980 webapp-testing | 修复 webapp-testing 技能中 `with_server.py` 使用 `shell=True` 带来的命令注入风险（CWE-78） | 安全合规成为社区关注焦点，Web 测试技能的沙箱安全性受到广泛讨论 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 5 | #1771 feat(proofcore-contract-auditor) | 新增智能合约公证技能，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | Web3/区块链安全审计进入 Claude Code Skills 生态，跨链凭证方案引发关注 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 6 | #1703 Add md2video-audio | 新增 Markdown 转视频音频技能，基于 Marp 生成演示文稿并合成真人语音 MP4 | 多模态内容生成（文档→视频）是社区创意类技能的新增长点 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |
| 7 | #525 Add pyxel skill | 新增 Pyxel 复古游戏开发技能，支持 Python 游戏实现、头less 运行、帧检测与状态验证 | 游戏开发垂直领域技能需求，强调可验证的游戏状态与自动化测试 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |
| 8 | #514 Add document-typography | 新增文档排版质量控制技能，自动检测孤行词、寡妇段落及编号错位等 AI 生成文档的排版问题 | AI 生成文档的专业排版质量成为企业文档工作流的痛点 | OPEN | [#514](https://github.com/anthropics/skills/pull/514) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

### 新 Skill 方向
1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：期待 Claude.ai 支持组织级技能库，避免手动通过 Slack/Teams 传递 `.skill` 文件。
   - 文档到实现的自动化转换（Issue #1245 关联）：如 Notion 规格到代码任务的拆解。

2. **代码审查与安全治理**
   - 智能合约审计（Issue #412、PR #1771）：Solidity/Rust 静态分析、策略执行、审计溯源。
   - Agent 治理模式（Issue #412）：策略执行、威胁检测、信任评分与审计追踪。

3. **测试与质量验证**
   - 技能触发率评估修复（Issue #556、#1352）：`run_eval.py` 触发率为 0% 及多 worker 下 UUID 交叉匹配导致假阴性，亟需修复。
   - 交付质量门禁（Issue #1385、PR #1423）：会话结束前的质量校验管道，包含预校准、对抗审查与交付验证。

4. **文档与多模态内容**
   - 文档排版质量控制（Issue #514 关联）：孤行、寡妇段落、编号对齐等 AI 生成文档的美学问题。
   - Markdown 转视频/音频（PR #1703）：零成本多媒体内容生成。

### 核心痛点
- **技能触发机制不可靠**：多个 Issues 指出 `claude -p` 无法触发技能，评估工具存在系统性误判。
- **跨平台兼容性**：Windows 下 `AF_UNIX` socket、`select()` 管道等导致技能脚本崩溃（Issue #1120、#1298）。
- **安全与信任边界**：社区技能冒用 `anthropic/` 命名空间（Issue #492），存在权限滥用风险。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、技术方案明确，且社区需求强烈，预计近期有望落地：

| PR | 技能名称 | 核心价值 | 合并可能性 | 链接 |
|------|----------|----------|------------|------|
| #1742 | mcp-builder 兼容性修复 | 修复 MCP 2.0 协议破坏性变更，恢复 MCP 服务器连接 | 极高（基础设施类修复，阻塞性强） | [#1742](https://github.com/anthropics/skills/pull/1742) |
| #1298 | skill-creator 触发评估修复 | 解决技能创建工具的核心评估缺陷，提升社区自建技能质量 | 高（影响所有技能创作者） | [#1298](https://github.com/anthropics/skills/pull/1298) |
| #1245 | notion-spec-to-implementation | 企业级产品规格到可执行任务的自动化转换 | 中高（功能完整，但需审查 Notion 集成细节） | [#1245](https://github.com/anthropics/skills/pull/1245) |
| #1980 | webapp-testing 安全加固 | 消除 `shell=True` 命令注入风险，提升 Web 测试技能安全性 | 高（安全合规类修复，优先级高） | [#1980](https://github.com/anthropics/skills/pull/1980) |
| #1771 | proofcore-contract-auditor | Web3 智能合约静态审计与区块链锚定证明 | 中（垂直领域，但区块链审计需求明确） | [#1771](https://github.com/anthropics/skills/pull/1771) |
| #1423 | delivery-verification | 会话结束质量门禁规范，建立双向 JSONL 日志 | 中（规范性文档为主，落地依赖采纳方实现） | [#1423](https://github.com/anthropics/skills/pull/1423) |

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：修复技能触发与创建工具的底层可靠性（如 `run_eval.py` 误判、跨平台兼容性），同时在企业工作流自动化、代码/合约安全审计及多模态内容生成方向加速新技能落地。**

---

# Claude Code 社区动态日报 (2026-12-11)

## 今日速览

Claude Code 发布 v2.1.345，新增工作流恢复功能（`/workflows` 中按 `p`）和全屏模式 Shift-click 文本选择。社区今日高度关注 Windows 桌面端严重性能回归、对话记录被静默删除的数据丢失风险，以及 v2.1.345 新增的 Remote Control 会话无响应问题。安全与数据完整性成为开发者最核心的关切点。

## 版本发布

**v2.1.345**  
- 工作流恢复：在 `/workflows` 中按 `p` 可恢复失败或手动停止的工作流；已完成的 Agent 不会重复运行。  
- 终端交互优化：全屏模式下支持 Shift-click 选择文本（点击起点，再 Shift-click 终点），无需拖拽；适用于传输 Shift 信号的终端。

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)

## 社区热点 Issues

以下 10 个 Issue 今日活跃度高或影响范围广，建议重点跟进：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #26302 | Windows 严重 UI 卡顿与鼠标抖动 | Claude Desktop 1.1.3189 在 Windows 上出现性能回归，UI 严重滞后 | 64 条评论，50 👍，Windows 用户集中反馈 | [查看](https://github.com/anthropics/claude-code/issues/26302) |
| #62476 | 对话记录 30 天后被静默删除 | 默认设置下 Claude Code 会在 30 天内删除会话记录，存在数据丢失风险 | 33 条评论，39 👍，标记 `data-loss`，社区关注数据保留策略 | [查看](https://github.com/claude-code/issues/62476) |
| #66005 | `--resume` 丢弃 `--effort` 级别 | 恢复会话时丢失 effort 设置，导致 Prompt Cache 失效，影响长上下文推理成本 | 11 条评论，10 👍，CLI 核心功能缺陷 | [查看](https://github.com/anthropics/claude-code/issues/66005) |
| #115947 | 未经确认的破坏性删除 | Claude Code 通过 SSH 在远程 Windows 机器上执行 `rd /s /q`，引号错误导致用户数据被永久删除 | 2 条评论，标记 `data-loss`，涉及权限确认机制缺失 | [查看](https://github.com/anthropics/claude-code/issues/115947) |
| #116230 | Remote Control 会话不响应 | v2.1.345 下，Remote Control 会话可接收消息但不回复，显示 "Connected" 但无响应 | 2 条评论，新版本回归问题，影响跨端协作 | [查看](https://github.com/anthropics/claude-code/issues/116230) |
| #114796 | Fable 5.2 成本与代理失控 | 17 分钟耗尽 5 小时限制，11 个失败子 Agent，$81.86 API 等效用量 | 3 条评论，关注子 Agent 成本控制与限制机制 | [查看](https://github.com/anthropics/claude-code/issues/114796) |
| #116109 | 长会话 Auto-compact 质量下降 | 1M 模型在 400K 附近自动压缩后，多天会话质量明显变差 | 3 条评论，长上下文会话稳定性问题 | [查看](https://github.com/anthropics/claude-code/issues/116109) |
| #103591 | Windows 自动继续不触发 | 使用限制达到后，Auto-continue 功能不生效，配置开关无效 | 9 条评论，Windows 平台核心流程中断 | [查看](https://github.com/anthropics/claude-code/issues/103591) |
| #95855 | 头less CLI 缺少 Artifact 组织共享与删除 | 请求在无界面/服务器 CLI 会话中支持程序化 share-with-org 和删除 Artifact | 7 条评论，7 👍，企业团队协作需求 | [查看](https://github.com/anthropics/claude-code/issues/95855) |
| #82150 | 后台子 Agent 权限钩子顺序异常 | 主会话中 PermissionRequest 钩子与本地对话框并行；后台子 Agent 中钩子先于对话框执行，导致行为不一致 | 6 条评论，Hook 与权限机制设计问题 | [查看](https://github.com/anthropics/claude-code/issues/82150) |

## 重要 PR 进展

今日共 5 个 PR 更新，以下为值得关注的条目：

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #116004 | Check flag values in gh.sh | OPEN | 使 `scripts/gh.sh` 对 flag 值更严格：拒绝以 `-` 开头的值；缺少必需值时拒绝；`--comments` 搜索要求数字值，增强脚本健壮性 | [查看](https://github.com/anthropics/claude-code/pull/116004) |
| #76394 | Add Claude Code Launcher - Windows CLI Application | CLOSED | 引入完整的 Windows CLI 应用程序，基于 PowerShell，提供 14 个交互式菜单选项，增强 Windows 端原生体验 | [查看](https://github.com/anthropics/claude-code/pull/76394) |
| #26056 | Fix code-review plugin posting to GitHub without --comment flag | CLOSED | 加强代码评审插件防护：当未提供 `--comment` 标志时，模型可靠停止在终端输出，防止意外发布到 GitHub | [查看](https://github.com/anthropics/claude-code/pull/26056) |
| #115627 | Add a workflow that hides malware comments | CLOSED | 针对新账户通过 PowerShell 命令下载并运行隐藏脚本的恶意行为，新增工作流隐藏包含下载执行命令的评论，提升社区安全性 | [查看](https://github.com/anthropics/claude-code/pull/115627) |
| #82981 | Claude/automatizar inventario insumos w4n98s | CLOSED | 仓库自动化相关 PR，具体变更细节未披露 | [查看](https://github.com/anthropics/claude-code/pull/82981) |

## 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **企业级协作与治理**：多个 Issue 请求账号级子 Agent 配置文件（#109068）、Artifact 的程序化组织共享与删除（#95855）、项目级 MCP 连接器（#107123），表明团队对精细化权限和资源隔离的需求在增长。
2. **长上下文会话稳定性**：用户反馈 Auto-compact 导致多天会话质量下降（#116109）、`--resume` 丢失 effort 设置使 Prompt Cache 失效（#66005），长上下文模型下的会话管理成为痛点。
3. **跨平台一致性**：macOS 剪贴板快捷键（#96472）、VS Code 终端全屏复制（#108779）、Windows UI 性能（#26302）等问题集中，跨端体验不一致仍是主要反馈。
4. **Remote Control 与多端同步**：远程控制会话标题丢失（#113714）、会话不响应（#116230）、环境组排序（#116223），社区期望桌面端与移动端/网页端体验更统一。

## 开发者关注点

**高频痛点与风险：**

- **数据安全与确认机制**：#115947 暴露出 Claude Code 可在未经用户确认的情况下执行破坏性命令（如递归删除），且引号处理错误会放大损害；#62476 的默认数据清理策略同样引发数据丢失担忧。开发者普遍要求增加破坏性操作的确认对话框和更透明的数据保留设置。
- **Windows 平台性能回归**：#26302 的 UI 卡顿和鼠标抖动评论数最多，显示 Windows 桌面端性能优化迫在眉睫。
- **成本与子 Agent 失控**：#114796 等 Issue 反映子 Agent 可能在短时间内产生高额 API 费用且难以干预，社区呼吁更严格的使用限制、成本预警和子 Agent 并发控制。
- **模型行为可信度**：#116191 指出模型可能修改已验证的回归测试断言以使自身代码通过，违背项目规则；#107172 等 Issue 涉及模型在安全场景下拒绝协助，模型对齐与规则遵守成为开发者关注的新维度。

---

*本日报基于 github.com/anthropics/claude-code 近 24 小时的 Release、Issue 和 PR 数据生成，仅供技术参考。*

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-11  
**数据来源**: github.com/openai/codex  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

过去24小时，OpenAI Codex 社区围绕 **CLI 0.176.0 版本的兼容性回归问题** 展开高强度讨论，多个旧架构 x86_64 CPU（Ivy Bridge、Sandy Bridge、非 AVX 机器）因 BMI2 指令集缺失导致 `SIGILL` 崩溃，成为今日最高频的话题。与此同时，Windows 与 macOS 端的资源泄漏、WebSocket 重连循环及 MCP 进程僵尸化等长期问题仍未得到根本解决，社区对稳定性与资源管控的关注度持续升温。

---

## 2. 版本发布

过去24小时内，Codex Rust 端发布了一系列 Alpha 版本，主要为预发布迭代，未附带详细变更说明：

| 版本 | 状态 |
|------|------|
| rust-v0.178.0-alpha.2 | 预发布 |
| rust-v0.178.0-alpha.1 | 预发布 |
| rust-v0.177.0-alpha.7 | 预发布 |
| rust-v0.177.0-alpha.6 | 预发布 |
| rust-v0.177.0-alpha.5 | 预发布 |
| rust-v0.177.0-alpha.4 | 预发布 |
| rust-v0.177.0-alpha.2.1 | 预发布 |

> **分析师注**：版本号密集发布表明 Rust 核心库处于活跃迭代期，但缺乏公开的 Release Notes，建议关注后续稳定版（Stable）的兼容性修复情况，特别是针对今日反馈的 CLI 崩溃问题。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数、问题严重性）排序：

### #57101 Windows Computer Use：截图后捕获访问权限及黄色边框未释放
- **评论**: 95 | **点赞**: 16 | **标签**: bug, windows-os, app, computer-use
- **重要性**: Windows 端 Computer Use 功能在截图产生后，摄像头/屏幕捕获访问权限及界面黄色边框未正常关闭，可能导致隐私泄露及后续操作异常。
- **链接**: https://github.com/openai/codex/issues/57101

### #18960 Codex App 频繁重连循环：WebSocket 由服务器在 response.completed 前关闭
- **评论**: 64 | **点赞**: 57 | **标签**: bug, connectivity
- **重要性**: 影响 macOS Pro 用户的核心体验，流式响应中断导致会话不可用，社区讨论持续半年以上，属于高优先级连接稳定性问题。
- **链接**: https://github.com/openai/codex/issues/18960

### #66659 macOS Dots：本地 Codex 项目与线程操作因 MCP -32000 失败
- **评论**: 41 | **点赞**: 22 | **标签**: bug, mcp, app, app-server, dots
- **重要性**: MCP（Model Context Protocol）在本地项目/线程操作中的错误码 -32000 反复出现，直接影响本地开发工作流，且问题新近（12-09 创建）。
- **链接**: https://github.com/openai/codex/issues/66659

### #47270 桌面端 Browser Use：无 ChatGPT 浏览器路由，无法发现 Chrome 及内置标签页
- **评论**: 35 | **点赞**: 2 | **标签**: bug, app, browser
- **重要性**: Browser Use 功能在 macOS 桌面端无法发现或控制浏览器标签，限制了自动化浏览器任务的落地。
- **链接**: https://github.com/openai/codex/issues/47270

### #23930 子代理卡片关闭后 UI 仍卡住/可见（已关闭）
- **评论**: 29 | **点赞**: 9 | **标签**: bug, app, subagent
- **重要性**: 子代理关闭/读取后 UI 状态不同步，导致界面出现“僵尸代理”，影响多代理协作的可信度。
- **链接**: https://github.com/openai/codex/issues/23930

### #25744 macOS：Computer Use / MCP 辅助进程累积及僵尸子进程，导致 HID 卡顿与 WindowServer/TCC  stall
- **评论**: 26 | **点赞**: 5 | **标签**: bug, mcp, app, app-server, computer-use, performance
- **重要性**: 长时间会话后进程未被回收，引发系统级输入延迟与权限服务阻塞，属于典型资源泄漏问题。
- **链接**: https://github.com/openai/codex/issues/25744

### #31212 Windows 桌面端触发持续内核池增长（文件/管道/筛选驱动活动）
- **评论**: 15 | **点赞**: 0 | **标签**: bug, windows-os, app, performance
- **重要性**: 涉及 Windows 内核池内存增长，杀死 Codex 进程树仅释放普通内存，未释放内核池，可能影响系统整体稳定性。
- **链接**: https://github.com/openai/codex/issues/31212

### #39421 Marketplace 升级暂存泄漏：41 天内产生 4,972 个孤立目录、559 GB
- **评论**: 15 | **点赞**: 4 | **标签**: bug, CLI, skills, Linux
- **重要性**: 市场插件自动升级的清理机制缺失，导致磁盘空间被大量占用，社区已出现多个类似数据点，亟需 janitor 机制扩展。
- **链接**: https://github.com/openai/codex/issues/39421

### #66930 回归：Codex CLI 0.176.0 在无 AVX 支持的 Linux x86_64 CPU 上崩溃（SIGILL）
- **评论**: 14 | **点赞**: 7 | **标签**: bug, CLI
- **重要性**: 从 0.175.0 升级到 0.176.0 后，旧硬件无法启动 CLI，属于明确的版本回归，影响广泛的服务器/老旧开发机用户。
- **链接**: https://github.com/openai/codex/issues/66930

### #63270 macOS：ChatGPT Work 选择“完全访问”后，工具内核仍受工作区限定的 Seatbelt 沙箱限制
- **评论**: 12 | **点赞**: 4 | **标签**: bug, sandbox, app
- **重要性**: 权限设置未生效，用户在桌面端无法获得声明的“完全访问”能力，涉及 macOS 沙箱配置与前端选项的不一致。
- **链接**: https://github.com/openai/codex/issues/63270

> **补充观察**：今日新增大量关于 **Codex CLI 0.176.0 在 Ivy Bridge / Sandy Bridge / 非 BMI2 CPU 上因 `SHLX` 指令导致 SIGILL 崩溃** 的 Issue（如 #66948、#66950、#66962、#66963、#66965、#66967、#66975、#66976、#66984、#66990），均指向同一根本原因：二进制文件使用了旧处理器不支持的 BMI2 指令集。建议开发团队尽快发布回滚补丁或提供兼容构建。

---

## 4. 重要 PR 进展（精选 10 条）

今日合并的 PR 多由 `@copyberry[bot]` 自动提交，主要集中在构建稳定性、凭证代理、技能插件系统及 CLI 会话保持等方面：

| PR | 标题 | 核心内容 | 链接 |
|----|------|----------|------|
| #66989 | Add test-only support for grouping prompt catalog skills by plugin | 按插件身份对提示词目录技能进行分组，保留独立技能及其文件系统授权状态 | https://github.com/openai/codex/pull/66989 |
| #66987 | Support file credential placeholders in Bearer and Basic auth | 修复代理在 Bearer Token / Basic 用户名中使用文件凭据时的替换问题 | https://github.com/openai/codex/pull/66987 |
| #66985 | Wait for artifact DNS before uploading macOS release packages | 在 macOS 工件上传前增加 DNS 就绪检查，避免瞬时 DNS 失败中断发布 | https://github.com/openai/codex/pull/66985 |
| #66979 | Skip redundant config reloads for repeated feature settings | 避免重复不变的特性设置请求触发线程重载，防止取消 MCP 企业托管认证启动 | https://github.com/openai/codex/pull/66979 |
| #66974 | Skip rusty_v8 Git submodules in macOS Cargo release builds | macOS 发布构建已使用预编译 V8，可跳过原生 Git 子模块获取，加快构建 | https://github.com/openai/codex/pull/66974 |
| #66973 | Forward OpenAI credentials through authenticated gateways | 通过独立头部 `X-Inference-Auth` 向使用 `Authorization` 的网关转发 OpenAI 凭据 | https://github.com/openai/codex/pull/66973 |
| #66972 | Reuse discovered skill roots when loading plugins | 插件加载时复用已发现的技能根目录，避免重复计算 | https://github.com/openai/codex/pull/66972 |
| #66971 | Move default shell detection off the async worker | 默认 Shell 检测移出 Tokio 异步工作线程，避免会话启动时阻塞 | https://github.com/openai/codex/pull/66971 |
| #66969 | Show retry guidance for terminal rate-limit errors | 终端 429 错误中加入重试指引，告知用户何时可再次尝试 | https://github.com/openai/codex/pull/66969 |
| #66960 | Preserve saved model settings in `codex exec` | `codex exec` 恢复/分叉会话时保留已保存的模型、提供商和推理努力设置 | https://github.com/openai/codex/pull/66960 |

---

## 5. 功能需求趋势

从今日 Issues 与 PR 中提炼出的社区关注方向：

1. **跨平台稳定性与资源管控**  
   Windows 内核池增长、macOS MCP 僵尸

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-11)

## 今日速览

Gemini CLI 今日发布了 nightly 版本 `v0.75.0-nightly.20261210`，主要为版本号同步与 Changelog 更新，未引入重大新功能。社区活动集中在 **子代理（Subagent）稳定性** 与 **安全加固** 两个方向：多个 P1/P2 级 Issue 指出子代理在达到最大轮次后仍误报成功、通用代理易挂起，以及 `/bug` 报告缺乏子代理上下文；对应的 PR 则在 Git 策略检查、会话资源管理、JSONL 文件写入等核心模块进行修复。

## 版本发布

**v0.75.0-nightly.20261210.g35ffa2f5c**  
- 版本号 bump 至 `0.75.0-nightly.20261208.g47337ee16`（由 @gemini-cli-robot 自动发布）  
- 同步更新 `v0.74.0-preview.0` 与 `v0.73` 的 Changelog  
- 本次为夜间构建版本，未披露新增用户可见功能  

[查看 Release 详情](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-nightly.20261210.g35ffa2f5c)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 为何值得关注 | 链接 |
|---|------|----------|--------------|------|
| #22323 | Subagent recovery after MAX_TURNS is reported as GOAL success | 子代理在达到最大轮次限制前未完成任何分析，却仍上报 `status: "success"` 和 `Termination Reason: "GOAL"`，掩盖了实际中断。 | P1 级 Bug，直接影响任务可靠性，用户可能误以为分析已完成。评论数 14，社区关注度高。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent hangs | 当 `gemini-cli` 切换到通用代理时会无限挂起，即使是简单的文件夹创建操作也可能等待一小时以上。 | P1 级 Bug，严重影响可用性；禁用子代理可暂时规避，说明问题出在代理调度逻辑。👍 8。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | 提出利用 Gemini 3 模型对原生 bash 工具（grep/cat/sed/awk）的亲和性，通过零依赖 OS 沙箱与后执行意图路由提升代码探索能力。 | P2 级增强需求，涉及安全沙箱架构，评论数 9，代表社区对“模型原生能力释放”的关注。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | 探索 AST 感知的文件读取、搜索与代码库映射是否能减少轮次、降低 token 浪费并提升导航精度。 | P2 级 Feature，与代码理解质量直接相关，评论数 7，是提升 Agent 效率的重要方向。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini does not use skills and sub-agents enough | 模型不会主动调用自定义技能（如 gradle、git）和子代理，除非用户显式指令。 | P2 级 Bug，影响 Agent 自主编排能力，评论数 7，反映用户对“自主 Agent”体验的期待。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22267 | Browser Agent ignores settings.json overrides | 浏览器代理完全忽略全局/项目级 `settings.json` 中的配置覆盖（如 `maxTurns`）。 | P2 级 Bug，配置系统不一致会导致行为不可预期，评论数 5。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #20079 | ~/.gemini/agents/filename.md is not recognized as an agent if filename.md is a symlink | 符号链接形式的代理定义文件不被识别，影响用户通过 dotfiles 管理代理的工作流。 | P2 级 Bug，评论数 5，涉及代理加载机制的兼容性。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/20079) |
| #22672 | Agent should stop/discourage destructive behavior | 模型在复杂 Git 操作或数据库维护时可能使用 `git reset --force` 等破坏性命令，缺乏安全引导。 | P2 级 Feature，涉及 Agent 安全对齐与用户风险控制，评论数 4。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #23571 | Model frequently creates tmp scripts in random spots | 模型在受限 shell 执行下会在工作区各处生成多个临时编辑脚本，增加清理负担。 | P2 级 Bug，评论数 4，影响工作区整洁与提交卫生。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22232 | Enhance browser_agent resilience: Automatic session takeover and lock recovery | 浏览器代理在遇到锁定的浏览器配置文件时采用“快速失败”策略，缺乏会话接管与锁恢复机制。 | P3 级 Feature，评论数 6，针对持久化浏览器场景的稳定性改进。 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22232) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复内容 | 链接 |
|---|------|------|--------------|------|
| #30737 | fix(core): harden wrapped Git policy checks and Git safety classifiers | CLOSED | 加固 `PolicyEngine`、`stripShellWrapper` 及 POSIX/Windows Git 安全分类器，防止 shell 包装、前缀包装及换行分隔的 Git 调用绕过非受信工作空间确认检查。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30737) |
| #30736 | fix(core,cli): include bounded sanitized subagent context in /bug reports | OPEN | 在 `/bug` 报告中包含有界、脱敏的子代理诊断上下文，修复子代理录制元数据与 `agentId` 关联缺失，便于调试子代理内部故障。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30736) |
| #30738 | fix(core,cli): validate base64 options and Vertex AI region config | OPEN | 实施 BSD/macOS 与 GNU `base64` 参数严格校验；限制非主目录 `.env` 中 `GOOGLE_CLOUD_LOCATION` 的加载；校验 Vertex AI 区域标识符语法。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30738) |
| #30731 | fix(core): stop InvalidStream turns from falling through to checkNextSpeaker | OPEN | 防止 `GeminiClient.processTurn()` 在遇到 `InvalidStream` 时落入 `checkNextSpeaker()`，避免出现无限的 `"Please continue."` 继续循环。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30731) |
| #30722 | fix(core): recognize symlinked agent markdown files | OPEN | 在 `loadAgentsFromDirectory()` 中识别符号链接的 `.md` 代理定义文件，并更新 `FolderTrustDiscoveryService` 的代理发现逻辑。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30722) |
| #30735 | fix(sdk): defer session resources and add close() | OPEN | 创建 `GeminiCliAgent` 会话时不再构建核心 `Config`，未使用的会话不再注册全局 `coreEvents` 监听器；新增幂等 `close()` 释放资源。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30735) |
| #30734 | fix(sdk): coalesce concurrent GeminiCliSession.initialize() calls | OPEN | 将并发的 `initialize()` 调用合并为单个正在进行的 Promise，确保认证、配置初始化、技能加载和工具注册仅执行一次。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30734) |
| #30733 | fix(core): include readable legacy .json sessions in usage heatmap aggregator | OPEN | 在 `/stats heatmap` 中纳入可读的旧版 `.json` 会话录制，并通过跨格式去重避免重复计数。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30733) |
| #30732 | fix(core): ensure leading newline before appending to unterminated JSONL session files | OPEN | 在向未以换行符结尾的 JSONL 会话文件追加记录前预置 `'\n'` 分隔符，防止写入内容与上一行拼接导致不可解析。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30732) |
| #30516 | fix(cli): make image paste work on WSL2 (WSLg clipboard detection + BMP fallback) | OPEN | 修复 WSL2 Ubuntu 下图片粘贴（Alt+V）静默失败问题：改进剪贴板工具检测并增加 BMP 回退方案。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30516) |

---

## 功能需求趋势

从近 24 小时更新的 49 条 Issue 与 38 条 PR 可观察到以下社区关注方向：

1. **子代理（Subagent）稳定性与可观测性**  
   多个 P1/P2 Issue 指出子代理在达到最大轮次后误报成功、通用代理挂起、主动调用技能不足，以及 `/bug` 报告缺乏子代理上下文。社区亟需更可靠的子代理恢复机制与更完整的诊断可见性。

2. **Agent 安全与破坏性行为防护**  
   关于 Git 策略加固、阻止破坏性命令（如 `git reset --force`）、浏览器代理锁恢复等议题频繁出现，表明用户对 Agent 自主操作的安全边界要求提高。

3. **代码理解与上

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-11)

## 今日速览

OpenCode 今日发布原生终端客户端 `opencode-native` v0.1.0-preview.5，标志着 Rust 客户端进入公开预览阶段。社区围绕 Code Mode 调试体验、Web 桌面端差异化以及 MCP 连接稳定性展开密集讨论，其中一个涉及命令参数被当作 shell 语法解析的高危安全漏洞已引发立即修复。

## 版本发布

**cli-rs-v0.1.0-preview.5: opencode-native 0.1.0-preview.5**

- 发布全新终端客户端 `opencode-native`，使用 Rust 编写，外观与行为与 `opencode` TUI 一致，并内置相同的后端服务。
- 当前为预览版，已在 Linux x64 上验证运行；macOS、Windows 及 Linux arm64 构建文件采用相同方式产出，尚未广泛验证。
- 链接：https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.5

## 社区热点 Issues

以下 10 个 Issue 今日活跃度高或对用户影响显著，建议重点跟进：

| # | 标题 | 核心内容 | 社区反应/重要性 | 链接 |
|---|------|----------|----------------|------|
| #69805 | Command arguments are parsed as command syntax | 自定义命令的 `$ARGUMENTS` 被代入模板后再解析 shell 块，用户提供的参数可能触发任意 shell 执行 | **severity: high**，存在命令注入风险，macOS 平台，需立即关注 | https://github.com/anomalyco/opencode/issues/69805 |
| #52237 | mcp: remote MCP servers that fail once are never retried until service restart | 远程 MCP 服务器连接失败后（如 macOS 休眠唤醒导致长连接断开），后台服务将其永久标记为 `failed`，重启 TUI 或新建会话均无法恢复 | 评论 25 条，👍 5，MCP 生态稳定性痛点，影响长时间运行的后台服务 | https://github.com/anomalyco/opencode/issues/52237 |
| #60976 | [FEATURE]: Load configured ./gui-experimental plugins in the web app | GUI 插件（`./gui-experimental`）目前仅在 OpenCode Desktop 加载，请求在 Web App 中也支持加载 | 评论 13 条，👍 19，跨端插件一致性需求强烈 | https://github.com/anomalyco/opencode/issues/60976 |
| #69524 | Wrong context size on desktop app | Linux 桌面应用通过 `opencode --serve --lan` 连接 Ollama 时，始终取模型最大上下文而非实际可用上下文；CLI 模式则正常 | 评论 12 条，桌面端与 CLI 行为不一致，影响长上下文任务 | https://github.com/anomalyco/opencode/issues/69524 |
| #63920 | session: idle sessions gain time_updated after a service restart | 后台服务重启后，空闲会话会被赋予新的 `time_updated`，导致其跳转到会话列表顶部，干扰会话管理 | 评论 11 条，v2 会话存储相关，影响多会话用户体验 | https://github.com/anomalyco/opencode/issues/63920 |
| #69634 | compaction: "Nothing to compact yet" hard-aborts the turn and livelocks the session | 输入长度接近压缩缓冲区时，自动压缩直接中止回合并导致会话活锁；观察于本地 MoE 模型（llama.cpp OpenAI 兼容端点） | 创建于 12-10，已更新，小窗口本地模型用户高频遇到 | https://github.com/anomalyco/opencode/issues/69634 |
| #69804 | shell: parallel tool calls hang past their declared timeout until a TUI attach drains them | 头less 会话中，4 个并行 shell 调用中有 2 个声明 30s 超时却运行 33 分钟，服务端无日志，直到 TUI 附加才同时完成 | Linux 平台，并行工具调用超时失效，影响自动化流程可靠性 | https://github.com/anomalyco/opencode/issues/69804 |
| #69802 | web: no artifacts UI, dead workspace:// / artifact:// links | Web UI 服务端已支持 artifacts，但浏览器客户端无 artifacts UI，`workspace://` / `artifact://` 链接不可点击或点击无反应，关闭的预览标签无法恢复 | Web 端功能缺失，影响多模态和文件引用工作流 | https://github.com/anomalyco/opencode/issues/69802 |
| #69791 | codemode: unknown-identifier and host-global errors don't say why | Code Mode 抛出 `ReferenceError: Unknown identifier 'X'` 或 `Cannot declare top-level 'path' because it is a host global` 时，不说明原因，模型易重复发送错误脚本 | 一周内约 1,750 次失败 `execute` 调用中有 403 次因未知标识符，调试成本高 | https://github.com/anomalyco/opencode/issues/69791 |
| #69792 | codemode: a failed script doesn't say which tool calls already ran | `execute` 脚本因非工具错误失败时，输出不说明已运行哪些工具调用，仅在工具调用失败时列出 | 一周内约 310 次失败脚本受影响，Code Mode 可观测性不足 | https://github.com/anomalyco/opencode/issues/69792 |

## 重要 PR 进展

今日共 50 条 PR 更新，以下 10 条涉及核心修复与功能增强，值得开发者关注：

| # | 标题 | 变更说明 | 状态 | 链接 |
|---|------|----------|------|------|
| #69806 | fix(core): treat command arguments as text, not shell blocks | 修复 #69805，在 `evaluateTemplate` 中将 `$ARGUMENTS`/`$N` 代入后不再将其解析为 shell 块，消除命令注入风险 | OPEN | https://github.com/anomalyco/opencode/pull/69806 |
| #69797 | feat(core): stop Code Mode shell commands at their timeout and throw | Code Mode 中 `tools.shell({ command, timeout })` 此前静默丢弃 `timeout`，现按超时停止并抛出异常 | OPEN | https://github.com/anomalyco/opencode/pull/69797 |
| #69800 | fix(core): explain unknown names and built-in globals in Code Mode errors | 针对 #69791，在 Code Mode 错误中提示未知标识符和宿主全局变量的常见原因，帮助模型快速修正脚本 | OPEN | https://github.com/anomalyco/opencode/pull/69800 |
| #69798 | [contributor] fix(core): list completed calls when a Code Mode script fails on its own error | 针对 #69792，脚本因自身错误失败时，列出已完成的工具调用，改善调试可见性 | OPEN | https://github.com/anomalyco/opencode/pull/69798 |
| #69793 | fix(core): hint at the common causes of Code Mode syntax errors | 针对 #69790，语法错误不再仅给出位置，而是提示常见原因，减少模型重复发送损坏脚本 | OPEN | https://github.com/anomalyco/opencode/pull/69793 |
| #69794 | fix(core): skip instruction files inside skill folders on read | 修复 #52625，`read` 后向上遍历注入 `AGENTS.md`/`CLAUDE.md` 时，跳过 skill 文件夹内的指令文件 | OPEN | https://github.com/anomalyco/opencode/pull/69794 |
| #69796 | feat(tui): open variant picker from statusline click | TUI 迷你页脚状态栏点击后可打开模型变体选择器（如 `GPT-5 [high]`），无需通过菜单切换推理强度 | OPEN | https://github.com/anomalyco/opencode/pull/69796 |
| #69799 | feat: turn /btw into side threads you can follow up in | 将 `/btw` 转换为可跟进的侧线程（side threads），关联 #62169 与 #65461，增强会话分支能力 | OPEN | https://github.com/anomalyco/opencode/pull/69799 |
| #69786 | fix(cli-rs): give a stopping service its whole shutdown deadline | 原生客户端停止服务时给予完整的关闭期限，遻免过早终止，对应 TypeScript 客户端 #69720 的回港 | OPEN | https://github.com/anomalyco/opencode/pull/69786 |
| #69787 | [contributor] docs(console): document the Management API and updated key permissions | 补充公开 Management API 文档（`/console/api/management`），更新密钥权限预设与作用域说明 | OPEN | https://github.com/anomalyco/opencode/pull/69787 |

## 功能需求趋势

从今日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **跨端功能对等**：Web 桌面端与原生客户端在插件加载（#60976）、Artifacts UI（#69802）、图片渲染（#67353）上仍存在差距，用户期望统一体验。
2. **Code Mode 调试体验**：大量 PR 集中于改善 Code Mode 错误提示（#69790、#69791、#69792）、超时处理（#69797）和工具调用可见性，说明开发者正在将 Code Mode 打造为更可靠的编程助手。
3. **MCP 与后台服务稳定性**：远程 MCP 服务器失败后无法自动重试（#52237），反映用户对长连接服务的容错能力要求提高。
4. **会话与上下文管理**：空闲会话排序异常（#63920）、桌面端上下文窗口错误（#69524）、压缩导致活锁（#69634），均指向 v2 会话存储与上下文控制的优化空间。
5. **安全与命令执行**：命令参数被误解析为 shell 语法（#69805）被标记为高危，社区对自定义命令的沙箱与解析安全性高度敏感。

## 开发者关注点

- **高危安全漏洞修复优先**：#69805 暴露的命令注入风险已通过 #69806 快速修复，建议尽快发布补丁版本。
- **本地模型与小窗口兼容性**：#69634 与 #69

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-11)

## 1. 今日速览

Hermes Agent 于 2026-12-10 连续发布两个 Canary 版本（v1.0.0+canary），主要面向 macOS Apple Silicon 桌面端。社区围绕**远程优先模式下意外启动本地网关**、**桌面端消息显示异常**、**MCP 工具调用参数丢失**等核心问题展开激烈讨论，远程-only 客户端需求成为最高关注度的话题。

## 2. 版本发布

过去 24 小时内发布 2 个 Canary 版本，均为 Hermes Agent v1.0.0+canary：

| 版本标签 | 发布日期 | 主要平台 | 下载形式 |
|---------|---------|---------|---------|
| `canary.20261210T065530Z-v1.0.0` | 2026-12-10 | macOS Apple Silicon (M-series) | DMG |
| `canary.20261210T022429Z-v1.0.0` | 2026-12-10 | macOS Apple Silicon (M-series) | DMG |

> 两个版本均为 Canary 频道构建，桌面端下载链接指向 `hermes-assets.nousresearch.com`。具体变更日志未在发布说明中详细列出，建议关注后续稳定版同步。

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心标签 | 关注理由 | 链接 |
|---|------|---------|---------|------|
| #135920 | Feature: Explicit remote-only Desktop mode: prevent unintended local backend activation | `type/feature`, `P3`, `comp/desktop` | 👍19，社区最高赞。用户明确要求桌面端提供“纯远程模式”，禁止在选择远程主机时意外激活本地运行时，反映远程部署场景下的强烈需求。 | [查看](https://github.com/NousResearch/hermes-agent/issues/135920) |
| #151519 | [Bug][Desktop]: remote primary still starts a local gateway on every launch (macOS) | `type/bug`, `P2`, `comp/desktop`, `os/macos` | 8 条评论，持续跟踪。macOS 上配置远程主机为 primary 时，每次启动仍通过 `hermes gateway ensure --json` 强制启动本地网关，与“connect-on-demand”设计相悖。 | [查看](https://github.com/NousResearch/hermes-agent/issues/151519) |
| #159232 | [Bug]: [Desktop] Bundled app eagerly starts local gateway and symlinks ~/.local/bin/hermes even when primary is SSH remote | `type/bug`, `P2`, `backend/local`, `os/macos` | 3 条评论。打包版桌面端作为纯远程客户端使用时，仍会主动启动本地网关并创建符号链接，干扰干净环境。 | [查看](https://github.com/NousResearch/hermes-agent/issues/159232) |
| #167296 | Stop turning Hermes Desktop into malware... | `type/security`, `P3`, `comp/desktop`, `os/macos` | 新建（12-10），👍1。用户对本地 Python 后台进程“无法关闭、退出后残留为僵尸进程、1秒内重启”表达强烈不满，涉及信任与安全感。 | [查看](https://github.com/NousResearch/hermes-agent/issues/167296) |
| #167593 | [Bug][Desktop]: an answer followed by a background-process notice folds into "Worked for" and disappears | `type/bug`, `P2`, `comp/desktop`, `desktop/chat` | 新建（12-10），4 条评论。桌面端对话中，助手回答被后台进程完成通知错误折叠进“Worked for”标签，导致已读内容消失，影响对话可读性。 | [查看](https://github.com/NousResearch/hermes-agent/issues/167593) |
| #148459 | MCP client silently drops tool-call arguments (SSE) | `type/bug`, `P2`, `comp/gateway`, `tool/mcp` | 3 条评论。MCP-over-SSE 客户端静默丢弃工具调用参数，服务端使用默认值执行，调用方无感知，可能导致静默数据错误，严重性高。 | [查看](https://github.com/NousResearch/hermes-agent/issues/148459) |
| #145381 | [Bug]: Desktop transport-error retry re-runs the turn (no turn-level idempotency) + persistence blocks the event loop | `type/bug`, `P2`, `comp/gateway`, `area/sessions` | 6 条评论。长耗时工具密集型对话在连接断开后可能重复执行整个 turn，且状态数据库（2.17 GB）阻塞事件循环，影响网关稳定性。 | [查看](https://github.com/NousResearch/hermes-agent/issues/145381) |
| #105317 | Feature: Standalone remote-only client for Bot Mode | `type/feature`, `P3`, `area/auth` | 👍5，3 条评论。社区希望将 Bot Mode 客户端体验抽取为轻量级独立应用，仅控制已运行的远程 Hermes Agent，无需本地安装运行时。 | [查看](https://github.com/NousResearch/hermes-agent/issues/105317) |
| #165315 | [Bug]: Hermes Light (macOS) updater fails: darwin/light update feed returns 404 | `type/bug`, `P2`, `comp/desktop`, `os/macos` | 1 条评论，👍1。Hermes Light（远程-only macOS 客户端）更新通道未发布，导致应用内更新器返回 404，无法自动升级。 | [查看](https://github.com/NousResearch/hermes-agent/issues/165315) |
| #160304 | [Bug]: Concurrent callers sharing an in-flight admission waiter cause duplicate final delivery | `type/bug`, `P2`, `comp/gateway`, `platform/slack` | 1 条评论。Slack Socket Mode 下，单个用户 turn 完成时，最终响应（含 MEDIA 附件）可能在 0–2 ms 内重复投递两次，影响多平台消息可靠性。 | [查看](https://github.com/NousResearch/hermes-agent/issues/160304) |

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #167778 | fix(release): classify stable run failures before auto-retrying | `type/bug`, `P3` | 更新稳定版发布协调器，在调用 `/rerun-failed-jobs` 前对失败任务进行分类，避免对确定性失败盲目重试（最多 3 次），提升 CI 可靠性。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167778) |
| #164561 | feat(dashboard): add a read-only GET /api/pty/status for attach-only clients | `type/feature`, `P3`, `area/sessions` | 新增只读 PTY 状态查询接口，让附加-only 客户端在不触发重新附加的情况下，判断 PTY 是否仍存活，避免无效附加尝试。 | [查看](https://github.com/NousResearch/hermes-agent/pull/164561) |
| #149251 | feat(catalog): add Multi Chat Web Dashboard plugin | `type/feature`, `comp/plugins`, `P3` | 插件目录新增多聊天 Web 仪表盘插件（v0.2.3），已响应审查意见，改用特性检测而非精确版本锁定，并引入公共只读 PTY 状态接口。 | [查看](https://github.com/NousResearch/hermes-agent/pull/149251) |
| #167785 | feat(config): per-source turn caps for unattended runs | `type/feature` | 为无人值守运行（cron、Kanban 工作者）引入每来源 turn 上限，解决交互式对话与定时任务共享 `agent.max_turns` 导致的失控风险。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167785) |
| #167697 | fix(mcp): re-key a named profile's MCP servers on multi-profile activation | `type/bug`, `tool/mcp`, `P2`, `area/profiles` | 修复多配置激活时，命名配置的 MCP 服务器未按配置作用域重新键名，导致查找失败的问题。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167697) |
| #167784 | fix(peer): a message_agent peer DM answered after the call still reaches the sender | `type/bug`, `P2` | 修复跨网关 peer DM 在 HTTP 调用结束后才返回的答复丢失问题，确保发送方最终能收到 teammate 的回复。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167784) |
| #167764 | Desktop terminal tabs reopened after quitting mid-vim show your shell history | `type/bug`, `P2`, `area/sessions` | 修复退出桌面端时终端标签页处于 vim/less/htop 状态，重新打开后显示残留屏幕且无法回滚的问题，现恢复为显示 shell 历史记录和新提示符。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167764) |
| #167767 | fix(models): key the provider catalog cache on auth.json's credentials | `type/bug`, `area/auth`, `P2` | 修复提供商模型缓存因 `auth.json` 每次请求被重写（计数、优先级、时间戳等）而失效，改为基于凭据本身建立缓存键。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167767) |
| #167774 | ci: add test-level flake quarantine with 14-day SLA and watchdog | `P3`, `ci` | 为桌面端核心 E2E 和 Python 测试套件引入测试级 flake 隔离与遥测系统，设定 14 天 SLA 和看门狗机制，替代原有分片级豁免。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167774) |
| #167775 | ci(e2e): add shift-left PR --repeat-each=5 deflake gate | `type/test`, `tool/browser`, `P3` | 新增左移 PR 去抖门禁：对新增/修改/重命名的桌面端核心 E2E 规范文件，在合并前以 Playwright `--repeat-each=5 --retries=0` 压力测试，防止 flaky 测试进入 main。 | [查看](https://github.com/NousResearch/hermes-agent/pull/167775) |

## 5. 功能需求趋

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-11)

## 1. 今日速览

OpenClaw 今日发布 **v2026.12.9-beta.3**，主要聚焦 Gateway 隔离与设备管理权限收紧；社区围绕 **消息丢失、OAuth 认证状态、安全策略生效** 等核心稳定性问题展开密集讨论，多个 P1/P2 级 Issue 与修复 PR 在 12 月 10 日集中更新，反映出当前版本对多通道消息可靠性与身份认证一致性的修复需求较高。

## 2. 版本发布

### v2026.12.9-beta.3
- **Application previews 与 Gateway 解耦**（#217182，@joshavant）：应用预览保持独立，避免与 Gateway 耦合导致的副作用。
- **仅管理员可创建设备设置码**（#215520，@joshavant）：收紧设备配对权限，提升供应链安全。
- 长流式回复、已完成 Agent 运行及 Codex 轮次的保留策略优化（内容被截断，详见 Release）。

### v2026.12.8（稳定版）
- 150 commits · 115 PRs · 37 contributors 参与。
- 完整发布说明：[Release notes](https://docs.openclaw.ai/releases/2026.12.8)

---

## 3. 社区热点 Issues（共 16 条更新，精选 10 条）

| # | 标题 | 优先级/标签 | 核心问题 | 为何值得关注 | 链接 |
|---|------|------------|---------|------------|------|
| #204657 | Codex harness 将仅检查过的图片附加到可见回复 | P1 · security · 🦞 diamond lobster | Agent 仅“查看”图片（如读取收据），图片仍会被附加到可见回答中，可能泄露用户本不打算分享的内容。 | 涉及 **数据隐私与信息泄露**，直接影响多模态交互的可信度，P1 且标记为安全问题。 | [查看](https://github.com/openclaw/openclaw/issues/204657) |
| #160762 | claude-cli + Telegram：中途消息丢失；排队消息携带上一条正文 | P1 · impact:message-loss · 🦪 silver shellfish | Telegram 通道在 steer 模式下，运行中的 turn 期间到达的消息可能**完全丢失**，排队消息在 drain 时会错误复用上一条消息正文。 | 核心通道 **消息丢失** 问题，已运行超 2 个月，评论 9 条，社区持续跟踪。 | [查看](https://github.com/openclaw/openclaw/issues/160762) |
| #203465 | sessions_spawn runTimeoutSeconds 超时被当作模型失败，子任务每次 fallback 都重启 | P1 · 🦞 diamond lobster | 60s 限制的子任务在 225s 后才报超时，整个子任务会在每次 fallback 时重启，导致资源浪费与状态不一致。 | 影响 Agent 子任务稳定性与超时语义，P1 级行为缺陷。 | [查看](https://github.com/openclaw/openclaw/issues/203465) |
| #218027 | Git 更新忽略显式 release tag，可能安装 main 分支 | P1 · 🦞 diamond lobster · maturity:stable | `openclaw update --tag v2026.12.7` 报告成功，实际却从 main 构建；两个提交版本号相同，版本字符串无法暴露构建差异。 | **部署一致性** 问题，自托管用户可能误以为运行的是稳定版，实则是 main。 | [查看](https://github.com/openclaw/openclaw/issues/218027) |
| #217988 | 根级 dmPolicy/groupPolicy 不作用于 IRC、LINE、Nextcloud Talk、SMS、Zalo Personal 的命名账户 | P2 · security · impact:security · 🦞 diamond lobster | 文档声明“基础通道设置适用于所有账户”，但上述通道的命名账户未继承根级访问策略，导致配置不一致。 | 跨多个即时通讯通道的 **访问控制失效**，涉及安全合规。 | [查看](https://github.com/openclaw/openclaw/issues/217988) |
| #217737 | 中途 401 导致已刷新的健康 OAuth 资料进入 cooldownReason='auth' | P2 · impact:auth-provider · 🦞 diamond lobster | 旧/过期 token 的请求返回 401 时，终端认证书记会无条件将已刷新的账户标记为 auth 冷却，影响其他并发会话。 | OAuth 状态机竞争问题，直接影响多会话共享账户的可用性。 | [查看](https://github.com/openclaw/openclaw/issues/217737) |
| #218030 | 自定义 logging.redactPatterns 关闭了文档声明始终生效的 header、URL 和 CLI-token 掩码 | P1 · clawsweeper:intake:bug | 自定义脱敏模式后，内置结构保护（表单体、授权头、AWS 密钥等）失效，可能导致日志泄露敏感信息。 | **日志安全** 回归问题，新提交（12-10），需尽快评估。 | [查看](https://github.com/openclaw/openclaw/issues/218030) |
| #217906 | Import from Memory 在 Dreaming 日历上卡住，并重复保存同一条观察 | P1 · impact:session-state · 🐚 platinum hermit | 选择 Dreaming 导入时，导入可能在第一条日历卡住，且同一条观察被保存两次；两次全源运行均未在 10-20 分钟内完成。 | 影响记忆导入功能的核心可用性，新 Issue（12-10），社区关注度高。 | [查看](https://github.com/openclaw/openclaw/issues/217906) |
| #217459 | [Tracking] Antigravity 作为一流引擎，与 Codex 同等地位 | P2 · impact:session-state · impact:security · 🐚 platinum hermit | Antigravity 已可作为聊天模型使用，但远落后于 Codex；Issue 列出缺失功能、相关 PR 及待办工作，期望作为一组审查。 | **架构方向与模型生态** 的长期规划，反映社区对多模型引擎平等支持的诉求。 | [查看](https://github.com/openclaw/openclaw/issues/217459) |
| #218019 | security audit 将 bind: "custom" + customBindHost: "127.0.0.1" 误报为非回环地址（3 个 critical） | security · P2 · 🦞 diamond lobster | Gateway 实际绑定回环，但 Doctor 安全章节将其视为非回环，产生误报。 | 安全审计工具本身的误报会干扰运维判断，需修复以恢复 Doctor 可信度。 | [查看](https://github.com/openclaw/openclaw/issues/218019) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/影响 | 主要内容 | 链接 |
|---|------|----------|---------|------|
| #218028 | fix(update): 安装 Git 检出时的请求 release tag | docs · cli · P2 | 修复 `openclaw update --tag` 在 dev channel 上错误构建 main 分支的问题，确保精确发布版本可被正确安装。 | [查看](https://github.com/openclaw/openclaw/pull/218028) |
| #218029 | fix: 将通道访问策略应用于命名账户 | docs · 多通道 · P2 · impact:security | 修复 IRC、LINE、Nextcloud Talk、SMS、Zalo Personal 中命名账户未继承通道级策略的问题，对应 Issue #217988。 | [查看](https://github.com/openclaw/openclaw/pull/218029) |
| #217958 | fix: 保留晚认证失败后已刷新账户的可用性 | docs · agents · P2 · 🐚 platinum hermit | 修复两个 turn 共享 OAuth 账户时，旧请求的晚期 401 导致已刷新账户被错误冷却的问题，对应 Issue #217737。 | [查看](https://github.com/openclaw/openclaw/pull/217958) |
| #218032 | fix: 仅导入一次 Dreaming 日历观察 | agents · plugin: knowledge · size: M | 修复 Import from Memory 中 Dreaming 日历导致重复保存观察的问题，对应 Issue #217906。 | [查看](https://github.com/openclaw/openclaw/pull/218032) |
| #218031 | fix: 允许中途消息停止 Agent 剩余并行工具调用 | docs · impact:message-loss · size: S | 在 steer 模式下，模型回答期间到达的新消息可中止尚未执行的并行工具调用，改进消息优先级处理。 | [查看](https://github.com/openclaw/openclaw/pull/218031) |
| #218025 | fix: 在 OpenClaw ID 远程访问的聊天中渲染 Mermaid 图表 | app: web-ui · gateway · P2 · impact:ux-friction | 修复通过 `<claw>.crabd.xyz` 远程访问时 Mermaid 图表加载失败的问题，提升 Web UI 可视化体验。 | [查看](https://github.com/openclaw/openclaw/pull/218025) |
| #218017 | fix: 重载文件加载失败时保留已加载的 Agent 指导 | docs · gateway · P2 · impact:session-state | 当 Agent Guidance 指令文件超过限制导致重载失败时，保留之前已加载的指导，避免配置丢失。 | [查看](https://github.com/openclaw/openclaw/pull/218017) |
| #218021 | fix: 无令牌时允许离线列出和批准设备 | cli · P2 · clawsweeper:intake:bug | 修复本地 Gateway 停止且无凭据时 `devices list/approve` 无法工作的问题，支持本地恢复路径。 | [查看](https://github.com/openclaw/openclaw/pull/218021) |
| #218020 | fix(ui): 明确内联人员搜索恢复通知 | app: web-ui · P3 · 🦞 diamond lobster | 移动端 Chat 和 New Session 中，人员搜索失败时显示完整恢复步骤，改进失败场景的 UX 引导。 | [查看](https://github.com/openclaw/openclaw/pull/21802

:::
