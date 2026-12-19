---
title: "AI CLI 工具社区动态日报"
published: 2026-12-19
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-19

> 生成时间: 2026-12-19 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-19）

## 1. 生态全景

当前 AI CLI 工具正处于从“单一对话助手”向“多模态、多代理、可扩展开发平台”演进的关键期。MCP（Model Context Protocol）技能生态已进入 GA 或稳定化阶段，成为各工具共同的集成基础设施；子代理（Subagent）可靠性、跨平台一致性（尤其是 Windows/macOS/Linux 及移动端）和安全沙箱成为普遍性痛点；同时，配额透明度、会话状态持久化与误报恢复机制正逐步从“锦上添花”转变为“决定留存”的核心竞争力。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Release | 热点 Issues 数（精选） | 今日 PR 数 | 活跃度特征 |
|------|------|-------------|----------------------|-----------|-----------|
| **Claude Code** | anthropics/claude-code | v2.1.353（稳定版） | 10 条 | 1 条 | 以 Issue 反馈为主，代码合并较少，新功能 GA 后边缘问题集中爆发 |
| **OpenAI Codex** | openai/codex | 4 个 Rust Alpha（v0.180.0-alpha.4/5/7/8） | 10 条 | 10 条 | 极高发布频次，PR 多为自动化机器人提交，侧重底层基础设施稳定性 |
| **Gemini CLI** | google-gemini/gemini-cli | v0.76.0-nightly（夜构建） | 10 条 | 10 条 | 夜构建快速迭代，PR 集中在核心稳定性与安全修复，开源社区参与度高 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 无 | 0 | 0 | 过去 24 小时无活动 |
| **OpenCode** | anomalyco/opencode | v2.6.4（稳定版） | 10 条 | 10 条 | 侧重桌面端与 Web 端回归修复，MCP 进程池化成为性能优化核心 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 无 | 0 | 0 | 过去 24 小时无活动 |
| **Hermes** | NousResearch/hermes-agent | v1.0.7 稳定版 + Canary | 10 条 | 10 条 | 稳定版合并 148 个 PR，移动端 STT 与桌面端 WebSocket 稳定性为焦点 |
| **OpenClaw** | openclaw/openclaw | v2026.12.18-beta.1 | 10 条 | 20 条 | PR 数量最多，记忆系统与多模态提供商扩展活跃，企业级隔离需求突出 |

> 注：无活动工具（DeepSeek Reasonix、Deepseek Harness）在本日报周期内未产生公开 Issue/PR/Release 更新，不代表项目停滞，可能为社区同步延迟或内部迭代阶段。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的诉求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **MCP / 插件技能生态成熟度** | Claude Code、OpenAI Codex、Gemini CLI、OpenClaw | Claude Code 出现技能短名失效（#118605）；Codex 关注 MCP 凭据持久化与 OAuth 刷新（#69248）；Gemini CLI 修复 MCP 工具名冲突与发现超时（#30867、#30835）；OpenClaw 推进 Knowledge 记忆导入与访客工具调用授权 |
| **跨平台一致性与稳定性** | Claude Code、OpenAI Codex、Gemini CLI、OpenCode | Claude Code Windows 孤儿进程与会话恢复（#106483、#89512）；Codex Windows SMB/UNC 工作区与 iOS 文件创建失败（#35476、#66790）；Gemini CLI 浏览器子代理 Wayland 失效（#21983）；OpenCode Android Chrome 加载卡死与 Firefox 滚轮异常（#72972、#73216） |
| **会话状态与数据可用性** | Claude Code、OpenCode、OpenClaw | Claude Code `/resume` 列表缺失（#89512）；OpenCode 工具调用长时间挂起后突发执行（#72929）；OpenClaw 插件 session-event 轮次失败导致消息丢失（#227562） |
| **安全沙箱与误报处理** | Claude Code、Gemini CLI、Hermes | Claude Code amazon.com 误拦截与推理泄露会话封锁（#114233、#118619）；Gemini CLI 破坏性命令拦截与命令安全检查（#22672、#30926）；Hermes 桌面端路径遍历与 HTML 预览命令注入（#172787、#172829） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | MCP 技能 GA、IDE/GitHub 深度集成、安全分类器 | 专业开发者、企业级编码助手用户 | 以 Anthropic 模型为核心，强调 CLI 与桌面端统一，安全策略严格，可扩展性集中在 MCP 技能 |
| **OpenAI Codex** | Rust 客户端重构、沙箱安全、Guardian 审计、跨平台工作区 | OpenAI 生态开发者、需要沙箱执行的企业用户 | Rust 客户端快速 Alpha 迭代，底层侧重沙箱、凭据持久化、工作负载身份，适合对安全隔离要求高的场景 |
| **Gemini CLI** | 子代理可靠性、AST 感知代码理解、浏览器 Agent | Google 生态开发者、代码理解与自动化场景 | 夜构建频繁发布，侧重核心稳定性（MCP 发现、工具输出上限），探索零依赖 OS 沙箱与 AST 感知文件读取 |
| **OpenCode** | Sessions 侧边栏、MCP 进程池化、多工作区资源管控 | 多项目并行开发者、桌面端重度用户 | v2.6.4 回归 Sessions 侧边栏，PR 集中在 MCP 进程池与桌面端 WebView 性能优化，适合标签页多任务工作流 |
| **Hermes** | 移动端语音（STT/TTS）、桌面端 Copilot、Telegram/Discord 网关 | 移动端优先用户、跨平台即时通讯集成用户 | v1.0.7 合并 148 个 PR，强调语音 + 实时屏幕的桌面 Copilot，Python 插件 SDK 降低扩展门槛 |
| **OpenClaw** | 记忆系统（Knowledge/LanceDB）、多模态提供商、状态目录隔离 | 企业级多租户部署、自建网关用户 | Beta 版本快速迭代，PR 数量最多（20 条），侧重会话状态恢复、安全状态目录隔离与原生多模态 API 接入 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenClaw（20 条 PR）、OpenAI Codex（10 条 PR + 4 个 Alpha 发布）、Gemini CLI（10 条 PR + 夜构建）、Hermes（10 条 PR + v1.0.7 稳定版）。这些项目在 24 小时内均有代码层面的持续交付。
- **快速迭代阶段**：OpenAI Codex 的 Rust 客户端处于连续 Alpha 发布期，API 不稳定性高，适合早期采用者；OpenClaw 处于 Beta 阶段，功能扩展快但企业级隔离与稳定性仍需验证。
- **成熟稳定阶段**：Claude Code（v2.1.353 稳定版，MCP Skills 已 GA）、OpenCode（v2.6.4 稳定版）、Hermes（v1.0.7 稳定版）。这些工具核心功能已相对稳定，社区反馈集中在边缘 Bug、回归问题与体验打磨。
- **低活跃/观察期**：DeepSeek Reasonix、Deepseek Harness 在本日报周期内无公开活动，需持续跟踪是否为同步延迟。

## 6. 值得关注的趋势信号

### (1) MCP 从“可选插件”变为“标准底座”
Claude Code 将 MCP Skills 提升为 GA，Codex 与 Gemini CLI 均在修复 MCP 相关的凭据、发现超时与工具名冲突问题。这表明 MCP 正在成为 AI CLI 工具的事实标准接口，开发者应优先评估自身工具链与 MCP 生态的兼容性。

### (2) 子代理与多代理编排成为核心竞争力
Gemini CLI 围绕 Subagent 状态误报、恢复机制展开 P1 修复；Claude Code 用户关注子代理技能调用；OpenCode 探索技能在 Prompt 中间位置的自动补全。未来 CLI 工具的差异化将不再仅限于单轮对话，而是取决于多代理任务分解、状态传递与失败恢复的能力。

