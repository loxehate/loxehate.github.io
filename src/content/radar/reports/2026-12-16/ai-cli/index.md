---
title: "AI CLI 工具社区动态日报"
published: 2026-12-16
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-16

> 生成时间: 2026-12-16 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具社区动态横向对比分析报告 (2026-12-16)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单一对话助手”向“可编排、可扩展的代理平台”转型的关键期。各主流工具均在加强 Hooks/插件体系、子代理编排与跨平台桌面端稳定性，但社区普遍反映计费透明度、免费层配额及桌面端回归 Bug 成为制约采用的核心瓶颈。整体呈现“功能快速迭代、基础稳定性待补齐”的特征，开发者对模型提供商中立性与本地/云端混合部署的需求日益凸显。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 更新数 | 今日 PR 更新数 | 最新 Release | 活跃度评价 |
|------|------|-------------------|---------------|-------------|-----------|
| **OpenCode** | anomalyco/opencode | 20 条 | 50 条 | 24 小时内无新版本 | 极高（PR 与 Issue 双活跃） |
| **Claude Code** | anthropics/claude-code | 10 条热点（总数未披露） | 1 条（已关闭） | v2.1.348（小版本） | 中高（Issue 讨论浓，PR 相对平稳） |
| **OpenAI Codex** | openai/codex | 10 条热点（总数未披露） | 10+ 条（多由 Bot 自动合并） | rust-v0.178.0 稳定版 / v0.179.0 Alpha | 高（版本迭代频繁，PR 自动化程度高） |
| **Gemini CLI** | google-gemini/gemini-cli | 10 条热点（总数未披露） | 10 条 | v0.74.0 正式版 / v0.75.0 预览及夜间版 | 中高（版本与修复并行） |
| **Hermes** | NousResearch/hermes-agent | 14 条 | 50 条 | canary v1.0.4+canary.20261215 | 高（桌面端与移动端并发迭代） |
| **OpenClaw** | openclaw/openclaw | 7 条近24小时更新 + 关联高关注议题 | 10 条精选 PR | v2026.12.15-beta.1 | 中高（iOS 与 Gateway 方向集中爆发） |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |

> 注：部分仓库仅披露“精选热点”而非全量 Issues 数，表格中 Issues 列反映今日被重点跟踪的议题数量。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上呈现高度共振，表明行业正进入“第二代 AI CLI”竞争阶段：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **可扩展性与插件/Hook 生态** | Claude Code、OpenAI Codex、Gemini CLI、OpenClaw | Claude Code 社区强烈要求“10x 更可扩展”（#91870），需完善 Webhook 自动同步（#95456）与子代理 Hook 输入传递；Codex 通过 MCP OAuth 回调修复与技能目录分页增强提升可编排性；Gemini CLI 优化 MCP 工具发现超时与 PolicyEngine 通配符匹配；OpenClaw 修复技能库列表限制（200 条上限）与插件版本显示。 |
| **桌面端稳定性与 UI 一致性** | Claude Code、OpenAI Codex、Gemini CLI、Hermes、OpenClaw | Claude Code 桌面端出现使用量环消失、上下文面板移除、Linux 每日重登等回归 Bug；Codex macOS 端 SQLite 日志膨胀导致进程被杀，Windows 认证与 DNS 问题频发；Hermes 桌面端会话列表水合失效、Routines 页面空白、回答刷新后被折叠；OpenClaw iOS 双 Gateway 令牌丢失（P0）及图片查看器定位问题。 |
| **子代理可靠性与上下文管理** | Claude Code、Gemini CLI、OpenCode | Claude Code 子代理每次生成重写 CLAUDE.md 导致缓存写入冗余（#108628）；Gemini CLI 子代理达到 MAX_TURNS 后仍上报成功（#22323），模型主动调用技能与子代理意愿不足（#21968）；OpenCode Code Mode `agent()` 丢失输出限制续传片段（#71516）。 |
| **计费、配额与模型可用性透明度** | OpenAI Codex、OpenCode、Hermes | Codex Plus 订阅者要求保留模型访问权（#58530），Token 异常消耗与账单不符（#41220，3460 万 Token 被烧掉）；OpenCode 免费层重置时间不准确、访问权限未恢复（#59387 等，470 条评论）；Hermes Anthropic 429 错误未被正确识别为快速模式未开通（#134777）。 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | Hooks/Mods 可扩展性、多模态附件支持、项目记忆（Projects） | 重视插件生态与企业级协作的开发者团队 | 基于 Anthropic 模型，强调终端原生交互与桌面端跨平台一致性，Hook 机制是核心抓手 |
| **OpenAI Codex** | GPT-6.3 Astra 默认模型、/goal 任务模式、Codex Cloud 云环境 | 消费级及商业订阅用户，偏好 OpenAI 生态 | Rust CLI 迭代快，Alpha 版本频繁，侧重云端环境 provisioning 与模型无缝切换 |
| **Gemini CLI** | Subagent 编排、AST 感知代码理解、浏览器代理、CI 安全隔离 | 追求代理可靠性与代码库深度理解的工程师 | 强调本地子代理执行硬化、MCP 工具超时分离、供应链安全（CI 工作流隔离） |
| **OpenCode** | 免费层/BYOK 混合模式、TUI 渲染、跨会话工具、多提供商集成（Perplexity） | 价格敏感型开发者、多模型提供商混合使用者 | TUI 为主，桌面端作为补充，侧重会话草稿、分页标准化与跨会话工具毕业 |
| **Hermes** | 桌面端聊天 UI、iOS 移动端、跨提供商（Anthropic/ZAI/OpenAI）计费适配、本地网关 | 桌面端与移动端混合使用的 AI Agent 用户 | Electron/原生桌面端为主，网关架构支持多配置文件，关注 OAuth 与 provider 适配 |
| **OpenClaw** | iOS Side Chat、ACP Agent 实时修正、Gateway 插件版本管理 | 移动端优先的 AI 工作流用户 | iOS 原生体验与 macOS/Windows Gateway 配对，强调多设备 Token 持久性与 CI/CD 性能 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode（50 PR + 20 Issue）与 Hermes（50 PR + 14 Issue）今日代码贡献与问题跟踪最为密集，处于快速功能堆叠阶段。
- **版本迭代最密集**：OpenAI Codex（稳定版 + 多个 Alpha）与 Gemini CLI（正式版 + 预览 + 夜间版）发布节奏最快，适合愿意尝试前沿特性的早期采用者。
- **社区情绪最集中**：Claude Code 的账户验证问题（#34229，818 赞）与 OpenCode 的免费层问题（#59387，470 条评论）讨论热度极高，反映用户对准入门槛与计费透明度的敏感度已超过单纯功能新鲜度。
- **成熟度分层**：Claude Code 与 OpenAI Codex 处于“功能成熟但稳定性待补齐”阶段；Gemini CLI 与 OpenCode 正处于“快速迭代、基础设施补强”阶段；Hermes 与 OpenClaw 则在桌面端/移动端特定垂直领域深耕。DeepSeek Reasonix 与 Deepseek Harness 近 24 小时无活动，社区热度较低。

## 6. 值得关注的趋势信号

1. **从“聊天机器人”到“可编排代理平台”**  
   多个工具同时在强化 Hooks、MCP、子代理编排与跨会话工具，说明 AI CLI 的竞争焦点已从单次生成质量转向工作流编排能力。开发者应评估工具的插件系统是否足够开放，以避免供应商锁定。

2. **桌面端成为体验瓶颈**  
   Claude Code、Codex、Hermes 均出现桌面端回归 Bug（UI 元素消失、重登录、会话列表空白）。终端 CLI 相对稳定，但桌面端 Electron/原生混合架构的稳定性尚未成熟，企业选型时需重点考察桌面端 SLA 与补丁响应速度。

