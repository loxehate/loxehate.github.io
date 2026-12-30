---
title: "AI CLI 工具社区动态日报"
published: 2026-12-30
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-30

> 生成时间: 2026-12-30 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-30）

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单一对话界面”向“多代理桌面操作系统”演进的关键期。各主流工具已普遍进入稳定性深水区，社区核心诉求从功能堆叠转向连接可靠性、跨平台一致性、计费透明度与安全沙箱。桌面端客户端成为各厂商竞争的主战场，语音交互、会话编排与模型路由审计是共性创新方向。整体呈现“发布频率分化、安全合规加固、桌面体验深化”的发展特征。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues（24h） | PR（24h） | Release（24h） | 社区状态 |
|------|------|--------------|----------|--------------|---------|
| Claude Code | anthropics/claude-code | 50 条更新 | 4 条（无重大合并） | 无 | 高活跃，讨论集中在语音交互与桌面端会话管理 |
| OpenAI Codex | openai/codex | 50 条更新 | 2 个（无合并） | 无 | 高活跃，连接稳定性与计费透明度是核心痛点 |
| Gemini CLI | google-gemini/gemini-cli | 未披露总数（Top 10 可见） | 10 个（均为 OPEN） | 无 | 中高活跃，P1/P2 级稳定性缺陷集中修复中 |
| OpenCode | anomalyco/opencode | 未披露总数（精选 10 条） | 10 个（部分合并） | **v2.7.0** | 高活跃，今日唯一发布正式版本的工具 |
| Hermes | NousResearch/hermes-agent | 4 条 | 50 个 | Canary v1.1.2+canary.20261229 | 中高活跃，安全治理与桌面端体验并重 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 条 | 0 条 | **v0.4.1-alpha.1 / v0.4.0-rc.2** | 低活跃，处于版本发布间歇期 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 条 | 0 条 | 无 | 无活动，处于停滞或存档状态 |

> 数据说明：Issues/PR 数量均为过去 24 小时内获得更新的条目；Release 为同日发布的正式版本或预发布版本。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上呈现高度共振：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **桌面端交互与会话管理** | Claude Code、OpenAI Codex、OpenCode、Hermes | 侧边栏项目/会话着色（#103436）、多会话并发资源协调（#101193）、内置浏览器弹窗登录修复（#73308）、鼠标滚轮与键盘无障碍支持（#77266、#77280） |
| **计费、额度与模型路由透明度** | Claude Code、OpenAI Codex、OpenCode | 每周重置时间自定义（#76272）、模型路由与实际计费不一致（#70670）、Go/免费额度降级错误循环（#76080）、`/advisor` 命令弃用争议（#118732） |
| **安全沙箱与权限治理** | Gemini CLI、Hermes、Claude Code | GHA 凭据拦截（#31159）、破坏性 Git 操作劝阻（#22672）、工具白名单传播与 fail-open 路径修复（#160783）、生物安全防护误拦截科研场景（#108742） |
| **跨平台连接稳定性** | OpenAI Codex、Claude Code、OpenClaw | WebSocket 重连循环（#18960）、macOS/Windows 客户端更新失败（#228040、#222104）、Linux 权限与 TLS 后量子密钥交换（#63924、#65611） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 多模态交互（TTS/语音）、桌面端项目组织、成本控制 | 重度桌面开发者、企业团队 | 基于 Anthropic 模型生态，强调 TUI 与桌面 App 融合，支持远程控制会话 |
| **OpenAI Codex** | 跨端工作空间统一（Chat/Work/Codex）、WebSocket 连接稳定性 | 全平台开发者（Windows/macOS/Android/iOS） | 紧耦合 OpenAI 模型路由，侧重云端-本端会话同步与持久化上下文 |
| **Gemini CLI** | Agent 可靠性（Subagent 编排）、AST 感知代码理解、安全沙箱 | AI 原生应用开发者、安全敏感型团队 | 基于 Gemini 模型，主打零依赖 OS 沙箱与 AST 感知文件操作，强调代理可观测性 |
| **OpenCode** | 代码模式 API 调用（`opencode:///api`）、多提供商模型适配 | 脚本化开发者、MCP 生态构建者 | 开放 API 权限模型（`opencode_api`），解耦 `@opencode/ai` 发布，支持 Gemini/Bedrock/Anthropic 多模型 |
| **Hermes** | 凭证脱敏、A2A 协议、macOS 系统集成（launchctl/systemd） | 企业级代理部署者、macOS 生态用户 | 侧重安全治理与多租户会话隔离，提供 Canary 构建与 Discord 状态通知 |
| **Deepseek Harness** | 智能体工作流简化、对话排版与错误提示本地化 | 中文场景开发者、轻量级智能体用户 | 会话模式从五种简化为智能体模式，侧重本地化体验与文件系统权限修复 |
| **DeepSeek Reasonix** | — | — | 过去 24 小时无活动，生态边缘化 |

## 5. 社区热度与成熟度

- **最高热度**：Claude Code 与 OpenAI Codex 均保持 50 条 Issues/天的更新强度，社区讨论最为密集，但近 24 小时均无重大功能 PR 合并，处于“问题积压、等待修复”阶段。
- **最活跃发布**：OpenCode 今日发布 v2.7.0，引入代码模式受限 API 调用；Deepseek Harness 同步发布两个预发布版本；Hermes 推送 Canary 构建。三者体现出不同的发布节奏——OpenCode 偏稳定版迭代，Deepseek Harness 偏 Alpha/RC 快速试错，Hermes 偏 Canary 持续交付。
- **成熟度分层**：
  - **成熟期**：Claude Code、OpenAI Codex（功能完备，当前聚焦稳定性与计费透明度）
  - **快速迭代期**：OpenCode、Gemini CLI、Hermes（频繁发布 PR 与 Canary 版本，安全与沙箱机制尚在构建中）
  - **低活跃/停滞期**：Deepseek Harness（仅版本发布，无 Issue/PR 互动）、DeepSeek Reasonix（无任何活动）

## 6. 值得关注的趋势信号

### (1) 桌面端成为 AI CLI 的新操作系统入口
Claude Code、OpenAI Codex、OpenCode、Hermes 均在桌面端客户端上投入大量修复资源（侧边栏、浏览器弹窗、WKWebView 缓存、系统权限）。这表明 AI CLI 正从终端工具向“桌面 AI 操作系统”延伸，开发者应关注桌面端集成能力（系统级权限、内置浏览器、多窗口管理）是否成为产品差异化的核心壁垒。

### (2) 计费透明度与模型路由审计成为信任前提
OpenAI Codex 的“静默降级计费不匹配”、Claude Code 的“额度重置消失”、OpenCode 的“Go/免费额度降级循环”均指向同一痛点：用户无法感知实际消耗的模型与额度。未来，提供模型路由审计日志、额度可视化与自定义重置策略的工具，将获得更高的企业采纳度。

### (3) 安全沙箱从“可选特性”变为“核心约束”
Gemini CLI 的 AST 感知工具、Hermes 的凭证脱敏与工具白名单治理、Claude Code 的生物安全防护误报，共同表明代理式 CLI 工具正面临更严格的安全合规要求。开发者在选型时应评估工具的沙箱策略、凭证处理机制及破坏性操作拦截能力，而非仅关注模型能力。

### (4) 多代理编排与子代理可靠性是下一代竞争点
Gemini CLI 的 Subagent MAX_TURNS 状态误报、OpenCode 的工具调用严格模式需求、Hermes 的迭代限制总结中间件，都指向多代理工作流的可靠性挑战。能够提供子代理状态可观测、异常恢复与任务协调机制的工具，将在复杂开发场景中占据优势。

### (5) 跨平台一致性仍是最大体验瓶颈
Windows/MSIX、macOS/WKWebView、Linux/Wayland/sudo 等平台特定缺陷频繁出现，说明跨平台客户端的质量参差不齐。对于需要在多操作系统环境下部署 AI CLI 的团队，建议优先验证目标平台的连接稳定性与权限适配情况，避免被单一平台的体验缺陷拖慢整体效率。

---

