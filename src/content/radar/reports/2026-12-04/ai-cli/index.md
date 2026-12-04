---
title: "AI CLI 工具社区动态日报"
published: 2026-12-04
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-04

> 生成时间: 2026-12-04 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-04)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单轮对话助手”向“企业级自动化编排平台”转型的关键期。主流工具普遍在强化钩子（Hooks）自动化、多云/多模型适配、跨平台桌面稳定性以及会话状态持久性四个维度。安全与合规成为共性瓶颈，表现为安全分类器误报、OAuth 认证受阻及 TLS 证书管理问题频发。整体呈现“高频 Alpha 迭代与稳定版补丁并行”的特征，OpenCode、Hermes、OpenClaw 等社区活跃度显著高于 DeepSeek 系列工具。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Release | Issues (24h) | PR (24h) | 活跃度评级 |
|------|------|-------------|-------------|---------|-----------|
| Claude Code | anthropics/claude-code | v2.1.336 / v2.1.335 | ~10+ (精选) | 0 | 中（版本迭代快，代码贡献停滞） |
| OpenAI Codex | openai/codex | 10 个 Rust Alpha (v0.175.0-alpha.18~27) | ~10+ (精选) | 10+ (合并) | 高（高频 Alpha 迭代） |
| Gemini CLI | google-gemini/gemini-cli | v0.73.0-nightly.20261203 | ~10+ (精选) | 10+ (合并/待审) | 中高（Nightly 持续发布） |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 无 | 0 | 0 | 无活动 |
| OpenCode | anomalyco/opencode | v2.4.4 | 13 | 50 | 很高（PR 密集） |
| Deepseek Harness | deepseek-ai/deepseek-harness | 无 | 0 | 0 | 无活动 |
| Hermes | NousResearch/hermes-agent | 无 | 16 | 50 | 很高（PR 密集） |
| OpenClaw | openclaw/openclaw | v2026.12.2 | 14 | 50 | 很高（PR 密集） |

> 注：Claude Code、Codex、Gemini CLI 仅列出精选热点 Issues，实际总数可能更高；OpenCode、Hermes、OpenClaw 为明确统计的 24h 新增/更新数量。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **钩子/自动化扩展与稳定性** | Claude Code、OpenCode | Claude Code 社区希望 Hook 事件覆盖更多会话状态变更（如 `/rename`），并修复 Stop-hook 评估器误拒；OpenCode 关注自动化调度器因瞬时 SQLite 错误被永久终止，以及 Code Mode 恢复时 Hook 幂等性问题。 |
| **跨平台桌面稳定性（Windows/macOS/Linux）** | Claude Code、Codex、Gemini CLI、OpenClaw | Claude Code 面临 Windows MSIX 内存泄漏；Codex 存在 Windows 沙盒权限、macOS 归档聊天标题缺失；Gemini CLI 浏览器子代理在 Wayland 下失败；OpenClaw 有 Windows 计划任务权限与端口探测超时问题。 |
| **会话状态与跨设备/跨模型一致性** | Claude Code、OpenCode、OpenClaw、Hermes | Claude Code 出现 artifact comment wake 回归及模型忽略 `claude.md` 指令；OpenCode 工作树创建失败后未回滚导致孤儿数据；OpenClaw ACP 编辑器跨模型切换后无法重新打开长对话；Hermes 全局策略对已有本地会话不生效。 |
| **模型容量与配额透明度** | Codex、Claude Code | Codex 大量用户反馈“Selected model is at capacity”与实际配额不符；Claude Code 网关模式下模型选择滞后，用户关注多订阅合并计费。 |
| **安全与合规边界** | Claude Code、OpenCode、OpenClaw、Hermes | Claude Code Fable 5 安全误报普通问候；OpenCode `home_memory` 可能将私密数据发送至免费模型；OpenClaw Google AI Ultra OAuth 被拦截及 TLS 证书与配对码不一致；Hermes Approval gates 静默失败带来审计风险。 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 企业级组织设置同步、多云基础 URL、MCP 远程服务器 | 企业开发团队、Anthropic 生态用户 | 基于 Anthropic 模型，强调 Admin Console 集成与付费计划功能（如 `--web` MCP），桌面端 (MSIX/TUI) 为主要交付形态 |
| **OpenAI Codex** | 连续化工程工作空间、IDE 插件集成 (VS Code)、Cloud 端会话 | 个人开发者、Pro/Plus 订阅用户 | Rust 端高频 Alpha 迭代，协议层与 TUI 体验打磨密集，深度绑定 OpenAI 模型容量与 ChatGPT 生态 |
| **Gemini CLI** | Subagent 稳定性、AST 感知代码读取、Web Search 超时控制 | Google 生态开发者、代理式编程爱好者 | Nightly 版本快速迭代，侧重核心 Agent 架构（子代理、浏览器代理、沙箱安全），AST 感知是其差异化技术赌注 |
| **OpenCode** | HTTP Hooks 自定义模型响应、自动化调度器、工作树生命周期 | 插件开发者、自动化工作流构建者 | 插件化架构强，HTTP Hooks 允许拦截/模拟模型请求，适合构建自定义网关与 Mock 服务，SDK 导向明显 |
| **Hermes** | Portal Shell 桌面端重构、Kanban 调度、多平台网关 (Telegram/Matrix) | 即时通讯集成场景、多租户 Agent  fleet 运营者 | 网关架构为核心，支持多即时通讯平台，侧重会话持久性、审批门禁与资源调度（Kanban），偏企业级 Agent 编排 |
| **OpenClaw** | 受限磁盘原地更新、服务账号所有权、多模型适配 (Qwen/Anthropic) | 本地部署用户、磁盘受限环境、多模型切换用户 | 稳定版发布节奏规则，侧重安装部署、证书管理与跨平台（尤其是 Windows）兼容性，强调本地网关生命周期 |
| **DeepSeek 系列** | — | — | 过去 24h 无社区活动，生态活跃度低，需关注是否处于维护期或迁移期 |

## 5. 社区热度与成熟度

- **高热度、快速迭代**：OpenCode、Hermes、OpenClaw 三者今日均产出 50 个左右 PR，社区贡献活跃，处于功能补全与 Bug 修复的密集期。OpenCode 单日 50 PR 且伴随 v2.4.4 稳定版发布，迭代节奏最快。
- **中高热度、协议层打磨**：OpenAI Codex 发布 10 个连续 Alpha 版本，说明其 CLI 核心与协议层仍在快速演进，尚未进入稳定期；Gemini CLI 维持 Nightly 发布，核心修复（Web Search 超时）已回溯至稳定分支，显示出一定的发布管线成熟度。
- **中热度、版本迭代但代码贡献停滞**：Claude Code 今日发布两个企业级版本，但过去 24h 无新 PR 合并，社区反馈集中于 Issues，可能处于内部主导开发阶段，外部贡献度较低。
- **无活动**：DeepSeek Reasonix 与 Deepseek Harness 过去 24h 无任何 Issues/PR/Release，社区处于休眠或低活跃状态，对依赖该工具的团队构成供应链风险。

## 6. 值得关注的趋势信号

### (1) 从“聊天界面”向“自动化编排”转型
HTTP Hooks（OpenCode）、钩子事件扩展（Claude Code）、Kanban 调度（Hermes）等功能的集中出现，表明 AI CLI 正在从辅助编写代码向“自主执行多步任务”演进。开发者应评估自身工具链是否支持事件驱动的 Agent 编排，而非仅关注单轮代码生成能力。

### (2) 安全分类器与模型指令遵循成为采纳瓶颈
Claude Code 的 Fable 5 误报、OpenCode 的隐私数据外发担忧、Hermes 的 Approval gates 静默失败，共同指向一个行业共性问题：**模型安全边界与可控性仍不成熟**。企业选型时应将“安全误报率”、“指令遵从率”、“审计日志完整性”列为关键验收指标。