### (3) 安全沙箱与误报机制成为用户信任的关键
从 Claude Code 的 amazon.com 误拦截、推理泄露会话封锁，到 Gemini CLI 的破坏性命令拦截、Hermes 的路径遍历漏洞，社区对“安全分类器透明度”与“误报申诉/恢复路径”的要求显著提升。缺乏可审计、可申诉的安全机制的工具，将面临更高的用户流失风险。

### (4) 跨平台一致性仍是最大短板
Windows 孤儿进程、macOS 模型列表缓存、iOS TLS 连接、Android WebView 加载卡死等问题在多个工具中重复出现。对于需要在异构环境下部署的企业用户，跨平台稳定性测试应纳入选型必评项。

### (5) 配额与使用量透明度引发信任危机
Codex 用户反馈每周额度异常快速耗尽，OpenCode 出现免费限额提示不消失，Claude Code 用户关注会话状态分类对隐私与成本的影响。计费透明度不足已成为导致用户流失的隐性因素，建议开发者在

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-19）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 `fix(mcp-builder)` | 修复 `mcp-builder` 对 `mcp>=2.0.0` 的兼容性，适配 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迁移导致现有连接脚本失效，社区关注官方 Skill 对新版 MCP 客户端的适配进度 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 `fix(skill-creator)` | 隔离触发器（trigger）评估，修复 Windows 子进程管道兼容性及运行时失败误判问题 | `skill-creator` 作为技能制作工具，其评估可靠性直接影响社区技能质量，Windows 支持是长期痛点 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 `Add notion-spec-to-implementation...` | 新增 Notion 规格转实现技能与定量简历审计技能，将产品/技术规格拆解为可执行的 Notion 任务 | 企业级文档转代码工作流需求强烈，Notion 生态集成是社区高频场景 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 4 | #525 `Add pyxel skill` | 为复古游戏开发添加 Pyxel 技能，涵盖 2D 游戏、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发类技能在示例市场中稳定受关注，更新持续至 12 月显示社区维护活跃 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |
| 5 | #1980 `fix(webapp-testing)` | 移除 `with_server.py` 中 `shell=True`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全性问题引发关注，供应链与执行安全成为审核重点 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 6 | #1792 `fix(docx)` | DOCX 技能中将 LibreOffice 超时上报为错误，并验证输出文档不再包含修订痕迹 | 文档自动化处理的可靠性与容错能力是企业用户核心关切 | OPEN | [#1792](https://github.com/anthropics/skills/pull/1792) |
| 7 | #1771 `feat(proofcore-contract-auditor)` | 新增智能合约公证审计技能，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | Web3/区块链安全方向进入官方技能仓库视野，社区对合约审计自动化需求上升 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 8 | #1703 `Add md2video-audio skill` | 零成本将 Markdown 文档编译为带真人语音的 MP4 视频，基于 Marp 生成演示文稿 | 内容多模态输出（文档→视频）是创作者与教育场景的高频需求 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **组织级技能共享与分发**  
   Issue #228 呼吁在 Claude.ai 内实现组织内技能直接共享，避免手动下载/上传 `.skill` 文件，反映企业团队对技能协作与分发机制的强烈需求。

2. **技能触发与评估可靠性**  
   Issue #556、`#1352`、`#1298` 均指向 `run_eval.py` 触发率异常（0% 触发、并行 worker UUID 交叉匹配导致假阴性），社区亟需稳定的技能触发检测与评估基础设施。

3. **安全与信任边界**  
   Issue #492 披露社区技能冒用 `anthropic/` 命名空间，导致信任边界被滥用；用户对技能来源验证、权限隔离与命名空间治理的关注度显著提升。

4. **文档与办公自动化**  
   Issue #189、`#1487`、`#2064` 涉及文档技能重复安装、上下文窗口被过大技能（如 `claude-api` 注入 156k token）耗尽、技能描述不明确等问题，显示社区对轻量级、高内聚的文档/办公类技能有明确需求。

5. **代理治理与记忆压缩**  
   Issue #1329 提出 `compact-memory`（符号化紧凑状态）、#1385 提出推理质量门禁流程、#412 提出 `agent-governance`，表明社区开始关注长周期 Agent 的记忆管理、策略执行与审计追踪。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且对齐社区高频需求，可能近期落地：