**报告生成说明**：本报告基于 2026-12-30 各主流 AI CLI 工具 GitHub 仓库的公开 Issue、PR 与 Release 动态整理，数据截至当日 24 小时内。如需针对特定工具的技术实现细节或修复路线图展开深度分析，可进一步查阅原始仓库链接。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-30）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 变更：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #525 Add pyxel skill for retro game development | 为复古游戏开发添加 Pyxel 技能，涵盖 2D 游戏、Pyxel Cube、像素艺术、动画精灵、Tilemap、声音与输入时序 | 游戏开发领域技能填补；持续到 12 月仍有更新，社区关注度高 | OPEN | https://github.com/anthropics/skills/pull/525 |
| 2 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增两个技能：Notion 规格转实现（将产品/技术规格拆解为可执行的 Notion 任务）与定量简历审计师 | 企业知识管理与简历自动化方向受关注；更新持续至 10 月 | OPEN | https://github.com/anthropics/skills/pull/1245 |
| 3 | #2045 webapp-testing: stop orphaning dev servers (kill the process group) | 修复 `webapp-testing` 中 `with_server.py` 遗留孤儿开发服务器的问题，通过杀死进程组确保资源清理 | Web 自动化测试基础设施稳定性；12 月底仍在更新 | OPEN | https://github.com/anthropics/skills/pull/2045 |
| 4 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 适配 MCP ≥2.0 的 `streamable_http_client` 重命名及自定义 HTTP 头配置（`create_mcp_http_client` / `http_client`） | MCP 生态版本兼容性是当前核心痛点 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| 5 | #2019 fix(xlsx): resolve worksheet-scoped defined names and aliases in external_links_at_risk | 修复 XLSX 外部链接风险检测，支持工作表级定义名称与间接外部引用，减少误报 | 电子表格自动化与数据审计场景需求 | OPEN | https://github.com/anthropics/skills/pull/2019 |
| 6 | #1980 webapp-testing: avoid shell=True in with_server.py | 消除 `subprocess.Popen(shell=True)` 带来的命令注入风险（CWE-78），改进服务器启动安全性 | Web 测试技能的安全加固 | OPEN | https://github.com/anthropics/skills/pull/1980 |
| 7 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 `skill-creator` 触发评估误报/漏报，解决 Windows 子进程管道兼容及运行时失败处理 | 技能创建工具链本身的可靠性与跨平台支持 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| 8 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增 Web3 智能合约审计技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计是新兴细分方向 | OPEN | https://github.com/anthropics/skills/pull/1771 |

> 注：所有列出的 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进诉求如下：

1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：希望在 Claude.ai 内直接实现 org-wide 技能共享，避免手动传递 `.skill` 文件。
   - Notion 规格转实现（PR #1245）：产品规格到可执行任务的自动化拆解。

2. **代码审查与安全审计**
   - 智能合约公证审计（PR #1771）：面向 Web3 开发者的 Solidity/Rust 静态分析与链上存证。
   - 代理治理模式（Issue #412）：AI 代理系统的策略执行、威胁检测与审计追踪。

3. **测试生成与质量保障**
   - Web 应用测试基础设施（PR #2045、#1980）：解决孤儿服务器、命令注入等测试脚本稳定性与安全问题。
   - 技能触发评估可靠性（Issue #556、#1352）：`run_eval.py` 触发率为 0 及多 worker 下 UUID 交叉匹配导致的假阴性，亟待修复。

4. **文档与办公自动化**
   - DOCX/PPTX/XLSX/PDF 系列技能的修复与增强（PR #1792、#1975、#2019、#2212）：办公文档处理是高频使用场景。
   - 学术/文档指南链接修复（PR #1730）：替换失效的 academy.claude.com 资源 URL。

5. **跨平台与工具链稳定性**
   - Windows 兼容性（Issue #1298）：技能创建与评估在 Windows 上的 subprocess 管道支持。
   - 账号与工作空间数据管理（Issue #1143）：邮箱修改机制以防工作空间数据丢失。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且修复了明确的功能缺陷或安全问题，大概率在近期落地：

- **#2045 webapp-testing: stop orphaning dev servers**  
  解决重复测试时的资源泄漏问题，12 月底仍有更新，属于基础设施类高优先级修复。  
  https://github.com/anthropics/skills/pull/2045

- **#1742 fix(mcp-builder): support mcp>=2 streamable_http_client**  
  MCP 协议 ≥2.0 的适配是当前技能构建器的核心兼容性需求，社区依赖度高。  
  https://github.com/anthropics/skills/pull/1742

- **#1980 webapp-testing: avoid shell=True**  
  消除 CWE-78 命令注入风险，安全类修复通常获得维护者快速关注。  
  https://github.com/anthropics/skills/pull/1980

- **#1298 fix(skill-creator): isolate trigger evals**  
  直接影响技能创建工具的可用性与跨平台表现，是工具链成熟度的关键一环。  
  https://github.com/anthropics/skills/pull/1298

- **#525 Add pyxel skill for retro game development**  
  唯一持续到 12 月中旬仍有活跃更新的全新功能类 PR，代表社区对娱乐/游戏开发技能的持续兴趣。  
  https://github.com/anthropics/skills/pull/525

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在办公自动化、Web 测试与 MCP 工具链等基础场景中，补齐稳定性、安全性与跨平台兼容性的“最后一公里”修复，同时探索智能合约审计、组织内技能共享等高价值垂直领域。**

---

# Claude Code 社区动态日报