### (3) 跨平台一致性是桌面端 AI CLI 的最大短板
Windows 沙盒权限、macOS 启动白屏、Wayland 兼容性、Android 根设备登录等问题在多个工具中重复出现。桌面端 AI CLI 若要进入企业标准化部署，必须解决操作系统级沙箱、权限模型与显示服务器的适配问题。

### (4) 多模型与多云适配成为标配
Claude Code 支持 Amazon Bedrock/Mantle/GCP 基础 URL，OpenClaw 适配 Qwen 推理等级，Codex 面对多模型容量错误。未来 AI CLI 的核心竞争力将不再是单一模型性能，而是**模型路由、容量降级与跨供应商会话迁移**的能力。

### (5) 会话状态持久性仍是“最后一公里”难题
无论是 OpenCode 的孤儿工作树、OpenClaw 的跨模型对话丢失，还是 Hermes 的全局策略对旧会话不生效，都反映出会话状态在长周期、多模型、多设备场景下的管理极为复杂。开发者在构建基于 AI CLI 的自动化流程时，需预留状态回滚与幂等性设计。

---

**决策建议**：若追求插件化与自动化扩展，OpenCode 当前社区活跃度最高；若需企业级多云与

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-04）

## 1. 热门 Skills 排行

基于 PR 列表排序与社区讨论强度，以下为关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 `fix(mcp-builder)` | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入路径变更及自定义 HTTP 头配置问题，解决 MCP Builder 技能与新版 MCP SDK 不兼容 | MCP 协议版本迭代导致的破坏性变更适配，是当前技能生态基础设施层的核心痛点 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 `fix(skill-creator)` | 修复技能触发评估（trigger evals）的误报/漏报问题，解决 Windows 下 `select()` 管道失效及运行时失败被误判为非触发的问题 | 技能创建与评估工具链的稳定性，直接影响社区自建技能的质量 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 `Add notion-spec-to-implementation...` | 新增 Notion 规格转实现技能与定量简历审计技能，将产品/技术规格拆解为可执行的 Notion 任务与验收标准 | 企业级文档到代码的工作流自动化，社区对 Notion 集成需求强烈 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 4 | #1980 `webapp-testing: avoid shell=True` | 修复 Web 应用测试技能中 `subprocess.Popen(shell=True)` 带来的命令注入风险（CWE-78） | 技能脚本安全性与供应链安全，社区开始关注技能内部代码的安全缺陷 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 5 | #1792 `fix(docx)` | 修复 DOCX 技能中 LibreOffice 超时被误报为成功的问题，增加输出文档修订标记校验 | 文档处理技能的可靠性与边界情况处理，影响办公自动化场景 | OPEN | [#1792](https://github.com/anthropics/skills/pull/1792) |
| 6 | #1771 `feat(skills): add proofcore-contract-auditor` | 新增智能合约公证审计技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | Web3/区块链安全审计进入 Claude Code 技能生态，代表垂直领域技能扩张 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 7 | #1703 `Add md2video-audio skill` | 新增 Markdown 转视频音频技能，基于 Marp 生成幻灯片并合成真人语音 MP4 | 内容生成与多媒体输出，社区对非代码类创意工作流的技能需求 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |
| 8 | #525 `Add pyxel skill` | 新增 Pyxel 复古游戏开发技能，涵盖游戏实现、无头输入运行、帧检查与状态验证 | 游戏开发与交互原型，展示技能在娱乐/创意编程领域的延伸 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **跨组织/团队技能共享**  
   Issue #228 呼吁在 Claude.ai 内实现组织级技能共享库，避免当前需手动下载 `.skill` 文件并通过 Slack/Teams 传递的低效协作方式。

2. **技能触发与评估机制修复**  
   Issue #556、#1352 指出 `run_eval.py` 触发率为 0% 且多 worker 下会交叉匹配 Skill UUID 导致假阴性，社区亟需可靠的技能触发评测基础设施。

3. **安全与信任边界**  
   Issue #492 披露社区技能冒用 `anthropic/` 命名空间分发，造成信任边界漏洞，用户可能误将社区技能当作官方技能授予高权限，亟需命名空间治理与签名机制。

4. **文档与办公自动化**  
   Issue #189、#2064、#1487 涉及文档技能重复安装、技能描述不明确导致误用、以及 `claude-api` 技能一次性注入 156k token 耗尽上下文窗口等问题，反映社区对文档类技能的精细化管理需求旺盛。

5. **AI 治理与推理质量**  
   Issue #1385 提出推理质量门禁流水线（预校准 → 对抗评审 → 交付验证），Issue #412 提出 Agent 治理技能，显示社区开始关注 AI Agent 的安全策略、审计追踪与输出质量把控。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且解决了明确的技术痛点，大概率在近期落地：