3. **计费透明度成为采用门槛**  
   免费层配额失效（OpenCode）、Token 异常消耗（Codex）、模型容量拒绝（Codex/Hermes）等问题频发，建议开发者在将 AI CLI 引入生产流程前，先建立独立的 Token 监控与成本告警机制，而非完全依赖厂商后台账单。

4. **多提供商中立性需求上升**  
   OpenCode 接入 Perplexity、Hermes 适配 ZAI/GLM、Claude Code 增强多模态 Hook，表明开发者不再满足于单一模型绑定。具备 BYOK（自带密钥）与多提供商切换能力的工具，在混合云环境中具有更高选型优先级。

5. **安全与沙箱提升至 P0/P1 优先级**  
   Gemini CLI 的 CI 工作流隔离、OpenClaw 的 Gateway 令牌持久性与审批脱敏、Codex 的 Windows 沙箱 WFP 限制，

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-16）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #525 Add pyxel skill for retro game development | 为复古游戏开发增加 Pyxel 技能，涵盖 2D 游戏、Pyxel Cube、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发领域技能需求；长期未合并，社区持续关注 | OPEN | https://github.com/anthropics/skills/pull/525 |
| 2 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增 Notion 规格转实现技能（将产品/技术规格拆解为可执行的 Notion 任务）与定量简历审计技能 | 企业文档自动化与人力资源场景的技术化需求 | OPEN | https://github.com/anthropics/skills/pull/1245 |
| 3 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 mcp-builder 对 `mcp>=2.0.0` 的兼容性，支持 `streamable_http_client` 重命名及自定义 HTTP 头 | MCP 协议版本迭代带来的适配压力；连接层稳定性 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| 4 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 skill-creator 触发评估误报/漏报，解决 Windows 下 `select()` 管道失效及运行时失败误判为非触发的问题 | 跨平台兼容性；技能创建与评估工具链的可靠性 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| 5 | #1980 webapp-testing: avoid shell=True in with_server.py | 移除 `webapp-testing` 中 `subprocess.Popen(..., shell=True)`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全加固；供应链安全意识提升 | OPEN | https://github.com/anthropics/skills/pull/1980 |
| 6 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增 Web3 智能合约审计技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计；去中心化凭证存证 | OPEN | https://github.com/anthropics/skills/pull/1771 |
| 7 | #1703 Add md2video-audio skill | 新增零成本 Markdown 转专业 MP4 视频技能，基于 Marp 生成幻灯片并配逼真人声旁白 | 内容多模态生成；文档转视频的自动化需求 | OPEN | https://github.com/anthropics/skills/pull/1703 |
| 8 | #1792 fix(docx): report LibreOffice timeout as an error and verify the output | 修复 docx 技能中 LibreOffice 超时被误报为成功的问题，增加输出文档修订标记校验 | 文档处理技能的鲁棒性；办公自动化场景的错误处理 | OPEN | https://github.com/anthropics/skills/pull/1792 |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向呈现以下趋势：

1. **跨平台与工具链稳定性**：`skill-creator` 的 `run_eval.py` 触发率异常（#556、#1352）、Windows 下 `socket.AF_UNIX` 缺失导致崩溃（#1120），表明社区急需更可靠、跨平台的技能创建与评估工具。
2. **组织级协作与共享**：#228 请求在 Claude.ai 内实现组织内技能直接共享，避免手动通过 Slack/Teams 传递 `.skill` 文件，反映企业团队对技能分发与协作的强烈需求。
3. **安全与信任边界**：#492 披露社区技能冒用 `anthropic/` 命名空间导致信任边界被滥用，社区高度关注技能来源验证与权限隔离。
4. **文档与办公自动化**：#1329 提出 `compact-memory`（符号化紧凑状态）、#1385 提出推理质量门禁管线，显示对长上下文记忆管理与 AI 输出质量把控的关注；#189 指出插件重复安装导致技能重复，亟需去重与命名空间规范。
5. **领域垂直审计**：#412 提出 `agent-governance`（AI 代理治理、策略执行、审计轨迹），#1771 则落地了智能合约审计，说明安全审计类技能是高增长方向。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且功能切合社区痛点，大概率近期落地：

- **#1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures**  
  直接修复核心技能创建工具的跨平台与评估可靠性问题，影响所有自定义技能的开发体验。  
  https://github.com/anthropics/skills/pull/1298

- **#1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers**  
  解决 MCP 2.0 协议变更导致的连接失效，对依赖 MCP 的技能生态具有基础设施级意义。  
  https://github.com/anthropics/skills/pull/1742

- **#1980 webapp-testing: avoid shell=True in with_server.py**  
  消除命令注入漏洞，符合当前 AI 工具安全加固的优先级，合并阻力较小。  
  https://github.com/anthropics/skills/pull/1980

- **#525 Add pyxel skill for retro game development**  
  虽然创建时间较早，但持续获得更新（截至 2026-12-13），表明维护者活跃，游戏开发类技能有望填补娱乐/教育领域空白。  
  https://github.com/anthropics/skills/pull/525

- **#1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills**  
  覆盖企业知识管理与 HR 自动化场景，实用性强，社区讨论持续至 2026-10-15。  
  https://github.com/anthropics/skills/pull/1245

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建一个安全、可跨平台运行、支持组织内共享的技能基础设施，并在此基础上丰富文档自动化、安全审计与多模态内容生成等垂直领域技能。**

---

# Claude Code 社区动态日报 (2026-12-16)

## 今日速览

Claude Code 发布 v2.1.348 小版本更新，主要增强了 `UserPromptSubmit` Hook 的附件支持并新增终端快捷键。社区高度关注的核心议题集中在 **可扩展性（Mods/Hooks/Plugins）**、**跨平台桌面端稳定性（Windows/Linux/macOS）** 以及 **项目记忆与上下文管理** 等方面。值得注意的是，极高热度的账户电话验证问题（#34229）虽已标记为 invalid，但仍持续吸引大量社区讨论。

---

## 版本发布

### v2.1.348

**主要更新：**
- **Hooks 增强**：`UserPromptSubmit` Hook 的输入新增 `attachments` 字段，包含随提示一起发送的图片和文档，每张图片均提供文件路径，便于开发者构建基于多模态输入的自动化工作流。
- **终端交互优化**：
  - `Shift+Left`：在空提示符处激活光标，可从中选择文本。
  - `Ctrl+]`：全屏模式下打开链接。