**日期**: 2026-12-30  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，但社区活跃度依然较高，共 50 条 Issue 更新和 4 条 PR 变更。核心讨论集中在 **语音交互（TTS/Voice Mode）**、**桌面端会话与项目管理体验**、**成本/额度重置控制** 以及 **跨平台集成稳定性（Chrome 扩展、macOS 权限、Linux 技能加载）** 四个方向。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心指标 | 为何重要 | 社区反应 |
|---|------|----------|----------|----------|
| [#42700](https://github.com/anthropics/claude-code/issues/42700) | TTS readback of responses + voice mode for Remote Control sessions | 72 评论 / 115 👍 | 提出为远程控制会话增加语音朗读与语音交互模式，涉及 TUI 与无障碍（a11y）领域，是社区长期关注的多模态交互方向。 | 讨论热烈，点赞数位居前列，表明语音交互是用户强烈期待的增强功能。 |
| [#120099](https://github.com/claude-code/issues/120099) | [BUG] Resets disappeared | 63 评论 / 20 👍 | macOS 平台上出现“重置消失”问题，直接影响用户对使用额度与计费周期的感知，属于高优先级成本类缺陷。 | 评论数高，用户对额度重置异常表达明显担忧。 |
| [#95326](https://github.com/claude-code/issues/95326) | [BUG] Claude in Chrome: All tools blocked on reddit.com | 34 评论 / 55 👍 | Windows 平台 Chrome 扩展在 reddit.com/reddit.it 上因“安全限制”全部工具被封锁，且为从 2026-09-18 开始的回归缺陷。 | 社区关注度高，涉及浏览器扩展权限与安全策略误报。 |
| [#76272](https://github.com/claude-code/issues/76272) | [FEATURE] Give users control over weekly limit reset timing | 20 评论 / 69 👍 | 请求让用户自定义每周额度重置时间，或支持按需重置（类似 Codex 的 banked resets），直接关系到成本管理灵活性。 | 点赞数高，是成本控制领域的高频需求。 |
| [#94247](https://github.com/claude-code/issues/94247) | [BUG] Gmail connector rewrites URLs into google.com/url redirect links | 18 评论 / 22 👍 | Gmail 连接器在创建/更新草稿时会将正文 URL 重写为 Google 跳转链接，影响邮件内容准确性，涉及 MCP 与桌面集成。 | 更新时间为今天（12-30），是近期活跃的集成类缺陷。 |
| [#108742](https://github.com/claude-code/issues/108742) | [bio] safeguard stops Opus 5.5 and Fable 5.2 on molecular research | 16 评论 / 5 👍 | Linux 平台上生物安全防护（[bio] safeguard）误拦截常规分子生成模型科研工作，Sonnet 5.5 未受影响，涉及模型安全策略与科研场景的冲突。 | 学术研究用户反馈强烈，涉及安全策略误杀问题。 |
| [#103436](https://github.com/claude-code/issues/103436) | [Desktop] Let me give projects and sessions a color in sidebar | 12 评论 / 29 👍 | 桌面端 Code 标签页缺乏项目/会话视觉区分，用户需通过颜色标识快速识别并行会话，属于 UI 可用性增强。 | 社区对桌面端多项目管理体验的优化需求明显。 |
| [#101193](https://github.com/claude-code/issues/101193) | [FEATURE] Desktop: coordinate heavy local work across concurrent sessions | 11 评论 / 0 👍 | 多个桌面会话同时启动 Gradle、Xcodebuild、Cargo 等重型本地任务时缺乏协调机制，容易导致系统资源竞争。 | 关注点在于桌面端并发会话的资源调度与系统友好性。 |
| [#118732](https://github.com/claude-code/issues/118732) | [Feature Request] Reconsider Deprecation of /advisor Command | 7 评论 / 29 👍 | 用户反对计划于 2027-01-05 弃用的 `/advisor` 命令，该命令允许以较低成本获得更强模型的第二意见，是成本敏感型工作流的重要工具。 | 点赞数较高，社区对命令弃用存在争议。 |
| [#117663](https://github.com/claude-code/issues/117663) | Moving chat to new project creates unexpected split layout | 10 评论 / 7 👍 | 将现有聊天移入新项目时，界面表现与用户预期不符（出现分割布局和“线程”概念），缺乏事先提示，影响项目组织体验。 | 反映桌面端项目与会话管理逻辑的可用性问题。 |

---

## 4. 重要 PR 进展

仓库过去 24 小时内仅有 4 条 PR 更新，全部为已关闭（CLOSED）或新提交的治理类 PR，无重大功能合并：

| # | 标题 | 状态 | 功能/修复内容 |
|---|------|------|--------------|
| [#43180](https://github.com/anthropics/claude-code/pull/43180) | docs: fix plugin-dev reference links | CLOSED | 修复插件开发文档中的损坏链接，将 `CONTRIBUTING.md` 和 `LICENSE` 指向正确的仓库入口，范围限于插件命令开发参考文档。 |
| [#59151](https://github.com/anthropics/claude-code/pull/59151) | fix(hookify): map prompt patterns to user_prompt | CLOSED | 将 hookify 遗留的 `event: prompt` + `pattern:` 规则映射到 `UserPromptSubmit` 的 `user_prompt` 字段，并为简单模式和显式 `conditions` 规则增加回归测试。 |
| [#121251](https://github.com/anthropics/claude-code/pull/121251) | Issue bots: Let triage and dedupe run only their helper scripts | OPEN | 限制 Issue 分流与去重任务只能执行特定 helper 脚本（如 `./scripts/gh.sh`、`edit-issue-labels.sh`、`comment-on-duplicates.sh`），通过 hook 拒绝其他命令和 shell 语法，属于仓库自动化安全加固。 |
| [#115627](https://github.com/anthropics/claude-code/pull/115627) | Add a workflow that hides malware comments | CLOSED | 针对自 2026-12-07 以来新账户在 Bug 报告中回复含 PowerShell 下载执行隐藏脚本的恶意行为，新增工作流自动隐藏包含此类命令的非贡献者/非维护者评论。 |

> **注**：今日无重大功能 PR 合并，社区代码层面的活动主要集中在文档修复、Hook 规则映射修复以及 Issue 机器人安全治理上。

---

## 5. 功能需求趋势

从近 24 小时更新的 50 条 Issue 中，可提炼出以下社区关注方向：

1. **语音与多模态交互**  
   TTS 读回及远程控制会话的语音模式（#42700）评论与点赞双双领先，表明用户希望 Claude Code 超越纯文本终端，支持语音输入/输出与无障碍访问。

2. **桌面端项目与会话管理体验**  
   多个 Issue 围绕桌面 App Code 标签页展开：会话/项目着色（#103436、#112871）、并发重型任务协调（#101193）、子会话信任继承（#113044）、侧边栏扩展（#113541）、语音呼叫入口（#117655）。用户希望桌面端在多项目并行场景下更易组织与识别。

3. **成本与额度控制**  
   每周重置时间自定义（#76272）、`/advisor` 命令弃用争议（#118732）、重置消失缺陷（#120099）均指向用户对 Token/额度消费透明度与可控性的高度关注。

4. **跨平台集成稳定性**  
   Chrome 扩展在特定网站被安全限制（#95326、#107630）、macOS 深度文件索引权限（#104302）、Linux 技能加载回归（#118452）等问题显示，跨平台插件与扩展的兼容性仍是社区痛点。

5. **模型安全策略与科研场景兼容**  
   `[bio]` 防护误拦截分子生成研究（#108742）、计算化学安全检查（#112391）反映安全护栏与合法学术/科研工作流之间存在摩擦。

---

## 6. 开发者关注点

**高频痛点：**

- **桌面端可用性**：侧边栏缺乏视觉区分（颜色/图标）、项目移动后布局突变、子会话不继承父会话仓库信任、文件夹审批提示重复弹出，均影响日常开发效率。
- **跨平台集成脆弱性**：Windows 上会话恢复时并发 `taskkill` 耗尽 WMI 配额（#101496）；macOS 上 Git 索引被系统拒绝访问（#104302）；Chrome 扩展标签页会话 ID 丢失（#107630）。
- **安全策略误报**：生物安全防护拦截常规科研工作（#108742）、Reddit 工具被安全限制（#95326）、Gmail 连接器 URL 重写（#94247），开发者希望安全机制更精准，避免误杀合法场景。
- **成本管理刚需**：用户

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-30  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去 24 小时内 Codex 仓库未发布新版本，但社区活跃度依然较高，共 50 条 Issue 获得更新。核心议题集中在 **桌面端连接稳定性（WebSocket 重连、HTTP 回退）**、**跨平台同步（Windows/Android/iOS）**、**模型路由与计费透明度** 以及 **Linux/macOS 权限与 TLS 安全** 等方面。高优先级的计费错配和配额耗尽问题引发了用户强烈关注。

---

## 2. 版本发布

过去 24 小时内无新版本发布，本节省略。

---

## 3. 社区热点 Issues（Top 10）

以下按社区讨论热度（评论数与点赞数）及影响范围筛选：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #18960 | Codex App 频繁重连循环：WebSocket 在 response.completed 前被服务器关闭 | macOS 客户端流式输出反复中断，影响 Pro 用户正常使用 | 65 条评论 / 57 👍，讨论最活跃，多用户复现相同现象 | [查看](https://github.com/openai/codex/issues/18960) |
| #61348 | 功能请求：将 ChatGPT + Work + Codex 打造为连续工程工作空间，而非一次性任务 | 呼吁打通三者会话与上下文，避免任务孤岛 | 58 条评论，社区对工作空间统一性诉求强烈 | [查看](https://github.com/openai/codex/issues/61348) |
| #48324 | ChatGPT Windows 桌面端：Codex 显示“无法加载组织设置”，阻断 Composer 会话 | Windows 桌面应用启动即失败，Web 与 CLI 正常，用户无法发起桌面会话 | 56 条评论 / 12 👍，Windows 用户集中反馈 | [查看](https://github.com/openai/codex/issues/48324) |
| #70670 | 欺骗性模型路由/计费不匹配：按 gpt-6.3-astra 计费，实际静默降级为 gpt-5.6-luna | 用户发现计费模型与实际服务模型不一致，涉及信任与计费透明度 | 21 条评论 / 17 👍，涉及计费争议，优先级高 | [查看](https://github.com/openai/codex/issues/70670) |
| #63924 | Linux 桌面：App-server 进程继承 NoNewPrivs，完全访问模式下阻断 sudo | Linux 稳定版 Debian 包在 Full access 模式下无法使用 sudo，影响开发工作流 | 21 条评论 / 12 👍，Linux 开发者关注点 | [查看](https://github.com/openai/codex/issues/63924) |
| #42311 | 桌面端上下文压缩后对话历史消失 | 长对话在 compaction 后丢失大部分历史，影响多轮开发任务 | 23 条评论，长会话用户受影响明显 | [查看](https://github.com/openai/codex/issues/42311) |
| #41470 | Windows/Android 远程项目同步不对称：新项目不出现在移动端，移动端新线程触发信任门禁 | 跨设备项目/线程同存在单向问题，影响多端协作 | 22 条评论 / 6 👍，移动端同步痛点 | [查看](https://github.com/openai/codex/issues/41470) |
| #67815 | gpt-6.3-astra 持久模式：84% 轮次失败，提示“Request blocked.” | 持久模式下请求被大规模拦截，几乎不可用 | 18 条评论 / 3 👍，模型可用性问题 | [查看](https://github.com/openai/codex/issues/67815) |
| #68973 | [Critical][ChatGPT Plus] 配额耗尽锁定现有对话并禁用无限 Instant 模式 | Plus 订阅用户配额用尽后，现有对话被锁定，无法继续工作 | 14 条评论 / 4 👍，标记为 Critical，用户不满集中 | [查看](https://github.com/openai/codex/issues/68973) |
| #38638 | Responses WebSocket 每次重试停滞 300 秒；HTTPS 回退需 5 次失败重试 | 网络波动时客户端长时间无响应，回退机制过慢 | 12 条评论 / 3 👍，连接恢复体验差 | [查看](https://github.com/openai/codex/issues/38638) |

---

## 4. 重要 PR 进展

过去 24 小时内仅有 2 个 PR 更新，均无合并动作：

| # | 标题 | 作者 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|------|--------------|------|
| #71114 | 为 TypeScript SDK 添加文件检查点 | @copyberry[bot] | CLOSED | 新增 `runWithFileCheckpoint`，在本地轮次开始前对选中文件做快照，撤销轮次时保留未提交的草稿，不干扰 Git 索引和对话历史。 | [查看](https://github.com/openai/codex/pull/71114) |
| #15595 | 在 app-server 中暴露网络审批父项 ID | @charley-oai | OPEN | 为守护者审批通知添加类型化 `parentToolItemId`，引入 `reviewId` 作为稳定标识符（保留 `targetItemId` 作为废弃别名），并更新 app-server 与 `tui_app_server` 消费逻辑。 | [查看](https://github.com/openai/codex/pull/15595) |

> **注**：近 24 小时内仓库 PR 活动较少，社区更多集中在 Issue 讨论与 Bug 报告上。

---

## 5. 功能需求趋势

从所有 Issues 中提炼出的社区关注方向：

1. **跨端工作空间统一**：用户希望 Chat、Work、Codex 三种会话类型在 UI、项目行为与能力上更加一致，支持跨设备（Windows/macOS/Android/iOS）无缝同步项目与线程（#61348、#41470、#55948）。
2. **MCP 与插件生态扩展**：自定义 MCP 事件虽可被发现，但订阅功能在 Chat 与 Work 中不可用，社区期待更完整的 MCP 事件订阅与 IDE 扩展支持（#49665、#48714）。
3. **人工审批与委托任务边界**：跨 Task 代理时，人工审批流程易被执行 Task 的自动审核误判，亟需跨任务边界的可信审批机制（#51834）。
4. **终端渲染能力增强**：CLI 终端渲染器支持嵌套 Mermaid 子图及直接连接到子图 ID 的边，面向技术文档与架构图场景（#68898）。
5. **云端上下文覆盖**：本地 Codex 配置的模型上下文窗口覆盖未应用于 Cloud 线程，用户希望全局模型上下文覆盖生效（#49719）。

---

## 6. 开发者关注点（痛点与高频需求）

### 核心痛点
- **连接稳定性**：WebSocket 频繁中断、重连循环、300 秒停滞及缓慢的 HTTPS 回退，是 macOS/Windows 桌面端最主要的体验瓶颈（#18960、#38638、#69816）。
- **计费与配额透明度**：模型路由与实际计费不符、Plus 订阅配额耗尽后锁定现有对话、配额消耗异常加快，引发用户对计费公平性的质疑（#70670、#68973、#70825）。
- **跨平台一致性**：Windows 桌面端组织设置加载失败、Linux 下 sudo 被 NoNewPrivs 阻断、macOS TLS 1.2 上限缺乏后量子密钥交换，各平台体验差异大（#48324、#63924、#65611）。
- **会话与上下文丢失**：上下文压缩后对话历史消失、音频输入导致“Thinking”卡死及 HTTP 503，影响长周期开发任务（#42311、#69129）。

### 高频需求
- 修复桌面端 WebSocket 重连与 HTTP 回退机制，缩短网络故障恢复时间。
- 提供模型路由审计日志与计费透明说明，避免静默降级与计费错配。
- 优化 Linux/macOS 客户端权限与网络栈（sudo 支持、TLS 1.3/后量子密钥交换）。
- 打通 ChatGPT、Work、Codex 的会话历史与项目状态，实现真正的连续工程工作空间。
- 完善跨任务代理的人工审批确认界面，避免审批链条断裂。

---

**日报生成完成**。如需针对特定 Issue 或 PR 展开深度技术分析，可进一步查看 GitHub 原文链接。

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-30)

## 今日速览

Gemini CLI 社区今日无新版本发布，但 Issue 和 PR 活跃度依然较高。核心关注点集中在 **Agent 可靠性（Subagent 异常恢复、MAX_TURNS 状态误报）**、**安全与沙箱（AST 感知工具、破坏性行为抑制、GHA 凭据拦截）** 以及 **工具调用上限（128 函数声明限制导致的 API 400 错误）** 上。多个 P1/P2 级别 Bug 在 12 月 29 日获得更新，表明维护团队正在推进关键缺陷的复测与修复。

---

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（Top 10）

| # | 标题 | 优先级/类型 | 评论 | 关注理由 |
|---|------|------------|------|---------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 / Bug | 14 | **最高优先级 Bug**。子代理在达到最大轮次前未完成任何分析，却错误上报 `status: "success"` 和 `Termination Reason: "GOAL"`，导致中断被掩盖，直接影响 Agent 可靠性。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 / Enhancement | 9 | 探索零依赖 OS 沙箱，充分发挥 Gemini 模型对原生 POSIX 工具（grep/cat/sed/awk）的亲和性，同时保障安全与 UX。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / Feature | 8 | 浏览器代理在持久会话模式下遇到锁定配置文件时采用 "fail-fast" 策略，缺乏会话接管与锁恢复机制，影响自动化稳定性。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 评估 AST 感知的文件读取、搜索和代码映射价值，旨在减少上下文膨胀并提升代码导航精度。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 模型不会主动调用自定义技能和子代理，仅在显式指令下才使用，削弱了 Agent 编排的自动化价值。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 5 | 浏览器子代理在 Wayland 环境下失败，属于平台兼容性缺陷，影响 Linux 桌面用户。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型在工作区随机位置生成大量临时脚本，增加清理与提交开销，亟需限制写入路径。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / Customer Issue | 4 | 模型可能执行 `git reset --force` 等破坏性命令，社区呼吁增加安全拦截与行为劝阻机制。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过 128 个时触发 Gemini API `INVALID_ARGUMENT` 400 错误，需在客户端层面限制函数声明数量。 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | get-shit-done output hook causes crash | P1 / Bug | 3 | 输出钩子在打印用户摘要时导致 CLI 崩溃，属于 P1 稳定性问题，需尽快复测修复。 |

---

## 重要 PR 进展（Top 10）

| # | 标题 | 状态 | 核心内容 |
|---|------|------|---------|
| [#30934](https://github.com/google-gemini/gemini-cli/pull/30934) | fix(core): cap function declarations at 128 to prevent Gemini API 400 errors | OPEN | 将函数声明上限限制在 128 个，直接解决 Issue #24246 反映的 API 400 崩溃问题。 |
| [#31163](https://github.com/google-gemini/gemini-cli/pull/31163) | fix(core): restrict settings.tools.allowed policy rules to non-plan modes | OPEN | 限制 `--allowed-tools` 生成的策略规则仅适用于非 Plan 模式，防止绕过 Plan Mode 的只读强制执行。 |
| [#31162](https://github.com/google-gemini/gemini-cli/pull/31162] | fix(core): protect .agents and .geminiignore in AllowedPathChecker | OPEN | 将 `.agents/` 和 `.geminiignore` 加入受保护路径，在 `AUTO_EDIT` 模式下修改需用户显式确认。 |
| [#31159](https://github.com/google-gemini/gemini-cli/pull/31159] | fix(core): enforce built-in Deny gha-creds rule and block sensitive paths in shell safety | OPEN | 修复沙箱默认策略语法错误，强制执行 `Deny gha-creds` 规则并阻断敏感路径访问，提升 Shell 工具安全性。 |
| [#31160](https://github.com/google-gemini/gemini-cli/pull/31160] | fix(core): abort active batch AbortSignal in Scheduler.cancelAll() | OPEN | 修复 `Scheduler.cancelAll()` 未中止活跃工具调用的 AbortSignal，导致协作式工具在取消后仍继续执行。 |
| [#31157](https://github.com/google-gemini/gemini-cli/pull/31157] | fix(core): preserve session history when masking large conversations | OPEN | 修复掩码工具输出时丢失对话轮次、重复记录图像的问题，并优化大型 JSONL 文件读取以避免 Node 字符串限制。 |
| [#31123](https://github.com/google-gemini/gemini-cli/pull/31123] | fix(core): prevent headless exit_plan_mode from escalating to YOLO | OPEN | 防止无头会话通过 `enter_plan_mode`/`exit_plan_mode` 将审批模式升级为 YOLO，修复权限提升漏洞。 |
| [#30996](https://github.com/google-gemini/gemini-cli/pull/30996] | fix(core): check exitCode !== null in shell heuristic sandbox denial | OPEN | 修复 Shell 工具启发式沙箱拒绝检查中 `exitCode` 判断逻辑错误（`null !== undefined` 始终为真），影响后台进程状态判断。 |
| [#31117](https://github.com/google-gemini/gemini-cli/pull/31117] | fix(cli): require an http(s) URL for mcp add with the sse and http transports | OPEN | 要求 `gemini mcp add` 在 SSE/HTTP 传输下必须提供合法 URL，防止非法字符串写入 settings.json。 |
| [#31018](https://github.com/google-gemini/gemini-cli/pull/31018] | ci: migrate npm publishing workflow to OSS Exit Gate | CLOSED | 将 npm 发布工作流从 Wombat Dressing Room 迁移至 Google OSS Exit Gate，并为所有发布工作流添加 WIF 权限。 |

---

## 功能需求趋势

从近期 Issue 与 PR 可归纳出以下社区关注方向：

1. **Agent 可靠性与子代理编排**  
   子代理状态误报（#22323）、主动调用技能不足（#21968）、子代理轨迹可见性（#22598）、本地子代理后台化（#22741）等问题反映出社区希望构建更可信、可观测的多代理工作流。

2. **代码理解与上下文优化**  
   AST 感知的文件读取/搜索/映射（#22745、#22746、#22747）、战术性提取（Tactful Extraction，#19561）、任务追踪器持久化（#18836、#21000）表明开发者希望降低上下文膨胀，提升代码导航精度与长会话记忆。

3. **安全沙箱与破坏性行为防护**  
   零依赖 OS 沙箱（#19873）、GHA 凭据拦截（#31159）、破坏性 Git 操作劝阻（#22672）、Shell 路径安全（#31162、#31159）显示安全与合规已成为 CLI Agent 的核心设计约束。

4. **平台兼容性与交互稳定性**  
   Wayland 浏览器失败（#21983）、Vite 交互式提示卡死（#22465）、Shell 历史记录导航（#31158）等问题集中在跨平台交互与终端体验上。

5. **工具调用上限与性能**  
   128 函数声明限制（#24246、#30934）、大于 128 工具时的 API 400 错误，以及子代理工具调用状态丢失（#30070），提示工具注册与调度机制需要进一步优化。

---

## 开发者关注点

- **P1 级稳定性缺陷待复测**：#22323（Subagent MAX_TURNS 误报成功）、#22186（输出钩子崩溃）、#21983（Wayland 浏览器失败）均标记为 `status/need-retesting`，社区期待维护团队尽快完成复测并给出修复时表。
- **Plan Mode 权限绕过风险**：#31163 暴露出 `--allowed-tools` 可能绕过 Plan Mode 只读限制，开发者对策略优先级与模式隔离非常敏感。
- **子代理生命周期管理不完善**：从 #22232（浏览器会话锁恢复）到 #22741（本地子代理后台化），开发者希望子代

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-30)

## 今日速览

OpenCode 今日发布 **v2.7.0**，核心亮点是代码模式下可通过 `fetch("opencode:///api/...")` 调用受限 OpenCode API，并引入 `opencode_api` 权限控制。社区活跃度较高，桌面端（Desktop）与 TUI 交互问题成为今日讨论焦点，多个与侧边栏静音、鼠标滚轮、弹窗登录相关的 Bug 和功能需求同时出现；同时，AI 提供商适配（Gemini、Bedrock、Anthropic）和 `@opencode/ai` 包发布解耦等后端工作也在持续推进。

---

## 版本发布

### v2.7.0
- **Call OpenCode from Code Mode**：脚本现在可以通过 `fetch("opencode:///api/...")` 调用允许列表中的 OpenCode API 路由，由新增的 `opencode_api` 权限控制。
- 相关 PR：[#76688](https://github.com/anomalyco/opencode/pull/76688)、[#76081](https://github.com/anomalyco/opencode/pull/76081)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 关注理由 |
|---|------|------|----------|
| [#76080](https://github.com/anomalyco/opencode/issues/76080) | desktop: Go-active error loops with monthly limit once both Go and free limits are hit | OPEN | 付费用户在 Go 额度耗尽后切换至免费模型，仍触发 "OpenCode Go is active" 错误循环，影响核心使用体验，涉及计费与降级逻辑。 |
| [#73308](https://github.com/anomalyco/opencode/issues/73308) | desktop browser: window.open popups detach (opener null), Google sign-in stuck on gsi/transform | OPEN | 桌面内置浏览器中 `window.open` 打开的弹窗 `opener` 为 null，导致 Google 登录流程卡死，属于典型的跨窗口通信缺陷。 |
| [#77280](https://github.com/anomalyco/opencode/issues/77280) | desktop: keyboard Menu key context menu has no spelling suggestions for squiggled words | OPEN | 键盘 Menu 键调出的上下文菜单缺少拼写纠正建议，与鼠标右键行为不一致，影响无障碍与键盘操作效率。 |
| [#71153](https://github.com/anomalyco/opencode/issues/71153) | [FEATURE]: Support opt-in strict mode for tool calls, including MCP tools | OPEN | 社区强烈希望工具调用支持原生严格模式（`strict: true`），目前硬编码为 `false`，限制了 MCP 工具的约束能力。 |
| [#77217](https://github.com/anomalyco/opencode/issues/77217) | claude-agent: a dropped queued prompt stores an unverified uuid as the resume pointer | OPEN | claude-agent 使用客户端生成的未验证 UUID 作为恢复指针，若提示被丢弃可能导致会话状态不一致，涉及数据可靠性。 |
| [#77281](https://github.com/anomalyco/opencode/issues/77281) | reset usage issue | CLOSED | 用户反馈使用量重置后立即再次耗尽，可能与计费重置逻辑或前端缓存有关，已关闭需确认是否修复。 |
| [#77271](https://github.com/anomalyco/opencode/issues/77271) | tui: "mouse": false in tui.json has no effect — mouse tracking still enabled | CLOSED | TUI 配置项 `"mouse": false` 未生效，鼠标跟踪仍然开启，配置与实际行为不一致。 |
| [#77267](https://github.com/anomalyco/opencode/issues/77267) | [FEATURE]: desktop: mute a whole sidebar section | OPEN | 请求在侧边栏区域头部菜单增加静音/取消静音选项，静音区域内的聊天应屏蔽通知与声音。 |
| [#77268](https://github.com/anomalyco/opencode/issues/77268) | [FEATURE]: desktop: keep the time on muted sidebar rows | OPEN | 静音聊天行目前会被静音图标替换掉时间显示，用户希望同时保留时间与静音状态。 |
| [#77266](https://github.com/anomalyco/opencode/issues/77266) | Desktop: mouse wheel doesn't scroll the composer's comment cards | CLOSED | 作曲家评论卡片溢出时，鼠标滚轮无法横向滚动，仅触控板可用，鼠标用户无法查看隐藏卡片。 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 |
|---|------|------|--------------|
| [#77284](https://github.com/anomalyco/opencode/pull/77284) | feat(ai): decouple @opencode/ai release and automate changelogs | OPEN | 将 `@opencode/ai` 稳定版发布与 OpenCode 主版本解耦，新增 `workflow_dispatch` 发布工作流，支持 npm 和 crates.io 自动化常规提交日志。 |
| [#77282](https://github.com/anomalyco/opencode/pull/77282) | fix(core): skip MCP tool reload when catalog is unchanged | CLOSED | MCP 工具协调时新增深度比较，目录未变更时跳过重新加载，减少不必要的工具刷新开销。 |
| [#77269](https://github.com/anomalyco/opencode/pull/77269) | feat(desktop): keep the time on muted sidebar rows | OPEN | 修复静音侧边栏行时间被静音图标替换的问题，现可同时显示时间与静音标记（关联 #77268）。 |
| [#76726](https://github.com/anomalyco/opencode/pull/76726) | feat(desktop): mute sidebar sections | OPEN | 为侧边栏区域头部菜单增加静音/取消静音选项，区域内聊天将计为静音状态，屏蔽通知与声音（关联 #77267）。 |
| [#76727](https://github.com/anomalyco/opencode/pull/76727) | fix(desktop): scroll composer comment cards with the mouse wheel | OPEN | 修复作曲家评论卡片条鼠标滚轮无法滚动的问题，解决溢出卡片无法通过鼠标访问的缺陷（关联 #77266）。 |
| [#77279](https://github.com/anomalyco/opencode/pull/77279) | feat(ai): support cache none opt-out on Gemini Developer API | CLOSED | 将 `cache: "none"` 映射至 Gemini Developer API 的缓存写入退出策略，提升缓存控制粒度。 |
| [#77274](https://github.com/anomalyco/opencode/pull/77274) | feat(ai): handle Gemini policy finish reasons and finishMessage | CLOSED | 与 Google GenAI SDK 同步，处理 Gemini 策略完成原因与 finishMessage，提升多模型兼容性。 |
| [#77273](https://github.com/anomalyco/opencode/pull/77273) | feat(ai): classify Anthropic spend-limit error codes as quota exceeded | CLOSED | 将 Anthropic 的合同/月度支出限制错误（HTTP 429）归类为配额超出，改进错误分类与用户提示。 |
| [#77276](https://github.com/anomalyco/opencode/pull/77276) | fix(desktop): bump rune to ecc7977241 for streaming reveal freeze fix | CLOSED | 将桌面端 pinned `anomalyco/rune` 版本升级，修复流式揭示冻结问题，涉及 47 个 Rune 提交。 |
| [#75857](https://github.com/anomalyco/opencode/pull/75857) | feat(core): always enable backgroundable execute and cancel tool | CLOSED | 将后台可执行 `execute` 与 `cancel` 工具从 `full_codemode` 毕业，始终启用，增强工具执行灵活性。 |

---

## 功能需求趋势

从今日 Issues 与 PR 可观察到以下社区关注方向：

1. **桌面端交互与可用性**：侧边栏管理（静音区域、保留时间显示）、作曲家卡片滚动、键盘 Menu 键拼写建议、内置浏览器弹窗登录等桌面端细节体验成为高频需求。
2. **工具调用与 MCP 生态**：对工具调用严格模式（`strict` mode）的需求持续存在，且明确提及需覆盖 MCP 工具，表明社区正在向更规范、可约束的 Agent 工具链发展。
3. **多提供商模型适配**：Gemini（缓存策略、策略完成原因）、Anthropic（支出限制错误分类）、Bedrock（推理努力默认值）、OpenAI（SVG 媒体类型）等提供商的适配工作密集进行，模型生态持续扩展。
4. **计费与额度管理**：Go/免费额度耗尽后的降级错误循环、使用量重置异常等计费相关问题引发关注，用户期望更平滑的额度切换与状态恢复机制。
5. **国际化与包发布**：加利西亚语翻译 PR 长期挂起，`@opencode/ai` 发布解耦与自动化 Changelog 则体现社区对工程化发布流程的重视。

---

## 开发者关注点

- **桌面端 Bug 集中爆发**：今日多个桌面端 Bug 同时被上报（弹窗分离、鼠标滚轮失效、静音图标遮挡时间、Menu 键无拼写建议），建议桌面端团队开展专项回归测试。
- **TUI 配置与行为不一致**：`"mouse": false` 未生效等配置失效问题，提示配置系统与前端渲染层之间存在同步缺陷。
- **会话状态可靠性**：claude-agent 中未验证的 UUID 恢复指针可能导致会话中断后状态丢失，涉及核心会话管理逻辑，需优先评估。
- **计费降级体验**：Go 额度与免费额度双耗尽时的错误循环，直接影响付费用户的连续使用，属于客户体验敏感点。

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报

**日期：** 2026-12-30  
**数据来源：** [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

---

## 1. 今日速览

Deepseek Harness 今日发布了两个版本：**v0.4.1-alpha.1** 与 **v0.4.0-rc.2**。更新重点在于自动权限审查模式升级、会话模式简化为智能体模式、Markdown 对话排版优化，以及修复文件创建权限和分叉按钮显示问题。过去 24 小时内仓库无新 Issues 和 Pull Requests 更新。

---

## 2. 版本发布

### dsh-v0.4.1-alpha.1
**发布链接：** [v0.4.1-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.4.1-alpha.1)

**新增功能：**
- **自动权限审查模式升级**：提升判断准确性，降低对用户的打扰。贡献者：@Tuyixiang
- **会话模式简化**：将五种会话模式整合为智能体模式，聊天模式与传统模式可在高级设置中单独开关。贡献者：@tianyicui

**体验优化：**
- **Markdown 排版提升**：改善短回复可读性，收紧标题、链接与段落间距，优化嵌套列表缩进。贡献者：@xlubai
- **对话失败提示优化**：错误码显示本地化原因，原始错误收纳至可展开详情中。

### dsh-v0.4.0-rc.2
**发布链接：** [v0.4.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.4.0-rc.2)

**问题修复：**
- **文件权限修复**：`write`、`apply_patch` 等工具新建文件操作权限从 `0600` 改为 `0644`，解决因权限过严导致的读取限制问题。贡献者：@tianyicui
- **分叉按钮显示修复**：修复已结束或手动停止的轮次在特定结果下可能不显示分叉按钮的问题。贡献者：@liukx0205

---

## 3. 社区热点 Issues

**过去 24 小时内无新 Issues 更新（共 0 条）。**

社区目前未有新增议题跟进。建议开发者通过以下链接查看历史 Issues 及长期关注的功能请求：  
👉 [Issues 页面](https://github.com/deepseek-ai/deepseek-harness/issues)

---

## 4. 重要 PR 进展

**过去 24 小时内无新 Pull Requests 更新（共 0 条）。**

目前仓库处于版本发布间歇期，无新代码合并请求。建议关注后续与 v0.4.1 相关的后续修复 PR：  
👉 [Pull Requests 页面](https://github.com/deepseek-ai/deepseek-harness/pulls)

---

## 5. 功能需求趋势

基于本次两个版本的 Release Notes，可推断社区与开发团队当前关注的功能方向：

| 趋势方向 | 依据 | 说明 |
|---------|------|------|
| **智能体工作流简化** | v0.4.1-alpha.1 将五种会话模式简化为智能体模式 | 用户倾向于减少模式切换复杂度，统一入口并通过高级设置保留灵活性 |
| **权限与安全审计** | 自动权限审查模式升级；文件权限从 0600 改为 0644 | 社区对工具调用的权限边界与安全性要求提高，期望更精细且不过度打扰的审查机制 |
| **对话交互体验** | Markdown 排版优化、错误提示本地化与可展开详情 | 开发者更关注 LLM 输出的可读性与错误排查效率，尤其是本地化错误信息 |
| **工具调用稳定性** | 修复分叉按钮显示、新建文件权限问题 | 核心工具链（write/apply_patch）的稳定性是当前修复重点 |

---

## 6. 开发者关注点

从本次发布内容中可提炼出以下开发者痛点与高频需求：

1. **文件系统权限过严**：`0600` 默认权限导致新建文件无法被其他进程或用户读取，已在 v0.4.0-rc.2 中改为 `0644`，后续需关注是否有更多工具调用涉及类似权限问题。
2. **轮次状态与 UI 同步**：已结束或手动停止的轮次分叉按钮不显示，反映状态机与前端渲染存在边缘情况，开发者期望更一致的会话状态同步。
3. **错误信息可读性**：原始错误堆栈不够友好，本地化原因与可展开详情的设计表明社区希望在不牺牲调试信息的前提下，降低普通用户的理解门槛。
4. **模式选择认知负荷**：从五种模式简化为智能体模式，说明过多模式选项增加了用户决策成本，未来可能继续向“智能默认 + 专家覆盖”方向演进。

---

**日报生成说明：** 因过去 24 小时内 Issues 与 PR 更新数量均为 0，第 3、4 部分未列出具体条目，避免编造数据。建议开发者定期查看仓库 [Releases](https://github.com/deepseek-ai/deepseek-harness/releases) 页面以获取最新版本信息。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-30)

## 今日速览

Hermes Agent 于 2026-12-29 发布 Canary 版本 `v1.1.2+canary.20261229T064713Z`，面向 macOS Apple Silicon 用户提供桌面端更新。过去24小时社区活跃度较高，共更新 4 个 Issue 与 50 个 PR，安全与权限治理（凭证脱敏、工具白名单、MCP 授权）成为开发者关注的核心主题，桌面端体验与消息插件配置流程也持续收到修复。

## 版本发布

**Hermes Agent v1.1.2+canary.20261229T064713Z**  
发布时间：2026-12-29  
- Canary 构面，面向桌面端用户推送  
- 提供 macOS Apple Silicon (M-series) DMG 安装包下载  
- 相关 CI 工作流新增 Discord 构建状态通知（PR #179471），可在 #hermes-agent 频道实时查看 Canary 构建结果  

[Release 详情](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261229T064713Z-v1.1.2)

## 社区热点 Issues

以下选取过去24小时内更新的 4 个 Issue，按安全影响与用户体验优先级排序：

| # | 标题 | 状态 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------|----------|--------------|------|
| #175795 | `save_b64()` 解码并缓存 base64 媒体载荷，无大小上限 | CLOSED | `agent/provider_media.py` 中 `save_b64()` 缺少 `max_bytes` 限制，可能导致超大或空响应被无限制解码缓存 | 涉及拒绝服务（DoS）与内存安全风险，P3 级安全漏洞，已修复 | [查看](https://github.com/NousResearch/hermes-agent/issues/175795) |
| #160783 | 工具白名单传播：三条剩余的 fail-open / 状态泄露路径 | CLOSED | 继提交 `7d167a57` 修复主漏洞后，仍存在后台审查、`/btw` 分支等场景下工具白名单未正确传播的路径 | 直接影响代理工具调用的权限边界，可能导致越权执行 `terminal`、`write_file`、`patch` 等敏感操作 | [查看](https://github.com/NousResearch/hermes-agent/issues/160783) |
| #176223 | 桌面端重新设计：启动或切换机器后侧边栏项目颜色点缺失 | CLOSED | 重新设计的侧边栏中，闲置聊天的彩色项目点在启动或切换远程机器后不显示，需重新选择项目颜色才会恢复 | 桌面端 UI 一致性问题，影响项目可视化管理，P2 优先级 | [查看](https://github.com/NousResearch/hermes-agent/issues/176223) |
| #175984 | 桌面端：安装消息插件后点击“设置”打开的页面缺少密钥字段 | OPEN | 安装尚未配置密钥的消息插件后，“Set it up”按钮始终打开 `Settings → Tools & Keys`，而非对应平台的密钥配置页 | 影响消息插件（如 Office 平台）的首次配置体验，P2 级桌面端配置流程缺陷 | [查看](https://github.com/NousResearch/hermes-agent/issues/175984) |

> 注：过去24小时内更新的 Issue 共4条，全部已列出。

## 重要 PR 进展

选取 10 个代表性 PR，涵盖安全修复、桌面端体验、CI/CD 与代理核心逻辑：

1. **#179471** `ci(canary): post each canary build status to Discord`  
   为 Canary 构建增加 Discord 状态通知，构建成功/失败时自动在 #hermes-agent 发布一条带构建链接的消息，提升发布可观测性。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/179471)

2. **#179470** `fix(desktop): open a messaging plugin's channel sheet from its key notice`  
   修复消息插件“已安装但需要密钥”提示的跳转目标，按密钥所属平台打开对应的连接设置页（如 `/connections?tab=messaging&platform=<id>`），解决 Issue #175984。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/179470)

3. **#179105** `fix(redact): mask credentials in launchctl print output` (macOS)  
   新增脱敏规则，专门处理 `launchctl print`、`procinfo` 等 macOS 进程信息输出格式，防止服务级 API Key 泄露至模型与会话存储。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/179105)

4. **#178671** `fix(compression): redact a private key in the quoted user messages before the quote is cut`  
   在上下文压缩摘要引用用户消息前执行私钥/URL 脱敏，避免截断后密钥特征被遗留或泄露。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/178671)

5. **#178664** `fix(mcp): a refusal that names no new scope does not reopen the consent page`  
   当 MCP 服务器返回 403 `insufficient_scope` 且未声明新权限范围时，不再重复打开提供商同意页，避免无效授权循环。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/178664)

6. **#178654** `fix(agent): send iteration-limit summaries through execution middleware`  
   迭代次数耗尽时的总结请求现已通过插件 `llm_execution` 中间件，确保插件能拦截或重写提供商请求。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/178654)

7. **#178652** `fix(agent): honor disabled toolsets in managed workers`  
   修复托管工作线程（Kanban 卡片工作线程、安全模式会话、CLI 托管会话）未遵循 `agent.disabled_toolsets` 的问题，防止禁用工具集中的工具泄露。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/178652)

8. **#179122** `fix(gateway): preserve systemd-scoped background jobs on planned restart`  
   网关计划重启时不再通过 `kill_all` 或 `agent_close` 误杀 systemd 作用域内的后台作业，提升系统服务稳定性。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/179122)

9. **#178574** `fix(api-server): keep chats under different session keys in separate sessions`  
   修复缺少 `X-Hermes-Session-Id` 的请求因系统提示与首条消息相同而共享会话的问题，确保多用户前端下会话隔离。  
   [查看](https://github.com/NousResearch/hermes-agent/pull/178574)

10. **#178558** `fix(a2a): require the configured token on GET /metrics`  
    A2A 监听器的 `GET /metrics` 接口现要求与 POST 相同的 Bearer Token 校验，防止未授权访问活动计数器。  
    [查看](https://github.com/NousResearch/hermes-agent/pull/178558)

## 功能需求趋势

从近期 Issue 与 PR 标签分布可看出，社区与开发者最关注以下方向：

1. **安全与权限治理（Security & Auth）**  
   凭证脱敏（`launchctl print`、压缩摘要、A2A 指标）、工具白名单传播、MCP 授权闭环、代理媒体载荷大小限制等安全类修复占据主导，表明社区正将 Hermes 向企业级可信代理方向推进。

2. **桌面端体验与消息插件集成（Desktop & Messaging Plugins）**  
   侧边栏 UI 缺陷、消息插件密钥配置跳转、状态栏实时性等问题集中出现，桌面端作为主要交互入口，其打磨优先级正在提升。

3. **会话与多租户隔离（Sessions & Multi-tenancy）**  
   会话键隔离、后台作业保护、迭代限制总结中间件等，反映出用户在多用户/多代理并发场景下对资源隔离与稳定性的需求增加。

4. **可观测性与发布流程（CI/CD & Observability）**  
   Canary 构建状态推送至 Discord，体现社区对构建交付透明度与快速反馈的需求。

## 开发者关注点

- **高频痛点**：凭证与密钥泄露风险（多个安全类 PR 集中修复）、桌面端配置流程断点（消息插件密钥页跳转错误）、侧边栏 UI 状态不同步（项目颜色点缺失）。
- **权限边界模糊**：工具白名单在托管线程、后台分支、提示回调中的传播不一致，是开发者反复修复的长尾问题。
- **跨平台一致性**：macOS 特定的 `launchctl` 环境变量脱敏、Docker 探测容器网络配置、systemd 作用域作业保护等，显示开发者正在补齐不同操作系统与容器环境下的差距。
- **反馈闭环较弱**：多个 Issue 评论数为 0 或极少，社区讨论主要集中在维护者与核心贡献者之间，外部用户参与度有待提升。

---

*本日报基于 GitHub 仓库 `NousResearch/hermes-agent` 在 2026-12-29 至 2026-12-30 的公开数据生成，仅供技术参考。*

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-30  
**数据来源**: github.com/openclaw/openclaw

---

## 1. 今日速览

OpenClaw 社区今日围绕 **v2026.12.23 版本** 保持高度活跃，共产出 16 条更新 Issue 和 50 条更新 PR。核心关注点集中在 **Gateway 崩溃循环（crash-loop）、macOS/Windows 客户端更新失败、语音通话消息丢失** 以及 **OpenAI TTS 旧模型下线迁移** 等稳定性与兼容性问题上。多个 P0 级别问题仍未修复，建议运维与客户端团队优先跟进。

---

## 2. 版本发布

**OpenClaw v2026.12.23**  
- 发布时间：过去 24 小时内  
- 规模：209 次提交 · 183 个 PR · 69 名贡献者  
- 发布说明：[Release notes](https://docs.openclaw.ai/releases/20)  
- 备注：本版本未在提供的数据中列出具体变更清单，建议开发者查阅完整发布说明以了解详细更新内容。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 核心问题 | 为何值得关注 | 链接 |
|---|------|------------|---------|------------|------|
| #156571 | model-catalog worker 泄漏 `openclaw-plugin-build-*` 源码捕获，每分钟占用 1–3 GB 磁盘空间 | P0, impact:crash-loop, 🦪 silver shellfish | 磁盘泄漏导致 Gateway 所在主机磁盘填满，引发 crash-loop | 直接影响生产环境稳定性，已有 16 条社区讨论，亟需修复 | [查看](https://github.com/openclaw/openclaw/issues/156571) |
| #228040 | macOS 应用 Reload 后未清理 WKWebView 缓存，导致模块脚本加载失败 | P0, impact:ux-release-blocker | 更新 Gateway 后 macOS 客户端“自定义→模板”页面无法加载，Reload 无效 | 客户端体验阻断问题，影响 macOS 用户日常使用 | [查看](https://github.com/openclaw/openclaw/issues/228040) |
| #222104 | 更新失败：candidate-state-snapshot（2026.9.6） | P0, impact:other | darwin/arm64 平台 Gateway 更新被阻断，版本停留在 2026.9.6 | 影响自动化更新流水线，部分用户无法获取安全补丁 | [查看](https://github.com/openclaw/openclaw/issues/222104) |
| #226057 | Control UI：为 iOS App 二维码绑定 LAN 后导致 Gateway 连接中断 | P0, impact:ux-release-blocker | 执行 `gateway.bind lan` 后 `doctor --fix` 失效，Gateway 连接断开 | 涉及移动端配套体验，配置错误即导致服务不可用 | [查看](https://github.com/openclaw/openclaw/issues/226057) |
| #203209 | Windows MSIX：插件安装确认立即取消，无法等待用户输入 | P0, impact:ux-release-blocker | Windows MSIX 版安装 `@openclaw/codex` 时确认提示直接取消 | 阻断 Windows 用户插件安装，影响插件生态采用 | [查看](https://github.com/openclaw/openclaw/issues/203209) |
| #164979 | GPT-Live 外呼：被叫方“hello”提前到达模型，导致重复或虚构问候 | P1, impact:message-loss, 🐚 platinum hermit | 语音通话中模型在开场白前收到用户语音，造成对话状态异常 | 仅 OpenAI Realtime 曾修复，GPT-Live 网关转发仍存在缺陷 | [查看](https://github.com/openclaw/openclaw/issues/164979) |
| #142610 | Meeting voice consult 始终失败，误报“Gateway is draining” | P1, CLOSED, impact:message-loss | Google Meet 代理会话中所有语音问题均返回误导性 drain 错误 | 已关闭，但代表网关上下文继承类缺陷，可作为回归测试参考 | [查看](https://github.com/openclaw/openclaw/issues/142610) |
| #155041 | Provider 返回 HTTP 400 时 Gateway 抛出未捕获异常并崩溃 | P2, impact:crash-loop | 推理时上游返回 400 导致进程退出，任务主管重启形成 crash-loop | 会话碎片化，影响长时间推理任务的可用性 | [查看](https://github.com/openclaw/openclaw/issues/155041) |
| #226055 | 在 2027-01-06 OpenAI 旧模型下线前，将 OpenAI TTS 迁移至 Realtime API | P2, Feature, 🦞 diamond lobster | 需在 `gpt-4o-mini-tts`、`tts-1`、`tts-1-hd` 退役前完成迁移 | 具有时效性的功能需求，涉及语音合成服务连续性 | [查看](https://github.com/openclaw/openclaw/issues/226055) |
| #199501 | Windows：`gateway install --force` 无法替换无法检查的旧版计划任务启动器 | P2, impact:ux-friction | 旧版 `.vbs` 计划任务导致更新被阻断（2026.10.7 → 2026.11.3） | Windows 企业部署场景常见，更新路径受阻 | [查看](https://github.com/openclaw/openclaw/issues/199501) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 修复或功能内容 | 状态 | 链接 |
|---|------|------------|-------------|------|------|
| #235719 | fix: 保存聊天中修改的 Agent 名称并更新终端状态行 | gateway, agents, P2 | 修复 Agent 重命名后设置与终端状态行仍显示旧名称（Molty）的问题 | 等待作者 | [查看](https://github.com/openclaw/openclaw/pull/235719) |
| #235872 | fix(ios): Agent 完成弹窗打开 App 时隐藏之前聊天 | app: ios, P2 | 冷启动从 Agent 完成提醒进入 App 时，不再错误显示上一个聊天的消息 | 等待作者 | [查看](https://github.com/openclaw/openclaw/pull/235872) |
| #235901 | refactor(test): 避免在大 CPU 图测试中构建未使用的 Profile | test, P3 | 优化 CPU Profile 测试，不再构建 16,385 个合成 Profile 仅保留一个节点 | 等待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/235901) |
| #234142 | fix: 重置后停止时保留新的 Claude CLI 会话 | agents, P2 | 当原生会话因工具名变更失效且用户在回复前停止时，保留替换会话 | 等待作者 | [查看](https://github.com/openclaw/openclaw/pull/234142) |
| #235853 | feat(memory-lancedb): 新增可选 `memory_replace` 工具 | docs, extensions: memory-lancedb, P2 | 允许 Agent 一步修正已存储记忆，避免“先遗忘再存储”的原子性风险 | 需提供证明 | [查看](https://github.com/openclaw/openclaw/pull/235853) |
| #235899 | fix(codex): 允许 Stop 在聊天线程保存时完成 | extensions: codex, P2 | 修复 Codex 聊天按停止时出现“descendant cancellation was incomplete”错误 | 等待作者 | [查看](https://github.com/openclaw/openclaw/pull/235899) |
| #235887 | fix(git): 单行上下文补丁的 pack 映射边界 | scripts, P2 | 修复 blobless 检出中 `git show -U1` 导致单行补丁映射数千文件、内存飙升至数 GiB 的问题 | 等待作者 | [查看](https://github.com/openclaw/openclaw/pull/235887) |
| #235843 | fix(acpx): 报告因权限请求被拒绝而中断的 Turn | docs, agents, P2 | ACP Agent 工具请求被拒绝后，聊天不再错误报告成功，会明确标记部分请求未完成 | 需提供证明 | [查看](https://github.com/openclaw/openclaw/pull/235843) |
| #235894 | fix: 分支聊天中重发消息前检查投递状态 | app: web-ui, P2 | 防止浏览器在分支切换后自动重复提交已投递的消息，避免消息丢失 | 等待作者 | [查看](https://github.com/openclaw/openclaw/pull/235894) |
| #235903 | fix(ai): 修复稀疏单桶 Responses 缓存写入 TTL 详情定价 | ai, P2 | 修复 `applyResponsesCacheWritePricing` 对 `ttl_30m_tokens` / `ttl_12h_tokens` 可选字段的处理 | 已创建 | [查看](https://github.com/openclaw/openclaw/pull/235903) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **语音与实时通信稳定性**  
   GPT-Live 外呼问候异常（#164979）、Meeting voice consult 误报 drain（#142610）表明语音通话管道仍是高频故障点，社区对 WebRTC 网关转发与实时模型交互的稳定性要求较高。

2. **旧模型下线与迁移**  
   OpenAI TTS 旧模型将于 2027-01-06 停服（#226055），社区正在推动迁移至 Realtime API，这类“强制迁移”类功能需求在年底集中爆发。

3. **跨平台客户端一致性**  
   macOS WKWebView 缓存（#228040）、Windows MSIX 插件安装（#203209）、Windows 计划任务启动器（#199501）等问题显示，桌面端客户端在不同发行渠道（MSIX

:::
