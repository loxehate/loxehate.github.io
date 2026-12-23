---
title: "AI CLI 工具社区动态日报"
published: 2026-12-17
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-17

> 生成时间: 2026-12-17 00:01 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-17)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单轮对话”向“多代理编排与异步工作流”演进的关键期。主流工具普遍进入高频迭代阶段，版本发布与社区 Issue 密集，但计费透明度、子代理稳定性、跨平台兼容性成为行业共性痛点。安全防护误报与凭据泄露防护提升至开发者最高优先级，多个工具同步在强化 MCP 生态与移动端体验。整体呈现“功能扩张与稳定性修复并行”的成熟期特征。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新数 | PR 更新数 | 近 24h 发布情况 | 社区活跃度 |
|------|------|--------------|-----------|----------------|------------|
| **Claude Code** | anthropics/claude-code | 多条（精选 10 条热点） | 1 条 | v2.1.349 / v2.1.350 / v2.1.351（连续 3 个正式版） | 高（版本密集，Issue 讨论活跃） |
| **OpenAI Codex** | openai/codex | 多条（精选 10 条热点） | 10 条（精选，多为机器人自动提交） | rust-v0.180.0-alpha.2 / v0.179.0-alpha.5（2 个 Alpha 预览版） | 中高（Issue 讨论集中于配额与计费） |
| **Gemini CLI** | google-gemini/gemini-cli | 50 条 | 42 条 | v0.76.0-nightly.20261216（夜间构建版） | 最高（Issue+PR 双高） |
| **OpenCode** | anomalyco/opencode | 24 条 | 50 条 | 无新版本发布 | 高（PR 修复密集，v2 稳定性为核心） |
| **Hermes** | NousResearch/hermes-agent | 16 条 | 50 条 | v1.0.6（修复版）/ v1.0.5（滚动更新，358 个 PR 汇总） | 高（安全修复与移动端体验并重） |
| **OpenClaw** | openclaw/openclaw | 6 条 | 50 条 | v2026.12.15-beta.2（及 v2026.12.13 规模发布补遗） | 中高（Web UI 与后台工作流为重点） |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 条 | 0 条 | dsh-v0.3.0-rc.3（候选版本） | 低（版本发布后观察期，无社区互动） |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 条 | 0 条 | 无 | 极低（过去 24 小时无任何活动） |

> 注：Claude Code 与 OpenAI Codex 未在日报中给出 Issues/PR 总数，上表按“精选热点”及文中描述定性；Gemini CLI、OpenCode、Hermes、OpenClaw 数据为日报明确给出的 24 小时更新量。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上出现高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **子代理（Subagent）稳定性与编排** | Claude Code、Gemini CLI、OpenCode | Claude Code：子代理唤醒重缓存、Handback 失败；Gemini CLI：子代理状态误报为成功、主动调用不足；OpenCode：恢复前台子代理执行、多目标排队 |
| **计费透明度与配额管理** | Claude Code、OpenAI Codex | Claude Code：Token 消耗异常加快（3 倍）、Max 计划限额重置；OpenAI Codex：GPT-6.x 额度“蒸发”、夜间无主动使用仍扣费、计费差异 |
| **MCP 工具发现与调用可靠性** | Gemini CLI、OpenCode、OpenClaw、Hermes | Gemini CLI：MCP 发现静默挂起 10 分钟、工具名冲突；OpenCode：MCP 参数静默丢失；Hermes：MCP 令牌文件私有化、凭据泄露防护；OpenClaw：模型提供商发现元数据不应污染设置配置 |
| **跨平台与移动端体验** | Claude Code、OpenCode、Hermes、OpenClaw | Claude Code：Windows 桌面登录 Token 寿命短、macOS/Windows 自动更新差异；OpenCode：Windows 文本渲染缺失、Android RTL 与光标缺陷；Hermes：iOS/Android 推送断连、移动端 i18n 缺失；OpenClaw：iPhone Safari 自动填充隐私问题、macOS/iOS 语音提供商切换失效 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 企业级编码助手、MCP 服务器事件订阅、Claude Platform 插件生态 | 专业开发者、付费订阅用户（Pro/Max/Ultra） | 基于 Anthropic 模型，强调平台内置插件与订阅分级能力，IDE 插件（VS Code）集成深度高 |
| **OpenAI Codex** | 终端原生 AI 编程、GPT-6.x 模型调用、Chat/Work 额度共享 | OpenAI 生态用户、Plus/Pro 订阅者 | Rust 端 Alpha 迭代，侧重终端交互（TUI）与 WebSocket 长连接，模型版本迭代极快（GPT-6.x 系列） |
| **Gemini CLI** | 多模态模型支持（Nano Banana 图像生成）、AST 感知代码理解、浏览器子代理 | Google 生态开发者、多模态场景用户 | 夜间构建频繁发布，侧重子代理编排、MCP 工具作用域限制与 AST 感知文件读取 |
| **OpenCode** | v2 版本稳定性、桌面端/移动端 UI、MCP 工具调用可靠性 | 跨平台桌面与移动端用户、注重会话 Fork/Undo/Redo 逻辑的开发者 | 强调会话状态一致性（fork/undo/redo）、权限评估钩子（evaluate-hook）与流式超时机制 |
| **Hermes** | 多模型网关（Gateway）、记忆图谱可追溯、移动端语音呼叫 | 多模型聚合用户、团队协作场景 | 侧重模型提供商抽象层、凭据脱敏（CodeQL 安全修复密集）、桌面端与移动端推送通道稳定性 |
| **OpenClaw** | 后台工作流、命名会话计划作业、Web UI 性能、Telegram/报告集成 | 自动化运维、定时任务与多渠道通知用户 | 侧重 CI/CD 性能优化（SQLite worker、编译器启动）、后台作业与主会话状态隔离 |
| **Deepseek Harness** | CUA（自动电脑操作）桌面自动化、虚拟指针与操作轨迹可视化 | 桌面端智能体自动化探索者 | 默认启用 CUA 插件，聚焦 macOS/Windows 桌面截图与交互自动化，社区活跃度较低 |
| **DeepSeek Reasonix** | 无活动 | — | 过去 24 小时无任何仓库活动，生态边缘化 |

## 5. 社区热度与成熟度

- **最高活跃度**：Gemini CLI（50 Issues + 42 PR，夜间构建高频发布）、OpenCode（24 Issues + 50 PR，v2 修复密集）、Hermes（16 Issues + 50 PR，安全修复与版本滚动更新并行）。这三个工具的社区参与度和代码贡献频率均处于领先位置。
- **快速迭代阶段**：Claude Code（连续 3 天发布 3 个正式版，但社区集中反馈严重回归 Bug，处于“功能发布—紧急修复”循环）、OpenAI Codex（两个 Alpha 版本，配额与计费争议集中爆发，处于模型版本快速更迭期）。
- **稳定/观察期**：OpenClaw（v2026.12.15-beta.2 发布后，PR 维护密集但 Issue 较少，趋于稳定）、Deepseek Harness（RC 版本发布后 24 小时无社区互动，处于观察期）。
- **低活跃/边缘化**：DeepSeek Reasonix（24 小时零 Issues、零 PR、零 Release，生态活跃度极低）。

## 6. 值得关注的趋势信号

### (1) 计费透明度成为用户留存的核心变量
Claude Code 与 OpenAI Codex 社区均出现大规模“额度异常消耗”投诉，用户要求提供每日/每模型用量归因与未用额度结转机制。这表明 AI CLI 工具的商业模式正从“免费试用”转向“付费订阅”，计费黑箱问题可能直接导致用户流失。开发者在选型时应优先评估工具的用量可观测性与成本可控性。

### (2) 子代理编排从“锦上添花”变为“刚需”
Claude Code、Gemini CLI、OpenCode 社区均围绕子代理稳定性、状态恢复与主动调用展开激烈讨论。未来 AI CLI 工具的竞争力将不再仅取决于单模型能力，而取决于多代理协作、上下文缓存命中率与任务中断恢复能力。

### (3) 安全防护与凭据泄露防护提升至 P0/P1 级别
Hermes 单日即有 5 个与凭据泄露、API Key 日志脱敏相关的安全修复 PR；Claude Code 出现 [bio] 安全标签误报；OpenCode 出现权限 `ask` 级被静默允许的缺陷。这反映出 AI CLI 工具在处理敏感操作、凭据管理与安全审计时，社区对“安全默认”和“可审计”的容忍度正在降低。

