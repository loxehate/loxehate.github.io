---
title: "AI CLI 工具社区动态日报"
published: 2026-12-21
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-21

> 生成时间: 2026-12-21 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-21)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单次代码生成”向“多代理项目级编排”的架构演进期，跨机协作、会话状态同步与模型路由透明度成为共性瓶颈。各工具在稳定性与创新之间呈现分化：OpenCode、Hermes 等处于高频迭代阶段（日均 50+ PR），而 Claude Code、Gemini CLI 则更多集中在 P1/P2 级 Bug 修复与构建稳定性。安全过滤误报、计费透明度、跨平台桌面端恢复机制是行业共性痛点，亟待厂商通过更细粒度的策略开关与状态可观测性来重建开发者信任。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues (24h) | PR (24h) | Release (24h) | 主要版本状态 |
|------|------|-------------|---------|-------------|-------------|
| **OpenCode** | anomalyco/opencode | 11 个更新 | 50 个 | v2.6.6 (GUI 插件实验性支持) | 快速迭代期 |
| **Hermes** | NousResearch/hermes-agent | 20 个新增/更新 | 50 个 | v1.0.8 稳定版 + 2 个 Canary 构建 | 稳定版补丁期 |
| **OpenAI Codex** | openai/codex | 10+ 个热点 | 25 个 | rust-v0.180.0-alpha.12 (Alpha) | Alpha 持续演进期 |
| **Claude Code** | anthropics/claude-code | 10+ 个热点 | 1 个 | 无 | 稳定期/维护修复 |
| **Gemini CLI** | google-gemini/gemini-cli | 10+ 个热点 | 10+ 个 | 无 | 构建与稳定性修复期 |
| **OpenClaw** | openclaw/openclaw | 10+ 个热点 | 10+ 个 | 无 | 安全与权限模型深化期 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |

> 注：Issues/PR 数量为文中明确披露或热点列表数量，部分仓库仅披露“精选”条目，实际总量可能略高。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **跨机协作与会话迁移** | Claude Code、OpenAI Codex | 跨机多代理 A2A 协议 (#28300)、CLI-to-CLI 会话状态同步与无缝 handoff (#31992)、跨平台远程线程加载 (#40558) |
| **模型路由与 Token 成本透明度** | Claude Code、OpenAI Codex | 子代理模型被忽略回退至父模型 (#100082)、异常高 Token 消耗 (#117436)、每周额度异常耗尽 (#67784)、实时 Token 计数缺失 (#100090) |
| **桌面端与远程连接稳定性** | Claude Code、OpenAI Codex、Hermes | Windows 远程控制重启后不恢复 (#100114)、macOS/iOS 远程线程无法加载 (#40558)、Windows 安装权限失败 (#69271)、桌面端认证与会话标签重复 (#173782、#173839) |
| **安全过滤误报与破坏性操作防护** | Claude Code、Gemini CLI、OpenClaw | 合法研发场景 (ADB/SSH/无人机遥测) 被误判 (#101416)、模型执行 `git reset --force` 等破坏性命令缺乏劝阻 (#22672)、OAuth 签到状态异常中断回调 (#229090) |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|-------------|
| **Claude Code** | 安全策略、计费模型、桌面端远程控制 | 企业级开发者、Anthropic 生态用户 | 基于 Claude 模型的原生 CLI，强调安全边界与付费额度管理，桌面端集成度高 |
| **OpenAI Codex** | CLI 交互控制、跨平台同步、代理治理 | OpenAI Plus/企业订阅用户、跨端开发者 | Rust 侧 CLI + TUI/App Server 架构，侧重交互超时管理与多代理项目级监督 |
| **Gemini CLI** | 子代理可靠性、浏览器代理、AST 感知代码理解 | Google 生态开发者、复杂代码库导航用户 | 子代理编排与可观测性为核心，探索 AST 感知文件读取与代码映射，Wayland 兼容性为短板 |
| **OpenCode** | GUI 插件生态、多模态输入、远程执行安全 | 插件化 IDE 爱好者、远程服务器开发者 | 实验性 GUI 插件 (Web/远程服务器)、图片撤销恢复、远程 worker 输出文件大小限制，定位可扩展 IDE 平台 |
| **Hermes** | 桌面端 UX、语音交互 (TTS/STT)、网关认证 | 桌面端重度用户、多模态语音交互场景 | v1.0.8 稳定版滚合 416 个 PR，覆盖 CLI/桌面/Microsoft Store/Docker/Cloud，侧重桌面端会话管理与语音模式 |
| **OpenClaw** | 分布式权限模型、OAuth 身份、多模态文件隔离 | 安全合规导向的企业、远程设备 Worker 部署 | `delegateToolsTo` 远程工具委派、MCP OAuth 签到、Discord 凭证安全提交，强调安全边界与审批流程 |
| **DeepSeek Reasonix / Harness** | — | — | 过去 24 小时无社区活动，处于停滞或低优先级维护状态 |

## 5. 社区热度与成熟度

- **高热度、快速迭代**：OpenCode (50 PR/天)、Hermes (50 PR/天)、OpenAI Codex (25 PR/天)。这三个工具的社区反馈循环短，版本发布频繁，适合追求前沿功能的早期采用者。
- **中热度、稳定修复**：Claude Code、Gemini CLI、OpenClaw。Issue 讨论活跃但 PR 更新较少，集中在 P1/P2 级 Bug 和构建稳定性，适合生产环境试点但需关注回归风险。
- **低热度/无活动**：DeepSeek Reasonix、Deepseek Harness。24 小时内无 Issues、PR 或 Release，社区活跃度极低，不建议作为核心依赖选型。

## 6. 值得关注的趋势信号

1. **从“聊天客户端”向“可编排 IDE 平台”演进**  
   OpenCode 的 GUI 插件、Hermes 的桌面 Shell 重新设计、Claude Code 的跨机多代理协议，均表明 AI CLI 正在突破终端对话框，向可扩展的开发环境演进。开发者应评估工具的插件机制与会话状态可迁移性，避免锁定在单一交互模式。

2. **安全过滤与开发者生产力的矛盾加剧**  
   Claude Code、Gemini CLI、OpenClaw 均出现合法研发场景被安全过滤误报的问题。建议技术决策者在选型时重点考察厂商是否提供误报申诉、白名单或策略细粒度开关，以降低生产中断风险。

3. **计费透明度成为信任核心**  
   Claude Code (Projects Beta 绕过促销积分)、OpenAI Codex (每周额度异常耗尽) 的计费争议频发。Token 消耗可见性与模型路由可控性将成为企业采购 AI CLI 工具的关键评估指标。

4. **跨平台桌面端仍是体验短板**  
   Windows 渲染器崩溃 (OpenCode)、macOS/iOS 远程线程加载失败 (Codex)、Windows 远程控制不恢复 (Claude Code) 等问题集中爆发，说明桌面端客户端的稳定性远未达到生产就绪标准，远程开发场景下需做好降级方案。

5. **子代理可靠性是下一代竞争壁垒**  
   Claude Code 子代理模型路由缺陷、Gemini CLI 子代理状态误报成功，均指向多代理编排的可观测性与容错能力不足。未来能够提供可靠子代理状态追踪、自动恢复与轨迹审计的工具，将在企业级场景中更具优势。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-21）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简介 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #525 Add pyxel skill for retro game development | 为复古游戏开发添加 Pyxel 技能，涵盖 2D 游戏、Pyxel Cube、像素艺术、动画精灵、Tilemap、声音与输入时序 | 游戏开发领域社区需求持续，近期（12-13）仍有更新，显示维护活跃 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 2 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增两个技能：Notion 规格转实现（将产品/技术规格拆解为可执行的 Notion 任务）与定量简历审计师 | 企业文档自动化与人力资源辅助方向受关注，更新至 10-15 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 3 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 适配 mcp>=2.0.0，处理 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 生态版本兼容性是当前核心技术痛点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 4 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 skill-creator 触发评估：隔离 per-worker 探测、修复 Windows 管道 select() 失败、处理运行时失败误报 | 技能创建工具链的跨平台稳定性与评估准确性 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 5 | #1980 webapp-testing: avoid shell=True in with_server.py | Web 应用测试技能移除 `subprocess.Popen(shell=True)`，消除命令注入风险（CWE-78） | 安全加固成为文档/测试类 Skills 的共同关注点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 6 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增 Web3 智能合约审计技能，对 Solidity/Rust 合约做静态分析并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计是新兴垂直领域 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 7 | #1792 fix(docx): report LibreOffice timeout as an error and verify the output | DOCX 技能修复：LibreOffice 超时时返回错误而非成功，并验证输出中不再包含修订痕迹 | 文档处理类 Skills 的可靠性与错误处理 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1792) |
| 8 | #1703 Add md2video-audio skill | 新增 Markdown 转视频有声技能，基于 Marp 生成幻灯片并合成真人语音 MP4 | 内容多模态生成（文档→视频）的自动化需求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1703) |

> 注：上述 PR 均为 OPEN 状态，尚未合并入主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **工作流自动化与企业协作**
   - 组织内技能共享机制（如 Claude.ai 组织级技能库、直接分享链接，而非手动传 .skill 文件）[#228](https://github.com/anthropics/skills/issues/228)
   - 产品规格到执行任务的自动拆解（Notion 规格转实现）[#1245](https://github.com/anthropics/skills/pull/1245)

2. **代码审查与安全审计**
   - 智能合约静态分析与链上审计证明（Solidity/Rust + TON）[#1771](https://github.com/anthropics/skills/pull/1771)
   - AI Agent 治理模式：策略执行、威胁检测、信任评分、审计追踪 [#412](https://github.com/anthropics/skills/issues/412)

3. **测试生成与评估工具链**
   - Skill 触发评估（run_eval.py）的准确性：并行 worker UUID 交叉匹配导致误报、触发率为 0 的 bug [#1352](https://github.com/anthropics/skills/issues/1352)、[#556](https://github.com/anthropics/skills/issues/556)
   - skill-creator 工具链本身的最佳实践更新与跨平台稳定性 [#202](https://github.com/anthropics/skills/issues/202)、[#1298](https://github.com/anthropics/skills/pull/1298)

4. **文档处理与多模态生成**
   - DOCX/PPTX/PDF 的可靠性修复（超时处理、填充字段保留、缩略图参数校验）[#1792](https://github.com/anthropics/skills/pull/1792)、[#2212](https://github.com/anthropics/skills/pull/2212)、[#1975](https://github.com/anthropics/skills/pull/1975)
   - Markdown 转视频/有声内容等多模态输出 [#1703](https://github.com/anthropics/skills/pull/1703)

5. **安全与信任边界**
   - 社区技能冒用 `anthropic/` 命名空间导致的信任边界漏洞，用户可能误将社区技能当作官方技能授予高权限 [#492](https://github.com/anthropics/skills/issues/492)

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新最近，且功能完整，大概率近期落地：

- **#525 pyxel skill**（复古游戏开发）：创建于 3 月，但 12 月 13 日仍有更新，说明作者持续维护，社区对游戏开发 Skill 需求明确，合并优先级高。[查看 PR](https://github.com/anthropics/skills/pull/525)
- **#1245 notion-spec-to-implementation & quantitative-resume-auditor**：覆盖企业知识管理与 HR 两个高频场景，10 月仍有活跃讨论，技术路线清晰。[查看 PR](https://github.com/anthropics/skills/pull/1245)
- **#1742 mcp-builder 修复**：MCP 协议 v2 兼容性是当前技术栈的刚需，修复范围集中，风险低，易于审核合并。[查看 PR](https://github.com/anthropics/skills/pull/1742)
- **#1980 webapp-testing 安全修复**：消除 `shell=True` 命令注入风险，属于安全加固类修复，审核阻力小。[查看 PR](https://github.com/anthropics/skills/pull/1980)
- **#1771 proofcore-contract-auditor**：Web3 审计是差异化垂直领域，若社区对区块链安全关注度上升，该 Skill 有望快速落地。[查看 PR](https://github.com/anthropics/skills/pull/1771)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在文档自动化、代码/合约审计与多模态内容生成等垂直场景中快速扩充官方 Skill 库，同时通过修复 skill-creator 评估工具链与 MCP 兼容性问题，提升社区贡献的稳定性与安全性。**

---

# Claude Code 社区动态日报 (2026-12-21)

## 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，但社区活跃度依然较高。核心关注点集中在 **Chrome 浏览器中 Amazon.com 被安全限制的回归 Bug**（#114233，269 条评论、371 个赞）、跨机多代理协作与会话状态同步等架构性功能请求，以及 Windows/Linux 桌面端远程控制、MCP 服务器重连和子代理模型路由等稳定性问题。

---

## 版本发布

过去 24 小时内无新版本发布。

---

## 社区热点 Issues

以下 10 个 Issue 是过去 24 小时内更新最活跃或影响最广的议题：

| # | 标题 | 状态 | 评论/👍 | 关注理由 | 链接 |
|---|------|------|---------|----------|------|
| #114233 | [BUG] Claude in Chrome blocks all of amazon.com with "not allowed due to safety restrictions" since 2026-12-05 | OPEN | 269 / 371 | **最高优先级 Bug**。自 12 月 5 日起，macOS 端 Chrome 中 Claude 完全无法访问 amazon.com（含广告、KDP 报告、商品页面），属于明显回归问题，社区反应强烈，亟待官方修复或回滚安全策略。 | https://github.com/anthropics/claude-code/issues/114233 |
| #28300 | [FEATURE] Multi-agent collaboration across machines (Agent-to-Agent protocol) | OPEN | 63 / 0 | 架构方向性需求。提出跨机多代理协作（Agent-to-Agent 协议），是构建分布式 AI 开发工作流的重要基础，社区对多代理编排持续关注。 | https://github.com/anthropics/claude-code/issues/28300 |
| #31992 | [FEATURE] Cross-machine session resume — sync session state for CLI-to-CLI handoff | OPEN | 24 / 26 | 开发者体验痛点。期望 CLI 会话状态可跨机同步，支持无缝 handoff，适合多终端/多环境开发场景，讨论持续更新至今日。 | https://github.com/anthropics/claude-code/issues/31992 |
| #100114 | [BUG] Windows desktop: Remote Control not restored after app relaunch | OPEN | 27 / 18 | Windows 桌面端稳定性问题。应用重启（静默更新/重启）后远程控制未恢复，移动端会话归档，影响跨设备开发流程。 | https://github.com/anthropics/claude-code/issues/100114 |
| #113496 | [BUG] Claude Code Projects Beta bypasses promotional credits and consumes paid Usage credits | OPEN | 3 / 0 | 计费争议。Projects Beta 绕过促销积分直接扣除付费额度，且支持升级不可用，涉及用户付费权益，需官方澄清计费逻辑。 | https://github.com/anthropics/claude-code/issues/113496 |
| #100082 | [CLOSED] Custom subagent frontmatter model ignored — subagents ran on parent Opus model | CLOSED | 3 / 0 | 模型路由缺陷。子代理配置的 haiku/sonnet 被忽略，全部回退到父会话的 Opus 5.5，导致额度消耗异常，反映模型调度逻辑存在漏洞。 | https://github.com/anthropics/claude-code/issues/100082 |
| #100090 | [CLOSED] Desktop Code tab: bring back the live token count | CLOSED | 3 / 3 | UI 退化。桌面端 Code 标签页的实时 Token 计数被仅剩的计时器替代，开发者失去对 Token 消耗的直观监控，社区呼声较高。 | https://github.com/anthropics/claude-code/issues/100090 |
| #101416 / #101410 / #101409 / #101406 / #101405 | [Bug][cyber] 多条合法研发场景被安全过滤误报（ADB、无人机遥测、SSH 等） | CLOSED | 5 / 0 | 安全误报集群。同一用户提交的多条 Issue 指出 Opus 5.5 对合法设备调试、遥测分析等场景误判为安全风险，并静默回退至 Opus 4.8，导致会话中断，反映安全过滤策略过于严苛。 | https://github.com/anthropics/claude-code/issues/101416 |
| #86153 | [MODEL] using heredoc consistently incorrectly | OPEN | 13 / 3 | 模型能力问题。Claude 在处理 heredoc 语法时持续出错，影响 Shell 脚本和配置文件的编写体验。 | https://github.com/anthropics/claude-code/issues/86153 |
| #117436 | [BUG] Abnormal high token consumption since today | OPEN | 2 / 0 | 成本异常。Windows + VS Code 平台上 Token 消耗异常飙升，与 #100082 类似，可能与模型路由或重复调用有关，需关注计费透明度。 | https://github.com/anthropics/claude-code/issues/117436 |

---

## 重要 PR 进展

过去 24 小时内仅有 1 个 PR 更新：

| # | 标题 | 状态 | 作者 | 变更说明 | 链接 |
|---|------|------|------|----------|------|
| #95698 | fix(plugins): run ralph-wiggum and output-style .sh hooks through bash with a quoted path | OPEN | @claude[bot] | 修复三个内置插件（ralph-wiggum、output-style 等）的 hook 脚本路径未加引号的问题，通过 `bash` 显式执行并加引号，避免路径含空格或特殊字符时执行失败。关联 #95673 和 #78490。 | https://github.com/anthropics/claude-code/pull/95698 |

> 注：仓库过去 24 小时内仅记录到上述 1 条 PR 更新，未出现其他合并或新提交的重要拉取请求。

---

## 功能需求趋势

从 Issues 中可提炼出社区当前最关注的四个功能方向：

1. **跨机协作与会话迁移**  
   #28300（跨机多代理 A2A 协议）和 #31992（CLI-to-CLI 会话状态同步）表明，开发者希望突破单机单会话限制，构建分布式、可迁移的 AI 开发环境。

2. **桌面端与远程控制稳定性**  
   #100114（Windows 远程控制重启后不恢复）、#102806（MCP 服务器失败不重试）集中反映桌面客户端在会话恢复、本地工具链连接方面的脆弱性。

3. **模型路由与 Token 成本控制**  
   #100082（子代理模型被忽略）、#117436（异常高 Token 消耗）、#100090（实时 Token 计数消失）显示开发者对模型自动路由逻辑和成本可见性有强烈需求，希望获得更精细的模型选择权和消耗监控。

4. **IDE/编辑器集成与本地化**  
   #113319（会话名称在 Tab/通知中显示）、#115115（阿拉伯语界面）反映用户希望 Claude Code 更好地融入主流 IDE 工作流，并支持更多语言环境。

---

## 开发者关注点

1. **安全过滤误报导致合法工作中断**  
   多条 [Bug][cyber] Issue（如 #101416 系列）显示，Opus 5.5 对 ADB 调试、无人机遥测分析、SSH 服务器检查等合法研发场景误判为安全风险，并静默降级模型，严重影响生产力。开发者呼吁优化安全过滤规则或提供误报申诉/白名单机制。

2. **付费额度与计费透明度**  
   #113496 指出 Projects Beta 绕过促销积分直接扣费，且无法通过支持渠道升级；#117436 反映 Token 消耗异常。计费逻辑不透明已成为用户信任危机点。

3. **桌面客户端会话与工具链恢复机制缺失**  
   Windows/macOS 桌面端在应用更新、重启后无法恢复远程控制会话、MCP 服务器连接，导致开发流程中断，需要更 robust 的重连与状态恢复机制。

4. **模型能力回归与语法支持**  
   #86153（heredoc 处理错误）和 #114233（Amazon 访问被拦截）均属于功能回归，提示近期模型或安全策略更新可能引入了不稳定因素，社区期望更快的回滚或热修复。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-21  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

过去24小时，OpenAI Codex 社区围绕 **CLI 配置控制、跨平台连接稳定性及使用额度管理** 展开了密集讨论。最高热度的 Issue #28969 获得 230 个赞与 101 条评论，反映开发者对“60 秒自动解决问题”机制的强烈不满。与此同时，Rust 侧发布了 `0.180.0-alpha.12` 版本，TUI 与 App Server 层也有多项细节修复合入。

---

## 2. 版本发布

| 版本 | 类型 | 说明 |
|------|------|------|
| `rust-v0.180.0-alpha.12` | Alpha | Codex CLI Rust 侧新版本发布，具体变更日志未在 Release 中详细列出，建议关注后续完整 Changelog。 |

> 📎 [Release 链接](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.12)

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数）及代表性筛选：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #28969 | 增加设置以禁用问题的 60 秒自动解决 | 用户希望在 Default 模式下关闭 `request_user_input` 的 60 秒超时自动解决机制，支持无限等待用户输入。 | **最高热度**：101 条评论，230 个赞，社区普遍认为当前超时机制干扰长时交互。 | [查看](https://github.com/openai/codex/issues/28969) |
| #68860 | GPT-6.3 Astra 列出但原生云子代理启动被拒绝 | ChatGPT Dots 可选择 `gpt-6.3-astra` 作为原生子代理模型，但启动时报错“不支持”。 | 新模型发布与平台权限不匹配，52 条评论，29 个赞。 | [查看](https://github.com/openai/codex/issues/68860) |
| #65305 | RFC：将仓库级治理设为一级代理原语（超越 AGENTS.md） | 提议将 AGENTS.md 约定升级为架构层面的代理生命周期治理机制。 | 架构方向讨论，33 条评论，体现社区对代理治理的长期思考。 | [查看](https://github.com/openai/codex/issues/65305) |
| #67784 | 每周 Codex 额度在数小时内耗尽（而非 5–6 天） | Plus 订阅用户反馈 2026 年 12 月中旬起每周额度异常快速耗尽。 | 计费/额度敏感话题，29 条评论，7 个赞。 | [查看](https://github.com/openai/codex/issues/67784) |
| #40558 | macOS 远程 iOS：桌面端创建的活跃线程因活跃写入冲突无法加载 | 桌面端创建的线程在 iOS 远程控制中列出但无法打开。 | 跨平台同步问题，24 条评论，11 个赞。 | [查看](https://github.com/openai/codex/issues/40558) |
| #68518 | Skydive：macOS 上每项任务均失败，报“Couldn't connect to Skydive” | macOS 27.0.1 Apple Silicon 上 Skydive 连接超时（TimeoutError Code 23）。 | 连接性/可用性问题，23 条评论。 | [查看](https://github.com/openai/codex/issues/68518) |
| #52564 | 功能请求：持续的 ChatGPT 风格 Codex 线程主管 | 提出独立于执行者的项目级监督对话，负责证据驱动的监督而非直接执行。 | 代理协作架构方向，15 条评论，3 个赞。 | [查看](https://github.com/openai/codex/issues/52564) |
| #37472 | 允许 Default 模式下 `request_user_input` 无限期等待 | 在 Default 模式下显式启用 `request_user_input` 后，仍希望取消自动超时。 | CLI 交互控制需求，12 条评论，25 个赞。 | [查看](https://github.com/openai/codex/issues/37472) |
| #67470 | 自动压缩反复往返 ~85 MB 内联 base64 输入音频，导致多 GB 网络使用和 4.2 GB JSONL 膨胀 | 长对话中音频上下文被反复压缩传输，造成严重性能与存储开销。 | 性能/上下文管理痛点，11 条评论，3 个赞。 | [查看](https://github.com/openai/codex/issues/67470) |
| #69271 | Windows 桌面应用安装失败：AppContainer 访问被拒 | Microsoft Store 和离线 MSIX 版本均无法安装，报 0x80073CF6 / 0x80070005。 | Windows 安装/权限问题，11 条评论。 | [查看](https://github.com/openai/codex/issues/69271) |

---

## 4. 重要 PR 进展（精选 10 条）

过去24小时共 25 个 PR 更新，绝大多数为 `copyberry[bot]` 自动合并的修复与重构，以下选取功能性更明确的 10 条：

| # | 标题 | 功能/修复说明 | 状态 | 链接 |
|---|------|---------------|------|------|
| #69699 | 扩展 macOS 构件上传前的 DNS 重试 | 解决 macOS 缓存负 DNS 答案长达 75 秒导致上传失败的问题。 | CLOSED | [查看](https://github.com/openai/codex/pull/69699) |
| #69695 | 在 `RequestCountry` 中接受 Cloudflare 的 Tor 标记 `T1` | 修复国家代码解析对 `T1` 的拒绝，增加回归测试。 | CLOSED | [查看](https://github.com/openai/codex/pull/69695) |
| #69689 | 为 x86-64 musl Cargo 发布使用 XL 运行器并检查 CPU 兼容性 | 确保发布包在无 AVX/BMI2 的旧 CPU 上可运行。 | CLOSED | [查看](https://github.com/openai/codex/pull/69689) |
| #69688 | 在 TUI 作曲器中复用终端启动宽度测量 | 避免 Windows 上探测字符宽度时创建控制台缓冲区导致的显示残留。 | CLOSED | [查看](https://github.com/openai/codex/pull/69688) |
| #69687 | 在非模态转录选择期间保持草稿光标可见 | 修复鼠标或 `Ctrl+Space` 选择转录文本时隐藏作曲器光标的问题。 | CLOSED | [查看](https://github.com/openai/codex/pull/69687) |
| #69685 | 在 Command Center 中无需活跃搜索即可恢复未归档会话 | 修复会话在服务器报告未归档后仍保持隐藏的问题。 | CLOSED | [查看](https://github.com/openai/codex/pull/69685) |
| #69672 | 对 TUI HTTP 请求强制执行 App Server 网络限制 | 将 TUI 自身 HTTP 流量（如分析报告）纳入网络权限管控。 | CLOSED | [查看](https://github.com/openai/codex/pull/69672) |
| #69673 | 使用本地 App Server 账户进行 TUI 分析 | 分析报告请求遵循 App Server 当前账户与凭据，远程连接时禁用“查看分析”。 | CLOSED | [查看](https://github.com/openai/codex/pull/69673) |
| #69577 | 在回滚中搜索渲染的助手 Markdown | 支持在 `ItemCompleted` 事件中搜索助手消息里的 URL，原始文本标记 `content_format` 以避免重复。 | CLOSED | [查看](https://github.com/openai/codex/pull/69577) |
| #69530 | 允许模型在回合中按键获取延迟上下文 | 新增 `additional_context_getter` 选项，模型可按需获取单个上下文键而非一次性接收全部内容。 | CLOSED | [查看](https://github.com/openai/codex/pull/69530) |

---

## 5. 功能需求趋势

从 Issues 中提炼出社区当前最关注的四个功能方向：

1. **交互控制与超时管理**  
   多个 Issue（#28969、#37472、#43759）集中要求在 Default 模式下获得更细粒度的 `request_user_input` 控制，包括禁用自动超时、恢复阻塞式等待，反映开发者希望 Codex 在长时任务中更少“自作主张”。

2. **跨平台与远程连接稳定性**  
   macOS/iOS 远程线程加载（#40558）、Skydive 连接失败（#68518、#69354）、Windows 安装权限（#69271）等问题频繁出现，说明跨端同步与本地服务连接仍是体验瓶颈。

3. **代理治理与多代理协作**  
   仓库级治理 RFC（#65305）、持续主管对话（#52564）、子代理模型支持（#68860）表明社区正在从“单次代码生成”向“多代理项目级编排”演进。

4. **使用额度与计费透明度**  
   每周额度异常耗尽（#67784）、Plus 订阅者共享限制不满（#69347、#69357）显示计费模式变更后，用户对额度分配与透明度的敏感度显著提升。

---

## 6. 开发者关注点（痛点与高频需求）

### 痛点
- **自动化行为过度**：60 秒自动解决问题、自动压缩上下文、自动恢复会话等“自动化”机制在特定场景下造成干扰，开发者希望有更多显式开关。
- **跨平台体验不一致**：Windows 安装权限、macOS 终端兼容、Linux Wayland

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-21)

## 今日速览

今日 Gemini CLI 社区围绕 **子代理（Subagent）可靠性** 与 **浏览器代理稳定性** 展开密集讨论，多个 P1/P2 级别 Bug 持续更新，核心关注点在于代理状态误报、环境适配（Wayland）及破坏性操作防护。与此同时，维护者通过多个 PR 持续改进构建流程、MCP 安全边界及 CLI 交互细节，版本 0.74.1 相关的构建缺陷修复尤为突出。

---

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues

以下选取评论活跃度高、优先级紧迫或对核心体验影响大的 10 个 Issue：

| # | 标题 | 优先级/类型 | 评论 | 关注理由 |
|---|------|------------|------|---------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 / Bug | 14 | 子代理在达到最大轮次限制后仍错误上报 `status: "success"`，掩盖任务中断，直接影响代理可靠性与任务可追溯性。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 / Enhancement | 9 | 提出利用模型原生 Bash 能力，通过零依赖 OS 沙箱与执行后意图路由提升安全性与 UX，属架构方向重大增强。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / Feature | 8 | 浏览器代理在持久会话模式下遇到锁定/孤儿进程时采用“快速失败”策略，社区期望自动接管与锁恢复机制。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 探索 AST 感知的文件读取、搜索与代码映射，旨在减少上下文膨胀并提升代码导航精度。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 用户反馈模型不会主动调用自定义技能与子代理，仅在显式指令下才触发，影响自动化编排体验。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 5 | 浏览器子代理在 Wayland 显示服务器下失败，涉及 Linux 桌面环境兼容性，属 P1 级客户问题。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型在工作区随机位置生成大量临时脚本，增加清理与提交开销，社区呼吁限制写入位置。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / Customer-issue | 4 | 模型可能执行 `git reset --force` 等破坏性命令，社区要求增加安全防护与行为劝阻机制。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过阈值时触发 400 错误，涉及工具作用域限制与上下文管理，影响大型项目使用。 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | get-shit-done output hook causes crash | P1 / Bug | 3 | 输出钩子在打印用户摘要时导致 CLI 崩溃，属严重稳定性问题，待维护方补充信息复现。 |

---

## 重要 PR 进展

以下选取 10 个具有代表性的 PR（含近期新提交与长期待处理的重要改进）：

| # | 标题 | 状态 | 核心内容 |
|---|------|------|---------|
| [#30979](https://github.com/google-gemini/gemini-cli/pull/30979) | fix(release): regenerate commit info before build:packages | OPEN | 修复发布流程中提交信息未重新生成的问题，避免已发布包携带错误的 `GIT_COMMIT_INFO`。 |
| [#30978](https://github.com/google-gemini/gemini-cli/pull/30978) | fix(build): clear bundle/ before esbuild | OPEN | 清理 esbuild 构建缓存，解决 0.74.1 版本携带 54 个不可达 JS Chunk（70.4 MB）及夜间构建发布失败的问题。 |
| [#30977](https://github.com/google-gemini/gemini-cli/pull/30977) | feat(core): discover OAuth2 endpoints from oauth2MetadataUrl (RFC 8414) | OPEN | 当远程代理卡片仅设置 `oauth2MetadataUrl` 时，自动获取 RFC 8414 元数据以完成登录流程。 |
| [#30969](https://github.com/google-gemini/gemini-cli/pull/30969) | fix(core): match generated args patterns to stableStringify output | CLOSED | 修复工具审批参数模式生成与 `stableStringify` 输出不匹配的问题，避免“始终允许”特定文件读取失效。 |
| [#30971](https://github.com/google-gemini/gemini-cli/pull/30971) | fix(sdk): resolve agent filesystem paths against the session working directory | CLOSED | 修复 `SdkAgentFilesystem` 相对路径解析不一致问题，确保策略检查与实际文件操作基于同一工作目录。 |
| [#30952](https://github.com/google-gemini/gemini-cli/pull/30952) | fix(cli): keep full value of mcp add -e entries | OPEN | 修复 `gemini mcp add -e` 解析环境变量时被 `=` 截断的问题，修复 base64 Token、连接串及空值丢失。 |
| [#30970](https://github.com/google-gemini/gemini-cli/pull/30970) | fix(cli): accept JSONC in terminal setup keybindings | OPEN | 终端设置键绑定支持 JSONC 格式（行内注释、尾随逗号），并保留原始格式重写文件。 |
| [#30751](https://github.com/google-gemini/gemini-cli/pull/30751) | fix(cli): sanitize terminal control sequences in window title and confirmation queue | OPEN | 清理窗口标题与确认队列中的终端控制序列，防止注入或显示异常。 |
| [#30967](https://github.com/google-gemini/gemini-cli/pull/30967) | feat(core): make shell command substitution configurable | OPEN | 新增 `security.allowCommandSubstitution` 设置，默认关闭，允许用户在策略允许范围内启用 `$()`/反引号替换。 |
| [#30956](https://github.com/google-gemini/gemini-cli/pull/30956) | fix(core): wrap MCP resource_link blocks in untrusted_context | OPEN | 将 MCP 服务器返回的 `resource_link` 内容块包裹在非受信任上下文中，与文本/资源块保持一致的安全边界。 |

---

## 功能需求趋势

从近期 Issue 与 PR 中可提炼出以下社区关注方向：

1. **子代理（Subagent）编排与可观测性**  
   多个 Issue 围绕子代理状态报告错误（#22323）、主动调用不足（#21968）、轨迹可见性（#22598）、并行协作（#18287）以及评估策略（#22601）展开，表明社区希望子代理更可靠、更透明、更易于评估。

2. **浏览器代理与跨平台稳定性**  
   浏览器代理的会话锁恢复（#22232）、Wayland 兼容性（#21983）以及交互式提示卡住（#22465）反复被提及，说明 GUI/Web 自动化是当前痛点。

3. **AST 感知的代码理解**  
   多个 Issue（#22745、#22746、#22747）探索 AST 感知的文件读取、搜索与代码映射，旨在减少上下文膨胀并提升代码导航精度，属于长期架构演进方向。

4. **安全边界与破坏性操作防护**  
   社区关注模型执行 `git reset --force` 等破坏性命令（#22672）、临时脚本乱写（#23571）、MCP 资源非受信任包装（#30956）以及命令替换开关（#30967），安全与防护机制成为高频需求。

5. **MCP 与工具生态集成**  
   环境变量解析（#30952）、资源链安全（#30956）、OAuth2 元数据发现（#30977）等 PR 显示 MCP 协议支持正在深化，工具数量超限导致的 400 错误（#24246）也提示工具作用域管理亟待优化。

---

## 开发者关注点

1. **代理状态可信度**：子代理在达到轮次上限或中断时仍上报成功，导致用户无法感知任务失败，亟需修复状态上报逻辑。
2. **构建与发布稳定性**：0.74.1 版本暴露出构建缓存未清理、提交信息错误等问题，影响发布可信度与包体积。
3. **CLI 交互细节**：终端控制序列注入、JSONC 配置支持、会话删除 UUID 误删等交互缺陷频繁出现，开发者期望更健壮的 CLI 体验。
4. **安全防护默认值**：命令替换默认关闭、破坏性 Git 命令缺乏劝阻，社区希望在不牺牲易用性的前提下提升安全默认配置。
5. **长期待处理的架构 Issue**：大量 P2/P

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-21)

## 今日速览

OpenCode 今日发布 v2.6.6 版本，重点引入 Web 与远程服务器上的实验性 GUI 插件支持，并同步推进桌面端与 Web 端的多项性能优化与稳定性修复。社区活跃度较高，24 小时内更新 11 个 Issue 和 50 个 PR，其中 Windows 渲染器崩溃、Unix PTY 响应阻塞、图片撤销恢复等问题引发开发者广泛关注。

## 版本发布

**v2.6.6**  
- **GUI plugins on Web and remote servers**：实验性 GUI 插件现已支持在 OpenCode Web 与 Desktop 远程服务器中运行，插件按服务器隔离，主机服务器的插件保持加载。  
  相关 PR：[#73679](https://github.com/anomalyco/opencode/pull/73679)、[#73713](https://github.com/anomalyco/opencode/pull/73713)

## 社区热点 Issues

以下 10 个 Issue 为过去 24 小时内更新最活跃或影响范围较广的议题：

| # | 标题 | 状态 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------|----------|--------------|------|
| #74156 | Desktop (Windows): fatal 0xC0000005 in d3d10warp.dll (WARP) with Renderer=Automatic on 2.6.6 (GTX 750 Ti) | OPEN | Windows 11 上 OpenCode Desktop 2.6.6 因 WARP 软件 D3D12 渲染器发生访问违例导致崩溃，涉及旧款显卡（GTX 750 Ti） | 新版本回归性崩溃 bug，直接影响 Windows 用户可用性，需优先修复 | [查看](https://github.com/anomalyco/opencode/issues/74156) |
| #74149 | opencode-pty: on Unix, a finished response waits for its client to close with no time limit | OPEN | Unix 端完成响应后无超时限制地等待客户端关闭，而 Windows 端等待 2 秒 | 跨平台行为不一致，可能导致 Unix 服务端资源泄露或挂起 | [查看](https://github.com/anomalyco/opencode/issues/74149) |
| #74188 | Cap the output file of the remote worker path (spawnToFile) | OPEN | 远程工作路径的 spawnToFile 将命令输出重定向至文件，但无大小限制，易被失控命令撑爆磁盘 | 涉及远程执行安全与资源控制，对生产环境部署有直接影响 | [查看](https://github.com/anomalyco/opencode/issues/74188) |
| #74189 | Desktop: undoing image removal restores only the filename | OPEN | 撤销图片移除后仅恢复文件名为纯文本，缩略图丢失，发送提示词时图片缺失 | 影响多模态输入体验，已有对应修复 PR 跟进 | [查看](https://github.com/anomalyco/opencode/issues/74189) |
| #74182 | desktop: AddCodeBlock renderer skipped for custom fenced language | OPEN | 插件为自定义围栏语言注册 AddCodeBlock 渲染器后，读取者仍看到普通代码而非自定义面板 | 影响插件生态扩展性，开发者无法正常使用自定义代码块渲染 | [查看](https://github.com/anomalyco/opencode/issues/74182) |
| #74183 | XYplorer compatibility | OPEN | 点击“在资源管理器中打开”时，即使第三方文件管理器成功打开文件，OpenCode 仍报错 | 桌面端与第三方工具集成问题，影响 Windows 高级用户工作流 | [查看](https://github.com/anomalyco/opencode/issues/74183) |
| #74172 | [FEATURE]: Allow GUI plugins to register standalone application screens independent of sessions | OPEN | 提议允许 GUI 插件注册独立于会话的独立应用屏幕，而非仅扩展现有会话界面 | 插件架构演进方向，可能拓展 OpenCode 作为可扩展 IDE 的边界 | [查看](https://github.com/anomalyco/opencode/issues/74172) |
| #74150 | Web: Duplicate server entries cause prompts to get stuck on “Waiting to send…” | CLOSED | 同一服务器同时作为内置 Web 连接和手动添加服务器（不同凭据）时，提示词卡在“等待发送…” | Web 端会话管理缺陷，已关闭，提示重复服务器注册需去重 | [查看](https://github.com/anomalyco/opencode/issues/74150) |
| #74159 | web: agent picker does not scroll in iPhone standalone web app | CLOSED | iPhone Safari 独立 Web App 中代理选择器无法滚动，多代理场景下无法选择折叠区域以下的代理 | 移动端 Web 体验问题，已关闭，涉及触摸滚动兼容性 | [查看](https://github.com/anomalyco/opencode/issues/74159) |
| #74196 | UI: Excessive vertical gap between project items in sidebar | OPEN | 侧边栏项目列表条目间垂直间距过大，导致层级感松散 | UI 细节优化需求，反映社区对桌面端视觉一致性的关注 | [查看](https://github.com/anomalyco/opencode/issues/74196) |

## 重要 PR 进展

以下 10 个 PR 代表今日代码仓库的主要变更方向：

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|---------------|------|
| #74192 | fix(desktop): avoid false reveal error with non-Explorer Windows file managers | OPEN | 修复 Windows 上使用第三方默认文件管理器（如 XYplorer）时，“在资源管理器中显示”误报错误的问题，对应 Issue #74183 | [查看](https://github.com/anomalyco/opencode/pull/74192) |
| #74191 | refactor(web): deduplicate WakeGate, build_poll_waker, and arm_deadline into surfaces::split | CLOSED | 删除 2,063 净行代码，将 25 处重复的懒加载唤醒/定时器定义整合为单一规范实现，大幅精简 Web 端代码 | [查看](https://github.com/anomalyco/opencode/pull/74191) |
| #74194 | fix(desktop): restore removed attachments on undo | OPEN | 修复撤销图片移除后仅恢复文件名的问题，现可恢复附件至原始位置并保留关联提及，对应 Issue #74189 | [查看](https://github.com/anomalyco/opencode/pull/74194) |
| #74193 | fix(desktop): invoke AddCodeBlock plugin renderers for custom fenced languages | OPEN | 修复自定义围栏语言的 AddCodeBlock 插件渲染器被跳过的问题，对应 Issue #74182 | [查看](https://github.com/anomalyco/opencode/pull/74193) |
| #74190 | perf(web): ship CommitMono as lossless WOFF2 instead of raw OTF | CLOSED | 将 CommitMono Web 字体改为 WOFF2 容器，网页字体负载减小 905,424 字节（-82.2%） | [查看](https://github.com/anomalyco/opencode/pull/74190) |
| #74186 | chore(desktop): bump rune pin to ec0f3e386 | CLOSED | 升级 rune 工作区 pin，大文档首帧渲染时间缩短 9.2% 至 68.6 ms，内存减少 2.1 MiB | [查看](https://github.com/anomalyco/opencode/pull/74186) |
| #74185 | perf(desktop): skip closed toolbar overlays and cache composer/tick streaming stamps | CLOSED | 针对 Apple Silicon M4 流式传输场景，削减冗余的每帧覆盖层、作曲家和 tick 记账，降低 CPU 占用 | [查看](https://github.com/anomalyco/opencode/pull/74185) |
| #74181 | fix(desktop): remove linked mentions when an attachment is removed | CLOSED | 点击 × 移除附件时同时移除关联提及，避免文件名残留为纯文本发送给模型，对应 Issue #74180 | [查看](https://github.com/anomalyco/opencode/pull/74181) |
| #70116 | fix(core): cap shell output files at 128 MiB | OPEN | 为 shell 输出文件设置 128 MiB 大小上限，防止失控命令撑爆磁盘，对应 Issue #74188 | [查看](https://github.com/anomalyco/opencode/pull/70116) |
| #74168 | fix(desktop): defer browser-pane native surface while render tier is unsettled on CPU | CLOSED | 在 CPU 首次启动下延迟浏览器窗格原生表面，缓解与 Issue #74156 相关的渲染器不稳定问题 | [查看](https://github.com/anomalyco/opencode/pull/74168) |

## 功能需求趋势

从本日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **插件架构与 GUI 扩展性**  
   v2.6.6 新增 Web/远程服务器 GUI 插件支持后，社区随即提出“独立于会话的独立应用屏幕”需求（#74172），以及自定义代码块渲染器生效问题（#74182）。说明开发者正在将 OpenCode 视为可扩展的 IDE 平台，而非单一聊天客户端。

2. **跨平台稳定性（尤其 Windows 桌面端）**  
   Windows 渲染器崩溃（#74156）、第三方文件管理器兼容性（#74183）、隐藏窗口重新显示（#74131）等问题集中出现，桌面端稳定性是当前最高优先级之一。

3. **多模态输入体验**  
   图片移除与撤销恢复（#74189、#74180）连续被反馈，表明用户在日常工作中频繁粘贴图片，对附件生命周期管理的期望较高。

4. **远程执行与资源安全**  
   远程 worker 输出文件无大小限制（#74188）及 Unix PTY 响应无超时（#74149），反映社区对远程/沙箱环境

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-21  
**仓库**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 近期发布了 **v1.0.8 稳定版** 及两个 Canary 构建（2026-12-20），滚合了自 v1.0.7 以来的 416 个 PR，覆盖 CLI、桌面端、Microsoft Store、Docker 和 Hermes Cloud。社区当天新增/更新了 20 个 Issue 和 50 个 PR，核心讨论集中在桌面端会话标签重复、iOS/macOS 认证与通知异常、Windows 安装体验，以及 TTS/语音交互的跨平台兼容性问题。

---

## 2. 版本发布

| 版本 | 发布时间 | 更新摘要 | 链接 |
|------|---------|---------|------|
| **v1.0.8** | 2026-12-19 | 稳定版补丁，滚合自 v1.0.7 以来的 416 个 PR，涉及 CLI、桌面应用、Microsoft Store、Docker 和 Hermes Cloud。完整变更日志将在 v1.1.0 发布。 | [查看 Release](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.8) |
| **canary.20261220T080916Z-v1.0.8** | 2026-12-20 | 基于 v1.0.8 的 Canary 构建，面向桌面端早期测试用户。 | [查看 Release](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261220T080916Z-v1.0.8) |
| **canary.20261220T064359Z-v1.0.7** | 2026-12-20 | 基于 v1.0.7 的 Canary 构建，macOS Apple Silicon 提供 DMG 安装包。 | [查看 Release](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261220T064359Z-v1.0.7) |

---

## 3. 社区热点 Issues（精选 10 条）

以下 Issue 按社区关注度与影响范围筛选，均为 2026-12-20 更新或创建：

1. **[#163051] 桌面重新设计追踪器：自 #152168 以来的错误、UX 问题与回归**  
   作者：@teknium1 · 23 条评论 · 4 👍  
   追踪自重新设计的桌面 Shell 成为默认界面后出现的所有 Bug、UX 问题与回归，每条均已在 `main` 分支验证。这是桌面端质量的核心追踪 Issue，后续修复优先级极高。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/163051

2. **[#159167] Gateway 为 key_cmd 提供者每轮重建缓存的 AIAgent（性能缺陷）**  
   作者：@Carrotzpc · 3 条评论  
   使用 `providers.<name>.key_cmd` 认证时，`GatewayRunner._agent_config_signature` 通过 `str()` 对可调用的令牌源进行指纹计算，导致每轮对话都重建缓存的 Agent，影响网关性能。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/159167

3. **[#173804] macOS 桌面在无法安全续借 Claude Code 登录时错误要求输入 API Key**  
   作者：@Naughty1905 · 1 条评论  
   当仅使用 Claude Code 订阅作为 Anthropic 凭证且 Keychain 项目过大无法安全刷新时，桌面端错误提示“Anthropic rejected your API key”，误导用户手动输入 API Key。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/173804

4. **[#173782] 桌面侧边栏“+”与 startSessionInWorkspace 创建重复空白会话标签**  
   作者：@elimadent · 2 条评论  
   两个侧边栏入口绕过了 `frontUntouchedDraftTab()`，导致重复出现未触及的“Untitled chat”标签，影响会话管理体验。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/173782

5. **[#173839] Windows 桌面 v1.0.8 安装与首次启动问题（install.ps1 闪屏、幽灵窗口、MSIX 空间要求）**  
   作者：@malaiwah · 1 条评论  
   涵盖 install.ps1 `-IncludeDesktop` 闪屏截止停顿、预-22H2 Windows 上的半透明/幽灵窗口，以及下载页未文档化的 3.1 GB / Win11 22H2+ MSIX 要求。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/173839

6. **[#173812] Grok Live 语音模式下 Agent 回复被朗读多次**  
   作者：@Redchains · 1 条评论  
   桌面端 `voice.voice_chat_mode: grok-live` 下，一次需要工具的请求会被朗读多次，额外语音为助手自身的状态与结果行，未包含用户内容。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/173812

7. **[#173816] 桌面实时语音提示边界仅识别英文问题与问候（i18n 缺陷）**  
   作者：@vadimcomanescu · 1 条评论  
   `live-voice-prompt.ts` 中的 `onlyAsks()` 仅使用英文单词列表（OPENERS、WH、ASKS_FOR_WORK 等），导致非英文语音问题无法被正确识别为独立轮次。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/173816

8. **[#173825] Windows SSH 连接失败时重复探测并丢失首次认证诊断**  
   作者：@GregKM · 1 条评论  
   `SshConnection.open()` 在 `mux: false` 下会运行两次相同的 `ssh … exit 0` 探测，第一次的错误分类被丢失，仅第二次决定最终错误，影响远程网关连接排障。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/173825

9. **[#173687] iOS：Send Test 显示私有预览，但普通回复仅显示“新活动”**  
   作者：@Zeus-Deus · 2 条评论  
   从 TestFlight 切换到 App Store 构建后，普通回复通知仅显示“New activity. Open Hermes Agent to view.”，而 Send Test 横幅仍能完整显示，影响 iOS 端消息可见性。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/173687

10. **[#173776] 非项目聊天中 ::preview 指令回退为文件卡而非内联预览**  
    作者：@pxwelder · 1 条评论  
    不属于任何项目的聊天中，`::preview{file="..."}` 始终渲染为文件附件卡片，即使文件位于会话实际运行的文件夹内，丢失内联预览能力。  
    🔗 https://github.com/NousResearch/hermes-agent/issues/173776

---

## 4. 重要 PR 进展（精选 10 条）

1. **[#173421] fix: 保留技能回滚编辑外的历史记录与计数**  
   作者：@teknium1 · P2 · ci-reviewed  
   修复技能批量回滚时仍计入失败编辑的问题；每个提交步骤现在都有独立回滚点，包括对同一文件的连续编辑。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/173421

2. **[#115369] fix(errors): 将 CLIProxy 503 auth_unavailable 视为认证错误而非过载**  
   作者：@auroracapital · P2  
   xAI 凭证池耗尽时的 HTTP 503 错误此前被当作通用过载处理（retryable=True），导致子任务反复重试空凭证池；现改为触发凭证轮换/回退。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/115369

3. **[#173851] fix(skills): 恢复批量编辑到原始文件夹（显示名称变更后）**  
   作者：@teknium1 · P2 · ci-reviewed  
   修复失败技能批量操作在报告完整回滚后仍留在其他目录的编辑，以及源目录从实时树中消失仅备份残留的问题。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/173851

4. **[#170831] fix(dashboard): Windows 上跳过入口点插件的文件系统探测**  
   作者：@WissiW · P3 · os/windows  
   修复 Windows 上 `_merged_plugins_hub()` 直接将 `dir_str` 传入 Path 操作导致的插件状态检测失败。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/170831

5. **[#173748] Bot Chat 在设置更新停滞后仍在桌面打开**  
   作者：@teknium1 · P2 · ci-reviewed · area/sessions  
   网关现在可恢复保存的设置并重新打开同一对话，无需重启，解决设置变更后 Bot Chat 无法打开的问题。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/173748

6. **[#149878] /skills diff 显示技能补丁将应用的完整重写，而非“patch 将失败”**  
   作者：@teknium1 · P2 · ci-reviewed · tool/skills  
   统一预览与写入的全重写解释逻辑，避免审核员看到误导性的“patch would fail”提示。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/149878

7. **[#173854] Add plugin-catalog entry: hermes-retry-guard 0.1.6**  
   作者：@tejasghalsasi · P3  
   新增社区插件 `hermes-retry-guard`，用于拦截之前结果不确定（超时、连接重置、断开）的工具调用的重复重试。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/173854

8. **[#

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-21)

## 今日速览

OpenClaw 社区今日无新版本发布，但活跃度保持在较高水平。安全与权限管理成为今日核心议题，Discord 凭证提交机制、远程设备工具授权（delegateToolsTo）及 MCP OAuth 签到状态异常等问题引发广泛关注。Web UI 侧持续涌现大量细粒度体验修复，覆盖审批历史、设备权限显示、设置页导航等场景。

## 版本发布

过去 24 小时内 OpenClaw 仓库无新版本 Release。

## 社区热点 Issues

以下选取 10 个最具代表性的 Issue，按社区影响力与紧急程度排序：

| # | 标题 | 核心内容 | 为何重要 | 链接 |
|---|------|---------|---------|------|
| #229079 | Support delegated tool grants for remote device workers (delegateToolsTo) | 协调器 Agent 可向受信任的远程设备 Worker 委派工具权限，而无需自身直接持有这些工具 | 涉及分布式部署场景下的安全边界与权限模型，标签包含 `impact:security`，属于架构层面的功能增强 | [查看 Issue](https://github.com/openclaw/openclaw/issues/229079) |
| #131166 | Pending operator approvals can be reclaimed as stalled replies | 等待操作员审批的 Agent 运行可能被误判为停滞并中断，提示“之前的回合未取得进展” | P1 级 Bug，直接影响人机协作流程的稳定性，是 Beta 版本的关键会话状态问题 | [查看 Issue](https://github.com/openclaw/openclaw/issues/131166) |
| #200174 | macOS/Codex: admitted PPTX uploads unavailable to workspace-only finance agent | 受限财务 Agent 无法可靠分析已上传的 PPTX，提取嵌入图片无法提供完整幻灯片视图 | 涉及 macOS/Codex 环境下的多模态文件访问与工作区隔离，标签含 `impact:security` 与 `impact:ux-friction` | [查看 Issue](https://github.com/openclaw/openclaw/issues/200174) |
| #229090 | MCP tool discovery during shared OAuth sign-in clears discoveryState and breaks the callback | 共享 MCP 签到期间，收到 401 响应会使发现状态失效并中断回调流程 | 新建 Issue（12-20 创建），属于 `clawsweeper:intake:bug`，直接影响 OAuth 登录链路的可用性 | [查看 Issue](https://github.com/openclaw/openclaw/issues/229090) |
| #200072 | sessions_send followup reports initial policy denial as revoked and discards endpoint/reason | `sessions_send(mode: "followup")` 拒绝员工发起的延续时，错误信息未标明具体会话或策略检查，且可能在初始检查时抛出 | P2 级 UX 摩擦问题，影响委派子会话的调试与追踪能力 | [查看 Issue](https://github.com/openclaw/openclaw/issues/200072) |
| #200149 | Gate background exec completion wakes — escalate failures to the originating session, skip silent successes | 后台 exec 退出会唤醒源会话，成功时产生浅层摘要，失败需升级至源会话 | 涉及心跳车道（heartbeat lane）的会话唤醒机制，属于核心执行流程优化 | [查看 Issue](https://github.com/openclaw/openclaw/issues/200149) |
| #200194 | Installing Bash completion hides existing login settings | 安装 Bash 补全会创建 `.bash_profile`，导致已有 `.bash_login` 或 `.profile` 不再被加载 | P2 级 UX 问题，已关联 PR 打开，影响开发者本地 Shell 环境配置 | [查看 Issue](https://github.com/openclaw/openclaw/issues/200194) |
| #200188 | Support larger native 1Password registries without weakening approvals | 原生 1Password Agent 注册表目前限制 32 项，大型金库部署无法注册现有凭证字段 | 提议将上限扩展至 128 项，同时保留每项审批/拒绝机制，涉及凭证管理可扩展性 | [查看 Issue](https://github.com/openclaw/openclaw/issues/200188) |
| #200131 | Geolocation cache expiry is postponed when reopening a cached database | 地理位置插件重新打开磁盘缓存后，首次查询会为现有文件赋予新的完整 `refreshDays` 间隔，导致过期数据继续被使用 | P2 级缓存一致性 Bug，影响基于位置的功能准确性 | [查看 Issue](https://github.com/openclaw/openclaw/issues/200131) |
| #200082 | cron scratch silently ignores --expected-revision on reads | `openclaw cron scratch` 读取时静默忽略 `--expected-revision`，即使当前版本不匹配也成功退出 | P3 级但标记 `no-stale`，涉及定时任务数据一致性，可能导致静默失败 | [查看 Issue](https://github.com/openclaw/openclaw/issues/200082) |

**社区反应总结**：大部分热点 Issue 均为 `stale` 状态且点赞数为 0，表明社区讨论更多集中在维护者与机器人（如 `@roboclaw-bot`）的跟进上，而非广泛的社区投票。新建的安全与 OAuth 相关 Issue（如 #229079、#229090）获得较快更新，显示团队对身份与权限领域的响应较为及时。

## 重要 PR 进展

选取 10 个具有代表性的 Pull Request，涵盖安全、Web UI、Agent 会话、CI 发布等方向：

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|-------------|------|
| #221965 | feat(discord): let users submit requested credentials without posting them in chat | OPEN | 让 Discord 用户在不在频道中公开凭证的前提下提交所需凭证。针对无法访问 Control UI 的场景提供安全回退，凭证表单默认关闭。涉及安全边界，需安全审查。 | [查看 PR](https://github.com/openclaw/openclaw/pull/221965) |
| #204379 | feat: support host-managed sessions_spawn attachments | OPEN | 新增 `sessions_spawn.attachmentRefs` 交付机制，支持主机管理的多模态附件；将已入场回合的暂存媒体句柄接入工具构建路径；对可见会话拒绝非空引用列表。 | [查看 PR](https://github.com/openclaw/openclaw/pull/204379) |
| #229095 | fix: retry older approval history without starting over | OPEN | 修复设置 → 审批中“加载更多”失败后错误位置错误，以及滚动到底部后重试会获取第一页而非旧条目的问题。错误现 now 出现在按钮下方。 | [查看 PR](https://github.com/openclaw/openclaw/pull/229095) |
| #228494 | fix: fall back to public docs for workspace-only agents | OPEN | 修复工作区限制 Agent 因系统提示指向工作区外文档夹而导致本地文档查找全部失败的问题，回退至公开文档。 | [查看 PR](https://github.com/openclaw/openclaw/pull/228494) |
| #229089 | fix: keep the selected secret name visible when editing allowed hosts | OPEN | 修复移动端编辑允许主机时，长前缀相同的两个受保护条目名称被截断，导致对话框无法区分的问题。 | [查看 PR](https://github.com/openclaw/openclaw/pull/229089) |
| #229088 | fix: keep Enter in notification agent search from saving an unfinished selection | OPEN | 修复通知 Agent 搜索中按 Enter 会过早保存未完成选择的问题，避免漏掉其他应接收通知的 Agent。 | [查看 PR](https://github.com/openclaw/openclaw/pull/229088) |
| #229085 | fix: keep device permission statuses readable beside a wide sidebar | OPEN | 修复宽侧边栏下“已授权/已拒绝”状态文字被强制换行、难以扫描的问题，提升权限设置页的可读性。 | [查看 PR](https://github.com/openclaw/openclaw/pull/229085) |
| #229094 | fix(memory): forget imported messages with web links containing /sessions/ | OPEN | 修复导入对话后执行 `memory forget --session` 时，若消息包含 `/sessions/` 链接，私有消息可能残留在 `memory/session-backfill/` 中的数据泄露风险。 | [查看 PR](https://github.com/openclaw/openclaw/pull/229094) |
| #228957 | fix(nvidia): use configured fallbacks for degraded-service errors | OPEN | 修复 NVIDIA 返回 HTTP 400 `DEGRADED function cannot be invoked` 时，OpenClaw 误将其视为格式错误并中断回合，即使已配置备用模型。 | [查看 PR](https://github.com/openclaw/openclaw/pull/228957) |
| #229039 | fix(release): route beta and stable through QA Lab profiles | OPEN | 将标准独立发布检查路由至 QA 证据工作流：Beta 使用 Beta Mock/Crabline 配置文件，稳定版使用稳定实时配置文件，规范发布 QA 流程。 | [查看 PR](https://github.com/openclaw/openclaw/pull/229039) |

## 功能需求趋势

从本日全部 Issue 与 PR 中提炼，社区与开发者最关注的功能方向如下：

1. **分布式与远程权限模型**：`delegateToolsTo` 等远程设备工具授权需求凸显，用户希望在中央网关与多个专用 Agent 之间实现细粒度的工具权限委派，而非全或无的访问控制。
2. **多模态文件与工作区隔离**：PPTX 上传、附件交付（`sessions_spawn.attachmentRefs`）、工作区限制 Agent 的文档访问等问题反复出现，表明多模态内容在沙箱环境中的可用性是核心痛点。
3. **OAuth 与身份状态管理**：共享 MCP 签到、凭证提交、审批历史等身份相关流程的稳定性受到高度关注，状态同步异常（如 `discoveryState` 被清除）直接阻断登录链路。
4. **Web UI 体验细节优化**：大量 XS/S 规模的 Web UI 修

:::