- **#1245 notion-spec-to-implementation / quantitative-resume-auditor**  
  更新至 2026-10-15，涉及企业文档转代码与简历审计两个实用场景，社区关注度高，合并后将丰富 `example-skills` 市场的企业类技能。  
  [链接](https://github.com/anthropics/skills/pull/1245)

- **#1742 fix(mcp-builder): support mcp>=2**  
  更新至 2026-10-08，修复 MCP 2.0 破坏性变更，是维持 MCP 相关技能可用性的关键补丁，合并优先级应较高。  
  [链接](https://github.com/anthropics/skills/pull/1742)

- **#1298 fix(skill-creator): isolate trigger evals**  
  更新至 2026-09-16，解决跨平台（Windows）与评估误报问题，直接影响社区自制技能的质量门槛，合并后将提升整个技能生态的可信度。  
  [链接](https://github.com/anthropics/skills/pull/1298)

- **#525 Add pyxel skill**  
  更新至 2026-12-13，活跃度最高的创意类技能 PR，适合游戏开发与教育场景，极有可能近期合并。  
  [链接](https://github.com/anthropics/skills/pull/525)

- **#1771 proofcore-contract-auditor**  
  虽然更新时间较早（09-16），但引入了区块链锚定审计证明的创新机制，代表 Web3 安全方向的尝试，值得关注。  
  [链接](https://github.com/anthropics/skills/pull/1771)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可复用且易于在团队内分发的企业级技能基础设施，同时修复触发评估、跨平台兼容与命名空间安全等核心可靠性问题。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-19  
**数据来源**: github.com/anthropics/claude-code

---

## 1. 今日速览

Claude Code 发布 v2.1.353，将 MCP 服务器技能（Skills）提升为正式可用（GA），并新增 `earlier_results` 与 `ctrl+x d` 等交互增强。社区高度集中关注 Chrome 中对 amazon.com 的误拦截回归问题（#114233，260 条评论、358 个赞），同时 Windows 平台的后台进程孤儿、会话恢复缺失及插件技能短名失效等问题持续发酵。

---

## 2. 版本发布

**v2.1.353**  
主要更新内容：

- **Skills from MCP servers 现已普遍可用 (GA)**：MCP 服务器提供的技能现已正式支持，标志着 Claude Code 的插件/技能生态进入稳定期。
- **`claude -p --output-format json` 新增 `earlier_results`**：后台工作启动新 turn 时，可获取之前 turn 的回答，便于多步骤自动化流程的状态传递。
- **新增 `ctrl+x d` 快捷键**：拦截被阻止的网站或命令后，直接跳转至下一条提示，提升交互效率。
- **`ima`**（内容被截断，具体细节待官方完整发布说明确认）。

[查看完整 Release 详情](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心指标 | 为何值得关注 | 链接 |
|---|------|----------|--------------|------|
| #114233 | Claude in Chrome 误拦截全部 amazon.com（安全限制回归） | 260 评论 / 358 赞 | 自 2026-12-05 起，Chrome 中 Claude 拒绝访问所有 amazon.com 页面，影响广告、KDP 报告及商品页，社区反应强烈，亟待修复。 | [#114233](https://github.com/anthropics/claude-code/issues/114233) |
| #118605 | 插件技能短名 `/skill` 失效，仅全名 `/plugin:skill` 可用 | 1 评论 | 与 v2.1.353 新发布的 MCP Skills GA 直接相关，自动补全会填入短名但执行为空，影响新功能可用性。 | [#118605](https://github.com/anthropics/claude-code/issues/118605) |
| #118619 | 模型推理泄露至可见输出，会话被 `reasoning_extraction` 分类器永久封锁 | 1 评论 | 长会话中推理内容泄露后，安全分类器拒绝所有后续消息，导致会话不可用，属严重可用性缺陷。 | [#118619](https://github.com/anthropics/claude-code/issues/118619) |
| #106483 | Windows 后台 `tail -f \| grep` 管道在会话结束后成为孤儿进程 | 4 评论 | 旧 bug #77593 的重开，Windows 平台后台日志监控进程无法随会话退出而清理，影响系统资源。 | [#106483](https://github.com/anthropics/claude-code/issues/106483) |
| #89512 | `/resume` 列表中会话缺失，尽管本地 JSONL 文件仍存在 | 4 评论 | 用户会话历史在 UI 中不可见，但本地数据未删除，存在数据可用性与用户体验断层问题。 | [#89512](https://github.com/claude-code/issues/89512) |
| #60955 | “会话状态分类”（Classify session states）未文档化，涉及隐私与成本 | 4 评论 / 25 赞 | 核心功能缺乏文档，用户无法了解会话分类如何影响隐私与计费，属文档与透明度缺口。 | [#60955](https://github.com/anthropics/claude-code/issues/60955) |
| #73837 | Markdown 行内代码忽略自定义主题覆盖 | 13 评论 / 29 赞 | 行内代码颜色从固定基础调色板读取，绕过主题 `overrides`，影响自定义主题用户的 UI 一致性。 | [#73837](https://github.com/anthropics/claude-code/issues/73837) |
| #101957 | 云会话：向 GitHub Issues/PR 上传截图（`gh --attach` / user-attachments） | 8 评论 / 43 赞 | 社区期待 Claude Code 与 GitHub 深度集成，支持直接上传截图至 Issue/PR，提升协作效率。 | [#101957](https://github.com/anthropics/claude-code/issues/101957) |
| #116087 | macOS 首次启动 `/model` 选择器模型列表不完整，需重启 | 1 评论 | 首次启动时从缓存构建模型列表，导致部分模型不可见，重启后恢复，影响新用户体验。 | [#116087](https://github.com/anthropics/claude-code/issues/116087) |
| #113153 | Computer Use 内置策略阻止 Kindle Previewer（作者工具） | 2 评论 | 安全策略过度拦截合法的 EPUB 制作工具，属计算机使用功能的误报问题，后续影响范围可能扩大。 | [#113153](https://github.com/anthropics/claude-code/issues/113153) |

---

## 4. 重要 PR 进展

过去 24 小时内仅有 **1 条** 更新的 Pull Request：

- **#68423** `fix(scripts): don't auto-close assigned issues in sweep`  
  修复 `scripts/sweep.ts` 的问题清理逻辑：`markStale` 阶段会跳过已分配（assigned）的 Issue，避免被人工跟踪的问题被自动关闭。  
  [查看 PR #68423](https://github.com/anthropics/claude-code/pull/68423)

> 注：社区活跃度主要集中在 Issue 讨论与 Bug 反馈，代码层面的 PR 合并较少，建议关注后续对高优先级 Issue 的修复 PR。

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **MCP / 插件技能生态成熟度**  
   随着 Skills from MCP 进入 GA，社区开始暴露短名解析、技能可见性、懒重连后 `tools/list` 被忽略等集成细节问题，下一阶段重点在于插件体验的打磨。

2. **IDE 与 GitHub 平台集成**  
   用户强烈希望在 Claude Code 会话中直接上传截图到 GitHub Issues/PR，以及改进 VS Code 扩展中的工具行为（如 Grep glob 路径解析、终端面板 Unicode 宽度）。

3. **跨平台一致性（Windows / macOS / Linux）**  
   Windows 平台的后台进程清理、会话恢复、模型选择器缓存等问题频繁出现，跨平台稳定性是社区共同痛点。

4. **安全策略与误报处理**  
   从 amazon.com 被误拦截到 Kindle Previewer 被阻止，以及推理泄露导致会话被封，用户对安全分类器的透明度与申诉机制需求增加。

5. **会话状态与数据可用性**  
   `/resume` 列表缺失、会话状态分类未文档化、中断恢复后写入孤儿 `parentUuid` 等，均围绕“会话数据不应丢失且应可追溯”展开。

---

## 6. 开发者关注点（痛点与高频需求）

- **严重回归 Bug 优先级高**：Chrome 中对 amazon.com 的全域误拦截（#114233）已持续超两周，社区期待尽快回滚或修复安全规则。
- **新功能 GA 后的边缘情况**：MCP Skills 刚发布 GA 即出现短名失效（#118605），说明新功能在不同客户端（CLI / Desktop / Web）中的行为不一致，需统一。
- **安全分类器误杀导致会话不可用**：推理内容泄露后会话被 `reasoning_extraction` 分类器永久拒绝（#118619），缺乏恢复路径，影响长会话场景。
- **Windows 平台后台进程管理**：`tail -f \| grep` 等管道在会话结束后残留（#106483），以及桌面版 MSIX 更新后会话列表不保存（#117298），均指向进程生命周期管理不足。
- **文档与透明度缺口**：会话状态分类对隐私和成本的影响未文档化（#60955），用户希望获得明确的说明与控制选项。
- **UI/Theme 细节打磨**：Markdown 行内代码颜色不可主题化（#73837）、首次启动模型列表不全（#116087）、终端面板 Emoji 会话名导致行错位（#105454），虽非阻塞但影响日常使用体验。

---

**日报生成依据**: GitHub 仓库 `anthropics/claude-code` 近 24 小时 Release、Issue 与 PR 更新数据。  
**下一步建议**: 重点跟踪 #114233 的修复进度，以及 v2.1.353 发布后与 MCP Skills 相关的后续修复 PR。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-19  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

过去24小时，Codex 社区围绕 **Rust 客户端连续发布四个 Alpha 版本**（v0.180.0-alpha.4/5/7/8）展开活跃讨论，同时桌面端音频工具兼容性、GPT-6.3 Astra 子代理启动失败、以及每周额度异常快速耗尽等问题引发高关注。PR 侧主要由自动化机器人提交，集中在沙箱安全、Guardian 审计机制、MCP 凭据持久化及 Linux 沙箱挂载稳定性等底层基础设施的修复与重构上。

---

## 2. 版本发布

过去24小时内发布了 **4 个 Rust 客户端 Alpha 版本**，版本号依次递增：

- [rust-v0.180.0-alpha.8](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.8)
- [rust-v0.180.0-alpha.7](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.7)
- [rust-v0.180.0-alpha.5](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.5)
- [rust-v0.180.0-alpha.4](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.4)

> 注：发布说明未提供详细变更日志，连续发布多个 Alpha 版本暗示 Rust 客户端正处于快速迭代阶段，建议关注后续稳定版发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #62212 | Codex 桌面端：不支持的音频工具输出导致后续纯文本轮次返回 HTTP 400 | 音频工具输出异常会污染后续会话，导致后续文本对话直接报 400 错误 | 41 条评论，9 个赞，桌面端用户反馈强烈 | [查看](https://github.com/openai/codex/issues/62212) |
| #68860 | [Dots] GPT-6.3 Astra 列出但原生云子代理启动被拒 | 模型在 UI 中可选，但启动子代理时报 "not supported when using Codex with a ChatGPT account" | 30 条评论，18 个赞，模型兼容性争议集中 | [查看](https://github.com/openai/codex/issues/68860) |
| #67784 | 每周 Codex 额度在数小时内耗尽，而非 5–6 天 | 付费用户反馈 12 月起额度消耗速度异常加快，远低于历史使用体验 | 23 条评论，3 个赞，计费/限额透明度问题 | [查看](https://github.com/openai/codex/issues/67784) |
| #24182 | 功能请求：在 ChatGPT/Codex App 中持久显示 5 小时和每周使用限制 | 用户希望在 UI 主界面直接查看配额，而非进入设置 | 18 条评论，20 个赞，社区点赞最高的功能请求之一 | [查看](https://github.com/openai/codex/issues/24182) |
| #31088 | 在 `--json` 事件流中暴露提供的工具 + 技能/斜杠命令目录 | CLI 和 app-server 需要一个有界事件，描述模型实际可用的工具与技能 | 13 条评论，14 个赞，开发者工具链集成需求 | [查看](https://github.com/openai/codex/issues/31088) |
| #68518 | Skydive：macOS 上每个任务均失败，报 "Couldn't connect to Skydive"（TimeoutError Code 23） | 新发布的 Skydive 组件在 macOS 27.0.1 上无法建立连接 | 12 条评论，新出现的桌面端连接故障 | [查看](https://github.com/openai/codex/issues/68518) |
| #35476 | Windows Codex App：经过身份验证的 SMB/UNC 工作区在两种沙箱模式下均失败 | Windows 企业环境下网络共享工作区无法可靠访问 | 11 条评论，跨平台兼容性痛点 | [查看](https://github.com/openai/codex/issues/35476) |
| #66790 | [iOS] ChatGPT Work 因 "Flora CCA executor provisioning failed" 失败，未能创建 6 字节文件 | iOS 端移动工作流在文件创建环节被阻断 | 9 条评论，移动端稳定性问题 | [查看](https://github.com/openai/codex/issues/66790) |
| #69243 | [Windows] Skydive 显示 "Couldn't load saved tasks"，当 profile ACL 授予 FILE_DELETE_CHILD | Windows 权限配置导致 Skydive 任务历史加载失败 | 6 条评论，3 个赞，权限与沙箱交叉问题 | [查看](https://github.com/openai/codex/issues/69243) |
| #69244 | Cloud 403 和跨 Pro/Plus 的持久账户级 "Selected model is at capacity" | 多个订阅层级均出现模型容量拒绝，疑似后端路由或准入状态异常 | 3 条评论，新出现的云端服务可用性问题 | [查看](https://github.com/openai/codex/issues/69244) |

---

## 4. 重要 PR 进展（精选 10 条）

以下 PR 均于 2026-12-18 创建并关闭，主要由 `copyberry[bot]` 提交，侧重于底层稳定性、安全审计与跨平台基础设施：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #69268 | Enable plugin reconciliation for registered remote executors | 为使用 `--remote` 注册的远程执行器广告 `plugin/reconcile`，在插件启用且托管配置加载后进行协调 | [查看](https://github.com/openai/codex/pull/69268) |
| #69266 | Stabilize sandbox, approval, and Git attribution tests | 修复沙箱、审批和 Git 归属测试中的时序依赖，消除固定延迟导致的不稳定 | [查看](https://github.com/openai/codex/pull/69266) |
| #69262 | Highlight the entire wrapped link on hover in the TUI | TUI 中悬停链接时高亮整个换行链接，而非仅当前行，并为同一 URL 的多个出现保持共享身份 | [查看](https://github.com/openai/codex/pull/69262) |
| #69257 | Support Vim counts for motions and yanks in transcript select mode | 记录选择模式下支持 Vim 数量前缀（如 `10k`、`2w`），并支持 `y` 两侧的计数相乘 | [查看](https://github.com/openai/codex/pull/69257) |
| #69252 | Pin directories between nested writable mounts in the Linux sandbox | 通过绑定挂载中间目录，防止重命名嵌入式可写根的祖先导致项目元数据移出受保护路径 | [查看](https://github.com/openai/codex/pull/69252) |
| #69251 | Allow a one-time model fallback after an eligible cyber refusal | 在符合条件的网络拒绝后，允许客户端请求一次文本轮次的模型回退，需明确提供商提示 | [查看](https://github.com/openai/codex/pull/69251) |
| #69250 | Refactor how child threads inherit environments from snapshots | 将按环境 ID 索引移入 `TurnEnvironmentSnapshot`，由 `TurnEnvironmentState` 决定子线程可复用的执行器与启动状态 | [查看](https://github.com/openai/codex/pull/69250) |
| #69247 | Verify executor-installed workspace plugin hooks before trusting them | 在执行器先安装工作区插件时，验证其钩子文件而非跳过下载，防止已安装文件被篡改 | [查看](https://github.com/openai/codex/pull/69247) |
| #69248 | Trace MCP OAuth token refreshes through credential persistence | 记录 MCP OAuth 刷新的持续时间与结果，确保凭据持久化后才视为刷新成功 | [查看](https://github.com/openai/codex/pull/69248) |
| #69246 | Test the two-step workload identity grant exchange | 使用模拟服务器验证两步工作负载身份凭据交换，覆盖无效响应、调试输出脱敏等边界情况 | [查看](https://github.com/openai/codex/pull/69246) |

---

## 5. 功能需求趋势

从 Issues 中提炼出社区当前最关注的四个功能方向：

1. **配额与使用量透明化**  
   用户强烈要求在 App UI 中持久展示 5 小时和每周使用限制（#24182），并希望获得任务级别的用量与结果关联历史（#38911），以便分析模型效率。

2. **跨平台与移动端稳定性**  
   Windows SMB/UNC 工作区（#35476）、iOS 文件创建失败（#66790）、Linux 缺少 Skydive 支持（#68349）等问题表明，跨平台一致性仍是主要短板。

3. **MCP 与工具链集成深化**  
   社区希望在 CLI JSON 事件流中暴露可用工具与技能目录（#31088），并改进 Windows 上 GitHub MCP PR 写入的表单交互体验（#58065）。

4. **会话记忆与上下文管理**  
   多个 Issue 指出长对话后的分支续写（#67692）、项目记忆丢失导致冗余工作（#69191）、以及图片限制后会话不可用（#31820），反映开发者对上下文连续性的需求日益迫切。

---

## 6. 开发者关注点

**高频痛点总结：**

- **计费与限额焦虑**：每周额度异常快速耗尽（#67784）、GPT-6.2 Sol 配额加速下降（#69267）、5 小时限位指示器误导（#68942），用户对计费透明度和额度回收机制存在信任危机。
- **桌面端与 Skydive 可靠

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-19)

## 1. 今日速览

Gemini CLI 昨日发布 nightly 版本 v0.76.0-nightly.20261218，重点修复了 MCP 发现超时与工具输出字节上限问题。社区围绕 **Subagent 稳定性、AST 感知代码读取、浏览器 Agent 兼容性以及 API 工具数量限制** 展开广泛讨论，多个高优先级 PR 已提交以解决子代理执行、并发会话清理及安全沙箱相关问题。

---

## 2. 版本发布

**v0.76.0-nightly.20261218.gd2cc59adf**

- **fix(core):** MCP 发现错误时快速失败，并将发现超时与其他操作分离（@urielefrenvirtusa，PR #30835）
- **fix(core):** 对 JSON 转义后的 UTF-8 长度强制执行工具输出字节上限（@ssabat94）

> 该版本为夜间构建，主要聚焦核心稳定性修复，建议关注 MCP 相关集成的开发者尽快验证。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级 | 评论 | 关注理由 |
|---|------|--------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURN is reported as GOAL success, hiding interruption | P1 | 14 | 子代理在达到最大轮次后仍上报 `status: "success"`，掩盖中断，直接影响任务可靠性，亟需修复。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 | 9 | 探索零依赖 OS 沙箱，充分发挥模型原生 Bash 能力，是提升代理执行安全性与性能的关键方向。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 | 8 | 浏览器 Agent 在持久会话锁定时采用 fail-fast 策略，缺乏会话接管与锁恢复机制，影响自动化场景。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 | 7 | 评估 AST 感知的文件读取/搜索/代码映射价值，有望大幅减少上下文膨胀并提升代码定位精度。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 | 7 | 模型主动调用自定义技能与子代理的意愿不足，影响复杂任务的自动化分工效果。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 | 5 | 浏览器子代理在 Wayland 环境下失效，属于平台兼容性 P1 缺陷，影响 Linux 桌面用户。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 | 3 | 工具数量超过 128 时触发 Gemini API 400 错误，已有对应 PR 限制函数声明数量，需跟进合并。 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | get-shit-done output hook causes crash | P1 | 3 | 输出钩子在打印用户摘要时导致 CLI 崩溃，属于严重稳定性问题。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 | 4 | 模型在随机目录生成大量临时脚本，增加工作区清理负担，影响提交整洁度。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 | 4 | 模型可能执行 `git reset --force` 等破坏性命令，社区呼吁增加安全拦截与行为引导。 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#30934](https://github.com/google-gemini/gemini-cli/pull/30934) | fix(core): cap function declarations at 128 to prevent Gemini API 400 errors | OPEN | 将函数声明数量限制在 128 个以内，解决工具过多时触发 API `INVALID_ARGUMENT` 400 错误的问题（对应 Issue #24246）。 |
| [#30851](https://github.com/google-gemini/gemini-cli/pull/30851) | fix(core): harden local subagent execution and improve failure feedback | CLOSED | 强化本地子代理执行，防止中途重试历史损坏与流错误，并将原始 JSON 错误替换为结构化、可操作的反馈。 |
| [#30867](https://github.com/google-gemini/gemini-cli/pull/30867) | fix(core): keep truncated MCP tool names unique | OPEN | 防止 MCP 工具名截断后冲突覆盖，确保 `ToolRegistry` 中标识符唯一性。 |
| [#30866](https://github.com/google-gemini/gemini-cli/pull/30866) | fix(core,cli): resolve absolute and tilde customIgnoreFilePaths | OPEN | 修复绝对路径与 `~/` 忽略文件路径被错误拼接到 `projectRoot` 的问题，确保文件过滤生效。 |
| [#30932](https://github.com/google-gemini/gemini-cli/pull/30932) | fix(cli,core): protect active concurrent sessions during cleanup | OPEN | 防止 `cleanupExpiredSessions()` 误删并发会话文件，并恢复元数据头与缓存的对话消息。 |
| [#30929](https://github.com/google-gemini/gemini-cli/pull/30929) | fix(core): prevent execStreaming cancellation hangs | OPEN | 修复 `execStreaming()` 中子进程终止后异步生成器无限等待输出流的问题，避免取消挂起。 |
| [#30927](https://github.com/google-gemini/gemini-cli/pull/30927) | fix(core): prevent background log collisions when PIDs are reused | OPEN | 解决操作系统 PID 复用导致的后台日志文件冲突与输出丢失问题。 |
| [#30928](https://github.com/google-gemini/gemini-cli/pull/30928) | fix(core): avoid stale background logs on PID reuse | OPEN | 为后台执行日志引入更稳定的命名机制，避免 PID 复用时读取到过期日志。 |
| [#30926](https://github.com/google-gemini/gemini-cli/pull/30926) | fix(core): harden uniq output operand and rg option checks in commandSafety | OPEN | 替换 `uniq` 通用允许列表，增加输出操作数、未知标志及工作区逃逸路径检查；同时强化 ripgrep 参数校验。 |
| [#30890](https://github.com/google-gemini/gemini-cli/pull/30890) | fix(cli): synchronize initial IDE trust before evaluating workspace trust | CLOSED | 修复在 IDE 终端（如 VS Code）启动时，工作区信任评估与 `IdeClient` 连接之间的竞态条件。 |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 讨论中，可提炼出以下社区关注方向：

1. **子代理（Subagent）可靠性与可见性**  
   多个 Issue 指出子代理状态误报（MAX_TURN 仍报成功）、主动调用意愿不足、轨迹不可见等问题。社区期待更稳定的子代理执行、失败反馈结构化，以及 `/chat share` 支持子代理轨迹分享。

2. **AST 感知的代码理解工具**  
   围绕 AST-aware 文件读取、搜索与代码映射的 EPIC 讨论活跃，社区希望通过更精确的方法边界读取减少上下文膨胀，提升代码定位效率。

3. **浏览器 Agent 与跨平台兼容性**  
   浏览器 Agent 的会话锁恢复、Wayland 环境失败等问题反复出现，说明 GUI 自动化与跨平台支持是当前短板。

4. **安全沙箱与破坏性操作防护**  
   零依赖 OS 沙箱、命令安全检查（uniq/ripgrep）、阻止 `git reset --force` 等破坏性行为，体现社区对代理执行安全性的高度关注。

5. **API 工具数量限制与 MCP 稳定性**  
   工具数超过 128 导致 API 400 错误，以及 MCP 工具名冲突、发现超时等问题，表明大规模工具集成下的稳定性亟待加强。

---

## 6. 开发者关注点

- **高频痛点：** 子代理在达到轮次上限后状态误报、输出钩子导致 CLI 崩溃、浏览器 Agent 在 Wayland 下失效、大量工具触发 API 400 错误。
- **稳定性需求：** 并发会话清理中的竞态条件、后台日志 PID 复用冲突、execStreaming 取消挂起，均影响 CLI 在长时间或多会话场景下的可用性。
- **安全与治理：** 模型生成散落各处的临时脚本、可能执行破坏性 Git 命令、文件忽略规则未生效等，开发者希望 CLI 提供更强的工作区保护与行为审计能力。
- **性能优化：** UI 渲染中的 per-character 分配（StyleSpan 抽象 PR #23917）显示社区也在关注终端渲染的内存开销与大表场景下的性能。

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-19)

## 今日速览

OpenCode 今日发布 **v2.6.4**，重点带回并整合了 Sessions 侧边栏，支持标签页按项目分组或自定义排序。社区围绕 **MCP 子进程泄漏**、**工具调用长时间挂起** 及 **免费额度重置异常** 等核心问题展开激烈讨论，桌面端与 Web 端的多个回归性 Bug 也在当天集中修复。

## 版本发布

### v2.6.4
- **Sessions 侧边栏回归并整合**：用户可在顶部 Tabs 与侧边栏之间切换；侧边栏提供未分组的打开标签列表（自定义顺序），或按项目分组、添加共享区域、按最近会话分组等更多结构化选项。

[查看完整 Release](https://github.com/anomalyco/opencode/releases/tag/v2.6.4)

## 社区热点 Issues

| # | 标题 | 状态 | 评论/👍 | 关注理由 |
|---|------|------|---------|----------|
| [#37844](https://github.com/anomalyco/opencode/issues/37844) | core: cached locations multiply MCP subprocesses | OPEN | 11 / 2 | 核心性能 Bug：单个 V2 托管服务会为每个活跃或缓存的 Location 保留一整套 MCP 子进程，导致进程组倍增。已有配套 PR #73253 修复，社区高度关注。 |
| [#72478](https://github.com/anomalyco/opencode/issues/72478) | usage limit getting hit too fast | CLOSED | 10 / 0 | 用户反馈使用额度重置后立即再次触达上限，形成“等待→提交→立即耗尽”的循环，评论数高，反映免费/付费额度机制存在明显痛点。 |
| [#40689](https://github.com/anomalyco/opencode/issues/40689) | [FEATURE]: autocomplete skill invocations in middle of prompt | OPEN | 10 / 5 | 功能请求：目前技能调用与 Tab 补全仅在 Prompt 开头生效，社区希望支持在 Prompt 中间位置触发技能自动补全，提升交互效率。 |
| [#72972](https://github.com/anomalyco/opencode/issues/72972) | web: Chrome on Android intermittently hangs on Loading after reload in 2.6.4 | CLOSED | 9 / 0 | v2.6.4 回归 Bug：Android Chrome 重载后卡在“加载中”，而移动端 App 正常，指向 Web 端特定平台兼容性问题。 |
| [#73057](https://github.com/anomalyco/opencode/issues/73057) | Вы израсходовали免费消息限额提示不消失 | CLOSED | 6 / 0 | 俄语用户反馈“今日免费消息已用尽”提示持续不消失，VPN/代理均无效，暗示额度状态同步或前端展示逻辑存在缺陷。 |
| [#72929](https://github.com/anomalyco/opencode/issues/72929) | core: accepted tool call not executed for 101 min while user away | OPEN | 6 / 0 | 严重核心 Bug：助手工具调用已发出但长时间不执行（用户离开时挂起 101 分钟），用户返回后 32 秒内突然执行，影响自动化任务可靠性。 |
| [#54364](https://github.com/anomalyco/opencode/issues/54364) | [FEATURE]: User-assigned custom accent colors for tabs | OPEN | 5 / 2 | UI 个性化需求：用户希望为标签页/会话分配自定义强调色，便于在多项目场景下快速区分。 |
| [#66454](https://github.com/anomalyco/opencode/issues/66454) | V2: GET /api/vcs boots a cold location per directory | OPEN | 4 / 0 | SDK/API 性能问题：查询单个目录 Git 状态会冷启动完整 Location（含本地 stdio MCP 服务器），客户端批量拉取项目列表时会一次性启动所有项目。 |
| [#55226](https://github.com/anomalyco/opencode/issues/55226) | Catalog variants are not package-aware | OPEN | 3 / 0 | 目录变体未感知 package 覆盖：将提供商指向 Anthropic 兼容端点时，内置变体（如 `zai/glm-5.3` 的 low/high/max）会失效，影响多提供商适配。 |
| [#73216](https://github.com/anomalyco/opencode/issues/73216) | Web UI scrolls twice as far per wheel notch in Firefox | CLOSED | 3 / 0 | Linux Wayland 下 Firefox 滚轮滚动速度异常（约为正常页面两倍），属桌面端 WebView 交互细节 Bug。 |

## 重要 PR 进展

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#73253](https://github.com/anomalyco/opencode/pull/73253) | feat(core): pool global and fixed-cwd local MCP servers by default | OPEN | 修复 #37844：默认对全局和固定工作目录的本地 MCP 服务器进行进程池化，避免每个 Location 独立启动副本，降低多工作区下的资源占用。 |
| [#73257](https://github.com/anomalyco/opencode/pull/73257) | fix(desktop): preserve failed slash-command drafts after draft promotion | OPEN | 修复桌面端斜杠命令（如 `/goal` 超过 4000 字符）被拒绝时草稿丢失问题，确保错误提示后恢复完整提交内容。 |
| [#73251](https://github.com/anomalyco/opencode/pull/73251) | fix(core): refit output limit after context hooks | OPEN | 修复 #73148：`prepare()` 在 `session.context` 钩子运行前就按 Prompt 大小设定了 `maxTokens`，钩子修改上下文后输出限制未重新匹配，现已补齐。 |
| [#70475](https://github.com/anomalyco/opencode/pull/70475) | [contributor] feat(core): pool local MCP servers with a fixed cwd by default | OPEN | 本地 MCP 服务器跨目录共享单个连接，避免每个文件夹重复启动，进一步优化多工作区资源使用。 |
| [#65625](https://github.com/anomalyco/opencode/pull/65625) | [contributor] fix(core): pool user-global local MCP servers by default | OPEN | 用户全局本地 MCP 服务器默认启用进程池，跨仓库和工作树共享一个进程，而非每个工作区启动一份副本。 |
| [#73234](https://github.com/anomalyco/opencode/pull/73234) | fix(desktop): forward right mouse button press, drag moves, and release in browser pane | CLOSED | 修复桌面端浏览器面板中右键拖拽事件未正确转发的问题，恢复网页端鼠标手势、Canvas/3D 等右键拖拽交互。 |
| [#73242](https://github.com/anomalyco/opencode/pull/73242) | perf(desktop): use FxHash in health/recent/frames/pdf | CLOSED | 桌面端性能优化：在健康检查、最近会话、帧、PDF 预览等内部表中替换为 FxHash，减少 SipHash 开销，且无行为变更。 |
| [#73243](https://github.com/anomalyco/opencode/pull/73243) | perf(desktop): stack-buffer 16 per-frame view keys | CLOSED | 用栈缓冲辅助函数替换每帧 16 次 `format!()` 生成的视图键，字节完全一致，避免每帧堆分配。 |
| [#73240](https://github.com/anomalyco/opencode/pull/73240) | perf(desktop): widen BuildHasher boundaries | CLOSED | 扩展三个内部 HashMap/HashSet 边界的 BuildHasher 支持，允许直接传入 `FxHashMap/FxHashSet`，避免对受信任内部 ID 使用 SipHash。 |
| [#73241](https://github.com/anomalyco/opencode/pull/73241) | refactor(desktop): move child_summary and transcript_edits to opencode-runtime | CLOSED | 将 `child_summary` 语义摘要缓存和 `TranscriptEdits` 账本从 `opencode-desktop` 迁移至 `opencode-runtime`，保持桌面端薄适配层。 |

## 功能需求趋势

从近 24 小时的 Issues 中可提炼出以下社区关注方向：

1. **MCP 与多工作区资源管控**：多个 Issue 和 PR 指向本地 MCP 服务器按 Location/目录重复启动导致的进程泄漏和内存开销，进程池化成为当前最高优先级的性能方向。
2. **Prompt 交互与技能编排**：社区希望在 Prompt 任意位置支持技能调用自动补全，以及为标签页/会话增加自定义颜色标识，表明用户正在将 OpenCode 用于更复杂的多项目、多技能工作流。
3. **额度与计费透明度**：免费消息限额重置异常、使用额度过快耗尽等问题反复出现，用户对计费状态同步和提示机制的可预期性要求较高。
4. **跨平台 Web/桌面端稳定性**：Android Chrome 加载卡死、Firefox 滚轮速度异常、桌面端右键拖拽失效等问题集中在 v2.6.4 后暴露，说明 WebView 层的平台适配仍需加强。

## 开发者关注点

- **核心稳定性痛点**：工具调用在用户离开时长时间挂起（超 100 分钟）后突发执行，直接影响自动化代理的可靠性，是当前最需修复的核心 Bug。
- **资源泄漏与性能**：缓存 Location 导致 MCP 子进程倍增、`GET /api/vcs` 会冷启动整个项目的 MCP 服务器，均会在多工作区场景下造成显著资源浪费。
- **草稿与状态丢失**：斜杠命令被拒绝后提交内容丢失，用户需手动重建 Prompt，体验断裂。
- **国际化与额度提示**：非英语用户（俄语等）反馈额度耗尽提示无法消失，且 VPN

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期：** 2026-12-19  
**数据来源：** [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 近期发布了稳定版 **v1.0.7**（合并了自 v1.0.6 以来的 148 个 PR），并同步推送了 Canary 构建。社区当前高度关注 **移动端语音转文字（STT）失效**、**桌面端 WebSocket 连接稳定性** 以及 **Dashboard 内存泄漏** 等核心缺陷，同时多个涉及桌面端路径遍历、HTML 预览命令注入的安全问题被集中上报，安全与语音交互成为今日讨论焦点。

---

## 2. 版本发布

| 版本 | 发布时间 | 类型 | 核心内容 |
|------|---------|------|---------|
| **v1.0.7** | 2026-12-17 | Stable | Patch release，汇总自 v1.0.6 以来的 **148 个 PR**，覆盖所有发布渠道：macOS (.dmg/.zip)、Windows 安装程序、Linux AppImage、Microsoft Store 应用、CLI、Docker 及 Hermes Cloud。 |
| **canary.20261218T064609Z-v1.0.6** | 2026-12-18 | Canary | 基于 v1.0.6 的 Canary 构建，面向早期采用者持续迭代。 |

[查看完整 Release 页面](https://github.com/NousResearch/hermes-agent/releases)

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度、严重程度及更新频率筛选：

| # | 标题 | 核心标签 | 评论/👍 | 为什么值得关注 | 链接 |
|---|------|---------|---------|--------------|------|
| #171166 | Android「发送语音消息」作为纯文件附件送达，未经过 STT | `type/bug`, `comp/gateway`, `tool/tts`, `P2` | 10 / 2 | 移动端语音消息核心功能缺陷，语音输入无法转写，直接影响移动端可用性。 | [链接](https://github.com/NousResearch/hermes-agent/issues/171166) |
| #46082 | Hermes Dashboard 内存泄漏（增长至 5.2GB 并被 OOM 杀死） | `type/bug`, `comp/tui`, `comp/plugins`, `P2` | 10 / 0 | 长期未解决的严重资源问题，影响仪表盘稳定性，社区持续跟踪。 | [链接](https://github.com/NousResearch/hermes-agent/issues/46082) |
| #171300 | 桌面端远程网关 WebSocket 每 ~30 秒被客户端断开 | `type/bug`, `comp/desktop`, `P2` | 9 / 0 | CLI 与 Microsoft Store 构建均受影响，导致自建网关场景下连接频繁中断。 | [链接](https://github.com/NousResearch/hermes-agent/issues/171300) |
| #170370 | 功能请求：实时桌面 Copilot（语音 + 实时屏幕，Skydive 风格） | `type/feature`, `comp/agent`, `tool/vision`, `tool/tts`, `P3` | 6 / 3 | 社区对「看屏幕 + 语音操作」的 AI 桌面助手需求强烈，方向明确。 | [链接](https://github.com/NousResearch/hermes-agent/issues/170370) |
| #171603 | 移动端语音备忘录未自动转写，未咨询配置的 STT 提供商，无回退 | `type/bug`, `comp/gateway`, `tool/tts`, `area/config`, `P2` | 4 / 0 | 暴露了 STT 配置回退机制缺失，且与 ChatGPT 登录状态异常耦合。 | [链接](https://github.com/NousResearch/hermes-agent/issues/171603) |
| #172833 | 桌面链接标题预置守卫将本地 NAT64/Teredo 地址误判为公网 | `type/security`, `tool/web`, `comp/desktop`, `P3` | 1 / 0 | 涉及网络边界安全判断，可能导致本地地址被错误暴露或处理。 | [链接](https://github.com/NousResearch/hermes-agent/issues/172833) |
| #172831 | 桌面端从聊天路径链接打开 .inetloc/.fileloc/.mobileconfig 等文件 | `type/security`, `comp/desktop`, `desktop/chat`, `P3` | 1 / 0 | 路径点击处理白名单不完整，存在潜在的本地文件执行/泄露风险。 | [链接](https://github.com/NousResearch/hermes-agent/issues/172831) |
| #172829 | 内联 HTML 预览可通过 hermes.send() 运行斜杠命令 | `type/security`, `comp/desktop`, `desktop/chat`, `P3` | 1 / 0 | 插件/预览组件与聊天命令边界不清，可能被滥用执行隐藏用户指令。 | [链接](https://github.com/NousResearch/hermes-agent/issues/172829) |
| #172873 | 非数字 Gemini 生成名称（如 gemini-helium）被误判为未版本化 | `type/bug`, `comp/agent`, `provider/gemini`, `P2` | 0 / 0 | 新模型命名规范导致 API 路由与思考配置降级，影响多模型支持。 | [链接](https://github.com/NousResearch/hermes-agent/issues/172873) |
| #172870 | Telegram 轮询恢复在单次网络错误后挂起，数小时无法恢复 | `type/bug`, `platform/telegram`, `P2` | 0 / 0 | 机器人轮询模式下的网络容错缺陷，对依赖 Telegram 集成的用户影响大。 | [链接](https://github.com/NousResearch/hermes-agent/issues/172870) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #170175 | feat(cron): 排练任务并允许无人值守运行的精确命令 | Feature | 新增 `hermes cron rehearse <job>`，在不修改任务/调度/运行历史的前提下进行受监督试运行，解决定时任务命令被默认拒绝的盲点问题。 | [链接](https://github.com/NousResearch/hermes-agent/pull/170175) |
| #172730 | Windows: Startup 文件夹网关在请求重启（退出码 75）后能重新启动 | Bug | 修复 Windows 计划任务注册失败时，Startup 脚本在网关请求重启后不再重启的问题，提升 Windows 自启动可靠性。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172730) |
| #172834 | 安静 cron 监视器或唤醒门控 tick 不再留下空会话 | Bug | 避免在检查前就打开完整聊天会话，减少空会话与 ~30 KB 回执积压，改善高频定时任务场景下的资源占用。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172834) |
| #172748 | Windows: 提权更新后的 ACL 修复不再阻塞后续启动 | Bug | 修复管理员更新后遍历 Hermes 文件夹恢复权限耗时过长且易被中断导致网关无法启动的问题。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172748) |
| #172787 | fix(kanban): 保持每个任务路径在看板内 | Security | 修复导入看板时任务 ID 可能被直接用作文件夹/文件名，导致附件与日志写入看板外的路径遍历风险。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172787) |
| #172879 | fix(stt): 本地 Whisper 在 CUDA 未知错误后回退到 CPU | Bug | 修复 `stt.provider: local` 且设备为 `auto` 时，CUDA 解码失败后实例被缓存导致后续语音消息全部失败的问题。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172879) |
| #172878 | fix(gateway): 在 channel_context 标记后保留语音与附件笔记 | Bug | 修复 Discord/Slack 设置 `channel_context` 时，语音、图片、媒体文件和文档步骤被覆盖的问题。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172878) |
| #172874 | fix(telegram): 轮询恢复看守在停滞探测期间保持响应 | Bug | 修复 `asyncio.wait_for` 在 HTTP 清理抗取消时被挂起，导致心跳停止检查重连年龄，修复 #172870。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172874) |
| #172688 | feat(plugins): 添加带类型的 Python 插件 SDK (hermes_sdk) | Feature | 推出独立 Python 插件工具包，支持声明类型化工具、钩子、命令、中间件、平台和提供商，无需导入 Hermes 核心内部。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172688) |
| #172868 | 桌面文件编辑器：发送选中文本（含未保存编辑）并跳回 | Feature | 新增「发送选中内容」（Cmd/Ctrl+L），仅发送打开缓冲区中的选中文本，包含未保存修改，改善文件编辑与聊天的衔接。 | [链接](https://github.com/NousResearch/hermes-agent/pull/172868) |

---

## 5. 功能需求趋势

从近 24 小时更新的 Issues 与 PR 中提炼，社区最关注的功能方向如下：

1. **多模态与实时桌面交互**  
   用户强烈希望 Hermes 具备「看屏幕 + 语音操作」的实时桌面 Copilot 能力（#170370），涉及视觉（tool/vision）、语音（tool/tts）与桌面控制的深度融合。

2. **跨平台语音与 STT 稳定性**  
   移动端语音消息未

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-19  
**数据来源**: github.com/openclaw/openclaw  

---

## 1. 今日速览

OpenClaw 昨日发布 **v2026.12.18-beta.1**，重点引入了 Knowledge 记忆导入机制与访客工具调用一次性授权功能。社区今日活跃度较高，共更新 10 个 Issue 和 20 个 PR，核心围绕会话状态恢复、安全状态目录隔离、iOS 原生 TLS 连接以及多模态提供商扩展展开。P1 级别的会话状态与安全问题成为开发者关注焦点。

---

## 2. 版本发布

### v2026.12.18-beta.1
**发布时间**: 2026-12-18  
**链接**: [v2026.12.18-beta.1](https://github.com/openclaw/openclaw/releases/tag/v2026.12.18-beta.1)

**主要更新**:
- **记忆系统增强**: 支持一次性为所有 Agent 切换到 Knowledge 并导入保存的记忆，或仅为选中 Agent 导入 LanceDB 记忆（#223912、#215320，贡献者 @daniel-lxs）。
- **访客工具调用授权**: Session 创建者可一次性批准访客的工具调用，并在后续会话中持续允许该工具（具体细节见 Release 完整说明）。

> 此外，v2026.12.15 稳定版此前已引入 iPhone Side Chat 及 ACP Agent 中途纠错（steering）等功能，可作为参考。

---

## 3. 社区热点 Issues（10 条）

| # | 标题 | 状态/优先级 | 核心标签 | 为什么重要 | 链接 |
|---|------|-------------|----------|------------|------|
| #227562 | Codex harness: plugin session-event 轮次在需要新线程时失败，报 "Gateway request ended" | OPEN / P1 | session-state, message-loss, 🦪 silver shellfish | 直接导致插件事件无法到达模型，可能造成消息丢失，影响 Codex 工作流可靠性。 | [查看](https://github.com/openclaw/openclaw/issues/227562) |
| #131166 | 待操作员批准的请求可被误判为停滞回复并被回收 | OPEN / P1 | session-state, 🦞 diamond lobster | 等待人工审批的 Agent 运行可能在批准过期前被错误中断，影响人机协作场景。 | [查看](https://github.com/openclaw/openclaw/issues/131166) |
| #227565 | `openclaw doctor --fix` 在设置 `OPENCLAW_STATE_DIR` 后仍访问默认宿主路径 | OPEN / P2 | security, 🦞 diamond lobster, maturity:stable | 隔离/重定向状态目录的场景下仍读写 `~/.openclaw` 等默认路径，存在安全与多租户隔离隐患。 | [查看](https://github.com/openclaw/openclaw/issues/227565) |
| #227564 | `sweepSessionStateWatchNotices()` 启动时因数据库检查未完成失败且不重试 | OPEN / P2 | session-state, 🦞 diamond lobster | 多 Agent 网关（16 Agent）启动时一次性扫描失败后不重试，可能导致会话状态监听长期失效。 | [查看](https://github.com/openclaw/openclaw/issues/227564) |
| #227572 | iOS App 无法通过 Tailnet IP (100.64.0.0/10) 连接原生 TLS 网关 | OPEN | iOS, native-TLS | 接受证书指纹信任后仍无法连接，影响自建网关/私有网络下的移动端使用。 | [查看](https://github.com/openclaw/openclaw/issues/227572) |
| #227566 | Control UI 跨根 Tab 测试在 WebKit 上失败 | OPEN / P3 | WebKit, UI | 浏览器兼容性问题，影响 Control UI 在 Safari/WebKit 内核下的键盘导航体验。 | [查看](https://github.com/openclaw/openclaw/issues/227566) |
| #227561 | 网关启动时的配置修复未记录到更新历史 | OPEN / P3 | ux-friction | `openclaw update status` 无法列出启动时的状态升级修复，影响可观测性与审计。 | [查看](https://github.com/openclaw/openclaw/issues/227561) |
| #198001 | Gemini 4 Hydrogen: xhigh 思考模式被拒或静默回退为 HIGH | CLOSED / P2 | Gemini, model | 用户无法使用 Google 提供的最深度思考等级，影响高推理需求场景。 | [查看](https://github.com/openclaw/openclaw/issues/198001) |
| #227426 | `health` / `channels status` 在本地 Agent 运行时仍等待网关启动 | CLOSED / P2 | ux-friction | 本地 Agent 可用时，健康检查不应因网关未启动而长时间阻塞。 | [查看](https://github.com/openclaw/openclaw/issues/227426) |
| #227364 | Feature: 通过图像和视频生成 Provider API 支持 Pixel Router | OPEN / P3 | Feature, image/video | 社区希望将 Pixel Router 接入原生多模态生成工具，而非仅通过外部 MCP 服务器。 | [查看](https://github.com/openclaw/openclaw/issues/227364) |

---

## 4. 重要 PR 进展（10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #227574 | feat(memory): 广告后端 storeFields 并实现 Knowledge providerRuntime.store | OPEN | 为 `MemoryStoreRequest` 新增可选 `capabilities.storeFields` 及结构化来源字段（excerpt、kind、subject、attribution），在 Knowledge 插件中实现 `providerRuntime.store()`，供 Memory Fusion 等插件使用。 | [查看](https://github.com/openclaw/openclaw/pull/227574) |
| #227557 | fix(doctor): 在其所有者作用域内重新检查维护权限 | OPEN | 解决 Doctor 维护因在获取维护租约后，在租约作用域外读取更新状态而导致的提前失败问题。 | [查看](https://github.com/openclaw/openclaw/pull/227557) |
| #227568 | perf(workspaces): 在 worker 间保持源路径压缩 | OPEN | 避免工作区扫描时状态读取器展开整个已准入路径列表，减少大型代码库下的快照序列化开销。 | [查看](https://github.com/openclaw/openclaw/pull/227568) |
| #227543 | fix: 重启后避免已完成的辅助进程重新运行 | OPEN | 修复后台辅助进程在关闭期间完成、重启后因缺少原始运行标识而被误判为未完成并重复执行的问题。 | [查看](https://github.com/openclaw/openclaw/pull/227543) |
| #225429 | feat(nodes): 在 Command Center 和聊天中使用 SSH 设备 | OPEN | 将仅可通过 SSH 访问的机器加入设备库存，作为命令目标与聊天目标，与已配对计算机保持一致体验。 | [查看](https://github.com/openclaw/openclaw/pull/225429) |
| #225769 | fix: 允许选入的 Gemini 模型使用 xhigh 思考而非回退到 HIGH | CLOSED | 修复 Google Gemini 模型在显式选择 `xhigh` 推理等级时被静默回退为 `HIGH` 的问题，关联 #198001。 | [查看](https://github.com/openclaw/openclaw/pull/225769) |
| #227567 | fix(test): 保留 WebKit 上的原生 Popover Tab 覆盖 | OPEN | 修复 Control UI WebKit 测试中首次 Tab 键跳过 Popover 内输入框的问题，关联 #227566。 | [查看](https://github.com/openclaw/openclaw/pull/227567) |
| #227549 | fix(ci): 恢复体积限制并报告架构回归 | OPEN | 恢复因之前 PR 缺失而导致的包体积、启动工作量及提供商/会话决策点变更检查，便于架构变更审查。 | [查看](https://github.com/openclaw/openclaw/pull/227549) |
| #227573 | fix: 当最新版本需要更新 OpenClaw 时保持 ClawHub 插件更新可用 | OPEN | 解决官方插件因 ClawHub 发布需要更高版本 OpenClaw 而导致 `openclaw plugins update` 失效的问题。 | [查看](https://github.com/openclaw/openclaw/pull/227573) |
| #226674 | fix(memory): 升级时退役剩余 Dreaming 作业和日记控件 | OPEN | 清理升级后残留的 Dreaming 扫描调度与日记控件，防止配置目录不可写时阻塞调度器启动。 | [查看](https://github.com/openclaw/openclaw/pull/226674) |

---

## 5. 功能需求趋势

从本日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **会话状态与消息可靠性**  
   多个 P1/P2 Issue（#227562、#131166、#227564）集中在会话状态恢复、操作员审批超时及插件事件丢失上，说明社区对 Agent 运行状态一致性的要求极高。

2. **多模态与模型提供商扩展**  
   #227364 请求将 Pixel Router 接入原生图像/视频生成 API；#198001/#225769 涉及 Gemini `xhigh` 思考等级支持，显示用户希望在不依赖外部 MCP 的前提下，直接通过 OpenClaw 原生能力调用前沿多模态与深度推理模型。

3. **移动端与网络连接**  
   #227572（iOS Tailnet IP TLS 连接）与 v2026.12.15 的 iPhone Side Chat 表明，移动端在私有网络/自签名证书环境下的连接体验是当前短板。

4. **安全与状态目录隔离**  
   #227565 指出 `doctor --fix` 未完全遵循 `OPENCLAW_STATE_DIR`，反映企业/多租户部署场

:::