### (4) 跨平台一致性仍是体验瓶颈
从 Windows 桌面登录失效、macOS 截图异常、Android RTL 文本渲染到 iOS 推送断连，跨平台客户端的边缘场景成为各工具共同

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-17）

## 1. 热门 Skills 排行

| 排名 | Skill / PR | 功能简介 | 社区讨论热点 | 状态 | 链接 |
|------|-----------|---------|------------|------|------|
| 1 | **mcp-builder** (#1742) | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 的导入变更及自定义 HTTP 头配置，修复 `skills/mcp-builder/scripts/connections.py` 兼容性 | MCP 协议版本迁移导致现有技能失效，社区关注官方技能对新版 MCP SDK 的适配速度 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | **skill-creator** (#1298) | 隔离触发器评估（trigger evals），修复 Windows 下 `select()` 管道失效及运行时误判问题，避免负样本被错误标记为触发 | 技能触发机制的可靠性直接影响 Claude Code 自动化体验，跨平台兼容性是社区痛点 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 3 | **notion-spec-to-implementation / quantitative-resume-auditor** (#1245) | 前者将产品/技术规格拆解为 Notion 可执行任务；后者对简历进行定量审计 | 企业级文档转化与职场辅助类技能需求旺盛，代表社区对“非代码场景”技能的扩展期待 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 4 | **pyxel** (#525) | 为复古游戏开发框架 Pyxel 提供构建、调试与试玩支持，涵盖 2D 游戏、像素图、动画精灵、Tilemap 等 | 游戏开发垂直领域技能，更新活跃（2026-12-13 仍有活动），显示社区对娱乐/创意类技能持续关注 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |
| 5 | **webapp-testing** (#1980) | 移除 `with_server.py` 中 `shell=True` 的子进程调用，修复命令注入风险（CWE-78） | 安全加固成为高频议题，Web 应用自动化测试技能的安全性受到社区审查 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 6 | **docx** (#1792) | 当 LibreOffice 超时时返回错误而非成功，并验证输出 DOCX 不再包含修订痕迹 | 文档自动化处理的可靠性问题，社区对 Office 文档技能的稳定性要求较高 | OPEN | [#1792](https://github.com/anthropics/skills/pull/1792) |
| 7 | **proofcore-contract-auditor** (#1771) | 针对 Solidity/Rust 智能合约进行静态分析，并将审计证明锚定至 TON 区块链 | Web3/区块链安全方向的技能探索，体现社区对垂直领域合规与审计技能的兴趣 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 8 | **md2video-audio** (#1703) | 基于 Marp 将 Markdown 转为带真人般配音的 MP4 视频，零成本生成演示文稿 | 内容多模态生成（文档→视频）是社区新兴关注方向 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |

> 注：上述 PR 均为 OPEN 状态，尚未合并至主分支。评论数在原始数据中未显示具体数值，按列表展示顺序及更新活跃度综合排序。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向及核心诉求如下：

1. **技能安全与信任边界**  
   Issue #492 指出社区技能冒用 `anthropic/` 命名空间，导致用户可能误将社区技能当作官方技能授予高权限。社区强烈要求建立技能来源验证与命名空间隔离机制。

2. **组织内技能共享与分发**  
   Issue #228 呼吁在 Claude.ai 中实现组织级技能共享库，避免当前通过 Slack/Teams 手动传递 `.skill` 文件的低效协作方式。

3. **技能触发机制可靠性**  
   Issue #556、#1352 反映 `run_eval.py` 触发率异常（0% 触发、并行 worker 下 UUID 交叉匹配导致假阴性），社区期待修复技能触发评估流程，确保技能在真实对话中能被准确调用。

4. **文档与办公自动化技能**  
   Issue #189（重复技能）、#1487（`claude-api` 技能注入 156k token 耗尽上下文）、#2064（技能描述缺乏使用场景说明）等，显示社区对文档处理类技能的稳定性、上下文开销控制及元数据规范有更高要求。

5. **垂直领域专用技能**  
   Issue #1329（`compact-memory` 符号化记忆）、#1385（推理质量门禁流水线）、#412（`agent-governance` 安全模式）等提案，表明社区希望在长上下文记忆、推理质量控制、Agent 治理等高阶方向获得专用技能支持。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新时间较近，且解决了社区明确痛点，大概率近期落地：

- **#1742 mcp-builder MCP v2 适配**  
  MCP 协议已升级至 2.0，此修复直接影响所有基于 MCP 的技能可用性，兼容性修复优先级高。  
  [查看详情](https://github.com/anthropics/skills/pull/1742)

- **#1298 skill-creator 触发器评估修复**  
  涉及 Windows 兼容性与触发误判，是技能创作工具链的基础设施修复，社区依赖度高。  
  [查看详情](https://github.com/anthropics/skills/pull/1298)

- **#1980 webapp-testing 安全加固（移除 shell=True）**  
  修复 CWE-78 命令注入漏洞，符合当前安全合规趋势，审核通过后可快速合并。  
  [查看详情](https://github.com/anthropics/skills/pull/1980)

- **#525 pyxel 复古游戏开发技能**  
  更新活跃至 2026-12-13，功能完整且垂直领域明确，适合作为示例技能（example-skills）合并。  
  [查看详情](https://github.com/anthropics/skills/pull/525)

- **#1245 notion-spec-to-implementation 与 quantitative-resume-auditor**  
  覆盖企业知识管理与职场辅助两个高频场景，社区对非代码类自动化技能需求强烈。  
  [查看详情](https://github.com/anthropics/skills/pull/1245)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在扩展垂直领域与多模态自动化能力的同时，优先修复技能触发可靠性、命名空间信任边界及安全加固等基础设施问题，以确保社区贡献的技能能安全、稳定地在 Claude Code 中落地使用。**

---

# Claude Code 社区动态日报 (2026-12-17)

## 今日速览

Claude Code 近期连续发布 v2.1.349~v2.1.351 三个版本，其中 v2.1.349 引入了 MCP 服务器事件订阅（Pro/Max/Ultra 可选 Beta）及 Claude Platform 内置插件；社区高度关注 Chrome 中 Amazon.com 被误拦截的严重回归问题（#114233，248 条评论、349 个赞），以及自 v2.1.346 起出现的 Token 使用量异常快速消耗问题（#117010）。开发者反馈集中在跨平台兼容性、子代理（Subagent）稳定性、费用计费透明度以及 IDE 插件体验优化上。

## 版本发布

| 版本 | 更新内容 | 链接 |
|------|---------|------|
| v2.1.351 | Bug 修复与可靠性改进 | [Release v2.1.351](https://github.com/anthropics/claude-code/releases/tag/v2.1.351) |
| v2.1.350 | Bug 修复与可靠性改进 | [Release v2.1.350](https://github.com/anthropics/claude-code/releases/tag/v2.1.350) |
| v2.1.349 | 新增订阅 MCP 服务器事件（Pro/Max/Ultra 可选 Beta）；新增 Claude Platform 内置插件，可在编码时搜索 Claude API 文档 | [Release v2.1.349](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) |

## 社区热点 Issues（精选 10 条）

1. **[BUG] Claude in Chrome blocks all of amazon.com**  
   自 2026-12-05 起，Chrome 中 Claude 访问任何 amazon.com 页面均被安全限制拦截，影响广告、KDP 报告及商品页，社区反响强烈（248 评论、349 赞）。  
   [#114233](https://github.com/anthropics/claude-code/issues/114233)

2. **[BUG] Usage limits reached about 3x faster since 2.1.346**  
   升级至 2.1.346 后，缓存写入频率显著增加，导致配额消耗速度约为之前的 3 倍，涉及子代理仅在 5 分钟缓存命中等问题，直接影响付费用户体验。  
   [#117010](https://github.com/anthropics/claude-code/issues/117010)

3. **[FEATURE] TTS readback of responses + voice mode for Remote Control sessions**  
   社区长期请求的语音交互功能，针对远程控制会话提出 TTS 朗读与语音模式需求（58 评论、99 赞）。  
   [#42700](https://github.com/claude-code/issues/42700)

4. **[BUG] Desktop app: every sign-in is "short"**  
   Windows 桌面应用每次登录后 token 寿命极短，导致用户几乎每天都需重新登录，尤其在启用受信任设备时更为明显（9 评论）。  
   [#109243](https://github.com/anthropics/claude-code/issues/109243)

5. **[BUG] Remote Control: stale environments cannot be deleted**  
   远程控制中无法删除过期环境，幽灵会话导致永久 404 错误，影响自动化工作流稳定性（11 评论）。  
   [#77372](https://github.com/anthropics/claude-code/issues/77372)

6. **[BUG] Waking a parked subagent re-caches its entire context**  
   唤醒已停止的子代理时，仅系统前缀命中缓存，其余上下文需重新写入缓存，即使在 TTL 内也是如此，导致成本与延迟增加（5 评论）。  
   [#87215](https://github.com/anthropics/claude-code/issues/87215)

7. **[FEATURE] VS Code extension: configurable chat/prompt box max width**  
   高分辨率宽屏下，VS Code 插件的聊天列和提示框被固定最大宽度，两侧留白较大，用户请求增加可配置选项（12 评论、4 赞）。  
   [#111495](https://github.com/anthropics/claude-code/issues/111495)

8. **[BUG] Desktop app: Context card moved out of the right-hand panel**  
   桌面应用右侧会话面板将“上下文”卡片替换为“使用量”卡片，用户希望恢复或新增设置选项（4 评论、11 赞）。  
   [#117146](https://github.com/anthropics/claude-code/issues/117146)

9. **[BUG] False positive: [bio] safeguard stops genealogy work**  
   Opus 5.5 和 Fable 5.2 在处理家谱/遗嘱记录时误触发生物安全防护，导致合法工作被中断，自 12 月 15 日起多次发生（3 评论、2 赞）。  
   [#117677](https://github.com/anthropics/claude-code/issues/117677)

10. **[BUG] /btw fork re-runs the query before continuing**  
    Linux 平台下使用 `/btw` 后 fork 跟进会重新执行原查询，造成不必要的 Token 浪费与延迟（3 评论，12-17 更新）。  
    [#111271](https://github.com/anthropics/claude-code/issues/111271)

## 重要 PR 进展

目前过去 24 小时内仅更新了 1 条 PR，但社区持续关注 Hookify 规则系统的扩展：

1. **feat: Add support for global Hookify rules**  
   支持从全局目录 `~/.claude/` 加载 Hookify 规则，与项目级 `.claude/` 规则并存，便于跨项目统一配置。  
   [#40572](https://github.com/anthropics/claude-code/pull/40572)

> 注：GitHub 数据显示过去 24 小时内仅有上述 1 条 PR 更新，其余社区活动主要集中在 Issues 讨论与版本发布。

## 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **语音与可访问性增强**：TTS 朗读、语音模式（尤其是 Remote Control 会话）需求持续高涨（#42700）。
2. **IDE 插件体验优化**：VS Code 插件的布局宽度配置、UNC 路径工作区支持、对话列表显示等细节问题集中反馈（#111495、#112690）。
3. **子代理（Subagent）稳定性与成本**：子代理缓存命中、Handback 失败、唤醒重缓存等问题直接影响多代理工作流的可用性与费用（#87215、#96225、#110715）。
4. **计费透明度与配额管理**：Max 计划限额重置、Token 消耗异常加快、Opus 5.5 定价质疑等成为社区热议焦点（#117010、#116642、#118009）。
5. **跨平台兼容性**：macOS 与 Windows 桌面应用的自动更新、TCC 权限、Shell 命令映射（bash vs PowerShell）等平台差异问题频繁出现（#105824、#111632）。

## 开发者关注点

1. **严重回归问题待修复**：Chrome 中 Amazon.com 被全面拦截（#114233）已持续超 10 天，是当前优先级最高的 Bug。
2. **配额消耗异常**：v2.1.346 后缓存写入策略变更导致费用飙升，开发者要求回退或提供可配置的缓存策略（#117010）。
3. **安全防护误报**：[bio] 安全标签对合法家谱工作的误杀（#117677）反映内容过滤规则需要更细粒度的调整。
4. **桌面应用登录体验**：Windows 桌面应用频繁弹出登录页（#109243），影响长时间自动化任务的连续性。
5. **全局 Hookify 规则**：#40572 PR 体现社区希望在项目级配置之上增加全局规则层，以降低重复配置成本。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-17  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去24小时，OpenAI Codex 社区围绕 **使用额度（Rate Limits）与配额共享** 展开了高强度讨论，多个 Issue 指出 GPT-6.x 系列模型在 Plus/Pro 订阅下出现额度异常快速消耗的问题。同时，Rust 端发布了两个 Alpha 版本（v0.180.0-alpha.2、v0.179.0-alpha.5），PR 侧则以自动化机器人提交的稳定性与安全性修复为主，未出现重大功能合并。

---

## 2. 版本发布

| 版本 | 发布时间 | 备注 |
|------|---------|------|
| rust-v0.180.0-alpha.2 | 2026-12-16 | Rust 端 Alpha 迭代，具体变更未详细列出 |
| rust-v0.179.0-alpha.5 | 2026-12-16 | Rust 端 Alpha 迭代，具体变更未详细列出 |

> 注：两个版本均为预发布（Alpha），建议生产环境谨慎升级。

---

## 3. 社区热点 Issues（精选 10 条）

以下 Issue 按社区关注度（评论数、点赞数、代表性）筛选，均为近 24 小时内更新：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #58530 | December 2026 usage limits: preserve access to ChatGPT High and Codex/Work on Plus | 请求保留 Plus 订阅者对 ChatGPT High 及 Codex/Work 的访问权限，涉及使用限制政策 | 186 条评论，222 个 👍，社区高度关注配额政策 | [查看](https://github.com/openai/codex/issues/58530) |
| #68137 | Codex weekly usage after Chat/Work merge: 51% fewer tokens at 12% used | Chat/Work 合并后，在仅使用 12% 额度时就记录了 51.1% 更少的本地 Token，且重置日期提前 | 46 个 👍，引发对计费准确性的质疑 | [查看](https://github.com/openai/codex/issues/68137) |
| #67784 | Weekly Codex allowance depleted within hours instead of 5–6 days | Plus 订阅者周额度从历史 5–6 天骤降至数小时耗尽 | 15 条评论，用户反馈使用体验大幅下降 | [查看](https://github.com/openai/codex/issues/67784) |
| #68344 | GPT-6.2 Sol is using ChatGPT Plus five-hour allowance much faster than before | 简单编码任务在 10–20 分钟内消耗超过 50% 五小时额度 | 用户报告消耗速度异常，影响日常开发 | [查看](https://github.com/openai/codex/issues/68344) |
| #68598 | Sudden increase in Codex usage with GPT-6.2 Sol Medium | GPT-6.2 Sol Medium 相比 GPT-6.1 Sol Medium 出现突然用量增加 | 近期新增 Issue，尚在持续跟进 | [查看](https://github.com/openai/codex/issues/68598) |
| #68583 | Shared ChatGPT/Codex weekly allowance decreases overnight with no active usage | Plus 共享额度在夜间无主动使用时仍在减少 | 暗示可能存在后台任务或计费统计异常 | [查看](https://github.com/openai/codex/issues/68583) |
| #68660 | 5 hour and weekly allowance draining very quickly (25% in 2 min) | Windows 平台上 5 小时及周额度在 2 分钟内消耗 25% | 用户紧急反馈，疑似计费或计数 Bug | [查看](https://github.com/openai/codex/issues/68660) |
| #17003 | Detect dead websocket connections faster after network changes | 网络切换后 WebSocket 连接最多显示 "Working" 长达 5 分钟，建议更快检测断连 | 13 条评论，连接稳定性长期痛点 | [查看](https://github.com/openai/codex/issues/17003) |
| #67402 | Astra 6.3 persistent immediately dies due to "security" | 使用 astra-6.3-persistent 复现问题时因安全检查立即终止 | Linux 环境下 Pro 500 用户遇到，影响调试工作流 | [查看](https://github.com/openai/codex/issues/67402) |
| #67707 | [Regression] Preserve legacy Goal mode for models that do not support Persistent | 新版移除了传统 Goal 工作流，强制用户切换至支持 Persistent 的模型 | 7 个 👍，用户希望保留向后兼容的 Goal 模式 | [查看](https://github.com/openai/codex/issues/67707) |

---

## 4. 重要 PR 进展（精选 10 条）

过去 24 小时内更新的 PR 多由 `@copyberry[bot]` 自动提交，状态多为 CLOSED，主要聚焦于稳定性、安全性与日志诊断：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|-------------|------|
| #68685 | Support storing paginated rollout images by content hash | 为分页 rollout 图片按内容哈希存储，避免重复 base64 载荷，节省存储 | [查看](https://github.com/openai/codex/pull/68685) |
| #68684 | Include slow and failed hook timings in logs | 在日志中记录非内置 Hook 的耗时与失败诊断（≥2秒或失败），便于排查性能问题 | [查看](https://github.com/openai/codex/pull/68684) |
| #68680 | Honor credential file masking in Linux sandbox profiles | Linux 沙箱中遵循凭证文件掩码，完善权限继承链 | [查看](https://github.com/openai/codex/pull/68680) |
| #68677 | Report where and why secure Codex credential saves fail | 细化凭证保存失败的报告阶段，定位读取/写入环节 | [查看](https://github.com/openai/codex/pull/68677) |
| #68676 | Fix Show in Finder for macOS TUI sidebar 侧边栏预览 | 修复 macOS TUI 侧边栏“在 Finder 中显示”因主运行循环问题未生效的 Bug | [查看](https://github.com/openai/codex/pull/68676) |
| #68674 | Add a deduplicating SQLite store for rollout images | 新增去重 SQLite 存储，多个 rollout 可共享同一图片且互不可见 | [查看](https://github.com/openai/codex/pull/68674) |
| #68671 | Add `env://` URIs for files in registered environments | 为注册环境中的文件添加 `env://` URI，解决聊天别名变更导致的引用失效 | [查看](https://github.com/openai/codex/pull/68671) |
| #68666 | Add a one-shot broker exchange for workload identity grants | 新增一次性 broker 交换，请求未作用域平台授权并转换为企业授权 | [查看](https://github.com/openai/codex/pull/68666) |
| #68665 | Enable `incremental_exec_tools` by default | 将 `incremental_exec_tools` 标记为稳定并默认启用，改进工具目录变更通知 | [查看](https://github.com/openai/codex/pull/68665) |
| #68659 | Show elapsed time in the TUI hook status after five seconds | TUI Hook 状态在运行超 5 秒后显示已用时间，提升可见性 | [查看](https://github.com/openai/codex/pull/68659) |

---

## 5. 功能需求趋势

从 Issues 中提炼出的社区关注方向：

1. **配额与计费透明度（最高优先级）**  
   大量用户反馈 GPT-6.x 系列模型在 Plus/Pro 订阅下额度消耗异常加快，要求 OpenAI 明确计费规则、提供每日/每模型用量归因，并考虑推出“未用额度结转”机制（见 #68272）。

2. **模型行为与安全误报**  
   Astra 6.3 因“安全”原因立即终止（#67402）、自动批准忽略显式授权（#67904）、官方字体被误判为安全威胁（#67249），社区希望安全审查更精准且可人工覆盖。

3. **TUI/CLI 交互体验**  
   包括 WebSocket 断连检测过慢（#17003）、Goal 模式回归（#67707）、异步问答控件过早消失（#59877）、macOS 韩语输入卡顿（#67839）等，反映终端交互仍需打磨。

4. **跨平台与沙箱一致性**  
   Windows 宠物覆盖层不尊重减少动画设置（#31382）、macOS 反复重连 WebSocket 1006（#68317）、Linux 沙箱凭证掩码（#68680），平台差异化体验仍是痛点。

---

## 6. 开发者关注点

**高频痛点总结：**

- **额度“蒸发”**：多个独立 Issue 指出 GPT-6.2 Sol / GPT-6.3 Astra 在简单任务下消耗速度异常，甚至在夜间无主动使用时额度仍在减少，开发者担心计费计数器存在 Bug。
- **会话中断与恢复**：阻塞状态的 Goal 无法恢复（#29370）、Daybreak 恢复错误导致会话卡在审批对话（#63722）、Agent 询问后立即结束回合（#59877），影响长任务的可靠性。
- **安全审查误杀**：代码安全检查频繁误报（字体文件、网络请求等），且缺乏细粒度的例外配置或人工覆盖入口。
- **连接稳定性**：WebSocket 在网络切换后长时间显示“工作中”，macOS 桌面端反复断连，需更快的失效检测与重连机制。

**建议后续跟进：**  
建议 OpenAI 团队在下一版本中优先回应 #58530（配额政策）与 #68137（计费差异），并发布针对 GPT-6.x 系列模型 Token 计数的诊断说明，以缓解社区对计费透明度的担忧。

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-17)

## 今日速览

Gemini CLI 今日发布夜间版本 `v0.76.0-nightly.20261216`，同步同步了 v0.74.0 和 v0.75.0-preview.0 的变更日志。社区活跃度保持高位，50 个更新的 Issue 和 42 个 PR 主要集中在 **子代理（Subagent）稳定性**、**MCP 工具发现**、**浏览器代理兼容性** 以及 **新多模态模型支持** 四个方向。值得关注的是，P1 级别的子代理状态误报问题和 Wayland 下的浏览器子代理崩溃仍未修复，开发者反馈强烈。

---

## 版本发布

**v0.76.0-nightly.20261216.g92fd5619b**  
[Release 链接](https://github.com/google-gemini/gemini-cli/releases/tag/v0.76.0-nightly.20261216.g92fd5619b)

本次为夜间构建版本，主要变更包括：
- 同步发布 v0.75.0-preview.0 与 v0.74.0 的完整 Changelog
- 版本号自动化 bump：`0.76.0-nightly.20261215.ga637190`

> 注：本次发布未附带详细功能发布说明，建议开发者通过关联 PR 跟踪具体变更。

---

## 社区热点 Issues（Top 10）

| # | 标题 | 评论/👍 | 核心标签 | 为什么值得关注 | 链接 |
|---|------|---------|----------|--------------|------|
| #22323 | Subagent recovery after MAX_TURNS is reported as GOAL success | 14 / 👍2 | `priority/p1`, `kind/bug`, `area/agent` | 子代理在达到最大轮次后仍上报 `status: "success"`，掩盖中断，可能导致开发者误以为任务已完成。P1 级 bug，亟需修复。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | 9 / 👍1 | `priority/p2`, `kind/enhancement`, `effort/large` | 提议利用模型对原生 Bash 工具的亲和性，通过零依赖 OS 沙箱提升代码库探索与编辑能力，方向具有前瞻性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22232 | Enhance browser_agent resilience: Automatic session takeover and lock recovery | 8 / 👍0 | `priority/p3`, `kind/feature`, `area/agent` | 浏览器代理在遇到锁定配置文件时采用 "fail-fast" 策略，缺乏会话接管与锁恢复机制，影响持久化会话场景。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | 7 / 👍1 | `priority/p2`, `kind/feature` | 探索 AST 感知的文件读取、搜索与代码映射，有望通过精确方法边界读取减少 Token 浪费与上下文噪声。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini does not use skills and sub-agents enough | 7 / 👍0 | `priority/p2`, `kind/bug` | 模型在未明确指令时很少主动调用自定义技能与子代理，影响自动化编排体验，属于 Agent 主动性问题。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22267 | Browser Agent ignores settings.json overrides (e.g., maxTurns) | 5 / 👍0 | `priority/p2`, `kind/bug` | 浏览器代理完全忽略全局/项目级 `settings.json` 中的配置覆盖（如 `maxTurns`），导致配置失效。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #21983 | browser subagent fails in wayland | 5 / 👍1 | `priority/p1`, `kind/bug`, `agent/browser` | Wayland 环境下浏览器子代理直接失败，终止原因为 GOAL，影响 Linux 桌面用户的可用性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #23571 | Model frequently creates tmp scripts in random spots | 4 / 👍0 | `priority/p2`, `kind/bug` | 模型在受限 Shell 执行下倾向于在工作区随机位置生成多个临时脚本，增加清理与提交开销。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22672 | Agent should stop/discourage destructive behavior | 4 / 👍1 | `priority/p2`, `kind/customer-issue` | 模型在复杂 Git 操作或 DB 维护中可能使用 `git reset --force` 等破坏性命令，缺乏安全引导与拦截。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #24246 | Gemini CLI encounters 400 error with > 128 tools | 3 / 👍0 | `priority/p2`, `kind/bug`, `status/need-information` | 工具数量超过 128 个时触发 400 错误，提示需要更智能的工具作用域限制机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |

---

## 重要 PR 进展（Top 10）

| # | 标题 | 状态 | 核心变更 | 影响 | 链接 |
|---|------|------|----------|------|------|
| #30865 | feat(core): add Nano Banana image model config | OPEN | 新增 Gemini 2.5 Flash Image（Nano Banana）模型到核心配置，注册可见模型、默认别名及校验 | 扩展多模态图像生成能力，为后续图像对话奠定基础 | [查看](https://github.com/google-gemini/gemini-cli/pull/30865) |
| #30851 | fix(core): harden local subagent execution and improve failure feedback | OPEN | 加固本地子代理执行，防止中断重试历史损坏与聊天压缩失败；将原始 JSON 错误替换为结构化、可操作的反馈 | 提升子代理可观测性与鲁棒性，减少主编排模型误判 | [查看](https://github.com/google-gemini/gemini-cli/pull/30851) |
| #30835 | fix(core): fail fast on MCP discovery error and separate discovery timeout | OPEN | 修复 MCP 发现时因 JSON-RPC ID 不匹配导致静默挂起 10 分钟的问题；分离连接/发现超时与工具执行超时 | 解决 MCP 服务器发现阶段的长时间卡死，提升启动可靠性 | [查看](https://github.com/google-gemini/gemini-cli/pull/30835) |
| #30864 | fix(core,cli): add directory content signatures and filter CLI-managed files during extension copy | CLOSED | 扩展完整性记录增加目录内容签名；在扩展复制过程中过滤 CLI 托管文件 | 增强扩展生命周期一致性，防止元数据与文件内容不匹配 | [查看](https://github.com/google-gemini/gemini-cli/pull/30864) |
| #30863 | fix(core,cli): enforce extension content integrity and block unhashed file smuggling | CLOSED | 扩展加载时强制完整性校验（fail-closed）；阻止未哈希文件走私 | 提升扩展安全性，防止绕过用户同意或篡改磁盘文件 | [查看](https://github.com/google-gemini/gemini-cli/pull/30863) |
| #30867 | fix(core): keep truncated MCP tool names unique (#28970) | OPEN | 修复 `generateValidName()` 中长 MCP 工具名因前后缀相同而冲突覆盖的问题 | 防止 MCP 工具注册表中不同工具被错误覆盖 | [查看](https://github.com/google-gemini/gemini-cli/pull/30867) |
| #30866 | fix(core,cli): resolve absolute and tilde customIgnoreFilePaths | OPEN | 修复绝对路径与 `~/` 路径的忽略文件被错误拼接到 `projectRoot` 而失效的问题 | 确保自定义忽略路径生效，避免敏感文件被误读 | [查看](https://github.com/google-gemini/gemini-cli/pull/30866) |
| #30841 | fix(core): eliminate local-output false positives in untrusted flag checks | OPEN | 消除 `findUntrustedFlags` 中本地 Shell 输出的误报，不放宽 YOLO 安全检查 | 修复 YOLO/AUTO_EDIT/DEFAULT 模式下的误拦截，保持安全基线 | [查看](https://github.com/google-gemini/gemini-cli/pull/30841) |
| #30862 | fix(cli): clear terminal scrollback buffer on /clear | OPEN | 执行 `/clear` 时清除终端滚动缓冲区，保留视口缩放、主题刷新与 `Ctrl+L` 行为 | 改善交互体验，避免历史输出残留干扰 | [查看](https://github.com/google-gemini/gemini-cli/pull/30862) |
| #30819 | fix(core,cli): persist and restore ACP approvalMode across session/load | OPEN | 在 ACP `session/set_mode` 变更时持久化 `approvalMode` 到会话元数据，`session/load` 时恢复 | 防止会话从 `plan` 模式在适配器重启后静默回退到 `yolo` | [查看](https://github.com/google-gemini/gemini-cli/pull/30819) |

---

## 功能需求趋势

从近 24 小时的 Issue 与 PR 中，社区关注的功能方向呈现以下趋势：

1. **子代理（Subagent）编排与可观测性**  
   多个 Issue 围绕子代理状态恢复（#22323）、主动调用不足（#21968）、轨迹可见性（#22598）、本地子代理后台化（#22741）展开，社区希望子代理更可靠、更透明、更易被主代理自主调度。

2. **AST 感知的代码理解工具**  
   #22745、#22746、#22747 等 Issue 集中探讨基于 AST 的文件读取、搜索与代码映射，

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-17)

## 今日速览

OpenCode 社区今日活跃度较高，共记录 24 条更新的 Issue 和 50 条更新的 PR。核心关注点集中在 **v2 版本的稳定性修复**、**桌面端与移动端 UI 缺陷** 以及 **MCP 工具调用可靠性** 上。社区对子代理（Subagent）执行模型和会话 Fork 逻辑的讨论尤为热烈，多个高优先级缺陷已通过社区贡献者 PR 快速修复并合并。

---

## 版本发布

过去 24 小时内无新版本发布。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 关注度 | 重要性说明 | 链接 |
|---|------|------|--------|------------|------|
| #64073 | [FEATURE]: Restore Foreground Subagent Execution | OPEN | 👍26 / 50评论 | 社区最高赞的功能请求，涉及恢复前台子代理执行，讨论活跃，对多代理工作流影响大。 | [查看](https://github.com/anomalyco/opencode/issues/64073) |
| #63099 | core: Tool.snapshot compiles a RegExp per tool per permission rule on every step (24-32% of service CPU) | OPEN | 4评论 | 性能瓶颈问题，每步都会重新编译正则，导致服务 CPU 占用 24-32%，需优化权限检查路径。 | [查看](https://github.com/anomalyco/opencode/issues/63099) |
| #71837 | Tool-call parameter loss: fields silently dropped between intent and wire (intermittent, multi-server) | OPEN | 3评论 | MCP 工具调用参数静默丢失，跨多个服务器复现，可能导致工具调用失败且客户端无错误提示，安全性与可靠性隐患。 | [查看](https://github.com/anomalyco/opencode/issues/71837) |
| #71782 | permissions: ask escalations silently allow - action executes without prompt; deny works | CLOSED | 2评论 | 权限升级缺陷：`evaluate-hook` 返回 `ask` 时动作直接执行而未弹出确认框，仅 `deny` 生效，涉及权限控制失效。 | [查看](https://github.com/anomalyco/opencode/issues/71782) |
| #66110 | v2: new session sometimes gets the built-in default model instead of the configured model | OPEN | 👍2 / 8评论 | v2 新会话偶尔回退到内置默认模型 `opencode/big-pickle`，而非配置模型，影响多模型切换场景的可预期性。 | [查看](https://github.com/anomalyco/opencode/issues/66110) |
| #71883 | Fork "Full session" after /undo copies the undone messages back | OPEN | 2评论 | `/undo` 后执行全量会话 Fork，撤销的消息会重新出现，导致分支会话与磁盘状态不一致。 | [查看](https://github.com/anomalyco/opencode/issues/71883) |
| #71896 | /redo in a forked session starts a model turn nobody asked for | OPEN | 1评论 | 分叉会话中 `/redo` 会触发未请求的模型回合，产生不必要的计费和 Token 消耗。 | [查看](https://github.com/anomalyco/opencode/issues/71896) |
| #71886 | Text rendering issue in Opencode Dev – characters partially missing | OPEN | 4评论 | Windows 桌面端文本渲染缺陷，导航标签、标题、设置名等字符部分缺失，影响可用性。 | [查看](https://github.com/anomalyco/opencode/issues/71886) |
| #71892 | mobile: RTL text with embedded Latin words/numbers is reordered and unreadable | OPEN | 3评论 | Android 端 RTL 文本与拉丁文字/数字混排时重排序，导致内容不可阅读，涉及双向文本支持。 | [查看](https://github.com/anomalyco/opencode/issues/71892) |
| #71893 | mobile: tapping inside the chat composer does not keep the caret | OPEN | 3评论 | Android 聊天输入框点击后光标瞬间消失，无法精准定位编辑，移动端体验缺陷。 | [查看](https://github.com/anomalyco/opencode/issues/71893) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #71875 | fix(ai): make stream idle timeout progress-based | OPEN | 修复流空闲超时问题，仅基于模型实际进度保持连接存活，避免传输层 keepalive 导致的假超时，修复 #53747。 | [查看](https://github.com/anomalyco/opencode/pull/71875) |
| #71885 | fix(core): leave a staged revert's messages out of a full-session fork | OPEN | 修复 #71883，全量会话 Fork 时不再包含已暂存回退的消息，确保分支会话与撤销后的状态一致。 | [查看](https://github.com/anomalyco/opencode/pull/71885) |
| #71881 | fix(i18n): use the right Polish plural for 2–4 subagents | OPEN | 修复 #71872，波兰语子代理计数器复数形式错误（“3 podagenty”→“3 podagentów”）。 | [查看](https://github.com/anomalyco/opencode/pull/71881) |
| #71877 | fix(core): keep undelivered user prompts as restart wake candidates | OPEN | 修复 #71865，用户提示进入会话收件箱后未标记 `wake_on_restart`，导致重启后丢失唤醒。 | [查看](https://github.com/anomalyco/opencode/pull/71877) |
| #71867 | fix(core): keep user inbox wakes across failed turns and restarts | OPEN | 修复 #71865，失败回合结算不再退出收件箱唤醒，确保用户提示在跨回合/重启后仍能被处理。 | [查看](https://github.com/anomalyco/opencode/pull/71867) |
| #71871 | fix(core): force-refresh rejected OAuth tokens on 401/403 | OPEN | 当提供商以 401/403 拒绝 OAuth 访问令牌且记录过期时间仍在未来时，强制刷新令牌。 | [查看](https://github.com/anomalyco/opencode/pull/71871) |
| #71889 | fix(session): stop stranded pending rows from showing Working | OPEN | 修复停止/结算执行和滞后的待处理收件箱行不再显示错误的“Working”状态。 | [查看](https://github.com/anomalyco/opencode/pull/71889) |
| #71895 | fix(desktop,composer): server-scope failed exec restore and guard type-to-compose | CLOSED | 防止失败的 `/command` 和 `!shell` 执行覆盖其他服务器的草稿，并阻止在其他视图/模态/内联编辑器激活时输入进入作曲器。 | [查看](https://github.com/anomalyco/opencode/pull/71895) |
| #71854 | fix(desktop,review): fetch session-local expanded text, guard cross-server reads | CLOSED | 保持会话本地 Review 差异在实时刷新中展开，阻止跨服务器或无目录的 `/api/fs/read` 请求，保留每会话布局设置。 | [查看](https://github.com/anomalyco/opencode/pull/71854) |
| #71880 | fix(desktop): parse static_body! icon bodies in web-icons.mjs | CLOSED | 修复 #71878，解析 Rune 图标目录中的 `static_body!` 图标体，恢复 Web 构建。 | [查看](https://github.com/anomalyco/opencode/pull/71880) |

---

## 功能需求趋势

从本日全部 Issues 中提炼，社区最关注的功能方向如下：

1. **子代理（Subagent）执行模型增强**  
   #64073（恢复前台子代理执行）和 #67642（`/goal` 支持多目标排队）表明，用户希望在复杂任务中获得更细粒度的子代理调度与队列管理能力。

2. **跨平台 UI/本地化体验**  
   桌面端文本渲染（#71886）、移动端 RTL 文本（#71892）与输入框光标（#71893）问题集中爆发，显示社区对桌面端与移动端一致性、国际化（i18n）支持的要求正在提升。

3. **MCP 与外部工具调用可靠性**  
   #71837（参数静默丢失）和 #71900（基于服务器已知工具列表启动会话）反映出开发者希望 MCP 工具调用更稳定、更可预期，并支持后台预连接。

4. **会话状态与撤销/重做逻辑**  
   #62138、`#71883`、`#71896` 围绕 `/undo`、`/redo`、`/fork` 的交互逻辑展开，用户期望会状态回退与分支操作更严谨，避免消息重复或意外计费。

---

## 开发者关注点

1. **性能回归与资源占用**  
   #63099 指出 `Tool.snapshot` 每步为每个工具/权限规则重新编译正则，导致服务 CPU 占用 24-32%，是当前核心性能热点，需优化权限匹配路径。

2. **权限与安全控制失效**  
   #71782 显示 `ask` 级别的权限升级会被静默允许执行，仅 `deny` 生效，这可能导致敏感操作绕过用户确认，属高优先级安全缺陷。

3. **模型配置与计费异常**  
   #66110（新会话回退默认模型）和 #71898（子代理按余额计费而非 Go 订阅）反映出模型路由与计费逻辑在 v2 中仍存在不一致，影响企业用户的成本可控性。

4. **构建与发布流程稳定性**  
   #71878/#71887 连续出现 Web 构建失败（wasm 体积超预算、图标体解析错误），

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报 (2026-12-17)

## 1. 今日速览

Deepseek Harness 在过去 24 小时内发布了候选版本 **dsh-v0.3.0-rc.3**，核心更新围绕 **CUA（自动电脑操作）插件**的默认启用与交互体验优化展开。同日社区未产生新的 Issues 或 Pull Requests 更新，整体活动以版本迭代为主。

## 2. 版本发布

### dsh-v0.3.0-rc.3
**发布链接：** https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.3.0-rc.3

**主要更新内容：**

| 类别 | 更新详情 | 贡献者 |
|------|---------|--------|
| 新增功能 | 默认启用自动电脑操作（CUA）插件，并优化智能体和用户引导提醒 | @Tuyixiang, @CreatixChu |
| 体验优化 | 优化 CUA 投屏预览，界面中显示虚拟指针，呈现智能体操作移动轨迹和点击位置 | @CreatixChu, @yudshj |
| 问题修复 | 修复聊天模式在启用插件时会额外带入非预期工具的问题 | @LegGasai |
| 问题修复 | 修复 macOS 上 CUA 窗口截图可能选中范围异常的问题（原文截断） | — |

**版本意义：** 本版本标志着 CUA 插件从可选功能转为默认集成，强化了 Deepseek Harness 在智能体桌面操作自动化方向的产品定位，同时修复了插件与聊天模式交互及 macOS 端截图的兼容性问题。

## 3. 社区热点 Issues

**过去 24 小时内无 Issues 更新（共 0 条），暂无可列出的热点 Issues。**

社区目前未出现新的问题反馈或功能讨论，可能与节假日或版本发布后的观察期有关。建议开发者持续关注仓库 Issues 页面以获取后续社区反馈：  
https://github.com/deepseek-ai/deepseek-harness/issues

## 4. 重要 PR 进展

**过去 24 小时内无 Pull Requests 更新（共 0 条），暂无可列出的重要 PR。**

当前代码仓库处于版本发布后的稳定期，未有新的合并请求或待审核代码。开发者可查看历史 PR 记录以了解此前的功能迭代：  
https://github.com/deepseek-ai/deepseek-harness/pulls

## 5. 功能需求趋势

基于本次版本更新内容，可推断社区及开发团队当前关注的功能方向包括：

- **智能体桌面自动化（CUA）：** 默认启用 CUA 插件并优化投屏预览、虚拟指针与操作轨迹显示，表明桌面端自动化操作是当前核心研发方向。
- **跨平台兼容性：** 针对 macOS 窗口截图的修复显示，多操作系统适配（尤其是 macOS）是社区关注的兼容性重点。
- **插件与聊天模式解耦：** 修复聊天模式启用插件时非预期工具带入的问题，反映开发者对插件机制在不同交互模式下隔离性的需求。

> 注：以上趋势基于现有 Release 说明推断，非基于新增 Issues 统计。

## 6. 开发者关注点

从本次版本修复项可识别出以下开发者痛点与高频需求：

1. **插件污染聊天上下文：** 开发者反映在聊天模式下启用插件后，系统会额外引入非预期工具，影响对话体验，需更严格的插件作用域控制。
2. **macOS 截图交互异常：** CUA 功能在 macOS 上的窗口截图存在选中范围问题，跨平台桌面自动化的稳定性仍需加强。
3. **智能体操作可视化：** 用户对智能体在桌面上的移动轨迹和点击位置有更高可视化需求，本版本通过虚拟指针进行了初步响应。

---

**数据来源：** https://github.com/deepseek-ai/deepseek-harness  
**报告日期：** 2026-12-17  
**数据时范围：** 过去 24 小时

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-17)

## 今日速览

Hermes Agent 今日发布 **v1.0.6 修复版**，重点解决 Hermes Cloud 移动端推送通知在网关重启后断连的问题；同时 **v1.0.5 正式版**已于昨日发布，汇总了自 v1.0.4 以来的 358 个 PR。社区今日活跃度较高，16 个 Issue 与 50 个 PR 获更新，安全加固（API Key/凭据泄露防护）与移动端体验（iOS/Android 合成器、语音呼叫、国际化）成为核心关注点。

---

## 版本发布

### Hermes Agent v1.0.6
- **发布内容**：修复 Hermes Cloud 移动端推送通知问题。此前配对可能成功，但 Team Gateway 会导致推送通知断开，且重启网关无法恢复。
- **关键修复**：Hermes 现在会在中继模式下保持出站推送通知可用，并记住重启操作的结果，确保推送通道稳定。

### Hermes Agent v1.0.5（2026-12-16 发布）
- **发布内容**：滚动更新版本，汇总自 v1.0.4 以来合并的 **358 个 PR**，涵盖 CLI、桌面应用、Microsoft Store、Docker 及 Hermes Cloud。
- **备注**：完整的精选更新日志将在 v1.1.0 中发布。

### Canary 构建
- `canary.20261216T064443Z-v1.0.4`：面向 macOS Apple Silicon 的 Canary 版 DMG 安装包已提供下载。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 类型/优先级 | 评论/👍 | 关注理由 | 链接 |
|---|------|-------------|---------|---------|------|
| #11911 | [Feature] Native Mobile App (iOS & Android) with Voice Calling | feature / P3 | 25 / 18 | 长期高赞功能请求，社区持续呼吁官方原生移动端并支持语音实时通话，与今日 v1.0.6 推送修复形成互补。 | [查看](https://github.com/NousResearch/hermes-agent/issues/11911) |
| #171167 | [Bug] iOS GPT-Live: audio works but no agent handoff | bug / P3 | 6 / 0 | iOS 官方应用语音可听但任务未转交至 Hermes 聊天，影响语音交互核心流程，今日新增且已更新。 | [查看](https://github.com/NousResearch/hermes-agent/issues/171167) |
| #141333 | [Bug] Bot Mode group-round prompts ingested by memory as user speech | bug / P3 | 6 / 1 | 记忆提供商会将群聊整条提示（含规则与转录）错误持久化为用户语音，可能导致记忆污染。 | [查看](https://github.com/NousResearch/hermes-agent/issues/141333) |
| #127429 | [Feature] Completed todo list has no user-side dismiss/clear | feature / P3 | 9 / 0 | 桌面端作曲家状态栏的“历史任务”缺少用户侧清除入口，影响长期会话的界面整洁度。 | [查看](https://github.com/NousResearch/hermes-agent/issues/127429) |
| #148341 | [Feature] Mobile app has no i18n | feature / P3 | 4 / 1 | 移动端 Beta 仅支持英文，缺少桌面端与 Web 已有的 17 种语言 UI，国际化缺口明显。 | [查看](https://github.com/NousResearch/hermes-agent/issues/148341) |
| #143643 | [Bug] MiniMax picker never shows live model catalog | bug / P2 | 3 / 0 | MiniMax 模型选择器始终显示静态列表，无法获取新发布模型（如 M3.1-Flash），影响模型选型体验。 | [查看](https://github.com/NousResearch/hermes-agent/issues/143643) |
| #171321 | [Bug] Gateway turn fails in 0.1s when no fallback_providers | bug / P2 | 2 / 0 | 本地会话在凭据配额耗尽时，即使配置了 fallback 也会在未发任何 API 请求前直接失败，影响会话可用性。 | [查看](https://github.com/NousResearch/hermes-agent/issues/171321) |
| #151802 | [Bug] Room @mentions followed by `.` or `:` never match | bug / P2 | 2 / 0 | 群聊 @提及后紧跟标点时，正则会将标点吞入句柄导致匹配失败，机器人未被唤醒且后续轮次静默跳过。 | [查看](https://github.com/NousResearch/hermes-agent/issues/151802) |
| #171368 | [Bug] Android beta: composer disappears after scroll or send | bug / P2 | 1 / 0 | Android Beta 端滚动或发送后作曲家面板消失，仅按 Enter 可恢复，影响移动端输入体验。 | [查看](https://github.com/NousResearch/hermes-agent/issues/171368) |
| #169300 | [Bug] Hosted room mentions resolve only ASCII handles | bug / P2 | 1 / 0 | 群聊提及仅支持 ASCII 句柄，CJK 显示名（如 @小满）被静默忽略，导致房间卡顿，涉及多语言用户体验。 | [查看](https://github.com/NousResearch/hermes-agent/issues/169300) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 核心内容 | 链接 |
|---|------|-------------|---------|------|
| #171338 | fix(compression): remember when a file search returned only part of the results | bug / P2 | 文件搜索仅返回首页结果时，Hermes 现在会保留下限及“结果被截断”标记，避免将部分结果误认为完整匹配。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171338) |
| #171317 | Desktop: trace a saved memory to the original chat and files | feature / P3 | 记忆图谱新增“此记忆来自哪里…”右键菜单，可查看原始对话及该轮次读取的文件，支持最多 200 条消息的只读转录。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171317) |
| #170898 | Desktop: see which project instructions apply and edit them | feature / P3 | 项目侧边栏新增“项目指令…”对话框，展示适用规则、优先级文件及新对话起始位置；若文件被外部修改，保存时会拒绝覆盖。 | [查看](https://github.com/NousResearch/hermes-agent/pull/170898) |
| #169990 | plugin-catalog: shinjuku-ai 1.2.0 | feature / P3 | Shinjuku AI 插件目录更新至 1.2.0，支持在 Hermes 应用内直接设置，无需终端和复制密钥，覆盖 Linux 与 Windows。 | [查看](https://github.com/NousResearch/hermes-agent/pull/169990) |
| #171369 | fix(gateway): keep quiet chats responsive during delegation | bug / P2 | 委托期间保持安静聊天响应，改为后台作业处理，避免后续回复延迟、语音过期或消息丢失。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171369) |
| #171286 | fix: estimate dense JSON tool output context | bug / P2 | 预压缩阶段考虑 JSON 结构与标量 token，避免对密集工具输出低估上下文，保持对话内容原有估算不变。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171286) |
| #171382 | fix(model-metadata): keep probe URLs and exceptions out of live lookup logs | security / P3 | 修复 CodeQL #2529，调试日志不再包含完整探测 URL（含查询凭据）及异常堆栈，仅记录失败与无密钥回退。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171382) |
| #171384 | fix(model-metadata): omit URL and exception from probe credential lookup logs | security / P3 | 修复 CodeQL #2528，`_resolve` 不再记录完整端点与配置异常，保持调试信息但剔除敏感值。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171384) |
| #171381 | fix(cli): omit the Bedrock API key prefix from setup output | security / P3 | 修复 CodeQL #2530，Bedrock 设置不再输出 API Key 前 12 字符，改为显示 `configured` 与来源标签。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171381) |
| #171370 | fix(mcp): create refreshed token files privately | security / P3 | 修复 CodeQL #2541，MCP 诊断 `--write` 路径现在在限制权限（0600）前创建唯一临时文件，避免凭据泄露。 | [查看](https://github.com/NousResearch/hermes-agent/pull/171370) |

---

## 功能需求趋势

从近 24 小时的 Issue 与 PR 来看，社区需求呈现以下趋势：

1. **移动端原生体验补全**：原生 iOS/Android 应用与语音呼叫（#11911）、移动端国际化（#148341）、Android 作曲面板缺陷（#171368）反复被提及，说明移动端已成为用户增长的关键瓶颈。
2. **记忆与上下文可追溯**：用户希望记忆条目能回溯至源头对话与文件（#171317），且不希望群聊提示词污染记忆库（#141333），记忆透明度与隔离性是高频诉求。
3. **多语言与 CJK 支持**：除移动端 i18n 外，群聊提及对 CJK 显示名的支持缺失（#169300）显示非英文用户体验仍有短板。
4. **模型提供商生态完善**：MiniMax 实时模型目录缺失（#143643）等问题表明，社区期待更多第三方提供商的动态模型列表与账单记录。

---

## 开发者关注点

1. **安全与凭据泄露防护**：今日大量 PR（#171382、#171384、#171381、#171385、#

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-17  
**数据来源**: [github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)

---

## 1. 今日速览

OpenClaw 昨日发布 **v2026.12.15-beta.2**，核心改进包括重试时避免重复发送回复，以及命名会话中的计划作业可将结果与失败警报发回原始聊天。社区活跃度保持高位，过去24小时内有6个Issue更新、50个PR提交，开发者集中在Web UI性能优化、模型提供商配置修复、后台工作流支持以及iOS/macOS端Talk功能稳定性等方向。

---

## 2. 版本发布

### v2026.12.15-beta.2
- **重试去重**：若 delivery check 仍在重试，OpenClaw 将等待结果，而非向用户发送第二份回复（#201525，@etzelm 贡献）。
- **计划作业回传**：在命名会话（named session）中运行的计划作业，现在会将结果和失败警报发回创建该作业的聊天。

### v2026.12.13（补充）
- 规模发布：162 commits、121 PRs、49 contributors 参与。
- 完整发布说明与变更日志已同步至 [docs.openclaw.ai](https://docs.openclaw.ai/releases/20)。

---

## 3. 社区热点 Issues（共6条，全部列出）

| # | 标题 | 核心标签 | 更新时间 | 重要性说明 | 链接 |
|---|------|----------|----------|------------|------|
| #225398 | Avoid duplicate compiler alias resolution in SQLite CI | P3, SQLite CI, 性能 | 2026-12-16 | 涉及数据库 worker 的编译器别名重复解析与临时数组优化，对 CI 构建性能有直接影响。 | [查看](https://github.com/openclaw/openclaw/issues/225398) |
| #206611 | [Feature]: Opt-in semantic search for Knowledge | P2, 功能请求, 语义搜索 | 2026-12-16 | 为 `knowledge_grep` 增加可选的向量语义搜索，复用现有 `memory.search` 嵌入提供商，关键词搜索作为 fallback，提升知识库检索体验。 | [查看](https://github.com/openclaw/openclaw/issues/206611) |
| #131166 | Pending operator approvals can be reclaimed as stalled replies | P1, Bug, session-state | 2026-12-16 | 等待操作员审批的 Agent 运行可能被误判为停滞并中断，属会话状态类严重 Bug，需优先修复。 | [查看](https://github.com/openclaw/openclaw/issues/131166) |
| #217545 | [Bug]: iPhone Safari AutoFill Contact in Control UI chat composer | P2, UX, iOS | 2026-12-16 | iPhone Safari 聊天输入框仍弹出“自动填充联系人”，可能导致误触泄露联系人信息，属隐私/UX 纠纷。 | [查看](https://github.com/openclaw/openclaw/issues/217545) |
| #225355 | [Feature]: "Send later" in Control UI composer | P2, 功能请求, UX | 2026-12-16 | 提议在控制台作曲家中增加“稍后发送”及“额度重置后发送”预设，简化消息调度体验。 | [查看](https://github.com/openclaw/openclaw/issues/225355) |
| #225408 | Reduce repeated compiler startup during CI planning | CLOSED, 性能 | 2026-12-16 | 已关闭。通过将 30 次 `tsgo --showConfig` 启动替换为单个原生 API 服务子进程，优化 CI 规划阶段编译器启动开销，19 项聚焦测试全部通过。 | [查看](https://github.com/openclaw/openclaw/issues/225408) |

> **注**：过去24小时内仅有6条Issue更新，已全部列入上表。

---

## 4. 重要 PR 进展（精选10条）

| # | 标题 | 作者 | 核心变更 | 影响领域 | 链接 |
|---|------|------|----------|----------|------|
| #222786 | feat(chat): keep chatting while a workflow finishes in the background | @daniel-lxs | 支持在工作流后台完成时继续对话，原执行及审批保持不变，避免重复写入。 | 聊天、会话状态、工作流 | [查看](https://github.com/openclaw/openclaw/pull/222786) |
| #225404 | improve(ui): avoid parsing live session updates twice per list check | @vincentkoc | Web UI 检查会话更新时避免重复读取/拷贝主会话，降低列表检查开销。 | Web UI、性能 | [查看](https://github.com/openclaw/openclaw/pull/225404) |
| #225403 | fix(models): keep discovery metadata out of provider setup config | @vincentkoc | 防止运行时发现元数据（如参数量、能力）污染模型提供商设置配置，保持 CLI/引导设置可写。 | 模型、llama-cpp、omlx | [查看](https://github.com/openclaw/openclaw/pull/225403) |
| #225402 | fix(trajectory): let finished turns release memory during background cleanup | @jalehman | 修复已完成回合在后台清理期间仍被保留的内存泄漏风险。 | 轨迹、内存管理 | [查看](https://github.com/openclaw/openclaw/pull/225402) |
| #225401 | fix: release completed replies after settlement waits time out | @jalehman | 回复等待超时后释放已完成回复的状态，避免内存中悬挂引用。 | 会话状态、内存 | [查看](https://github.com/openclaw/openclaw/pull/225401) |
| #225405 | fix(agents): let participant turns request tools instead of refusing | @jalehman | 共享会话中受邀参与者可请求工具，而非被直接拒绝，改善多参与者协作体验。 | Agent、多参与者会话 | [查看](https://github.com/openclaw/openclaw/pull/225405) |
| #225407 | fix(microsoft-foundry): preserve explicit backing models across selection | @vincentkoc | 修复 Foundry 部署显示名与后端模型 ID 被错误替换的问题，避免模型指令错配。 | 认证提供商、microsoft-foundry | [查看](https://github.com/openclaw/openclaw/pull/225407) |
| #225074 | fix: keep Talk working after switching speech providers | @roboclaw-bot | 修复 macOS/iOS 切换语音提供商后，语音和模型覆盖仍沿用旧设置的问题。 | iOS、macOS、Talk 语音 | [查看](https://github.com/openclaw/openclaw/pull/225074) |
| #225384 | fix: keep Telegram report history in the selected topic | @roboclaw-bot | 修复 Telegram 定时报告更改 `--thread-id` 后，对话路由仍选旧话题导致报告保存位置错误。 | Telegram、频道 | [查看](https://github.com/openclaw/openclaw/pull/225384) |
| #225217 | fix(cron): release the worker when the enabled scheduler is empty | @vincentkoc | 空 cron 存储启用时释放 worker 租约，允许 SQLite 所有者在内存压力下退役 worker。 | Cron、调度器、SQLite | [查看](https://github.com/openclaw/openclaw/pull/225217) |

---

## 5. 功能需求趋势

从近期 Issue 与 PR 中可观察到以下社区关注方向：

1. **知识库语义搜索**：#206611 提出的 opt-in 向量搜索反映用户希望超越关键词匹配，实现基于语义的知识检索，且倾向于复用现有嵌入提供商以降低集成成本。
2. **消息调度与 UX 便利性**：#225355 的“稍后发送”及额度重置预设，显示用户希望在控制台内直接完成消息时序管理，而非依赖外部 Automation。
3. **多端语音与输入稳定性**：iOS Safari 自动填充（#217545）和 Talk 语音提供商切换（#225074）问题表明，移动端输入与语音交互的细节打磨是当前痛点。
4. **后台作业与会话状态隔离**：#222786（后台工作流聊天）和 #131166（审批超时误判）均围绕“主会话不受后台任务干扰”展开，社区对会话状态一致性要求较高。

---

## 6. 开发者关注点

1. **CI/CD 性能与资源占用**：#225398（SQLite CI 编译器别名重复解析）和 #225408（减少 CI 规划阶段编译器启动）显示开发者正在优化构建流水线，减少冗余进程与临时数组分配。
2. **内存泄漏与生命周期管理**：多个 PR（#225402、#225401、#213888）针对已完成回合、超时回复及 Bun 测试进程中的内存保留问题进行清理，说明内存压力是当前维护重点。
3. **模型提供商配置纯净度**：#225403 强调不应将运行时发现元数据写入设置配置，避免严格配置写入器拒绝设置；#225407 则关注 Foundry 显示名与后端模型 ID 的映射正确性。
4. **移动端与跨平台细节**：iOS Safari 自动填充、macOS/iOS 语音提供商切换、Telegram 话题路由等问题提示，跨平台客户端的边缘场景仍需更多回归测试与真机验证。
5. **安全与审计**：#217975 提升 `openclaw security audit` 对可变发送方身份的覆盖，#225393 涉及 macOS 卸载时不应误删无关 LaunchAgent/SSH 隧道，安全与权限边界受到持续关注。

---

**日报生成时间**: 2026-12-17  
**数据覆盖范围**: GitHub 过去24小时更新（Issues 6条，PR 50条，Releases 2个）

:::