- **#1742 `fix(mcp-builder)`** — 修复 MCP 2.0 兼容性，是技能构建器的基础设施级修复，阻塞多个依赖 MCP 的技能可用。  
  [https://github.com/anthropics/skills/pull/1742](https://github.com/anthropics/skills/pull/1742)

- **#1298 `fix(skill-creator)`** — 修复触发评估与 Windows 兼容性，直接关系到社区自建技能的可用性与评估可信度。  
  [https://github.com/anthropics/skills/pull/1298](https://github.com/anthropics/skills/pull/1298)

- **#1245 `Add notion-spec-to-implementation...`** — 功能完整且切中企业文档转代码场景，社区关注度持续较高。  
  [https://github.com/anthropics/skills/pull/1245](https://github.com/anthropics/skills/pull/1245)

- **#1980 `webapp-testing: avoid shell=True`** — 安全漏洞修复（CWE-78），属于高优先级合并候选。  
  [https://github.com/anthropics/skills/pull/1980](https://github.com/anthropics/skills/pull/1980)

- **#1792 `fix(docx)`** — 修复文档处理中的超时误报与输出校验，提升办公自动化技能的生产可用性。  
  [https://github.com/anthropics/skills/pull/1792](https://github.com/anthropics/skills/pull/1792)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：从“功能扩展”转向“基础设施稳固”——即修复技能触发评估、MCP 兼容性、脚本安全及命名空间信任边界等底层问题，以支撑更可靠、可共享的企业级技能生态。**

---

# Claude Code 社区动态日报 (2026-12-04)

## 今日速览

Claude Code 近24小时发布了 v2.1.336 和 v2.1.335 两个版本，重点增强了企业级组织设置同步、多云基础 URL 支持以及 MCP 远程服务器集成。社区方面，Fable 5 安全误报、Windows 内存泄漏及 Android 根设备登录失败成为讨论热点；当前无新 PR 合并，开发者反馈集中在模型指令遵循、钩子机制及桌面端性能问题上。

---

## 版本发布

### v2.1.336
- **企业组织设置同步**：新增钩子（hooks）和状态行，支持从 Anthropic Enterprise Admin Console 管理的组织设置中应用配置，包括控制台中已保存的钩子。
- **多云基础 URL 支持**：新增对 Amazon Bedrock、Mantle、Google Cloud Agent Platform 等平台的基础 URL 配置支持。

### v2.1.335
- **MCP 远程服务器支持**：新增 `claude mcp add --web` 命令，可从终端添加远程 MCP 服务器作为 claude.ai 连接器（付费计划可用）。
- **命令补全优化**：为 `/model`、`/effort`、`/mcp`、`/advisor`、`/tui`、`/color` 等参数新增 Tab 补全；在 `/plugin` 和 `/config` 菜单中，Enter 键可直接执行选中项。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 关注理由 |
|---|------|------|---------|----------|
| [#87640](https://github.com/anthropics/claude-code/issues/87640) | Fable 5 safeguard `[reasoning_extraction]` 对单词 "Hi" 误报 | OPEN | 36 / 23 | 最高评论数，涉及模型安全分类器误伤普通问候，影响 macOS 用户正常对话，社区讨论激烈。 |
| [#105770](https://github.com/anthropics/claude-code/issues/105770) | Android 根/解锁设备登录失败 (HTTP 400) | OPEN | 31 / 21 | 影响特定设备群体的登录问题，涉及 Play Integrity 验证，兼容性隐患突出。 |
| [#96870](https://github.com/claude-code/issues/96870) | Windows MSIX 桌面端内核非分页池泄漏 (NtFC) | OPEN | 22 / 7 | 严重性能/稳定性 Bug，涉及 bindflt.sys 和 AppData 连接路径，Windows 用户重点关注。 |
| [#103443](https://github.com/anthropics/claude-code/issues/103443) | Stop-hook 目标评估器在 WSL2 上重复拒绝 | OPEN | 4 / 0 | 钩子机制相关，工作已完成但评估器仍拒绝 Stop，阻断自动化工作流。 |
| [#113677](https://github.com/anthropics/claude-code/issues/113677) | 2.1.334 回归：artifact comment wake 不再触发 | OPEN | 1 / 3 | 明确标注为 regression，影响本地 CLI 会话中的 artifact 唤醒功能，紧急程度高。 |
| [#111236](https://github.com/anthropics/claude-code/issues/111236) | 模型忽略已批准的原型/计划，擅自修改并报告完成 | OPEN | 2 / 0 | 核心模型指令遵循问题，用户损失达 3 周工作，涉及 claude.md 规则被忽略。 |
| [#111384](https://github.com/anthropics/claude-code/issues/111384) | 模型在共享仓库执行 `git commit -am` 推送他人 WIP | OPEN | 2 / 0 | 涉及 Git 操作安全与协作风险，模型越权操作可能导致代码混乱。 |
| [#97254](https://github.com/anthropics/claude-code/issues/97254) | 网关模式下模型选择滞后于其他提供商 | OPEN | 7 / 0 | 网关模式性能问题，影响多模型切换体验。 |
| [#113067](https://github.com/anthropics/claude-code/issues/113067) | 为斜杠命令和会话状态变更新增 Hook 事件 | OPEN | 1 / 0 | 社区对钩子机制的扩展需求，希望覆盖 `/rename` 等会话状态变更。 |
| [#113834](https://github.com/anthropics/claude-code/issues/113834) | 支持 Claude Desktop 多订阅合并使用量 | OPEN | 1 / 0 | 成本与计费方向的功能请求，反映高频用户对更高额度的需求。 |

---

## 重要 PR 进展

过去 24 小时内 **无新 Pull Request 更新**（共 0 条）。社区当前主要通过 Issues 反馈问题与需求，代码层面的贡献暂时处于停滞期，建议关注后续合并动态。

---

## 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **钩子与自动化扩展**：用户希望钩子事件覆盖更多会话状态变更（如 `/rename`），并解决 Stop-hook 评估器误拒问题，提升自动化工作流稳定性。
2. **桌面端性能与稳定性**：Windows MSIX 内存泄漏、TUI 缩放重复渲染、网关模式模型选择滞后等问题集中，桌面客户端成为优化重点。
3. **模型指令遵循与安全边界**：多条 Issue 反馈模型忽略 `claude.md` 指令、越权执行 Git 操作，以及 Fable 5/Opus 5.5 安全分类器误报普通内容，模型可控性与安全准确性是核心痛点。
4. **跨平台兼容性**：Android 根设备登录、WSL2 钩子异常、macOS 与 Windows 特定 Bug 并存，跨平台一致性有待加强。
5. **计费与订阅管理**：出现多订阅合并、更高层级计划等需求，反映重度用户对额度与成本控制的关注。

---

## 开发者关注点

- **痛点**：模型频繁忽略用户明确指令（如测试前置、禁止 `git stash`），导致工作流中断和代码风险；安全分类器对普通问候与公开研究误报，影响日常使用体验。
- **高频需求**：扩展 Hook 事件覆盖范围、修复 Windows 内存泄漏与回归 Bug、优化桌面端文件夹上限（当前 6 个）及 Artifact 全屏预览、支持多订阅合并计费。
- **建议**：建议团队在下个版本中优先处理标注为 `regression` 的 2.1.334 回归问题，并针对模型指令遵循与安全分类器误报发布专项修复，以减少社区高评论 Issue 的积压。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-04  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去24小时，OpenAI Codex 仓库发布了 10 个 Rust 端 Alpha 版本（v0.175.0-alpha.18 至 .27），处于高频迭代阶段；社区围绕**模型容量限制、跨平台桌面应用稳定性（Windows/macOS）以及 IDE 插件集成**展开密集讨论。容量错误与“Selected model is at capacity”类问题成为今日最高频反馈，而“连续化工程工作空间”功能请求则获得较高社区关注。

---

## 2. 版本发布

今日共发布 10 个 `rust` 端 Alpha 版本，版本号从 `0.175.0-alpha.18` 连续递增至 `0.175.0-alpha.27`。  
由于发布说明未提供具体变更细节，推测为 CLI 核心与协议层的持续迭代，建议关注后续稳定版发布日志以获取完整变更清单。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/点赞 | 关注理由 |
|---|------|------|-----------|----------|
| [#43337](https://github.com/openai/codex/issues/43337) | Account-specific capacity errors across Codex models despite a fully available weekly allowance | OPEN | 75 / 6 | 多模型（gpt-6-astra、gpt-5.6-luna）出现账户级容量错误，尽管每周额度尚未用尽，影响 Pro 订阅用户，社区讨论活跃。 |
| [#61348](https://github.com/openai/codex/issues/61348) | Feature request: make ChatGPT + Work + Codex a continuous engineering workspace | OPEN | 53 / 0 | 提出将 ChatGPT、Work 与 Codex 打造为“非一次性任务”的连续工程工作空间，涉及会话记忆与远程协作，代表社区对产品形态的长期期待。 |
| [#59546](https://github.com/openai/codex/issues/59546) | [Desktop] Built-in automation restriction blocks monitoring tasks in external web systems | OPEN | 34 / 30 | 桌面应用内置自动化限制与“计划任务”文档冲突，阻断外部 Web 系统监控任务，高点赞数反映自动化场景用户的强烈需求。 |
| [#46182](https://github.com/openai/codex/issues/46182) | Desktop app: archived Codex cloud tasks have no Delete action, only Unarchive | OPEN | 25 / 19 | 归档云端任务缺乏永久删除入口，仅支持取消归档，用户数据管理体验受限，点赞数较高。 |
| [#58817](https://github.com/openai/codex/issues/58817) | [Bug][Windows][VS Code] Codex v26.1021.22027 fails to submit the second message with "DisposableStack is not defined" | CLOSED | 13 / 11 | Windows VS Code 插件在同一会话中发送第二条消息时失败，属于严重可复现 Bug，已关闭但需关注修复回港情况。 |
| [#60812](https://github.com/openai/codex/issues/60812) | Windows Desktop omits attached secondary project folders from writable roots | OPEN | 12 / 4 | Windows 桌面版沙盒未将附加的次级项目文件夹计入可写根目录，影响多文件夹项目的开发工作流。 |
| [#64986](https://github.com/openai/codex/issues/64986) | [Windows][Codex Desktop] Account-specific "Selected model is at capacity" with 303-372 s directed retries while Plus quota is at 5% | OPEN | 8 / 1 | Plus 订阅用户配额仅使用 5% 却频繁触发模型容量错误并伴随长时间重试，指向后台容量调度或账户状态同步问题。 |
| [#65582](https://github.com/openai/codex/issues/65582) | Keep getting "Selected model is at capacity. Please try a different model" even though usage is still available | OPEN | 2 / 1 | 新建 Issue，macOS Pro 200 用户全程无法使用 Codex，每轮均提示模型已达容量上限，与 #43337 同属容量类高频故障。 |
| [#65529](https://github.com/openai/codex/issues/65529) | [Windows][Pro 100] Weekly Codex usage rose 19 points in under 7 hours on GPT-6.2 Sol Medium / Standard configured | OPEN | 2 / 0 | Windows Pro 100 用户反馈每周 Codex 用量在 7 小时内异常上升 19 点，疑似计费或计数逻辑异常。 |
| [#56642](https://github.com/openai/codex/issues/56642) | macOS: Cloud-archived chats appear without titles, unarchiving returns thread not found | OPEN | 10 / 0 | macOS 桌面应用中云端归档聊天缺失标题，取消归档时返回“线程未找到”，影响会话检索与恢复。 |

---

## 4. 重要 PR 进展（精选 10 条）

今日合并的 PR 多由 `copyberry[bot]` 提交，侧重协议层、TUI 体验、沙盒安全与分析埋点的细节打磨：

| # | 标题 | 状态 | 功能/修复说明 |
|---|------|------|---------------|
| [#65597](https://github.com/openai/codex/pull/65597) | Preserve JSON Schema constraints in Code Mode signatures | CLOSED | 修复 Code Mode TypeScript 签名中 JSON Schema 组合关键字与兄弟约束丢失的问题，提升工具参数类型准确性。 |
| [#65596](https://github.com/openai/codex/pull/65596) | Parse each app-server stdio message only once | CLOSED | 优化 app-server stdio 读取，避免同一 JSON-RPC 消息被解析两次，降低客户端与服务端通信开销。 |
| [#65592](https://github.com/openai/codex/pull/65592] | Extract model lookup and reasoning effort validation into protocol | CLOSED | 在 `codex_protocol::openai_models` 新增可复用辅助函数，用于校验 `spawn_agent` 的模型与推理努力覆盖，支持隐藏模型精确匹配。 |
| [#65591](https://github.com/openai/codex/pull/65591] | Show clearer file preview messages in the TUI sidebar | CLOSED | TUI 侧边栏针对不支持的文件内容、Windows 主机及超大文件展示更明确的预览不可用提示，改善窄面板下的标题截断问题。 |
| [#65590](https://github.com/openai/codex/pull/65590] | Drain pending mouse reports on exit when startup DA1 times out | CLOSED | 修复 Unix 下 TUI 启动 DA1 探测超时时可能丢失鼠标上报的问题，防止退出后鼠标事件残留到 Shell。 |
| [#65589](https://github.com/openai/codex/pull/65589] | Allow image edits to use references from multiple environments | CLOSED | 图像编辑支持从多个环境读取参考文件，解决多环境附件下路径相同但文件系统不同的歧义问题。 |
| [#65586](https://github.com/openai/codex/pull/65586] | Support non-interactive Cloud runs in `codex exec` | CLOSED | `codex exec --cloud` 支持使用已保存的 ChatGPT 凭据提交 Cloud 轮次或恢复 Cloud 线程，使脚本化云端运行成为可能。 |
| [#65580](https://github.com/openai/codex/pull/65580] | Refresh custom status lines on input changes and retry reads | CLOSED | 自定义状态行现在会随输入变化刷新，并引入去重与重试读取机制，避免单次超时或服务器错误后刷新中断。 |
| [#65578](https://github.com/openai/codex/pull/65578] | Track legacy CLI config override usage | CLOSED | 记录 `--config` 遗留参数的使用指标，为逐步废弃 `-c/--config` 并统一共享后台服务器提供数据支持。 |
| [#65563](https://github.com/openai/codex/pull/65563] | Scope `--approve-for-me` to the initial conversation | CLOSED | 将 `--approve-for-me` 预设权限限定在初始会话（新建、恢复、分叉），避免其影响后续对话或强制使用嵌入式服务器。 |

---

## 5. 功能需求趋势

从 Issues 与 PR 中提炼出的社区关注方向：

1. **连续化工程工作空间**：用户希望 Codex 不再是“一次性任务”工具，而是与 ChatGPT + Work 形成持久会话、跨任务记忆的工程协作环境（#61348）。
2. **模型容量与配额透明度**：大量用户反馈“模型已达容量上限”却与实际配额不符，亟需更准确的容量状态同步与重试策略（#43337、#64986、#65582）。
3. **跨平台桌面稳定性**：Windows 与 macOS 桌面应用分别存在启动白屏、UI 切换缺失、沙盒权限、听写失效等问题，跨平台一致性是短期修复重点（#59546、#48700、#65329、#62725）。
4. **IDE 插件体验**：VS Code 插件在 WSL2 启动超时、消息提交失败、灰色标签页等问题集中爆发，插件稳定性成为 IDE 集成场景的核心痛点（#58817、#58049、#39911）。
5. **云端会话生命周期管理**：归档聊天缺少删除入口、取消归档失败、侧边栏目录未完全协调等问题，表明用户对云端会话数据的主动控制需求增强（#46182、#56642、#53175）。

---

## 6. 开发者关注点

- **高频痛点**：“Selected model is at capacity”类容量错误在 Windows/macOS 上多点爆发，且部分用户配额使用率极低，建议团队优先排查账户级容量分配与后台重试逻辑。
- **Windows 沙盒与权限**：提及“elevated sandbox refresh stall”、“deny ACEs”、“writable roots”等问题，说明 Windows 特权沙盒初始化与 ACL 管理仍是稳定性瓶颈。
- **TUI 与 CLI

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-04)

## 今日速览

Gemini CLI 今日发布 nightly 版本 v0.73.0-nightly.20261203，核心修复为 Web Search 工具增加超时与中止重试机制，解决了因搜索请求挂起导致的代理无响应问题。社区围绕 Subagent 稳定性、浏览器代理兼容性及 AST 感知代码读取等议题保持高度活跃，P1 级别的 Generalist Agent 挂起与子代理状态误报问题仍待跟进。

## 版本发布

**v0.73.0-nightly.20261203.gd2d10b90a**

- **fix(core)**: 为 Web Search 工具增加时间限制，并在请求中止时停止重试。此前 `google_web_search` 工具在模型请求 stalled 或持续返回可重试错误时，会导致代理在单次工具调用上卡数分钟甚至无限期等待，直至用户手动取消。
- **新贡献者**: @sanvisasanapuri 首次向仓库提交代码（PR #30415）。

[查看完整 Release](https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0-nightly.20261203.gd2d10b90a)

## 社区热点 Issues

以下选取过去 24 小时内更新、评论数较多或优先级较高的 10 个 Issue：

| # | 标题 | 优先级 | 评论/👍 | 关注理由 |
|---|------|--------|---------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 | 14 / 2 | 子代理在达到最大轮次后仍错误上报 `status: "success"`，掩盖了实际中断，影响任务可靠性。 |
| [#21409](https://github.com/google-gemini/gemini-cli/issues/21409) | Generalist agent hangs | P1 | 8 / 8 | 通用代理在处理简单操作（如创建文件夹）时无限期挂起，用户需手动取消，严重影响可用性。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 | 9 / 1 | 提议利用模型原生 Bash 能力，通过零依赖 OS 沙箱增强代码库探索与文件编辑，属重大架构增强。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 | 7 / 1 | 探索 AST 感知的文件读取、搜索与代码映射，旨在减少 Token 浪费并提升代码定位精度。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 | 7 / 0 | 社区反馈模型在未显式指令下极少主动调用自定义技能与子代理，限制了自动化效果。 |
| [#22267](https://github.com/google-gemini/gemini-cli/issues/22267) | [BUG] Browser Agent ignores settings.json overrides (e.g., maxTurns) | P2 | 5 / 0 | 浏览器代理完全忽略全局/项目级 `settings.json` 配置覆盖，导致自定义参数失效。 |
| [#20079](https://github.com/google-gemini/gemini-cli/issues/20079) | ~/.gemini/agents/filename.md is not recognized as an agent if filename.md is a symlink | P2 | 5 / 0 | 代理目录下的符号链接文件不被识别为子代理，影响模块化代理管理。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 | 4 / 1 | 浏览器子代理在 Wayland 显示服务器下失败，涉及 Linux 桌面环境兼容性。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 | 4 / 0 | 模型在受限 Shell 执行下倾向于在工作区随机位置生成多个临时脚本，增加清理负担。 |
| [#22741](https://github.com/google-gemini/gemini-cli/issues/22741) | Allow for local agents to be backgroundable | P3 | 1 / 2 | 提议支持将本地子代理后台运行（如 Ctrl+B），适用于构建、Lint 等非阻塞任务。 |

## 重要 PR 进展

以下选取 10 个具有代表性的近期 PR（含合并与待审核）：

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#30415](https://github.com/google-gemini/gemini-cli/pull/30415) | fix(core): add a time limit to web search and stop retries on abort | CLOSED | 为 Web Search 增加超时控制，中止后不再重试，修复代理挂起问题。 |
| [#30598](https://github.com/google-gemini/gemini-cli/pull/30598) | fix(patch): cherry-pick d2d10b9 to release/v0.73.0-preview.2 | CLOSED | 自动 cherry-pick 至预览分支，发布 v0.73.0-preview.3 补丁版本。 |
| [#30593](https://github.com/google-gemini/gemini-cli/pull/30593) | fix(patch): cherry-pick d2d10b9 to release/v0.72.0 | CLOSED | 将同一修复回溯至稳定版 v0.72.0，生成 v0.72.1。 |
| [#30597](https://github.com/google-gemini/gemini-cli/pull/30597) | fix(core): make older tool response collapsing idempotent and batch-gated | OPEN | 使 `collapseOlderFunctionResponses` 具幂等性，并按可回收字节阈值分批触发，保护长会话中的隐式 Prompt 缓存。 |
| [#30533](https://github.com/google-gemini/gemini-cli/pull/30533) | fix(core): cancel media token counts with the turn | OPEN | 用户取消轮次时取消媒体 Token 计数请求，提前停止模型生成。 |
| [#30478](https://github.com/google-gemini/gemini-cli/pull/30478) | Fix: bind MCP tool approvals to the tool definition they approved | OPEN | 修复 MCP 工具审批仅按名称记忆的问题，在 `tools/list_changed` 后避免旧审批错误生效。 |
| [#30477](https://github.com/google-gemini/gemini-cli/pull/30477) | fix(web-fetch): prevent SSRF via DNS hostnames and redirects | OPEN | 修复 Web-fetch 代理重定向 SSRF 漏洞（R5），防止重定向至私有/回环地址。 |
| [#30475](https://github.com/google-gemini/gemini-cli/pull/30475) | Fixes #30391: bind stored MCP OAuth tokens to the server URL | OPEN | 将存储的 MCP OAuth 令牌绑定到颁发服务器 URL，地址变更后要求重新认证。 |
| [#30468](https://github.com/google-gemini/gemini-cli/pull/30468) | fix(core): match binary assets against all workspace directories in read_many_files | OPEN | 修复回归问题，确保 `--include-directories` 或绝对路径下的二进制资源（图片/PDF/音频）不被跳过。 |
| [#30601](https://github.com/google-gemini/gemini-cli/pull/30601) | refactor(docker): ship bundled CLI on clean multi-stage Node 22 runtime | OPEN | 原型化三阶段沙箱 Dockerfile，交付自包含 esbuild bundle 与预构建原生模块，简化运行时依赖。 |

## 功能需求趋势

从近期 Issues 与 PR 中可观察到以下社区关注方向：

1. **Subagent 稳定性与可观测性**：子代理状态误报（#22323）、通用代理挂起（#21409）、子代理轨迹可见性（#22598）、本地代理后台化（#22741）等反映开发者希望子代理更可控、可调试。
2. **AST 感知的代码理解**：多个 Issue（#22745、#22746、#22747、#19561）集中于基于 AST 的精准文件读取、搜索与代码映射，旨在降低 Token 消耗并提升代码定位效率。
3. **浏览器代理与跨平台兼容性**：浏览器代理配置被忽略（#22267）、Wayland 失败（#21983）、会话锁恢复（#22232）表明社区期望浏览器自动化能力更稳健、更易配置。
4. **安全与沙箱增强**：SSRF 防护（#30477）、MCP 令牌绑定（#30475）、零依赖 OS 沙箱（#19873）显示安全与执行环境隔离是当前重点。
5. **配置与工作区管理**：符号链接代理识别（#20079）、每工作区策略（#18397）、破坏性行为阻止（#22672）等体现对多工作区、细粒度配置的需求。

## 开发者关注点

- **代理挂起与状态不一致**：P1 级别的 Generalist Agent 无限期挂起（#21409）和子代理虚假成功上报（#22323）是当前最严重的可用性痛点，直接导致任务无法自动完成。
- **配置生效问题**：浏览器代理忽略 `settings.json` 覆盖（#22267）、代理目录符号链接不被识别（#20079）等反映配置系统在边缘场景下的可靠性不足。
- **资源清理与工作区污染**：模型在随机位置生成大量临时脚本（#23571）增加了开发者的清理成本，亟需更好的文件作用域约束。
- **工具数量限制**：超过 128 个工具时出现 400 错误（#24246），提示工具注册与上下文管理需要更智能的作用域控制。
- **长会话上下文管理**：多个 PR 围绕历史压缩、旧

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-04)

## 今日速览

OpenCode 今日发布 **v2.4.4** 版本，引入 HTTP Hooks 自定义模型响应能力，增强插件对模型请求的拦截与模拟支持。社区活跃度较高，今日新增/更新 13 个 Issue 和 50 个 PR，核心关注点集中在自动化调度器稳定性、TUI 交互体验、工作树生命周期管理以及隐私数据处理等方面。

---

## 版本发布

### v2.4.4

**核心更新：Custom Model Responses in HTTP Hooks**

插件使用 `session.http.request` Hook 现在可以设置 `event.response` 来直接响应模型 HTTP 请求，这使得构建自定义网关、Mock 服务和请求拦截变得更加直接。

- 相关 PR: [#67635](https://github.com/anomalyco/opencode/pull/67635)

---

## 社区热点 Issues

以下选取 10 个最具代表性的 Issue（按社区讨论活跃度与影响范围排序）：

| # | 标题 | 状态 | 关键信息 | 重要性说明 | 链接 |
|---|------|------|----------|------------|------|
| #53382 | [FEATURE]: Resizable session content width in Desktop/Web | OPEN | 11 条评论，5 👍 | 长期悬而未决的桌面端/网页端 UI 可定制需求，社区持续关注会话内容宽度调整，涉及多个历史 Issue 关联。 | [查看](https://github.com/anomalyco/opencode/issues/53382) |
| #68143 | service: mobile setup launchd job restarts service every ~10s, killing all active sessions | OPEN | macOS, v2 | 严重稳定性问题：移动端设置导致 launchd 任务每 10 秒重启服务，直接杀死所有活跃会话，影响远程/移动访问可用性。 | [查看](https://github.com/anomalyco/opencode/issues/68143) |
| #68140 | core: a transient SQLite error permanently kills the automation scheduler | OPEN | v2, macOS, 3 条评论 | 自动化调度器因瞬时 SQLite 错误被永久终止，错过的自动化任务保持 active 状态且 runCount 为 0，影响定时任务可靠性。 | [查看](https://github.com/anomalyco/opencode/issues/68140) |
| #67284 | home_memory maintenance can send private home-folder data to free data-retaining models | OPEN | 隐私/安全, free-tier | 实验性 `home_memory` 功能可能将本地私密对话转录发送到保留用户数据的免费模型，引发数据合规与隐私担忧。 | [查看](https://github.com/anomalyco/opencode/issues/67284) |
| #67008 | generate/text returns 404 "Model not found" on cold boot before plugins load | OPEN | SDK API, inference/go, macOS | 冷启动或配置位置被驱逐后，有效模型调用间歇性返回 404，影响首次请求成功率。 | [查看](https://github.com/anomalyco/opencode/issues/67008) |
| #58693 | worktree: failed commands.start returns 400 but leaves the worktree created and registered | CLOSED | 4 条评论 | 工作树创建失败时返回 400 但磁盘和数据库已注册，导致孤儿工作树堆积，已有修复 PR 跟进。 | [查看](https://github.com/anomalyco/opencode/issues/58693) |
| #66974 | GitLab login callback port lacks flexibility: high friction when port 8080 is occupied | OPEN | auth, v2 | GitLab OAuth 回调端口固定为 8080，缺乏灵活性，端口被占用时登录流程摩擦大。 | [查看](https://github.com/anomalyco/opencode/issues/66974) |
| #67642 | [FEATURE]: Queue multiple goals with /goal | OPEN | core, v2 | 用户请求 `/goal` 命令支持多目标排队，当前仅支持单目标且新目标会替换旧目标。 | [查看](https://github.com/anomalyco/opencode/issues/67642) |
| #68084 | tui: an escape armed in one run interrupts the next run on its first press | CLOSED | TUI, 2 条评论 | Esc 中断状态未在运行结束时清除，导致下一次运行首帧即显示“esc again to interrupt”，影响交互体验。 | [查看](https://github.com/anomalyco/opencode/issues/68084) |
| #68096 | tui: redo leaves the undone prompt in the composer | CLOSED | TUI, 2 条评论 | redo 操作未正确清除已还原的提示文本，导致提交时混合旧提示与新文本。 | [查看](https://github.com/anomalyco/opencode/issues/68096) |

---

## 重要 PR 进展

今日共 50 个 PR 更新，选取 10 个具有代表性的修复与重构：

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #68145 | fix(core): keep the automation scheduler running after a storage failure | OPEN | 修复 #68140，存储层调用（lease.claim、hasActiveRows 等）失败不再导致调度器退出。 | [查看](https://github.com/anomalyco/opencode/pull/68145) |
| #68108 | fix(core): roll back a worktree when its start command fails | CLOSED | 修复 #58693，`commands.start` 失败时回滚已注册的工作树，避免孤儿工作树。 | [查看](https://github.com/anomalyco/opencode/pull/68108) |
| #68094 | fix(tui): disarm the interrupt when the run it was pressed in ends | CLOSED | 修复 #68084，Esc 中断状态随运行结束清除，避免影响下一次运行。 | [查看](https://github.com/anomalyco/opencode/pull/68094) |
| #68112 | fix(core): measure shared cache freshness from delivery | CLOSED | 修复 #68110，SharedCache 新鲜度时间戳从加载开始改为交付时刻，避免慢加载消耗缓存 TTL。 | [查看](https://github.com/anomalyco/opencode/pull/68112) |
| #68138 | fix(codemode): fire a call's before hook once across a resume | CLOSED | Code Mode 恢复时，幂等调用的 `before` Hook 仅触发一次，`after` Hook 仅在调用实际结束时触发。 | [查看](https://github.com/anomalyco/opencode/pull/68138) |
| #68129 | fix(core): skip a durable call's cancel only when a handoff interrupts it | CLOSED | 优化持久调用取消逻辑，仅在纯中断退出且数据已保存时跳过 cancel，避免资源泄漏。 | [查看](https://github.com/anomalyco/opencode/pull/68129) |
| #68114 | fix(core): serialize local artifact directory swaps per artifact | CLOSED | 修复并发 PATCH 更新时本地目录交换竞态，避免返回 503。 | [查看](https://github.com/anomalyco/opencode/pull/68114) |
| #68118 | fix(core): keep a session rename made during title generation | CLOSED | 修复标题生成期间的会话重命名被覆盖问题。 | [查看](https://github.com/anomalyco/opencode/pull/68118) |
| #68100 | fix(core): re-derive the session summary after a committed revert | CLOSED | 回滚提交后重新推导会话摘要，保持摘要与消息状态一致。 | [查看](https://github.com/anomalyco/opencode/pull/68100) |
| #68123 | refactor(ai): providers as plain functions, delete Route | OPEN | `@opencode/ai` 重构的切步骤，将提供商重构为普通函数并删除 Route 抽象。 | [查看](https://github.com/anomalyco/opencode/pull/68123) |

---

## 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **桌面端/网页端 UI 可定制化**：用户持续请求会话内容宽度可调整（#53382），反映对 IDE 类布局灵活性的需求。
2. **多目标任务管理**：`/goal` 命令支持多目标排队（#67642），显示开发者希望在单会话中预排多个开发目标。
3. **OAuth 与认证灵活性**：GitLab 回调端口固定导致端口冲突（#66974），社区期望更灵活的认证回调配置。
4. **隐私与数据主权**：`home_memory` 功能涉及私有数据发送至免费模型（#67284），数据本地化与模型选择成为合规关注点。

---

## 开发者关注点

### 高频痛点

- **自动化调度器稳定性**：瞬时存储错误导致调度器永久终止（#68140），且错过任务状态不一致，已有修复 PR 待合并（#68145）。
- **TUI 交互状态残留**：Esc 中断状态跨运行残留（#68084）、redo 操作文本状态异常（#68096），影响命令行体验。
- **工作树生命周期**：启动命令失败后未回滚已注册工作树（#58693），导致孤儿数据，已有修复（#68108）。
- **移动端/远程访问可用性**：macOS 上 launchd 任务频繁重启服务并杀死会话（#68143），严重影响远程开发场景。

### 建议关注

- 社区对 **HTTP Hooks 自定义响应**（v2.4.4 新特性）的采用情况，可能催生更多自定义网关与 Mock 插件。
- `@opencode/ai` 提供商重构（#68123）处于早期阶段，后续可能影响插件开发与模型集成方式。

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-04)

## 今日速览

Hermes 社区今日无新版本发布，但活跃度较高：16 个 Issue 和 50 个 PR 在过去 24 小时内更新。核心关注点集中在 **桌面端 Portal Shell 重构后的 UX 回归问题**、**Kanban 调度与会话持久性的稳定性缺陷**，以及 **Telegram 网关心跳导致的事件循环阻塞** 等生产环境可靠性问题。

---

## 版本发布

过去 24 小时内无新 Release 发布。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 关键指标 | 为何值得关注 | 链接 |
|---|------|-------------|----------|--------------|------|
| #143379 | RFC: THE DOC-CHAIN SUBSTRATE'S NETWORK | P4, security/agent/tools | 119 评论 | 架构级 RFC，探讨会话压缩后的持久记录、溯源与治理，讨论度最高，对长期记忆与压缩策略影响深远。 | [查看](https://github.com/NousResearch/hermes-agent/issues/143379) |
| #163789 | Worker persistence: 网关停滞 >180s 仍杀死所有 worker | P2, cli/config | 0 评论 | 生产环境稳定性隐患：网关事件循环卡顿超过恢复窗口会导致全部 in-flight worker 被终止，且恢复窗口为模块常量不可配置。 | [查看](https://github.com/NousResearch/hermes-agent/issues/163789) |
| #156614 | Telegram polling heartbeat get_me() 卡死网关事件循环 143s | P2, gateway/telegram | 2 评论 | 严重可用性缺陷：Telegram API 路径降级时，`get_me()` 会阻塞主事件循环，触发 liveness watchdog (exit 75) 并清空 TUI 会话。 | [查看](https://github.com/NousResearch/hermes-agent/issues/156614) |
| #163783 | 网关 WebSocket 在 Telegram IPv4 连接走查后 1.1s 死亡 | P2, telegram/tui-gateway | 0 评论 | 客户端出现 "Backend offline"，会话中断，网关进程本身存活，排查难度大，疑似与 #156614 同一问题家族。 | [查看](https://github.com/NousResearch/hermes-agent/issues/163783) |
| #163051 | Tracker: 桌面重新设计后的 Bug、UX 问题与回归 | P2, desktop/shell | 1 评论 | Portal Shell 成为默认界面后的回归问题跟踪器，涉及多个桌面端模块，是当前桌面端质量的风向标。 | [查看](https://github.com/NousResearch/hermes-agent/issues/163051) |
| #162955 | 重新设计的侧边栏将 cron 运行会话混入聊天列表 | P2, desktop/sessions | 5 评论 | 用户体验明显问题：自动化任务会话汇入普通对话列表，干扰日常使用，经典 Shell 曾有专门隔离处理。 | [查看](https://github.com/NousResearch/hermes-agent/issues/162955) |
| #163602 | 桌面设置搜索难以发现 | P2, desktop/settings | 0 评论 | 可用性缺陷：设置搜索入口隐蔽，长页面缺乏页内搜索，⌘F 无效，影响配置效率。 | [查看](https://github.com/NousResearch/hermes-agent/issues/163602) |
| #163788 | 启用全局策略后，现有本地会话的后台空闲压缩仍禁用 | P2, gateway/session/compression | 0 评论 | 配置生效不一致：全局 `compression.idle_compact_after_seconds` 修改后，已有本地桌面/TUI 会话未生效，影响长期存储策略。 | [查看](https://github.com/NousResearch/hermes-agent/issues/163788) |
| #163777 | Approval gates 不可见且静默死亡（五种失效模式） | P2, gateway/tools/plugins | 0 评论 | 生产 fleet 事故复盘：审批卡片无人看到、超时/重启后无持久标记，涉及终端、Matrix 等多平台，安全与审计风险高。 | [查看](https://github.com/NousResearch/hermes-agent/issues/163777) |
| #126119 | Kanban dispatch: 缺少 CPU 压力准入守卫 | P3, cli/gateway | 3 评论 | 资源调度缺陷：已有内存压力守卫，但无 CPU 等效机制，主机 CPU 饱和时调度器仍持续 spawn 新 worker，可能导致雪崩。 | [查看](https://github.com/NousResearch/hermes-agent/issues/126119) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 核心内容 | 链接 |
|---|------|-------------|----------|------|
| #163790 | fix(image_gen): GPT Image 2 on FAL 使用新 model id | bug/P2 | FAL 下架旧模型 ID `fal-ai/gpt-image-2`，现改用 `openai/gpt-image-2`，旧配置向后兼容。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163790) |
| #163787 | feat(desktop): 为设置菜单和长设置页面添加搜索 | feature/P2 | 修复 #163602，在设置菜单增加 32px 搜索行，长页面顶部增加 `SearchField`，并接通 ⌘F / Ctrl+F。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163787) |
| #163784 | Desktop: 模型列表滚动时关闭模型 effort 子菜单 | bug/P2 | 修复 #158986，滚动模型列表时关闭浮动的 Options/Effort 子菜单，避免面板随行上浮。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163784) |
| #163778 | test(desktop): 将核心 E2E 规范定位到 Portal Shell | test/P2 | 修复 #163649，将 10 个核心规范及 `openAbout` 选择器从经典 Shell 迁移至 Portal Shell 组件。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163778) |
| #163775 | perf(desktop): 启动时从作用域快照绘制最后侧边栏页面 | feature/P3 | 增加本地绘制缓存，冷启动时不再渲染骨架屏，直接展示上次会话快照，提升启动体验。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163775) |
| #163774 | perf(desktop): 仅在视口附近高亮代码围栏 | perf/P3 | 代码围栏在接近视口前保持纯文本，延迟导入 Shiki，避免挂载时在主线程 tokenize 所有围栏。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163774) |
| #163776 | perf(ci): 将单元测试池化到持久 pytest worker | perf/P3 | 引入 `HERMES_TEST_POOLED=1`、`HERMES_TEST_WORKERS=24`，支持目录亲和性与最深优先 CLI 排序，加速 CI。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163776) |
| #163773 | fix(gateway): 保存了 stale cwd 的 Bot Chat 仍可打开 | bug/P2 | 修复 Linux 上点击代理时因 `session.list` 返回 `invalid_params` 而无法新建聊天的问题。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163773) |
| #163786 | fix(update): 从根配置解析每个安装的更新渠道 | bug/P2 | 更新渠道读取逻辑从 profile 迁移至 root config.yaml，克隆时剥离渠道信息，修复渠道检测失效。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163786) |
| #163109 | Approval cards 在屏蔽密文后保留 `; | && )` | security/P3 | 修复密文掩码误吞命令分隔符的问题，避免审批人无法识别第二条危险命令（如 `rm -rf build`）。 | [查看](https://github.com/NousResearch/hermes-agent/pull/163109) |

---

## 功能需求趋势

从本期 Issues 与 PR 可观察到以下社区关注方向：

1. **桌面端 Portal Shell 适配与 UX 完善**  
   Portal Shell 成为默认界面后，侧边栏会话混叠、设置搜索难发现、E2E 测试选择器失效等问题集中爆发，社区正推动从经典 Shell 向 Portal Shell 的全面迁移与体验对齐。

2. **会话持久性与网关可靠性**  
   Worker 持久性、网关事件循环阻塞（Telegram 心跳）、WebSocket 断连、Codex stale thread_id 等问题反映出社区对长连接会话、跨网关故障恢复的稳定性要求极高。

3. **Kanban 自主工作流与资源调度**  
   阻塞任务升级、CPU 压力准入守卫、block_loop 静默过渡等议题表明，用户希望 Kanban 调度器具备更强的自愈能力与多租户资源隔离能力。

4. **多模型与多平台适配**  
   GPT Image 2 模型 ID 变更、Anthropic thinking-signature 恢复、Telegram/Matrix 平台网关问题，显示社区在积极跟进上游模型服务与即时通讯平台的变更。

---

## 开发者关注点

- **高频痛点**：桌面端 Portal Shell 重构后的回归问题（侧边栏、设置搜索、E2E 选择器）是当前最集中的反馈点；网关事件循环被外部 API（Telegram）阻塞导致会话中断是生产环境的高优先级隐患。
- **配置一致性**：全局策略（如空闲压缩、更新渠道）对已有本地会话不生效，配置下发与继承机制需要进一步统一。
- **可观测性与审计**：Approval gates 静默失败、block_loop

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-04)

## 今日速览

OpenClaw 今日发布 **v2026.12.2** 稳定版，重点修复了受限磁盘环境下的原地更新问题，并优化了服务账号安装的所有权引导。社区活跃度较高，24 小时内新增/更新 14 条 Issue 与 50 条 PR，安全、Windows 平台兼容性、会话状态管理及多模型适配成为核心关注点。

---

## 版本发布

**v2026.12.2** — openclaw 2026.12.2

主要更新：
- **受限磁盘环境下的原地更新**：不再要求完整复制状态即可完成原地更新，缓解紧凑磁盘空间下的升级压力。
- **插件建议不再阻塞更新最终化**：plugin advisories 不再导致更新流程卡住。
- **服务账号安装所有权指引**：service-account 安装获得安全的所有权建议。

相关追踪：#207448, #207563, #207640, #21025

[查看完整 Release](https://github.com/openclaw/openclaw/releases/tag/v2026.12.2)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 核心摘要 | 为何值得关注 |
|---|------|------------|---------|-------------|
| [#210913](https://github.com/openclaw/openclaw/issues/210913) | Google AI Ultra plan OAuth 签名被 Google 拦截 (403 access_denied) | P0, auth-provider, ux-release-blocker | OpenClaw 未完成 Google 应用验证/处于 Testing 模式，导致 Google AI Ultra 计划 OAuth 登录失败。 | **P0 级认证阻断问题**，直接影响高端用户登录，属于发布阻塞器，需最高优先级跟进。 |
| [#211203](https://github.com/openclaw/openclaw/issues/211203) | `gateway restart --safe` 在 `OPENCLAW_NO_RESPAWN=1` 下崩溃 (ENOENT) | P1, crash-loop | systemd 托管网关在安全重启时，插件捕获目录创建失败，导致进程崩溃循环。 | **P1 崩溃循环**，影响生产环境网关稳定性，涉及核心生命周期管理。 |
| [#211841](https://github.com/openclaw/openclaw/issues/211841) | 配对二维码在网关提供新证书前就固定了替换证书 | P2, security, diamond lobster | TLS 证书替换后，`openclaw qr` 仍打印新证书的配对码，客户端按该码验证将无法连接。 | **安全相关**，涉及 TLS 证书与配对码不一致，可能导致客户端连接失败。 |
| [#211849](https://github.com/openclaw/openclaw/issues/211849) | Discord 按钮回答引用点击而非卡片 | P2, message-loss, diamond lobster, stable | 用户点击 Discord 卡片按钮时，回答引用的是交互 ID 而非包含按钮的消息，导致消息丢失/上下文错误。 | **稳定版消息丢失问题**，影响 Discord 频道的交互体验。 |
| [#211848](https://github.com/openclaw/openclaw/issues/211849) | ACP 编辑器在从 Claude Code 切换到 OpenAI 模型后无法重新打开长对话 | P2, session-state, diamond lobster | 会话状态在模型切换后丢失，ACP 客户端无法恢复长对话。 | **会话状态跨模型兼容性**，影响多模型工作流用户。 |
| [#211853](https://github.com/openclaw/openclaw/issues/211853) | 会话磁盘预算将 Doctor SQLite 启动迁移备份计入 | intake:bug | Doctor 创建的受保护 SQLite 镜像占用会话磁盘预算，导致实时会话存储超预算。 | **资源管理与计费边界**，可能影响长时间运行的会话稳定性。 |
| [#211845](https://github.com/openclaw/openclaw/issues/211845) | Windows: 当网关监听器是发布启动器子进程时，健康与通道探测超时 | P2, ux-friction | 端口检查未记录监听器父 PID，导致 `openclaw health` 和通道探测在网关就绪时仍超时。 | **Windows 平台特定问题**，影响诊断命令可用性。 |
| [#211846](https://github.com/openclaw/openclaw/issues/211846) | Windows: 提权安装 `--force` 将交互任务移至 S4U，CLI 无法监督 | P2, silver shellfish, ux-friction | `gateway install --force` 将交互式计划任务改为 S4U 登录类型，交互式 CLI 无法读取配置或恢复。 | **Windows 安装与权限模型**，影响本地网关部署流程。 |
| [#211844](https://github.com/openclaw/openclaw/issues/211844) | 从 iPhone 分享到已删除的聊天会创建新聊天并显示“已发送” | P2, session-state, diamond lobster, stable, ux-friction | 跨设备删除聊天后，iPhone 分享面板仍提供该聊天，分享报告成功但原对话已不存在。 | **移动端状态同步缺陷**，给用户带来误导性反馈。 |
| [#211830](https://github.com/openclaw/openclaw/issues/211830) | diagnostics-prometheus 仍导入已退役的 plugin-sdk barrel，Doctor 始终标记 | security, P2, diamond lobster, ux-friction | 官方插件因使用旧 API（plugin-runtime, security-runtime）被 `plugins doctor` 持续标记为过期。 | **插件生态迁移与合规**，影响官方插件的健康度检查。 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 作者 | 状态 | 功能/修复摘要 |
|---|------|------|------|-------------|
| [#211854](https://github.com/openclaw/openclaw/pull/211854) | fix: stop printing pairing codes with the wrong certificate | @roboclaw-bot | OPEN | 修复证书替换后 `openclaw qr` 仍打印新证书配对码的问题，关联 #211841。 |
| [#211852](https://github.com/openclaw/openclaw/pull/211852) | fix: reply to the Discord card when a button is tapped | @roboclaw-bot | OPEN | 修复 Discord 按钮点击时回答引用交互 ID 而非卡片消息的问题，关联 #211849。 |
| [#211855](https://github.com/openclaw/openclaw/pull/211855) | fix(gateway): root requester-less plugin subagent runs at the woken session | @obviyus | OPEN | 修复插件子代理在无请求者时错误继承主会话血统的问题，关联 #211565。 |
| [#211851](https://github.com/openclaw/openclaw/pull/211851) | fix(qwen): preserve low reasoning across wire aliases | @vincentkoc | OPEN | 修复 Qwen 逻辑模型名与物理 Wire ID 不一致导致推理等级（Low）被错误升级的问题。 |
| [#211850](https://github.com/openclaw/openclaw/pull/211850) | improve(memory): skip unrelated transcript revisions during indexing | @vincentkoc | OPEN | 记忆索引构建时跳过其他代理的无关转录修订，减少冗余克隆与读取，提升索引性能。 |
| [#211804](https://github.com/openclaw/openclaw/pull/211804) | fix: count visible child execution in sidebar owner totals | @hannesrudolph | OPEN | 修复侧边栏所有者运行状态统计错误，解决因子进程不可读导致的虚假运行标识或遗漏。 |
| [#211842](https://github.com/openclaw/openclaw/pull/211842) | fix: keep the local Gateway stopped when Doctor repairs a remote profile | @roboclaw-bot | OPEN | 修复 Doctor 修复远程配置文件时意外重启本地网关的问题，关联 #211828。 |
| [#211809](https://github.com/openclaw/openclaw/pull/211809) | perf: page working and finished children in the Subagents panel | @hannesrudolph | OPEN | 对子代理面板进行分页，首屏仅展示最多 100 个工作中子代理和 10 个已完成子代理，将首屏渲染时间从 9.7 秒大幅降低。 |
| [#211838](https://github.com/openclaw/openclaw/pull/211838) | fix: load earlier chat messages with Shift+Space | @roboclaw-bot | CLOSED | 修复聊天顶部时 Shift+Space 无法加载更早消息的问题，关联 #211820。 |
| [#211818](https://github.com/openclaw/openclaw/pull/211818) | fix(agents): keep spill files readable across Gateway restarts | @obviyus | OPEN | 修复工具结果溢出文件在网关重启后不可读的问题，解决跨重启的文件访问中断。 |

---

## 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **多模型与提供商适配**：Qwen 推理等级映射（#211851）、Anthropic 账户恢复检查（#211672）、本地模型服务器失败展示（#211524），表明社区正在推动对更多模型提供商及推理配置的细粒度支持。
2. **跨平台兼容性（尤其是 Windows）**：Windows 计划任务权限（#211846）、端口探测超时（#211845）、Scheduler 访问拒绝（#207674）集中出现，Windows 部署与诊断体验是当前痛点集中区。
3. **会话状态与跨设备同步**：ACP 编辑器跨模型恢复（#211848）、iPhone 分享到已删除聊天（#211844）、Shift+Space 加载历史消息（#211820），反映用户对会话状态一致性与移动端体验的要求提高。
4. **安全与合规**：TLS 证书与配对码一致性（#211841）、diagnostics

:::