[查看完整 Release 详情](https://github.com/anthropics/claude-code/releases/tag/v2.1.348)

---

## 社区热点 Issues

以下选取 10 个评论数多、社区关注度高或代表性强的 Issue：

| # | 标题 | 评论/👍 | 核心关注点 | 重要性说明 |
|---|------|---------|-----------|-----------|
| [#34229](https://github.com/anthropics/claude-code/issues/34229) | [BUG] Phone verification | 757 / 818 | 账户验证 | 评论与赞数遥遥领先，虽标记为 `invalid`，但持续更新至 12-15，反映账户验证/登录问题仍是社区最大痛点之一。 |
| [#91870](https://github.com/claude-code/issues/91870) | Mods - make Claude 10x more extensible | 292 / 132 | Hooks / Plugins / 可扩展性 | 社区置顶级功能请求，Issue 正文包含 Oct 2026 社区微更新，显示 Anthropic 正在积极推进可扩展性交付，开发者关注度极高。 |
| [#116860](https://github.com/claude-code/issues/116860) | [BUG] Desktop (Windows): usage ring gone since Dec 13 web update | 13 / 11 | 桌面端 / 回归 bug | 12-13 更新后模型选择器旁的使用量环消失，影响 Team 计划用户对配额的直观感知，属于明显回归问题。 |
| [#117467](https://github.com/claude-code/issues/117467) | [FEATURE] Bring back the always-visible context panel in Desktop Code tab | 1 / 5 | 桌面端 UI | 12-15 新建，要求恢复 12-13 更新中移除的始终可见上下文面板，体现桌面端用户对上下文可见性的强烈需求。 |
| [#105328](https://github.com/claude-code/issues/105328) | Desktop app Code tab: new sessions start at ~79k tokens vs ~13k in CLI | 8 / 6 | 成本 / 上下文 / 桌面端 | 桌面端 Code 标签页新会话初始上下文远高于终端 CLI（约 6 倍），每次模型调用都会重读，直接影响成本与性能。 |
| [#112801](https://github.com/claude-code/issues/112801) | [FEATURE] Projects (coordinator): add "Use account memory" toggle | 8 / 9 | 项目记忆 / 协作 | 新版 Projects（Beta）移除了“使用账户记忆”开关，用户要求恢复并支持聊天迁移，涉及跨会话记忆核心体验。 |
| [#89812](https://github.com/claude-code/issues/89812) | [BUG] Linux Desktop: session_stale_relogin forces ~daily re-login | 25 / 5 | 认证 / 桌面端 / Linux | Linux 桌面端每日强制重新登录，Cowork 文件夹授权需签名两次，严重影响跨平台协作体验。 |
| [#80123](https://github.com/claude-code/issues/80123) | [Bug] Agent view uses stale terminal width after window resize on Windows (ConPTY) | 12 / 16 | TUI / Agent View / Windows | Windows 终端窗口调整大小后，Agent 视图仍使用过时的终端宽度，Ctrl+L 无法修复，影响代理视图布局。 |
| [#95456](https://github.com/claude-code/issues/95456) | [BUG] "Sync automatically" never creates a webhook on personal marketplace | 12 / 6 | Plugins / MCP / Webhook | 个人（非组织）市场启用自动同步后未在 GitHub 创建 Webhook，尽管开关显示开启，影响插件与 MCP 服务器的自动化集成。 |
| [#108628](https://github.com/claude-code/issues/108628) | [ENHANCEMENT] Subagent spawns re-write CLAUDE.md and skill listing on every spawn | 4 / 0 | 子代理 / 缓存 / 成本 | 每次子代理生成都重新写入 CLAUDE.md 和技能列表，每周约 2,500 次生成产生大量重复缓存写入，建议增加缓存断点。 |

---

## 重要 PR 进展

过去 24 小时内仅有 1 条更新的 PR：

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|---------|------|
| [#27717](https://github.com/anthropics/claude-code/pull/27717) | docs: Add missing frontmatter fields to command reference | CLOSED | 为插件开发前置元数据参考文档补充 5 个官方字段（`name`、`user-invocable`、`context`、`agent`、`hooks`），这些字段已在官方技能文档中列出，但此前缺失于命令参考文档。 | [查看 PR](https://github.com/anthropics/claude-code/pull/27717) |

> **说明**：近 24 小时内仓库仅记录到上述 1 条 PR 更新，社区代码贡献活动相对平稳，重心仍集中在 Issue 讨论与 Bug 反馈。

---

## 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **可扩展性与插件生态（Mods / Hooks / Plugins）**
   - 社区强烈期待 Claude Code 成为“10x 更可扩展”的平台（#91870）。
   - 需要更完善的 Webhook 自动同步（#95456）、子代理 Hook 输入传递（#110493）以及前置元数据文档完善（#27717）。

2. **桌面端稳定性与 UI 一致性**
   - Windows/Linux/macOS 桌面端存在多处回归 bug：使用量环消失（#116860）、上下文面板移除（#117467）、Linux 每日重登（#89812）、Windows 终端宽度 stale（#80123）。
   - 桌面端 Code 标签页初始上下文过高（#105328）直接影响成本与性能。

3. **项目记忆与跨会话上下文**
   - 用户要求恢复 Projects 中的“使用账户记忆”开关（#112801、#115806）。
   - 需要跨会话消息发送者白名单（#116781），以支持多长期后台会话间的工作交接。

4. **子代理与缓存优化**
   - 子代理每次生成都重写 CLAUDE.md，建议增加缓存断点以降低 Token 成本（#108628）。
   - Code Mode 希望保留被截断的 REPL 结果（如 `$0`）而非丢失中间内容（#111373）。

---

## 开发者关注点

**高频痛点：**
- **账户与认证**：电话验证问题（#34229）讨论极为活跃；Linux 桌面端频繁重登录（#89812）；远程控制会话错误获取云容器系统提示（#100759）。
- **桌面端回归问题**：12-13 更新导致多个 UI 元素消失或异常（使用量环、上下文面板），用户对更新后的稳定性表示担忧。
- **MCP 与插件集成**：Webhook 未在个人市场创建（#95456）；恢复会话时添加 MCP 服务器会静默丢弃早前思考（#103002）；PreToolUse Hook 的 `updatedInput` 在子代理调用中未 reliably 送达（#110493）。
- **安全与拦截过度**：防御性漏洞检查触发过多误报（#110683、#110674），影响合法开发工作流。

**建议关注：**
Anthropic 团队近期在 Hooks/Plugins 可扩展性方面有明确交付节奏（#91870 的社区更新），建议优先回复高赞的桌面端回归 bug 与记忆功能请求，以稳住桌面端用户群体并推动插件生态成熟。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-16  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

OpenAI Codex 近期持续发布 Rust CLI 迭代版本（v0.178.0 稳定版及 v0.179.0 Alpha 系列），重点引入 GPT-6.3 Astra 默认模型切换与 `/goal` 任务模式。社区高度集中讨论 **Plus 订阅者配额限制**、**长时间运行后的界面卡死/灰屏**、**Token 异常消耗** 以及 **Windows 平台认证与 MCP 配置** 等问题，开发者对模型可用性与资源计费透明度的关注度显著提升。

---

## 2. 版本发布

| 版本 | 类型 | 主要更新 |
|------|------|----------|
| **rust-v0.178.0** | 稳定版 | 新聊天默认采用 **GPT-6.3 Astra**（适用于未配置模型的符合条件的消费者和商业账户）；支持通过 **“Try in this thread”** 在当前会话切换模型，无需修改保存的默认设置；新增 `/goal` 命令独立触发任务模式。 |
| rust-v0.179.0-alpha.4 | Alpha | 发布，未披露详细变更日志。 |
| rust-v0.179.0-alpha.3 | Alpha | 发布，未披露详细变更日志。 |
| rust-v0.178.0-alpha.5.2 | Alpha | 发布，未披露详细变更日志。 |

> 🔗 [Release 页面](https://github.com/openai/codex/releases)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 关注理由 |
|---|------|------|---------|----------|
| [#58530](https://github.com/openai/codex/issues/58530) | December 2026 usage limits: preserve access to ChatGPT High and Codex/Work on Plus | Open | 139 / 174 | **社区最热议话题**。Plus 订阅者强烈要求保留对 ChatGPT High 及 Codex/Work 的访问权限，反映用户对分层模型配额的高度敏感。 |
| [#41220](https://github.com/openai/codex/issues/41220) | [Meta] Abnormal Codex usage/quota depletion and usage-accounting inconsistencies | Open | 124 / 24 | 配额/积分消耗异常的元追踪 Issue，大量用户反馈实际 Token 使用与账单不符，计费透明度受质疑。 |
| [#8197](https://github.com/openai/codex/issues/8197) | the panel become grey after run a long time | Closed | 86 / 33 | VS Code 扩展长时间运行后面板变灰，影响开发体验，虽已关闭但仍有用户持续跟进。 |
| [#11086](https://github.com/openai/codex/issues/11086) | App: message editing | Open | 18 / 70 | 用户期望在对话中编辑历史消息并支持撤销（类似 Cursor），是提升交互效率的高赞功能需求。 |
| [#38495](https://github.com/openai/codex/issues/38495) | Code-mode `exec` silently degrades... 34.6M tokens burned | Open | 13 / 11 | 长时间命令执行后模型进入空轮询，导致 **3460 万 Token 被烧掉**，严重的资源浪费与计费风险。 |
| [#68096](https://github.com/openai/codex/issues/68096) | Account-specific server_overloaded / "Selected model is at capacity" | Open | 10 / 3 | 新建 Issue，Plus 账户在桌面端和 CLI 中全模型提示“容量已满”，重试延迟达 300–370 秒，服务可用性受损。 |
| [#65773](https://github.com/openai/codex/issues/65773) | Codex Cloud environment provisioning fails (SHA-256 repositories) | Open | 10 / 6 | 云环境对 GitHub/GitLab SHA-256 对象格式仓库的支持缺失，影响企业级代码仓库接入。 |
| [#67287](https://github.com/openai/codex/issues/67287) | GPT-6.3 Astra selectable but rejected with ChatGPT account | Open | 9 / 4 | 模型在 UI 中可选但实际调用被拒，Linux 桌面端与 Business 账户组合出现权限不匹配。 |
| [#6015](https://github.com/openai/codex/issues/6015) | Customizable retention period for sessions | Open | 11 / 25 | 要求 CLI 支持自定义会话历史保留期，防止本地历史文件无限增长，属于长期存储与隐私需求。 |
| [#32431](https://github.com/openai/codex/issues/32431) | macOS desktop: repeated `disk writes` resource-limit kills... logs_2.sqlite ~2.8 GB | Open | 5 / 2 | macOS 桌面端因 SQLite WAL 检查点导致日志数据库膨胀至 2.8 GB，被系统资源监控器反复终止，影响稳定性。 |

---

## 4. 重要 PR 进展（精选 10 条）

近 24 小时内合并的 PR 多由 `copyberry[bot]` 自动提交，涉及 TUI、MCP、Windows 沙箱、技能目录、异步压缩等底层能力改进：

| # | 标题 | 状态 | 功能/修复说明 |
|---|------|------|-------------|
| [#68357](https://github.com/openai/codex/pull/68357) | Update the managed background server with `codex update` | Closed | 修复 `codex update` 可能留下旧版后台服务器的问题，更新前检查服务器资格并覆盖旧 pin 标记。 |
| [#68356](https://github.com/openai/codex/pull/68356) | Allow one-time HTTP request approval through the proxy policy socket | Closed | 引入 `--review-requests`，允许代理策略对允许列表未命中的特定 HTTP 请求进行一次性审批，增强网络访问控制粒度。 |
| [#68355](https://github.com/openai/codex/pull/68355) | Archive tasks in the background in Agent Command Center | Closed | 任务归档改为后台执行，避免进度对话阻塞仪表盘，提升多任务管理体验。 |
| [#68348](https://github.com/openai/codex/pull/68348) | List skills across enabled authorities by default | Closed | `skills.list` 的 `authority` 参数变为可选，支持一次分页列出云、执行器、主机技能，并保留过滤能力。 |
| [#68347](https://github.com/openai/codex/pull/68347] | Warn once per TUI launch about deprecated `-c` overrides | Closed | TUI 启动时对弃用的 `-c` 覆盖参数仅警告一次，引导用户迁移至 `--model` 或 `config.toml`。 |
| [#68346](https://github.com/openai/codex/pull/68346] | Honor loopback IPs and explicit ports in MCP OAuth callbacks | Closed | 修复 MCP OAuth 回调中对 `127.0.0.1` 端口和 `[::1]` 地址的解析问题，防止端口被错误替换。 |
| [#68345](https://github.com/openai/codex/pull/68345] | Enforce offline Windows sandbox loopback restrictions with WFP | Closed | 使用 Windows 筛选平台（WFP）强制执行离线沙箱回环限制，防止 AppContainer 绕过代理允许列表访问本地服务。 |
| [#68337](https://github.com/openai/codex/pull/68337] | Enable local Windows text previews in TUI sidebar tabs | Closed | TUI 侧边栏支持本地 Windows 文本文件预览（最高 8 MiB），并增加路径遍历防护与文件变更轮询。 |
| [#68319](https://github.com/openai/codex/pull/68319] | Let models frame messages retained after async compaction | Closed | 异步压缩后，模型可通过 `before_suffix` / `after_suffix` 得知哪些消息在摘要之外，便于恢复上下文。 |
| [#68308](https://github.com/openai/codex/pull/68308] | Export OTLP exponential histograms alongside fixed-bucket histograms | Closed | 遥测数据新增指数直方图输出，与原有固定桶直方图并存，便于监控系统历史对比与采集器兼容。 |

> 🔗 [全部 PR 列表](https://github.com/openai/codex/pulls)

---

## 5. 功能需求趋势

从近期 Issues 中可清晰识别出社区关注的四个功能方向：

1. **对话交互增强**  
   用户普遍希望获得更灵活的会话管理能力，如消息编辑（#11086）、会话保留期自定义（#6015）、后台切换活跃会话（#34279），旨在缩小与 Cursor 等 IDE AI 插件的体验差距。

2. **模型与配额透明度**  
   围绕 GPT-6.3 Astra 默认切换、Plus 订阅者模型访问权（#58530）、Token 异常消耗（#41220、#38495、#32640），社区强烈要求 OpenAI 提供更清晰的配额计算方式与模型可用性说明。

3. **跨平台稳定性（Windows/macOS/Linux）**  
   Windows 桌面端签名持久化失败（#65349）、MCP 配置残留（#66942）、DNS 失败（#63001）；macOS 端 SQLite 日志膨胀导致进程被杀（#32431）；Linux 端模型拒绝（#67287）。平台适配与资源泄漏是当前稳定性瓶颈。

4. **云环境与外部仓库集成**  
   Codex Cloud 对 SHA-256 Git 对象格式的支持缺失（#65773）、远程移动端多媒体预览缺失（#41532）、WSL 项目中浏览器/计算机使用不可用（#63375），反映开发者希望 Codex 在混合云/本地开发环境中更无缝地工作。

---

## 6. 开发者关注点（痛点与高频需求）

### 核心痛点
- **计费与配额不可预测**：多个 Issue 指出 Token 消耗与实际使用不符，长时间 `exec` 或 `wait` 工具可能导致数千万 Token 被

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-16)

## 今日速览

Gemini CLI 近期发布了 v0.74.0 及 v0.75.0 系列预览/夜间版本，重点修复了 Web 搜索超时、后台进程退出码显示及命令安全校验等问题。社区围绕 **Subagent（子代理）稳定性**、**MCP 工具发现超时**、**浏览器代理兼容性** 以及 **CI 安全隔离** 展开了密集讨论与修复，开发者正推动代理能力从“可用”迈向“生产级可靠”。

## 版本发布

| 版本 | 类型 | 主要更新 | 链接 |
|------|------|---------|------|
| v0.75.0-preview.0 | 预览版 | 版本号 bump 及 Changelog 同步，由机器人自动发布 | [查看 Release](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-preview.0) |
| v0.75.0-nightly.20261215.ga637190d5 | 夜间版 | 修复 `list_background_processes` 显示退出码或信号；验证命令安全中的 Base64 选项与路径 | [查看 Release](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-nightly.20261215.ga637190d5) |
| v0.74.0 | 正式版 | Web 搜索增加时间限制并在中止时停止重试；Docker 镜像基于 Node 22 进行多阶段构建重构 | [查看 Release](https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.0) |
| v0.74.0-preview.1 | 预览补丁 | Cherry-pick 修复至 v0.74.0-preview.0 分支，发布 0.74.0-preview.1 | [查看 Release](https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.0-preview.1) |

## 社区热点 Issues（精选 10 条）

1. **[#22323](https://github.com/google-gemini/gemini-cli/issues/22323) Subagent recovery after MAX_TURNS is reported as GOAL success**  
   P1 级 Bug，14 条评论。子代理在达到最大轮次限制后仍上报 `status: "success"`，掩盖了实际中断，导致编排层无法正确感知任务失败。这是当前子代理可靠性的核心痛点。

2. **[#19873](https://github.com/google-gemini/gemini-cli/issues/19873) Leverage model's bash affinity via Zero-Dependency OS Sandboxing**  
   P2 增强需求，9 条评论。探索利用模型原生 Bash 能力，通过零依赖 OS 沙箱与后执行意图路由提升代理操作系统的安全性与效率，方向前瞻性强。

3. **[#22232](https://github.com/google-gemini/gemini-cli/issues/22232) Enhance browser_agent resilience: Automatic session takeover and lock recovery**  
   P3 功能需求，8 条评论。浏览器代理在遇到锁定的浏览器配置文件时采用“快速失败”策略，社区期望增加自动会话接管与锁恢复机制，提升持久化会话的可用性。

4. **[#22745](https://github.com/google-gemini/gemini-cli/issues/22745) Assess the impact of AST-aware file reads, search, and mapping**  
   P2 功能 Epic，7 条评论。评估 AST 感知的文件读取、搜索与代码映射是否能减少 Token 浪费并提升代码定位精度，可能重塑代码库调研工具链。

5. **[#21968](https://github.com/google-gemini/gemini-cli/issues/21968) Gemini does not use skills and sub-agents enough**  
   P2 Bug，7 条评论。模型在未显式指令的情况下极少主动调用自定义技能与子代理，影响自动化编排的实际效果，亟需提升模型的主动调用意愿。

6. **[#22267](https://github.com/google-gemini/gemini-cli/issues/22267) Browser Agent ignores settings.json overrides**  
   P2 Bug，5 条评论。浏览器代理完全忽略全局/项目级 `settings.json` 中的 `maxTurns` 等覆盖配置，导致用户无法通过配置文件控制代理行为。

7. **[#21983](https://github.com/google-gemini/gemini-cli/issues/21983) browser subagent fails in wayland**  
   P1 Bug，4 条评论。浏览器子代理在 Wayland 显示服务器下失败，涉及 Linux 桌面环境兼容性，影响部分开发者的日常使用。

8. **[#24246](https://github.com/google-gemini/gemini-cli/issues/24246) Gemini CLI encounters 400 error with > 128 tools**  
   P2 Bug，3 条评论。工具数量超过 128 个时出现 400 错误，社区建议代理应更智能地限制作用域内的工具数量，而非直接报错。

9. **[#22186](https://github.com/google-gemini/gemini-cli/issues/22186) get-shit-done output hook causes crash**  
   P1 Bug，3 条评论。在 `get-shit-done` 输出钩子打印用户摘要时导致 CLI 崩溃，属于高优先级稳定性问题。

10. **[#23571](https://github.com/google-gemini/gemini-cli/issues/23571) Model frequently creates tmp scripts in random spots**  
    P2 Bug，4 条评论。模型在受限 shell 执行下倾向于在不同目录生成多个临时编辑脚本，增加工作区清理负担，影响提交整洁度。

## 重要 PR 进展（精选 10 条）

1. **[#30857](https://github.com/google-gemini/gemini-cli/pull/30857) security(ci): isolate untrusted PR code from privileged workflows**  
   将四个特权 GitHub Actions 工作流（eval-pr、chained_e2e 等）加固，使不可信 PR 内容无法访问持有密钥的代码，并移除过宽的权限授权，显著提升供应链安全。

2. **[#30835](https://github.com/google-gemini/gemini-cli/pull/30835) fix(core): fail fast on MCP discovery error and separate discovery timeout**  
   P1 优先级。解决 MCP 服务器返回不匹配的 JSON-RPC 响应 ID 或工具发现挂起时，CLI 静默等待长达 10 分钟的问题，通过分离发现/连接超时与工具执行超时来提升响应速度。

3. **[#30851](https://github.com/google-gemini/gemini-cli/pull/30851) fix(core): harden local subagent execution and improve failure feedback**  
   P2 优先级。强化本地子代理执行，防止中途重试历史损坏、聊天压缩失败及可恢复流错误，并将原始 JSON 错误替换为结构化、可操作的提示反馈。

4. **[#30850](https://github.com/google-gemini/gemini-cli/pull/30850) fix(core): don't treat backgrounded shell commands as sandbox denials**  
   P1 安全修复。防止后台 shell 命令被误判为沙箱拒绝，避免用户在批准沙箱扩展后启动重复运行的命令副本。

5. **[#30848](https://github.com/google-gemini/gemini-cli/pull/30848) fix(core): support mcp_*_<tool> wildcard patterns in PolicyEngine**  
   支持 `mcp_*_<toolName>` 跨服务器 MCP 工具通配符，使策略引擎能更灵活地匹配和执行 MCP 工具访问控制。

6. **[#30846](https://github.com/google-gemini/gemini-cli/pull/30846) fix(cli): report nonzero shell exits in stream-json tool results**  
   修复 `--output-format stream-json` 模式下，shell 命令退出码非零时仍返回成功 `tool_result` 的问题，确保失败信息正确传递给模型。

7. **[#30844](https://github.com/google-gemini/gemini-cli/pull/30844) fix(core): preserve shared values when serializing telemetry and other JSON**  
   修复 OpenTelemetry 直方图点中数组复用导致的遥测文件序列化循环引用问题，保留实际时间戳与桶边界值。

8. **[#30841](https://github.com/google-gemini/gemini-cli/pull/30841) fix(core): eliminate local-output false positives in untrusted flag checks**  
   消除 `findUntrustedFlags` 中的本地 shell 输出误报，避免在 YOLO、AUTO_EDIT 等模式下被错误中断，同时不放宽安全检查。

9. **[#30847](https://github.com/google-gemini/gemini-cli/pull/30847) fix(core): preserve CRLF line endings in write_file diff and rewind metadata**  
   修复 `write_file` 在 CRLF 换行场景下的 Diff 生成与 `/rewind` 智能回滚元数据不一致问题，确保磁盘字节与显示内容匹配。

10. **[#30840](https://github.com/google-gemini/gemini-cli/pull/30840) fix(core): keep a resumed session's artifacts when cleaning up the startup chat**  
    修复 `gemini --resume` 恢复会话时误删计划、任务追踪器、工具输出和活动日志的回归问题（自 v0.63.0 存在）。

## 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

- **子代理（Subagent）成熟度**：从“能用”转向“可靠”，社区高度关注子代理恢复机制、主动调用意愿、轨迹可见性（`/chat share`）以及本地子代理的后台化与并发协作。
- **AST 感知的代码理解**：多个 Issue 探索基于 AST 的文件读取、搜索与代码库映射，旨在减少 Token 浪费并提升代码定位精度。
- **浏览器代理稳定性**：会话锁恢复、配置覆盖、Wayland 兼容性成为浏览器代理的三大改进方向。
- **安全与沙箱**：零依赖 OS 沙箱、CI 工作流隔离、MCP 工具通配符策略、YOLO 模式下的构建文件保护等安全主题持续活跃。
- **工具与超时管理**：可配置的 per-tool-call 超

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-16)

## 今日速览

OpenCode 社区今日活跃度较高，共更新 20 个 Issue 和 50 个 PR。核心关注点集中在 **免费层（Free Tier）限制失效**、**TUI 通知与转录异常**、以及 **Code Mode 输出截断续传** 等稳定性问题；同时，桌面端（Desktop）正在推进 Find 预览、Markdown 选中引用、会话草稿指示等体验优化，Perplexity Web Search 等新模型/提供商集成也在推进中。

---

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 社区反应/重要性 | 链接 |
|---|------|------|----------|----------------|------|
| #59387 | [zen] Free tier issues: read this first, then post your report here | OPEN | 免费层问题总览帖，涵盖“免费额度已用尽、订阅 Go、重置时间不生效”等多种报错 | 评论数 **470 条**，33 个赞，是社区目前讨论最集中的免费层问题集散地 | [查看](https://github.com/anomalyco/opencode/issues/59387) |
| #71450 | DeepSeek V4.1 Flash: recurring HTTP 400 invalid_request_error | OPEN | DeepSeek V4.1 Flash 在长代理会话中反复返回 400 错误，中断 Agent 任务 | 新建于 12-15，已有 13 条评论，反映提供商兼容性问题开始引发关注 | [查看](https://github.com/anomalyco/opencode/issues/71450) |
| #51014 | tui: multiple running instances send duplicate notifications | OPEN | 多个 TUI 实例运行时，同一通知事件会被每个实例处理，导致重复桌面通知 | 10 条评论，6 个赞，与历史 Issue #20371 相关，影响多窗口用户体验 | [查看](https://github.com/anomalyco/opencode/issues/51014) |
| #71332 | Live synthetic/scheduled prompt rows disappear from TUI transcript | CLOSED | 合成/定时提示词行在实时 TUI 转录中丢失，需重启会话后才出现 | 8 条评论，涉及 `SessionInbox` 总线事件缺少 session 信息，TUI 可靠性问题 | [查看](https://github.com/anomalyco/opencode/issues/71332) |
| #71504 | console: workspace OpenCode provider dropped | OPEN | 工作区登录后仅显示 BYOK 提供商，自有 OpenCode 提供商被丢弃，尽管 API 返回模型已启用 | 6 条评论，影响工作区付费/混合模式用户的模型可见性 | [查看](https://github.com/anomalyco/opencode/issues/71504) |
| #71516 | Code Mode agent() drops earlier output-limit continuation segments | OPEN | Code Mode `agent()` 和 `worker.ask()` 仅返回最新助手消息，输出 token 限制续传片段丢失 | 0 评论但已有对应修复 PR #71517，属于核心 Agent 逻辑缺陷 | [查看](https://github.com/anomalyco/opencode/issues/71516) |
| #71506 | Free-tier reset time repeatedly changes without restoring access | CLOSED | Ubuntu TUI v2.5.1 上免费模型重置时间反复前移，访问权限未恢复 | 1 条评论，与免费层限制失效问题高度相关 | [查看](https://github.com/anomalyco/opencode/issues/71506) |
| #71513 | Free model rate limits persist beyond the displayed reset time | CLOSED | 免费模型速率限制超过显示的重置时间，重置时间被反复推后 | 1 条评论，免费层体验持续受诟病 | [查看](https://github.com/anomalyco/opencode/issues/71513) |
| #69551 | desktop: send text selected in rendered Markdown viewer to conversation | CLOSED | 桌面端渲染的 Markdown 文件无法将选中文本发送给 Agent，右键菜单仅有 Copy/Select all | 2 条评论，已有配套 PR #71498 实现引用功能，体验改进方向明确 | [查看](https://github.com/anomalyco/opencode/issues/69551) |
| #71487 | tui: /btw dialog and reasoning blocks show raw LaTeX | OPEN | `/btw` 对话框和推理块未启用数学扩展，LaTeX 公式显示为原始 TeX 代码 | 2 条评论，TUI Markdown 渲染一致性问题 | [查看](https://github.com/anomalyco/opencode/issues/71487) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复内容 | 关联 Issue | 链接 |
|---|------|------|--------------|------------|------|
| #71517 | fix(core): preserve output-limit continuations in agent results | Bug fix | 修复 Code Mode `agent()` 与 `worker.ask()` 丢失输出限制续传片段的问题，确保子会话完整返回 | #71516 | [查看](https://github.com/anomalyco/opencode/pull/71517) |
| #71435 | feat(core): add Perplexity web search | New feature | 新增 Perplexity 作为 Web Search 提供商，调用 `POST https://api.perplexity.ai/search` | 无 | [查看](https://github.com/anomalyco/opencode/pull/71435) |
| #71470 | feat(core): join owned work in Code Mode agents under subagent_join | New feature | `subagent_join` 子树功能第 3 PR，扩展 Code Mode Agent 的子代理合并能力 | 无 | [查看](https://github.com/anomalyco/opencode/pull/71470) |
| #71481 | feat(cli,core): filter persistent shells in opencode run | New feature | `opencode run` 增加持久 Shell 过滤，并添加 Tear Join 模型测试 | 无 | [查看](https://github.com/anomalyco/opencode/pull/71481) |
| #71514 | feat(desktop): show a prompt's sent time under its bubble on hover | New feature | 桌面端悬停气泡时显示提示词发送时间（如 "Today, 8:06 AM"），右对齐 | 无 | [查看](https://github.com/anomalyco/opencode/pull/71514) |
| #71497 | feat(desktop): preview Find matches before jumping | New feature | 桌面端查找匹配项跳转前支持预览，悬停结果计数或点击保留预览 | #71377 | [查看](https://github.com/anomalyco/opencode/pull/71497) |
| #71498 | feat(desktop): quote selected text from Markdown previews | New feature | 支持从渲染的 Markdown 预览中引用选中文本，解决无法将 Markdown 内容发送给 Agent 的问题 | #69551 | [查看](https://github.com/anomalyco/opencode/pull/71498) |
| #71495 | feat(desktop): mark unsent replies in the sidebar | New feature | 侧边栏对有未发送草稿的会话显示铅笔图标，提升会话状态可见性 | #70776 | [查看](https://github.com/anomalyco/opencode/pull/71495) |
| #71403 | fix(core): standardize optional pagination next offset | Bug fix | 统一模型面向的分页工具 `next` 契约，与 `read` 工具保持一致 | #71401 | [查看](https://github.com/anomalyco/opencode/pull/71403) |
| #71503 | feat(core): turn on cross-session tools and drop session.prompt guards | New feature | 毕业 `session_tools` 功能标志，允许自动化通过 `tools.opencode.session_prompt` 回传会话 | 无 | [查看](https://github.com/anomalyco/opencode/pull/71503) |

---

## 功能需求趋势

从今日全部 Issue 和 PR 中提炼，社区最关注的功能方向包括：

1. **桌面端交互体验增强**  
   查找匹配预览（#71377/#71497）、Markdown 选中内容引用（#69551/#71498）、会话草稿侧边栏指示（#70776/#71495）、气泡发送时间悬停显示（#71514）等，表明用户希望桌面端更接近现代 IDE/聊天客户端的操作流。

2. **新模型与提供商集成**  
   Perplexity Web Search（#71435）、DeepSeek V4.1 Flash 兼容性修复（#71450），显示社区对多模型、多提供商支持的需求持续高涨。

3. **TUI 渲染与可靠性**  
   LaTeX 数学公式渲染（#71487）、Obsidian 双向链接支持（#71515）、合成提示词行丢失（#71332）、多实例通知重复（#51014），TUI 端的稳定性与富文本渲染是改进重点。

4. **跨会话与子代理能力**  
   `subagent_join` 堆叠 PR（#71470/#71481/#71501）、跨会话工具毕业（#71503），反映开发者希望构建更复杂的多代理工作流。

---

## 开发者关注点（痛点与高频需求）

1. **免费层（Free Tier）限制失效**  
   多个 Issue（#59387、#71506、#71513、#71353）反映免费模型重置时间不准确、访问权限未恢复、重置时间反复前移，是社区情绪最集中的痛点，建议优先排查计费/配额后端逻辑。

2. **Code Mode 输出截断与续传**  
   `#71516` 指出 `agent()` 仅返回最新消息，导致输出限制触发后逻辑中断；虽已有修复 PR，但凸显长上下文 Agent 任务的稳定性仍需加强。

3. **工作区提供商模型丢失**  
   `#71504` 反映工作区登录后自有 OpenCode 提供商被丢弃，影响付费/混合模式用户，需核查配置合并逻辑。

4. **TUI 通知与转录异常**  
   多实例重复通知（#51014）和实时转录行

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-16  
**仓库**: NousResearch/hermes-agent  
**数据周期**: 2026-12-15 过去 24 小时

---

## 1. 今日速览

Hermes Agent 于 2026-12-15 发布了 canary 版本 **v1.0.4+canary.20261215T065603Z**，桌面端（macOS Apple Silicon 等）可供下载。当日社区活跃度较高，共更新 14 个 Issue 和 50 个 PR，问题集中在 **Desktop 桌面端会话/会话列表异常**、**跨提供商（Anthropic、ZAI、OpenAI）计费与模型适配**、**iOS 移动端性能看门狗崩溃** 以及 **网络重试与网关连接稳定性** 四个方向。

---

## 2. 版本发布

| 版本 | 发布时间 | 平台 | 下载 |
|------|----------|------|------|
| canary.20261215T065603Z-v1.0.4 | 2026-12-15 | Hermes Desktop (macOS Apple Silicon DMG) | [GitHub Release](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261215T065603Z-v1.0.4) |

**更新要点**：  
- 这是 v1.0.4 的 canary 构建，面向桌面端用户推送。  
- 具体变更日志未在提供数据中完整展开，建议关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心标签 | 重要性说明 | 社区反应 | 链接 |
|---|------|----------|------------|----------|------|
| #134777 | Anthropic 429 "Usage credits are required for fast mode" 未被识别为未开通快速模式，导致降级失败而非按标准速度重试 | `type/bug`, `comp/agent`, `provider/anthropic`, `area/billing`, P2 | 影响 Claude OAuth 订阅用户的快速模式降级逻辑，直接关系到计费与服务可用性，跨平台共享代码路径（Telegram + delegate_task）。 | 创建于 10 月，12 月仍在更新，4 条评论，持续关注。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/134777) |
| #162635 | iOS Beta 看门狗杀死 (0x8BADF00D)，主线程卡在 `NSRegularExpression`，SwiftData 每 15 分钟写入 1 GB | `type/bug`, `comp/mobile`, P3 | 移动端稳定性严重问题，主线程阻塞导致应用被系统强杀，影响核心聊天体验。 | 3 条评论，12 月持续更新，Beta 用户反馈集中。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/162635) |
| #170614 | Desktop 目标面板在 `/goal` 替换后未重新绑定任务追踪器，旧任务/子代理持续显示 | `type/bug`, `comp/desktop`, `area/sessions`, P2 | 桌面端会话目标管理逻辑缺陷，会导致用户看到过时的任务列表和子代理计数，影响任务管理可信度。 | 当日创建，2 条评论，桌面端用户高度相关。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/170614) |
| #169685 | `hermes doctor` 对未配置的 OAuth 提供商也显示 "(not logged in)" 警告 | `type/bug`, `comp/cli`, `area/auth`, P3 | CLI 诊断工具噪音问题，对未启用的提供商（Nous Portal、OpenAI Codex、MiniMax、xAI）误报未登录，干扰排查。 | 2 条评论，CLI 和认证流程相关。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/169685) |
| #160495 | 桌面端远程网关归档与保留页面每页从 offset 0 重新获取 500 行，1 万行归档需约 250 次顺序请求 | `type/perf`, `comp/desktop`, `area/sessions`, P2 | 严重性能问题，远程网关场景下归档页面加载极慢，影响大规模会话管理。 | 2 条评论，性能类高优先级问题。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/160495) |
| #170422 | Desktop 侧边栏展开项目后，“显示更多”创建的会话不显示，处于 3 行预览与旧会话之间的空白区间 | `type/bug`, `comp/desktop`, `area/sessions`, P2 | 侧边栏会话列表水合（hydration）失效，新建会话在特定条件下不可见，影响会话发现。 | 当日创建，1 条评论。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/170422) |
| #170628 | Desktop Routines 页面在远程连接下显示为空，尽管 `/api/cron/jobs` 返回 200 且列表完整 | `type/bug`, `comp/desktop`, `desktop/settings`, P2 | 前端与后端 API 数据不一致，定时任务页面无法渲染，影响自动化流程配置。 | 由 AI Agent 自行提交并复现，1 条评论，值得关注。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/170628) |
| #170740 | v1.0.4 定时任务（cron）在 provider zai/glm-5.4 开启 reasoning 时返回 token-salad 乱码 | `type/bug`, `comp/agent`, `provider/zai`, P2 | 新版本回归问题，特定模型 + 推理模式组合下 Agent 定时任务输出不可用，`--reasoning-effort none` 可规避。 | 当日创建，0 评论，但涉及新模型适配，需尽快修复。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/170740) |
| #170703 | 停用的次要配置文件（parked profile）会导致本地网关对所有配置文件断开连接 | `type/bug`, `comp/gateway`, `comp/desktop`, P3 | 多配置文件复用场景下的网关连接稳定性问题，单个 parked agent 会拖垮整个本地网关。 | 当日创建，0 评论，网关架构相关。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/170703) |
| #170745 | Desktop 完成的回答在刷新后被旧工具评论折叠/隐藏，本地存储仍保留正确答案 | `type/bug`, `comp/desktop`, `desktop/chat`, P2 | 聊天界面刷新后回答丢失或显示错误进度文本，影响对话体验，Ubuntu 上可复现。 | 当日创建，0 评论，桌面端聊天 UI 缺陷。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/170745) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #170748 | fix(sqlite): backfill trigram index on content-only layout | Bugfix | 为仅内容布局的 SQLite 回填三元索引，改进全文检索性能。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170748) |
| #169250 | fix(cli): close approval/clarify card when gateway settles prompt; read Anthropic usage as percent | Bugfix | 修复 CLI 中其他查看器响应后 approval/clarify 卡片未关闭的问题；将 Anthropic 用量读取为百分比显示。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/169250) |
| #170747 | feat(gateway): add bearer auth family to webhook platform | Feature | Webhook 平台新增 `bearer` 签名族，支持通过 `Authorization: Bearer <token>` 头部认证，复用 `secrets_match` 辅助函数。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170747) |
| #170575 | fix(desktop): keep failed attaches out of session owner cache | Bugfix | 桌面端失败的会话附加（attach/activate）不再将请求的配置文件留在渲染器所有者缓存中，避免后续无作用域提示出现两个表面所有者导致失败。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170575) |
| #170746 | fix(desktop): keep stale interim work from hiding newer answer on refresh | Bugfix | 修复刷新后旧工具评论掩盖新完成回答的问题，确保已完成答案保持可见。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170746) |
| #170730 | fix(desktop): dictation checks the chat's own agent for speech-to-text | Bugfix | 听写功能现在检查当前聊天所属代理的语音转文本设置，而非应用启动时的代理设置，修复误报“语音转文本已禁用”。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170730) |
| #170737 | fix(agent): share network checks and stagger retries when a route recovers | Bugfix | 多个轮次失去同一网络路由时，共享网络检查并错开重试，避免同时重试提供商造成风暴。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170737) |
| #170744 | feat(openai): complete GPT-6.3 Astra model support | Feature | 补全 OpenAI GPT-6.3 Astra 模型的第一方合约，不改变用户现有模型选择或配置。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170744) |
| #170743 | fix(desktop): one parked agent no longer breaks local gateway for every agent | Bugfix | 修复单个 parked agent 导致共享本地网关对所有代理请求失败（"Gateway starting (deadline)"）的问题。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/170743) |
| #170108 | Weekly review and Office skills: budget status cites sheet cells; proposals from one approved estimate | Feature | 周评审与 Office 技能：预算状态引用表格单元格，提案来自单个已批准估算，增加离线辅助任务与预算关联，避免

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-16  
**数据来源**: github.com/openclaw/openclaw

---

## 1. 今日速览

OpenClaw 今日发布 **v2026.12.15-beta.1**，重点增强 iOS 端 Side Chat 体验与 ACP Agent 交互能力。社区围绕 iOS 端用户体验问题（如导入会话截断提示、插件视图不可用提示、图片查看器优化）展开密集讨论与修复，同时多个 CLI 与 CI/CD 性能优化 PR 获得关注。值得注意的是，iOS 双 Gateway 令牌丢失问题（P0 级）仍未解决，属于当前最高优先级的安全/认证缺陷。

---

## 2. 版本发布

### v2026.12.15-beta.1
**发布时间**: 2026-12-15  
**主要更新**:
- **iOS Side Chat 增强**：在 iPhone 上，可从已保存的聊天中打开 Side Chat，询问关于对话的问题，而不会中断 Agent 的当前工作（#220405，致谢 @vyctorbrzezowski）。
- **ACP Agent 中期修正**：支持在 ACP Agent 工作过程中发送修正消息，Agent 能够实时响应并执行（相关 #220404）。

### v2026.12.12（回顾）
- 规模：2,017 commits · 1,278 pull requests · 200 contributors  
- 完整发布说明：[docs.openclaw.ai/releases](https://docs.openclaw.ai/releases)

---

## 3. 社区热点 Issues（精选 10 条）

以下按紧急程度与社区影响力排序，包含近 24 小时内更新的 7 条 Issue 及关联的高关注度议题：

| # | 标题 | 状态/优先级 | 核心内容 | 为何重要 | 链接 |
|---|------|-------------|----------|----------|------|
| #223264 | iOS 双 Gateway 配对后，macOS Gateway 每次 iPhone 重启后丢失 Token | OPEN · P0 | iOS App 与 macOS + Windows 两个 Gateway 配对时，仅 macOS 端在 iPhone 重启后丢失存储 Token，需重新登录；Windows 端不受影响。 | **P0 级认证缺陷**，直接影响多设备用户的登录持久性，属 UX 发布阻塞项，需最高优先级修复。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/223264) |
| #223870 | `approvals --json` 失败时 stderr 降级为通用错误信息 | OPEN · clawsweeper:intake:bug | CLI 输出真正的输入验证补救信息到 stdout，但 stderr 仅输出 `"The CLI command failed."`，导致 CI 系统无法从 stderr 获取有效诊断信息。 | 影响 CI/CD 可观测性与自动化修复流程，开发者反馈强烈。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/223870) |
| #223875 | Darwin 工具链对仅 Vitest 测试变更也触发全量原生 PR 作业 | OPEN | 路径过滤包含 `test/vitest/**`，导致仅改动单元测试体也会运行六套原生 PR 工具链，浪费构建资源。 | CI 效率问题，影响开发者提交体验与流水线成本。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/223875) |
| #219975 | iOS 聊天未提示导入的 Catalog 输出被截断 | CLOSED · P2 | 导入会话中若 Catalog 仅保留部分输出，聊天界面不提示截断，用户误以为内容完整。 | 直接关联 PR #219986 已修复，体现社区对 iOS 信息完整性的关注。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/219975) |
| #220054 | iOS 聊天未提示不可用的内联插件视图 | CLOSED · P2 | 工具返回仅有浏览器渲染器的内联插件视图时，聊天显示工具活动但未提示视图不可用。 | 影响 iOS 端插件可用性感知，已有关联 PR 跟进。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/220054) |
| #219974 | iOS 聊天中重启与后台任务提示难以跟随 | CLOSED · P3 · Feature | 系统通知置于独立事件标题下，重启信息重复，后台任务结果与标签分离，打断阅读顺序。 | UX 优化方向，社区希望对话流更连贯。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/219974) |
| #220306 | iOS 图片查看器：当前照片难以定位，失败照片无法重试 | CLOSED · P2 | 缩略图行中当前照片仅用细深色轮廓标记，深色/繁忙缩略图下难以辨认；原图加载失败后保留低分辨率预览且无重试入口。 | 影响多媒体交互体验，已有修复 PR 关注。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/220306) |
| #223785 | CLI 技能库列表默认限制 200 条，导致第 201 个 Workshop 技能无法列出 | OPEN · P2 | `openclaw skills list --agent unit --json` 默认发现限制导致 201 个已保存技能中仅列出 200 个，`skills info` 亦报未找到。 | 影响大量技能用户的 CLI 可用性，已有修复 PR #223785。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223785) |
| #215688 | 委托配置审批中可执行命令与凭据被整体脱敏，不可审查 | OPEN · P2 · security-sensitive-changed | 委托配置变更可包含可执行命令与凭据，审批时整个对象被替换为 `<redacted>`，人工审批者无法看到具体命令、参数或密钥引用。 | **安全敏感**，涉及权限审批与凭据可见性，合规与审计场景关键。 | [查看 PR](https://github.com/openclaw/openclaw/pull/215688) |
| #218290 | 选定的内存插件未指导 Agent 保存信息方式 | OPEN · P2 · merge-risk: compatibility | Agent 可能同时看到内存工具与默认工作区指令写入同一事实到文件，偏好模板还将历史发送至每日笔记，影响使用不同存储的内存插件。 | 涉及 Memory Core 与 Agent 协作逻辑，兼容性风险需谨慎评估。 | [查看 PR](https://github.com/openclaw/openclaw/pull/218290) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|---------------|------|
| #223785 | fix(skills): 保留 CLI 库存中所有已保存的 Workshop 技能 | OPEN · P2 | 提升默认发现限制，修复 `skills list` 与 `skills info` 对第 201 个技能的遗漏问题。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223785) |
| #220083 | feat(ios): 从聊天中检查云工作区冲突 | OPEN · P2 | 优化 iOS 聊天中云运行工作区冲突的文件链接显示，增加目录路径，便于区分保留本地版本的文件。 | [查看 PR](https://github.com/openclaw/openclaw/pull/220083) |
| #223862 | fix: 显示运行 Gateway 实际加载的插件版本 | OPEN · P2 | 运算符可在界面上看到 Gateway 实际加载的插件版本，解决版本不一致导致的排查困难。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223862) |
| #219986 | fix(ios): 指示导入聊天输出提前结束 | CLOSED · P2 | 为 Catalog 标记为截断的输出添加“输出已截断”标签，避免用户误读不完整回答。 | [查看 PR](https://github.com/openclaw/openclaw/pull/219986) |
| #223872 | improve(ci): 批量原生 SDK 源码解析与发布 | CLOSED · P3 | 将插件 SDK 导出守卫的同步原生请求改为批处理，每批解析并发布两个源文件，降低往返开销。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223872) |
| #223857 | fix: 加速长会话中的普通回复 | OPEN · P2 | 避免在长会话中对每条助手回答进行不必要的主线程 CPU 归一化，降低分配压力。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223857) |
| #223339 | 通过 Gateway 生成代理启动嵌入式 ACP 代理 | OPEN · P2 | 将嵌入式 ACP 代理启动路由至 Gateway 现有生成代理，避免从大进程 fork 阻塞 Gateway 主线程（单次启动耗时从 43–54 ms 降低）。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223339) |
| #223874 | fix: 保持技能库与隔离 Cron 不等待大型技能文件 | OPEN · P2 | 跳过对可选沙箱变更检查的全字节读取，避免大型 JSONL 技能文件阻塞技能列表与 Cron 运行器。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223874) |
| #223864 | fix: 在模型设置中显示缺少读取访问权限提示，而非永久加载 | OPEN · P2 | 在 `viewProps` 中推导缺失访问状态，替代合成加载状态，修复 Models 设置页假死问题。 | [查看 PR](https://github.com/openclaw/openclaw/pull/223864) |
| #223863 | fix: 允许桌面滚动在无坐标时运行 | OPEN · P2 | 修复 cua-computer 桌面提供程序在滚动请求缺少坐标

:::
