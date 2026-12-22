---
title: "AI CLI 工具社区动态日报"
published: 2026-12-22
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-22

> 生成时间: 2026-12-22 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-22)

## 1. 生态全景

当前 AI CLI 工具正处于从“单一对话助手”向“多模态代理操作系统”演进的关键期。各主流工具均在加速原生客户端构建（Rust/原生终端）、深化子代理编排能力，并适配 Claude 5.6、GPT-6.3 等新一代模型。与此同时，浏览器兼容性、沙箱权限、模型配额与成本透明度成为普遍性稳定性瓶颈，社区对“可控、可审计、可跨平台”的代理工作流需求日益迫切。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 活跃度 | PR 活跃度 | 最新 Release | 发布时间 | 迭代节奏 |
|------|------|--------------|----------|-------------|---------|---------|
| **OpenAI Codex** | openai/codex | 42 条更新 | 20 条合并 | rust-v0.180.0-alpha.13 ~ .19 | 2026-12-21 | 极高（6 个 Alpha 连发） |
| **Gemini CLI** | google-gemini/gemini-cli | 50 个 Issue 更新 | 42 个 PR 更新 | 无新版本 | — | 高（社区活跃，版本停滞） |
| **OpenCode** | anomalyco/opencode | 10+ 条热点更新 | 50 个 PR 更新 | opencode-native v0.1.0-preview.7 | — | 高（原生客户端预览期） |
| **Hermes** | NousResearch/hermes-agent | 11 个 Issue 更新 | 50 个 PR 更新 | v1.0.8+canary.20261221 | 2026-12-21 | 中高（Canary 频道） |
| **OpenClaw** | openclaw/openclaw | 10+ 条热点更新 | 10+ 条精选 PR | v2026.12.18-beta.3 | 2026-12-18 | 中（稳定版 + Beta 并行） |
| **Claude Code** | anthropics/claude-code | 10+ 条热点更新 | 1 条更新（CLOSED） | v2.1.354 | 2026-12-21 | 中（重大模型发布，代码贡献偏少） |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 无活动 | 无活动 | — | — | 停滞 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 无活动 | 无活动 | — | — | 停滞 |

> 注：部分仓库未披露 Issues/PR 总数，表格中“10+”表示文中精选列出的热点数量，非全量统计。

## 3. 共同关注的功能方向

多个工具社区在近 24 小时内呈现出高度一致的关注点：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **模型适配与成本控制** | Claude Code、OpenCode、Hermes | 适配 Claude Opus/Sonnet 5.6 API；上下文消耗异常（#118276）；缓存命中率低导致配额快速耗尽（#68640）；OpenAI 提示词缓存复用（#159953） |
| **子代理编排与可靠性** | Gemini CLI、OpenCode、OpenClaw、Hermes | 子代理中断状态误报（#22323）；撤销回合未终止子代理（#74811）；子代理空回复触发误重试（#174180）；Codex 目录热重载后协调失败（#229791） |
| **桌面端/跨平台体验** | Claude Code、OpenCode、Hermes | Chrome 扩展拦截 Amazon（#114233）；Safari 不支持 Artifact（#108712）；桌面端焦点与滚动状态丢失（#74806、#74807）；iOS 消息跨端同步丢失（#174207） |
| **沙箱与权限系统** | OpenAI Codex、Gemini CLI、OpenClaw | Windows 沙箱 CreateProcessWithLogonW 失败（#69384）；GIT_* 环境变量泄露（#30991）；Windows 更新 EPERM 文件锁定（#229544） |
| **模型目录与提供商配置** | OpenCode、Claude Code | models.dev 缓存写入失败导致目录丢失（#74832）；`/model` 命令模型不可用（#92007）；`provider`/`providers` 配置键名歧义（#74792） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 浏览器扩展集成、Artifact/Docs 查看、模型默认切换（Opus/Sonnet 5.6） | 面向 Anthropic 生态的重度 Claude 用户，偏好浏览器内 AI 操作 | Electron/桌面 + 浏览器扩展，依赖 Anthropic 模型 API |
| **OpenAI Codex** | 原生 Rust CLI、Windows 沙箱、Skydive 桌面集成、模型供应商配置 | OpenAI 生态开发者，尤其需要 Windows 原生终端和本地沙箱的用户 | Rust CLI，Alpha 阶段高频迭代，强调本地执行与沙箱隔离 |
| **Gemini CLI** | AST 感知代码理解、子代理编排、浏览器子代理、安全沙箱 | Google 生态开发者，关注代码库探索效率与代理可观测性 | TypeScript/Node 生态，侧重 AST 工具链与 Function Calling 作用域控制 |
| **OpenCode** | 原生终端客户端（opencode-native）、models.dev 目录、插件系统 | 需要跨模型提供商统一入口的开发者，偏好原生桌面客户端 | Rust 原生客户端 + Web 前端，复用同一后端服务器 |
| **Hermes** | 多端消息同步（Web/iOS/Desktop）、Slack 连接器、Docker/ZFS 部署、语音 TTS | 自托管/私有化部署用户，跨设备语音与文本混合工作流 | Python 插件 SDK，支持 Docker 部署，侧重网关与会话持久化 |
| **OpenClaw** | 网关自动更新、Codex 会话目录协调、Code Mode 技能调用、Realtime Voice | 企业级私有化部署，关注网关稳定性与多模态代理编排 | 网关 + 原生客户端架构，强调更新机制与企业身份代理（OIDC）支持 |
| **DeepSeek 系列** | — | — | 过去 24 小时无社区活动，生态活跃度低 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenAI Codex（6 个 Alpha 版本连发，20 个 PR 合并）、Gemini CLI（50 Issue + 42 PR 双高）、OpenCode（50 个 PR 更新，原生客户端进入预览）。这三个工具正处于快速迭代与功能扩张期，适合早期采用者跟进，但也伴随回归问题较多。
- **中等活跃度**：Hermes（Canary 频道发布，50 PR 更新集中在修复与安全加固）、OpenClaw（Beta 版本发布，P0 级更新失败问题待解决）、Claude Code（重大模型发布，但代码贡献 PR 仅 1 条，社区以 Issue 反馈为主）。
- **低活跃度/停滞**：DeepSeek Reasonix、Deepseek Harness 过去 24 小时无任何 Issues/PR/Release 动态，社区关注度显著不足。

从成熟度看，Claude Code 和 OpenClaw 拥有更完整的稳定版与 LTS 版本体系；OpenAI Codex 和 OpenCode 仍处于 Alpha/Preview 阶段，生产环境使用需谨慎。

## 6. 值得关注的趋势信号

1. **模型成本透明度成为核心痛点**  
   Claude Code 上下文消耗异常（#118276）、Codex 缓存失效导致配额扣除（#68640）、Hermes 缓存桶统计缺失（#162429）均指向同一趋势：开发者对 Token 计费的黑箱感不满，未来 CLI 工具需要提供更细粒度的成本拆解与缓存命中可视化。

2. **子代理从“实验性功能”转向“生产编排”**  
   Gemini CLI、OpenCode、OpenClaw、Hermes 均在修复子代理中断、状态恢复、空回复处理等问题，说明代理编排已从 Demo 阶段进入可靠性打磨期，下一代 CLI 将更像轻量级编排引擎而非单一聊天客户端。

3. **原生客户端取代 Web 包装成为标配**  
   OpenCode 发布 Rust 原生终端客户端，Codeox 连续发布 Rust Alpha 版本，表明社区对 Electron/WebView 方案的性能与集成能力不满意，原生 CLI 将成为新工具的默认技术选型。

4. **跨平台身份认证与私有化部署需求上升**  
   OpenClaw 用户希望支持 oauth2-proxy/OIDC 而非仅限 Cloudflare Access（#212019），Hermes 关注 Docker/ZFS 部署（#137036），反映企业级用户开始将 AI CLI 纳入私有化基础设施，身份集成与离线能力将成为差异化竞争点。

5. **浏览器与操作系统集成是稳定性最后一公里**  
   Claude Code 的 Chrome 扩展拦截 Amazon、Safari 不支持；Codex 的 Windows 沙箱回归；Gemini 的 Wayland 浏览器子代理失败，均显示 CLI 工具向操作系统深层集成时，平台兼容性仍是最大的质量风险。

**对开发者的参考建议**：若选型偏向稳定生产环境，优先考虑 Claude Code 或 OpenClaw 的稳定版；若需要前沿模型适配与原生终端体验，可关注 OpenAI Codex 和 OpenCode 的 Alpha/Preview 版本，但需做好回归问题的应对准备；跨平台与私有化部署场景应重点评估 Hermes 和 OpenClaw 的身份认证与容器支持能力。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-22）

## 1. 热门 Skills 排行

基于 PR 活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 `mcp-builder` 对 MCP Python SDK ≥2.0 的兼容性，适配 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迭代导致现有 Skill 失效，社区关注官方 Skill 的底层依赖维护与向后兼容 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 `skill-creator` 触发评估（trigger eval）的误报与跨平台问题，解决 Windows 子进程管道 `select()` 失效及运行时失败误判 | 技能创建工具链本身的稳定性与可靠性，直接影响社区自建 Skill 的质量 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增两个 Skill：Notion 产品/技术规格转实现任务拆解；定量简历审计 | 企业知识管理与 AI 辅助招聘/HR 场景的 Skill 需求，体现社区对垂直业务工作流的自动化期待 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #525 Add pyxel skill for retro game development | 为 `example-skills` 市集插件新增 Pyxel 复古游戏开发技能，涵盖 2D 游戏、Pyxel Cube、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发与多媒体创作类 Skill 的社区兴趣，显示开发者希望将 Claude Code 扩展至创意娱乐领域 | Open | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 5 | #1980 webapp-testing: avoid shell=True in with_server.py | 修复 `webapp-testing` 中 `subprocess.Popen(shell=True)` 带来的命令注入风险（CWE-78） | 安全合规成为 Skill 审核的关键考量，社区开始关注 Skill 脚本中的安全漏洞 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 6 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增 Web3 智能合约审计 Skill，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计是社区新兴的垂直 Skill 方向，带有加密证明与去中心化特征 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 7 | #1703 Add md2video-audio skill | 新增零成本 Markdown 转专业 MP4 视频 Skill，基于 Marp 生成幻灯片并配备逼真人声旁白 | 文档到多媒体内容的自动化转换，反映社区对 AI 生成内容（AIGC）工作流扩展的需求 | Open | [查看 PR](https://github.com/anthropics/skills/pull/1703) |
| 8 | #514 Add document-typography skill: typographic quality control for generated documents | 新增 AI 生成文档的排版质量控制 Skill，防止孤行词、孤段及编号错位等排版问题 | AI 生成文档的“最后一公里”质量把控，社区开始关注输出内容的专业呈现而非仅生成内容 | Open | [查看 PR](https://github.com/anthropics/skills/pull/514) |

> 注：上述 PR 均处于 **Open** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区目前最期待的 Skill 方向包括：

1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：希望在 Claude.ai 内直接实现 org-wide 技能共享，避免手动下载/上传 `.skill` 文件。
   - 规格到实现的自动化转换（Issue #1245 关联）：如 Notion 规格文档自动拆解为可执行任务。

2. **代码审查与安全审计**
   - 智能合约静态分析与链上公证（Issue #1771 关联）：Web3 开发者对 Solidity/Rust 合约审计 Skill 需求强烈。
   - 文档技能的安全与稳定性修复（如 #1980、#1792）：社区对现有文档处理 Skill 的命令注入、超时处理等安全问题高度关注。

3. **测试生成与技能创建工具链**
   - `skill-creator` 及 `run_eval.py` 的触发率评估问题（Issue #556、#1352）：社区希望技能创建与评估流程更可靠，支持并行 worker 且不产生误报。
   - 跨平台支持（Windows 子进程、运行时失败隔离，Issue #1298）。

4. **文档与内容质量**
   - 文档排版质量控制（Issue #514 关联）：孤行、孤段、编号对齐等排版缺陷修复。
   - 失效文档链接修复（Issue #1730）：社区期望官方技能文档保持可用。

5. **新兴垂直领域**
   - 复古游戏开发（Pyxel，Issue #525 关联）
   - Markdown 转视频/音频（Issue #1703 关联）
   - 代理治理与安全模式（Issue #412 关联）

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，尚未合并，可能近期落地：

- **#1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers**  
  最近更新于 2026-10-08，修复 MCP SDK 2.0 破坏性变更，属于基础设施级修复，合并优先级高。  
  [查看 PR](https://github.com/anthropics/skills/pull/1742)

- **#1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures**  
  最近更新于 2026-09-16，解决技能创建工具链的核心稳定性问题，影响所有自建 Skill 的质量评估。  
  [查看 PR](https://github.com/anthropics/skills/pull/1298)

- **#1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills**  
  最近更新于 2026-10-15，新增两个实用业务 Skill，社区讨论度高，易于落地。  
  [查看 PR](https://github.com/anthropics/skills/pull/1245)

- **#525 Add pyxel skill for retro game development**  
  最近更新于 2026-12-13，活跃度最高的创意类 Skill PR，文件已匹配 `example-skills` 市集规范。  
  [查看 PR](https://github.com/anthropics/skills/pull/525)

- **#1980 webapp-testing: avoid shell=True in with_server.py**  
  涉及命令注入安全漏洞（CWE-78），修复紧迫性高，大概率近期合并。  
  [查看 PR](https://github.com/anthropics/skills/pull/1980)

- **#1771 feat(skills): add proofcore-contract-auditor for smart contract notarization**  
  Web3 方向新 Skill，虽然更新较早（9 月），但属于垂直领域填补，社区关注度持续。  
  [查看 PR](https://github.com/anthropics/skills/pull/1771)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在官方技能集的基础设施稳定性（MCP 兼容、触发评估可靠性、脚本安全）与垂直业务场景扩展（企业工作流、代码/合约审计、多媒体内容生成）之间寻求平衡，即“先修好工具链，再丰富垂直 Skill”。**

---

# Claude Code 社区动态日报 (2026-12-22)

## 今日速览

Claude Code 发布 v2.1.354，正式引入 Claude Opus 5.6 和 Sonnet 5.6 两款新模型（均支持 1M 上下文），并将其设为大多数计划的默认模型。社区高度关注 Chrome 扩展对 amazon.com 的安全拦截回归问题（#114233，270 条评论、372 个赞），以及 `/advisor` 命令即将弃用引发的用户强烈反馈（#118732）。当前活跃 Issues 以浏览器兼容性、权限持久化、TUI 回归和模型成本控制为主。

## 版本发布

**v2.1.354** (2026-12-21)

- 新增 **Claude Opus 5.6** (`claude-opus-5-6`)，现为大多数计划和提供商的默认 Opus 模型，支持 1M 上下文，定价 $4/$20 百万 Token
- 新增 **Claude Sonnet 5.6** (`claude-sonnet-5-6`)，现为大多数计划和提供商的默认 Sonnet 模型，支持 1M 上下文，定价 $2/$10 百万 Token
- 对 Opus 模型的相关行为进行了变更（发布说明截断，具体细节待查看完整 Release Note）

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心指标 | 为何值得关注 | 链接 |
|---|------|---------|-------------|------|
| #114233 | Claude in Chrome 拦截所有 amazon.com 页面（安全限制） | 270 评论 / 372 赞 / regression | 自 2026-12-05 起，Chrome 中 Claude 完全无法访问 Amazon 相关页面（广告、KDP 报告、商品页），严重影响电商和出版类工作流，社区反应最为激烈 | [查看](https://github.com/anthropics/claude-code/issues/114233) |
| #118732 | 请求重新考虑弃用 `/advisor` 命令 | 4 评论 / 23 赞 / enhancement | 用户依赖 `/advisor` 获取更强模型的二次意见而无需切换整个会话，计划于 2026-01-05 弃用引发社区强烈反对 | [查看](https://github.com/anthropics/claude-code/issues/118732) |
| #74715 | Chrome "Always allow" 权限始终持久化为 `duration:"once"` | 26 评论 / 14 赞 / bug | 批准的站点列表始终为空，每次浏览器操作都会重复弹出权限提示，影响日常可用性 | [查看](https://github.com/claude-code/issues/74715) |
| #92007 | `/model opusplan` 报错 "Unsupported model" | 17 评论 / 19 赞 / regression | 数月来正常使用的模型选择命令突然失效，指向模型目录或客户端标志位的回归问题 | [查看](https://github.com/claude-code/issues/92007) |
| #108712 | Artifact 和 Docs 查看器拒绝 Safari | 12 评论 / 13 赞 / bug | macOS 默认浏览器 Safari 无法打开 Claude Code 生成的 Artifact/Docs 链接，显示 "This browser isn't supported" | [查看](https://github.com/claude-code/issues/108712) |
| #118276 | 自 2.1.351 起上下文增长约 3 倍（Bash 输出更大） | 8 评论 / 1 赞 / regression, cost | 长时间 Opus 5.5 会话中上下文消耗异常激增，直接推高订阅费用，涉及计费敏感点 | [查看](https://github.com/claude-code/issues/118276) |
| #66026 | Plan mode 滚动功能损坏 | 8 评论 / 26 赞 / regression, TUI | TUI 界面中 Plan 模式无法正常滚动，影响长计划的可读性与操作体验 | [查看](https://github.com/claude-code/issues/66026) |
| #105452 | rclone/WinFsp 挂载盘工作目录权限检查失败 | 5 评论 / 0 赞 / bug, permissions | Windows 上每次工具调用均被拒绝，提示工作目录与权限检查时不一致，影响网络盘开发场景 | [查看](https://github.com/claude-code/issues/105452) |
| #119370 | Ctrl+O / Ctrl+Z 在对话框和命令面板中丢弃输入 | 4 评论 / 0 赞 / bug, TUI | 2.1.354 新引入的回归，导致用户在对话框中输入内容被意外清空 | [查看](https://github.com/claude-code/issues/119370) |
| #118884 | 语音模式无法禁用 "thinking" 提示音 | 4 评论 / 0 赞 / enhancement, a11y | 无障碍需求：桌面应用语音通话模式中无法关闭重复的思考提示音，且系统级静音亦无效 | [查看](https://github.com/claude-code/issues/118884) |

## 重要 PR 进展

过去 24 小时内仅有 **1 条** 更新的 Pull Request：

- **#53949** [CLOSED] Update HackerOne links in SECURITY.md  
  作者：@OctavianGuzu  
  更新 HackerOne 提交表单和项目页面链接，属于安全文档维护性更新。  
  [查看 PR](https://github.com/anthropics/claude-code/pull/53949)

> 注：近期社区代码贡献以 Issue 反馈为主，合并的功能型 PR 较少，建议关注后续版本中的修复合并情况。

## 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **浏览器扩展与跨平台兼容性**  
   Chrome 扩展的站点拦截（#114233、#118768）、Safari 不支持（#108712）、Tab 组显示异常（#98663）集中暴露，说明浏览器集成是当前稳定性短板。

2. **MCP / 第三方插件生态开放**  
   用户希望允许第三方 Channel 插件接收入站通知（#82571）、插件市场配置持久化（#115124），表明对可扩展性和自定义集成的需求在上升。

3. **模型选择与成本控制**  
   新模型发布（Opus/Sonnet 5.6）后，用户关注 `/model` 命令可用性（#92007）、上下文消耗异常（#118276）以及 `/advisor` 命令保留（#118732），成本与模型切换灵活性是核心诉求。

4. **桌面应用与 TUI 体验**  
   Plan mode 滚动（#66026）、快捷键误触（#119370）、Remote Control 会话恢复（#116655）、语音提示音（#118884）等反映桌面端交互细节仍需打磨。

5. **工作区与远程开发支持**  
   Worktree 技能加载（#99145）、rclone/WinFsp 挂载盘权限（#105452）、远程会话命名（#119234）显示开发者在复杂目录结构和远程环境下使用 Claude Code 的场景增多。

## 开发者关注点（痛点总结）

- **回归问题高发**：多个 Issues 标注 `regression`（如 amazon.com 拦截、`/model opusplan`、Plan mode 滚动、Ctrl+O/Z 输入丢失），提示近期版本的质量回归测试覆盖不足。
- **权限系统体验不佳**：Chrome 站点权限无法持久化（#74715）、挂载盘工作目录被误拦截（#105452）、所有站点权限设置后仍被拦截（#118768），权限逻辑与用户预期存在脱节。
- **功能弃用引发焦虑**：`/advisor` 命令计划弃用遭到社区反对（#118732），建议团队在变更前提供等效替代方案或延长过渡期。
- **无障碍与细节打磨缺失**：语音提示音无法关闭（#118884）、Safari 不支持（#108712）、TUI 快捷键冲突（#119370）等虽评论数不多，但直接影响日常可用性与包容性。

---

*本日报基于 github.com/anthropics/claude-code 的公开 Issues、Releases 和 Pull Requests 数据生成，数据截止时间为 2026-12-21。*

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-22  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

过去24小时，OpenAI Codex 仓库发布了 6 个 Rust CLI 的连续 Alpha 版本（0.180.0-alpha.13 至 .19），显示团队正处于快速迭代阶段。社区活跃度较高，42 条更新的 Issue 中，Windows 沙箱回归、Skydive 启动失败、GPT-6.3 Astra 子代理不可用以及持久缓存命中率低等问题引发广泛讨论。同时，20 条合并的 PR 主要集中在 TUI 体验优化、Windows MXC 安装稳定性、模型/供应商配置以及沙箱并发性能提升上。

---

## 2. 版本发布

过去24小时发布了 6 个 `codex-cli` Rust 版本，均为 Alpha 预览版：

| 版本 | 发布时间 |
|------|---------|
| rust-v0.180.0-alpha.19 | 2026-12-21 |
| rust-v0.180.0-alpha.18 | 2026-12-21 |
| rust-v0.180.0-alpha.16 | 2026-12-21 |
| rust-v0.180.0-alpha.15 | 2026-12-21 |
| rust-v0.180.0-alpha.14 | 2026-12-21 |
| rust-v0.180.0-alpha.13 | 2026-12-21 |

**更新总结**：  
连续发布 6 个 Alpha 版本表明当前处于高频小步迭代期，可能是在修复回归问题或快速验证新特性。由于发布说明未提供详细变更日志，建议开发者通过 [Releases 页面](https://github.com/openai/codex/releases) 查看具体提交差异，并在生产环境谨慎升级。

---

## 3. 社区热点 Issues

以下选取评论数多、影响面广或代表性强的 10 个 Issue：

### #69290 [Windows] Skydive 因“Unexpected Skydive process”无法打开
- **作者**: @zhch1968 | **评论**: 57 | **👍**: 24
- **重要性**: 影响 Windows 桌面端核心功能 Skydive 的可用性，用户反复点击侧边栏图标均报错，属于高优先级客户端缺陷。
- **链接**: https://github.com/openai/codex/issues/69290

### #68860 [Dots] GPT-6.3 Astra 列出但原生子代理启动被拒
- **作者**: @ianwangjz-debug | **评论**: 56 | **👍**: 31
- **重要性**: 模型可见性与实际可用性不一致，直接影响依赖子代理的自动化工作流，社区关注度高。
- **链接**: https://github.com/openai/codex/issues/68860

### #69384 [Windows MSIX] 沙箱回归：CreateProcessWithLogonW 失败 (错误 3)
- **作者**: @ham119love-coder | **评论**: 34 | **👍**: 4
- **重要性**: 从 26.1212 版本升级后出现回归，涉及 Windows 应用容器（WindowsApps）下的提权沙箱，影响开发者日常命令执行。
- **链接**: https://github.com/openai/codex/issues/69384

### #69408 [Windows] 沙箱错误 3 及缺少离线运行器别名
- **作者**: @abdulehsan | **评论**: 15 | **👍**: 0
- **重要性**: 与上述沙箱问题相关，进一步反映 Windows 平台更新后的环境不稳定性。
- **链接**: https://github.com/openai/codex/issues/69408

### #68640 持久缓存：95.6% 输入未命中，导致显著用量扣除
- **作者**: @Yourstruggle11 | **评论**: 13 | **👍**: 2
- **重要性**: 涉及 VS Code 插件的对话恢复性能与计费透明度，缓存失效会导致用户配额快速消耗。
- **链接**: https://github.com/openai/codex/issues/68640

### #31778 [增强] 桌面端多账户支持 / 账户切换
- **作者**: @kiarashi | **评论**: 10 | **👍**: 23
- **重要性**: 长期未解决的高赞功能需求，许多开发者需要在工作和个人 ChatGPT 账户间切换，当前必须重新登录。
- **链接**: https://github.com/openai/codex/issues/31778

### #34248 Goal 自动续进入无进度循环，生成成千上万重复轮次
- **作者**: @Owen-XRD | **评论**: 9 | **👍**: 5
- **重要性**: Agent 自动化场景下的严重缺陷，可能导致配额浪费和系统负载异常。
- **链接**: https://github.com/openai/codex/issues/34248

### #69815 静默服务器端模型降级：gpt-6.3-astra → gpt-6-luna
- **作者**: @YukineLuna | **评论**: 4 | **👍**: 0
- **重要性**: 用户未主动切换却遭遇模型替换，涉及模型行为一致性和服务端策略透明度。
- **链接**: https://github.com/openai/codex/issues/69815

### #69913 App-server fs/copy 同一文件不同大小写路径复制会清空源文件
- **作者**: @Ammaar-Alam | **评论**: 3 | **👍**: 0
- **重要性**: macOS 大小写不敏感文件系统上的数据安全隐患，文件操作 RPC 存在破坏性 Bug。
- **链接**: https://github.com/openai/codex/issues/69913

### #69949 [Plus] 5 小时配额在 1 小时内耗尽（GPT-6.2 Sol 中等推理）
- **作者**: @twotone1977 | **评论**: 1 | **👍**: 0
- **重要性**: 反映用户对模型计费速率和配额透明度的持续担忧，与 #68640 形成呼应。
- **链接**: https://github.com/openai/codex/issues/69949

---

## 4. 重要 PR 进展

以下选取 10 个已合并（CLOSED）的重要 PR，按功能领域分类：

### 客户端与 TUI 体验
- **#69955** 区分排队中的初始提交与后续输入  
  修复自动轮次将初始提交与后续输入混为一谈的问题，通过在 `InputQueueEntry` 标记开场提交，改进 `recordable_inputs` 的准确性。  
  https://github.com/openai/codex/pull/69955

- **#69943** 为 TUI 轮末问题添加测试专用解析器  
  防止解析错误问题导致后续问题重编号，避免回复与错误提示关联。  
  https://github.com/openai/codex/pull/69943

- **#69942** 后台 TUI 任务轮次遵循 Daybreak 偏好  
  当轮次未指定访问程序时，服务器可能为需要 Daybreak 的模型选择 Daybreak，现修复与已保存的 Off 偏好或侧边栏 Standard 要求的冲突。  
  https://github.com/openai/codex/pull/69942

- **#69936** 允许本地 TUI 聊天提及并读取连接的 Cloud 任务  
  本地聊天可通过线程链接读取用户选择的 Cloud 任务，无需切换活跃 Cloud 会话，且链接本身不授予访问权限。  
  https://github.com/openai/codex/pull/69936

- **#69927** 使用最近轮次和当前标题生成 TUI 重命名建议  
  针对“How？”这类短后续语句，基于上下文生成更准确的会话标题建议。  
  https://github.com/openai/codex/pull/69927

- **#69926** 允许用户在 TUI 侧边栏浏览本地文件夹  
  新增侧边栏标签页，按文件夹优先列出本地内容，支持 Enter 进入子目录、Backspace 返回，改善本地文件导航体验。  
  https://github.com/openai/codex/pull/69926

### 平台与构建稳定性
- **#69950** 让 Bazel 发布构建复用 V8 对象（来自包 smoke 构建）  
  修复 Rust 配置文件影响 Bazel 输出路径导致 V8 归档及 C++ 生成器无法复用缓存对象的问题，加速构建。  
  https://github.com/openai/codex/pull/69950

- **#69938** Linux 沙箱中并行化不可读 glob 重检  
  将辅助挂载重检改为多线程（上限 12 线程），提升 Linux 沙箱扫描性能。  
  https://github.com/openai/codex/pull/69938

- **#69908** Windows MXC 准备期间跟踪助手可执行文件元数据变更  
  捕获并比较助手可执行文件的大小与修改时间，记录 `same` / `changed` 状态，提升 Windows 安装可靠性。  
  https://github.com/openai/codex/pull/69908

### 模型、供应商与权限
- **#69909** 为 `codex app-server` 添加 `--model-provider` 参数  
  启动时通过 `--model-provider <ID>` 选择内置或本地配置的供应商，托管策略所需供应商仍优先。  
  https://github.com/openai/codex/pull/69909

- **#69915** 将 MCP 工具调用元数据与模型请求的服务层级匹配  
  使用相同的模型和供应商检查来设置 MCP 工具调用的 `service_tier`，避免元数据过期或不被允许。  
  https://github.com/openai/codex/pull/69915

---

## 5. 功能需求趋势

从 Issues 中提炼出社区当前最关注的功能方向：

1. **多账户与身份管理**  
   #31778 持续获得高赞，开发者强烈希望在桌面端和 IDE 插件中支持

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-22)

## 1. 今日速览

过去24小时内，Gemini CLI 仓库未发布新版本，但社区活跃度保持高位：50 个 Issue 和 42 个 PR 获得更新，核心围绕 **子代理（Subagent）可靠性**、**AST 感知代码理解**、**安全沙箱与工具限制** 展开。值得关注的是，P1 级别的子代理中断状态误报问题（#22323）已有对应修复 PR（#30994）提交，显示社区正在快速响应关键缺陷。

## 2. 版本发布

过去24小时内无新版本发布，该部分暂缺。

## 3. 社区热点 Issues

以下选取评论数较多且对核心体验影响显著的 10 个 Issue：

| # | 标题 | 评论/优先级 | 为什么重要 | 链接 |
|---|------|------------|-----------|------|
| #22323 | Subagent recovery after MAX_TURNS 报告为 GOAL 成功，掩盖中断 | 14条 / P1 / Bug | 子代理触达最大轮次后仍返回 `status: "success"`，导致上层代理误以为任务完成，掩盖真实中断原因，严重影响代理可靠性与可观测性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #19873 | 基于零依赖 OS 沙箱与后执行意图路由，利用模型 Bash 亲和性 | 9条 / P2 / Enhancement | 探索让模型以原生 Bash 用户方式操作（grep/sed/awk 等），同时保持安全与 UX，是提升代理代码操作能力的关键方向。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22232 | 增强 browser_agent 弹性：自动会话接管与锁恢复 | 8条 / P3 / Feature | 浏览器代理在遇到锁定配置文件时采用“快速失败”策略，缺乏自动恢复机制，影响持久化会话场景下的自动化稳定性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22745 | 评估 AST 感知文件读取、搜索与映射的影响 | 7条 / P2 / Feature | 通过 AST 感知工具精确读取方法边界，可减少轮次与 Token 浪费，是优化代码库探索效率的重要技术路径。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini 主动使用技能与子代理的次数不足 | 7条 / P2 / Bug | 用户反馈模型不会自主调用自定义技能和子代理，仅在显式指令下才使用，限制了代理编排的自动化潜力。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #21983 | 浏览器子代理在 Wayland 下失败 | 5条 / P1 / Bug / agent/browser | Wayland 环境下浏览器子代理无法正常工作，影响 Linux 桌面用户的浏览器自动化体验。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #23571 | 模型频繁在随机位置创建临时脚本 | 4条 / P2 / Bug | 模型在工作区各处生成编辑脚本，增加清理成本并污染 Git 工作区，影响提交整洁度。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22672 | 代理应阻止/劝阻破坏性行为 | 4条 / P2 / Customer-issue | 模型可能执行 `git reset --force` 等危险操作，缺乏安全拦截与替代方案提示，存在数据丢失风险。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #21000 | 尝试使用原生文件工具创建和维护任务追踪器 | 4条 / P3 / Bug | 当前任务追踪依赖上下文内存，存在上下文腐烂、Token 成本高及跨会话记忆丢失问题，亟需持久化方案。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21000) |
| #24246 | 工具数量超过 128 个时遇到 400 错误 | 3条 / P2 / Bug | Gemini API 对 function_declarations 有 128 个硬上限，超出会导致请求失败，需在 CLI 层做工具作用域限制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |

## 4. 重要 PR 进展

以下选取 10 个代表性 PR，涵盖修复、安全加固与功能改进：

| # | 标题 | 状态/优先级 | 功能或修复内容 | 链接 |
|---|------|------------|--------------|------|
| #30994 | fix(core): 保留子代理恢复后的中断 terminate_reason | OPEN / P1 | 修复 #22323：子代理在恢复期间发现部分结果时，不再将真实中断原因（MAX_TURNS/TIMEOUT/ERROR）覆盖为 GOAL；当 turnCounter === 0 时跳过宽限恢复轮。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30994) |
| #30995 | ci(workflows): 加固链式 E2E 工作流上下文验证、权限与分支拦截 | OPEN / P1 | 确保 `Testing: E2E (Chained)` 仅在 `Trigger E2E` 成功完成后运行，并对外部分支的 `workflow_run` 执行增加 `eval-gate` 维护人员拦截。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30995) |
| #30934 | fix(core): 将函数声明上限设为 128 以防止 Gemini API 400 错误 | OPEN / P2 / maintainer only | 限制每次请求的 function_declarations 不超过 128 个，解决工具数量过多时出现的 `INVALID_ARGUMENT` 崩溃（对应 #24246）。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30934) |
| #30991 | fix(core,cli): 剥离执行影响的 GIT_* 环境变量 | OPEN / P1 / security | 从内部 Git 调用中剥离 `GIT_*` 变量，并阻止工作区 `.env` 注入 `GIT_*` / `SSH_ASKPASS`，提升供应链与执行安全。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30991) |
| #30992 | fix(core): 允许 MCP OAuth 发现中的跨源 HTTPS 端点 | OPEN / size/l | 允许 RFC 8414 授权服务器元数据与 MCP OAuth 配置使用不同 HTTPS 源的端点，而非强制所有端点与 issuer 同源。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30992) |
| #30990 | fix(sandbox): 解析包含空格或非 ASCII 字符的被拒绝路径 | OPEN / size/m | 修复 `parsePosixSandboxDenials()` 路径解析缺陷，支持包含空格或非 ASCII 字符的被拒绝路径，避免沙箱拦截失效。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30990) |
| #30989 | fix(core): 修正文件夹信任规则优先级 | OPEN / size/m / status/need-issue | 修复 `LoadedTrustedFolders.isPathTrusted()` 中规则优先级缺陷，防止 `TRUST_PARENT` 规则错误覆盖显式 `DO_NOT_TRUST` 规则。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30989) |
| #30986 | fix(cli): 保留前台 Shell 焦点并报告 Shell 活动 | OPEN / size/m | Tab 键保持前台终端焦点，Shift+Tab 返回 Gemini 提示符；在非焦点 Shell 命令运行期间显示“Running shell command...”状态。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30986) |
| #30985 | fix(core): 遵循目录 glob 下的中间 gitignore 否定规则 | OPEN / size/s | 目录修剪优化现在会检查中间 `.gitignore` 的否定规则，避免错误忽略被重新包含的文件。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30985) |
| #30669 | fix(core): 要求首次见面同意才跳过服务器级信任下的工具定义确认 | OPEN / area/core / maintainer only | 服务器级 MCP `trust: true` 不再永久跳过所有工具的确认，改为基于工具定义摘要（SHA-256）的每工具确认跳过。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30669) |

## 5. 功能需求趋势

从本次 Issue 与 PR 集中反映的主题可归纳为以下四个趋势：

1. **子代理编排与可观测性**  
   社区高度关注子代理的中断恢复、状态透明度（#22323、#30994）、主动调用意愿（#21968）、轨迹可见性（#22598）以及本地子代理后台化（#22741）。未来可能会推出更完善的子代理生命周期管理与评估体系（#22601）。

2. **AST 感知的代码理解**  
   多个 Issue 探讨使用 AST 感知工具进行精确文件读取、搜索与代码库映射（#22745、#22746、#22747、#19561），旨在降低 Token 消耗并提升代码探索的精确度。

3. **安全沙箱与破坏性操作防护**  
   围绕浏览器代理弹性（#22232）、破坏性 Git 操作拦截（#22672）、环境变量隔离（#30991）与临时脚本清理（#23571），社区正在推动更严格的执行沙箱与安全护栏。

4. **工具

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-22)

## 今日速览

OpenCode 今日发布了原生终端客户端 `opencode-native` v0.1.0-preview.7，标志着 Rust 客户端进入预览阶段。社区集中修复了桌面端多个交互细节 Bug（如长消息操作行缺失、过滤字段焦点问题、草稿滚动位置丢失），并针对 models.dev 目录缓存失效、子代理撤销残留等核心问题推出了配套修复 PR。整体呈现“稳定性与桌面端体验优化”并行的迭代态势。

## 版本发布

**opencode-native v0.1.0-preview.7**  
- 新增 Rust 编写的原生终端客户端，外观与操作逻辑与 `opencode` TUI 保持一致，复用同一后端服务器（下载包中已包含）。  
- 当前已在 Linux x64 上验证；macOS、Windows 及 Linux arm64 构建方式相同，但尚未明确完成平台测试。  
- 版本标记为 **Preview**，适合早期体验者尝试，生产环境建议谨慎升级。  

[Release 链接](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.7)

## 社区热点 Issues

以下 10 个 Issue 今日更新活跃或涉及核心功能，建议重点跟进：

| # | 标题 | 状态 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------|----------|--------------|------|
| #62711 | server: ModelUnavailable on resumed Ollama session at startup | OPEN | Ollama 会话在启动恢复时出现模型不可用错误 | 已复现，8 条评论，持续未解决，影响本地 Ollama 用户启动体验 | [查看](https://github.com/anomalyco/opencode/issues/62711) |
| #74792 | Config schema mismatch between "provider" and "providers" | OPEN | 自定义 OpenAI 兼容提供商（如 LM Studio）因配置键名不匹配导致静默回退内置模型 | 涉及配置 Schema 设计缺陷，可能导致误导性的 ECONNREFUSED / 缺少 baseURL 错误 | [查看](https://github.com/anomalyco/opencode/issues/74792) |
| #74811 | core: undo doesn't stop the subagents it undoes | OPEN | 撤销包含后台子代理的回合后，子代理继续运行，结果稍后污染对话 | 核心逻辑缺陷，可能导致对话历史与实际操作不一致 | [查看](https://github.com/anomalyco/opencode/issues/74811) |
| #74815 | desktop: plugin dialog text fields never take focus or clicks | OPEN | Desktop 2.6.6 中插件对话框文本字段无法获取焦点 | 直接影响插件开发者与使用 AddDialog/ui.field 构建 UI 的扩展功能 | [查看](https://github.com/anomalyco/opencode/issues/74815) |
| #74807 | desktop: a long draft scrolls back to the top after switching tabs | OPEN | 长草稿在标签页切换后滚动位置重置 | 桌面端交互体验问题，已有对应修复 PR #74824 | [查看](https://github.com/anomalyco/opencode/issues/74807) |
| #74806 | desktop: expanded long user message has no copy, undo or time row | CLOSED | 展开长消息后丢失复制、撤销、时间等操作行 | 桌面端 UI 回归问题，已通过 #74819/#74825 修复 | [查看](https://github.com/anomalyco/opencode/issues/74806) |
| #74809 | desktop: filter fields only take a click on their text | CLOSED | 过滤字段仅文本区域可点击，放大镜和内边距无响应 | 触摸设备下易误操作，已通过 #74820/#74823 修复 | [查看](https://github.com/anomalyco/opencode/issues/74809) |
| #74834 | Image-count recovery misses "media_count_exceeded" | OPEN | 图片数量超限错误未被归类为 media-limit，导致会话卡死 | 涉及多模态错误恢复机制，会话一旦卡死需手动干预 | [查看](https://github.com/anomalyco/opencode/issues/74834) |
| #74832 | models.dev can lose a refreshed catalog after a cache write fails | OPEN | KV 存储写入失败时，models.dev 目录可能被错误替换或清空 | 影响模型目录可用性，离线重启后可能出现空提供商列表 | [查看](https://github.com/anomalyco/opencode/issues/74832) |
| #74827 | A models.dev error response can replace a working catalog with zero providers | OPEN | 错误响应中的非空 JSON 若不含提供商，会覆盖可用目录并被缓存 | 可能导致离线环境下模型列表彻底不可用 | [查看](https://github.com/anomalyco/opencode/issues/74827) |

## 重要 PR 进展

今日共 50 个 PR 更新，以下 10 个涉及性能优化、Bug 修复与新模型支持，代表当前开发主线方向：

| # | 标题 | 状态 | 主要内容 | 链接 |
|---|------|------|----------|------|
| #74831 | perf(desktop): span-slice stripRust and batch git calls in desktop guardrails | OPEN | 桌面守护检查性能优化：消除逐字符字符串分配，减少数十个 git 进程调用 | [查看](https://github.com/anomalyco/opencode/pull/74831) |
| #74824 | fix(desktop): preserve composer scroll offset across tab and route switches | CLOSED | 修复长草稿切换标签页后滚动位置重置问题（关联 #74807），按 (server, id) 记忆滚动偏移 | [查看](https://github.com/anomalyco/opencode/pull/74824) |
| #74833 | fix(core): preserve refreshed models after cache write failures | OPEN | 修复 models.dev 缓存写入失败时丢失已刷新目录的问题（关联 #74832） | [查看](https://github.com/anomalyco/opencode/pull/74833) |
| #74828 | fix(core): keep the last catalog when models.dev returns no usable providers | OPEN | 当 models.dev 返回无可用提供商时，保留最后可用目录，避免离线空列表（关联 #74827） | [查看](https://github.com/anomalyco/opencode/pull/74828) |
| #74821 | [contributor] fix(core): stop subagents launched by turns a revert commit removes | OPEN | 撤销回合时同步终止已启动的后台子代理，防止结果污染后续对话（关联 #74811） | [查看](https://github.com/anomalyco/opencode/pull/74821) |
| #74753 | feat(ai): support Claude Opus 5.6 and Sonnet 5.6 API changes | OPEN | 适配 Claude Opus 5.6 / Sonnet 5.6 API 变更，包括 schema_enforcement_failed 处理 | [查看](https://github.com/anomalyco/opencode/pull/74753) |
| #74814 | perf(desktop): split composer text-selection quote UI into lazy composer_quote WASM chunk | CLOSED | Web 端按需加载引用 UI，避免下载完整 annotations.wasm（302 KB） | [查看](https://github.com/anomalyco/opencode/pull/74814) |
| #74816 | perf(desktop): split subagent background shells UI into lazy subagent_shells WASM chunk | CLOSED | Web 端子代理后台 Shell UI 懒加载，减少初始共享 WASM 体积 | [查看](https://github.com/anomalyco/opencode/pull/74816) |
| #74825 | [contributor] fix(desktop): keep the prompt footer on an expanded long message | CLOSED | 修复展开长消息后提示页脚（复制/分叉/撤销/时间）不可见问题（关联 #74806） | [查看](https://github.com/anomalyco/opencode/pull/74825) |
| #74823 | [contributor] fix(desktop): focus panel filter fields from anywhere in their box | CLOSED | 修复过滤字段仅文本行可点击，现整个 28px 框均可聚焦（关联 #74809） | [查看](https://github.com/anomalyco/opencode/pull/74823) |

## 功能需求趋势

从今日 Issues 与 PR 中可提炼出社区关注的四个主要方向：

1. **桌面端交互与可访问性（Desktop UX / A11y）**  
   大量 Bug 集中在长消息展开、过滤字段焦点、草稿滚动位置、插件对话框焦点等细节，社区对桌面客户端的打磨需求强烈；同时出现 ARIA 角色与 RootWebArea 帧的可访问性改进 PR。

2. **模型目录与提供商配置稳定性（models.dev / Providers）**  
   多个 Issue 指向 models.dev 缓存失效、错误响应覆盖可用目录，以及 `provider` 与 `providers` 配置键名歧义导致的静默回退，说明用户对自定义模型端点和目录可用性的依赖度很高。

3. **子代理生命周期管理（Subagents）**  
   撤销操作未终止子代理、失败子代理错误仅显示在悬停提示等问题，反映社区希望增强后台代理的可控性与错误可见性。

4. **新模型 API 适配（Claude 5.6 系列）**  
   PR #74753 适配 Claude Opus/Sonnet 5.6 API 变更，显示社区对最新商业模型支持的跟进节奏较快。

## 开发者关注点

- **配置 Schema 歧义导致静默失败**：`provider`（单数）与 `providers`（复数）混用会导致内置模型目录被错误启用，建议在配置加载阶段增加校验与明确报错。
- **桌面端焦点与滚动状态丢失**：多个独立 Issue 指向同一类交互缺陷（焦点不可获取、滚动位置重置），提示桌面端 UI 状态管理存在系统性短板。
- **错误诊断信息不足**：Web 搜索配置错误、图片数量超限错误等场景均返回泛化失败信息，缺

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-22  
**来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-21 发布了 Canary 版本 **v1.0.8+canary.20261221T065238Z**，主要面向桌面端用户。过去 24 小时社区活跃度较高，11 个 Issue 和 50 个 PR 获得更新，核心讨论集中在 **iOS 语音通话稳定性**、**Docker/ZFS 部署问题**、**代理委托（delegate_task）空回复处理** 以及 **OpenAI 提示词缓存复用** 等方向。

---

## 2. 版本发布

### Hermes Agent v1.0.8+canary.20261221T065238Z
- **发布日期**: 2026-12-21  
- **渠道**: Canary  
- **主要下载**: Hermes Desktop（macOS Apple Silicon DMG 等，完整列表见 Release 页面）  
- **链接**: [canary.20261221T065238Z-v1.0.8](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261221T065238Z-v1.0.8)

> 注：Release 页面未提供完整变更日志，建议桌面端用户关注后续稳定版推送。

---

## 3. 社区热点 Issues（共 11 条更新，精选 10 条）

| # | 标题 | 核心标签 | 为什么重要 | 链接 |
|---|------|---------|-----------|------|
| #171326 | iOS GPT-Live 语音呼叫出现 "Invalid value" 错误（静音事件不支持？） | `type/bug`, `tool/tts`, `P2`, `comp/tui-gateway` | 影响 iPhone 自托管语音聊天体验，通话虽可连接但错误持续显示，需确认 mute 事件处理。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/171326) |
| #174207 | iOS 从 Web 发送的消息在手机端丢失，冷启动后仍未恢复 | `comp/cron`, `area/sessions`, `P2` | 跨端同步严重缺陷，Web 网关返回正常但 iOS 客户端长期缺失消息，影响多设备工作流。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/174207) |
| #174261 | 实时语音中语音模型自主回答的内容未保存到聊天记录 | `comp/gateway`, `tool/tts`, `area/sessions`, `P2` | 导致用户口述的笔记和答案丢失，无任何警告，直接影响语音交互的可信度。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/174261) |
| #174180 | delegate_task 子代理返回干净空回复触发重试并显示 "No reply" 警告 | `comp/agent`, `tool/delegate`, `P2` | 代理委托场景下，正常的空结果被误判为失败，增加不必要的重试成本。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/174180) |
| #174359 | Docker 镜像每次 CLI 调用都重新编译字节码（8–14 秒/次） | `type/perf`, `comp/cli`, `P2` | 严重影响 Docker 部署下的 CLI 响应速度，根因是 `PYTHONDONTWRITEBYTECODE=1` 且未预编译字节码。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/174359) |
| #174360 | 连接器下载拒绝非 NFC 文件名（macOS NFD 韩文）→ FILE_NOT_ALLOWED | `comp/tools`, `os/macos`, `P2` | macOS 文件系统常见 NFD 编码导致 Slack 等连接器文件下载失败，影响跨平台文件传输。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/174360) |
| #174353 | 桌面端：与工具调用共享同一条消息的临时助手文本在完成时被擦除 | `comp/desktop`, `area/streaming`, `P2` | 旧问题复现（#39558 等），流式文本在 turn 完成后丢失，影响桌面聊天可读性。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/174353) |
| #174350 | session_search 在模型切换后用当前模型标记旧消息 | `comp/tools`, `area/sessions`, `P2` | 消息元数据缺乏模型版本追溯，导致搜索结果模型标注错误，影响审计与溯源。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/174350) |
| #137036 | `hermes pm install` 在 ZFS 上失败，且 `UV_LINK_MODE=copy` 无法透传 | `comp/cli`, `area/config`, `P2`, `python:uv` | 自托管 Docker + ZFS 部署场景下无法安装可选组件，uv 重链机制与文件系统不兼容。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/137036) |
| #91030 | 桌面侧边栏应将 Projects 与 Sessions 分为独立区块并各自排序 | `comp/desktop`, `area/sessions`, `P3` | 界面组织方式限制，用户无法同时查看扁平会话列表和项目概览，影响大规模会话管理。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/91030) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 功能或修复摘要 | 链接 |
|---|------|------------|--------------|------|
| #173060 | feat(sdk): 统一 Python 插件 SDK、配置文件服务及离线 TestHost | `type/feature`, `P3`, `area/profiles` | 引入类型化 Python 插件工具包，支持每配置文件独立设置与服务，并提供离线插件测试主机，同时修复存储、凭据和请求处理的安全问题。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/173060) |
| #159953 | OpenAI API 新对话可复用缓存系统提示（opt-in） | `type/feature`, `P3`, `provider/openai`, `area/billing` | 新增 `prompt_caching.openai_key_scope: install` 选项，允许新对话复用之前对话缓存的 ~12k Token 系统提示，降低 OpenAI API 成本。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/159953) |
| #162429 | fix(oneshot): 在 auxiliary total_tokens 中包含缓存桶 | `type/bug`, `P2`, `area/billing` | 修复 `hermes -z --usage-file` 只计算 input+output，遗漏 cache-read/write 桶的问题，使缓存-only 调用 token 统计归零。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/162429) |
| #174358 | fix(gateway): 授权等待后重新检查 /loop 占用和暂停状态 | `type/bug`, `P3` | 修复 `/loop` 在发件人授权等待期间可能多触发一轮的问题，授权后重新校验占用与暂停状态，暂停时放弃并保留 due 状态。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/174358) |
| #174357 | fix(gateway): 取消兄弟唤醒前检查 legacy /goal 唤醒时效性 | `type/bug`, `P2` | 修复旧轮次 `/goal` 续延错误取消等待中的兄弟唤醒，仅在 `current()` 接受唤醒后才执行兄弟取消。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/174357) |
| #150444 | fix(delegation): 子代理失败后跳过架构重试 | `type/bug`, `P2`, `comp/tools`, `tool/delegate` | 当子代理运行无可修复答案（结构化失败、无 `failed: true` 的错误、`(empty)` 放弃哨兵）时，跳过输出架构验证的第二次子代理运行。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/150444) |
| #174355 | fix(agent): 迭代限制时保留短摘要 | `type/bug`, `P2` | 修复 `hermes -z` 读取迭代限制交接时，即使摘要调用返回有效 JSON 也可能得到无效 JSON 的问题；现将“No reply”警告与历史保存分离。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/174355) |
| #174354 | feat(slack): `reaction_triggers: context` 显示反应但不启动轮次 | `type/feature`, `P3`, `platform/slack`, `area/config` | 为 Slack 反应触发新增 `context` 选项：机器人消息收到反应时不启动完整代理轮次，仅在下一条消息中将反应上下文告知代理。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/174354) |
| #174334 | fix(docker): 工作区容器移除前剥离沙箱权限 | `type/security`, `backend/docker`, `P3` | 在 Docker 聊天重建已删除工作树前，先在 Docker 仍能描述挂载点时运行清理，避免沙箱目录残留，不改变文件所有者。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/174334) |
| #174336 | fix(docker): 清理中包含实时挂载路径下的沙箱文件 | `type/security`, `backend/docker`, `P3` | 修复清理助手仅绑定沙箱根目录的问题，确保运行容器中的嵌套挂载下普通沙箱文件也能被清理。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/174336) |

---

## 5. 功能需求趋势

从近 24 小时的 Issues 与 PR 中可提炼出以下社区关注方向：

1. **跨端消息同步与持久化**  
   iOS 客户端消息丢失（#174207）、语音内容未保存（#174261）反映用户对多设备（Web/iOS/Desktop）聊

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-22)

## 今日速览

OpenClaw 今日发布 **v2026.12.18-beta.3**，核心增强为模型配额耗尽后的兼容 Fallback 机制，可从已记录的工具结果继续执行，避免重复工作与任务丢失。社区围绕 Windows 更新 EPERM 错误、Codex 目录热重载失效、Code Mode 技能读取错误等问题展开活跃讨论，P0 级别的更新失败阻塞问题引发开发者高度关注。

---

## 版本发布

### v2026.12.18-beta.3
- **模型配额 Fallback**：当模型运行出配额时，兼容的 Fallback 可从记录的工具结果继续执行，无需重复已完成工作，也不会丢失委托任务。([#227712](https://github.com/openclaw/openclaw/issues/227712) / [#227348](https://github.com/openclaw/openclaw/issues/227348)，致谢 @VACInc 和 @daniel-lxs)
- **网关重启后过期一次性请求处理**：相关修复内容（原文截断，详见发布说明）

### v2026.12.17
- 241 个提交，199 个 PR，88 名贡献者参与。完整变更请参阅 [Release notes](https://docs.openclaw.ai/releases/20)。

### v2026.11.34 (extended-stable / LTS 等价)
- 网关专用长期支持版本，包含 2026 年 11 月底的 OpenClaw 代码，并追加关键安全更新、可靠性与性能修复，以及新模型支持。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 重要性说明 | 链接 |
|---|------|-----------|------|
| #229895 | Update failure: requested (2026.12.2) | **P0 发布阻塞级别**，Linux/x64 平台通过 Gateway RPC 更新失败，直接影响用户升级路径，社区需优先排查。 | [查看](https://github.com/openclaw/openclaw/issues/229895) |
| #229544 | Windows 更新成功但对旧 .collecting-* 版本重试 EPERM | Windows 11 升级路径已知问题，更新表面成功但后续仍重试删除锁定文件，未在结果中报告警告，影响更新体验。 | [查看](https://github.com/openclaw/openclaw/issues/229544) |
| #229791 | Codex 居民目录在模型配置热重载后反复协调失败 | 5 小时 32 分钟内出现 44 次相同后台失败，与配置热重载时间相关，影响 Codex 会话目录可用性。 | [查看](https://github.com/openclaw/openclaw/issues/229791) |
| #212142 | sessions_spawn 从浏览器 Talk 委托轮次始终失败 | **P1 级别**，Gateway Socket 处于活跃状态但委托触发的子代理生成失败，影响多模态对话中的代理编排。 | [查看](https://github.com/openclaw/openclaw/issues/212142) |
| #202910 | Realtime voice: consultPolicy "substantive" 导致 GPT-Live 调用缺失工具 | 语音通话策略指令错误，Discord 直接拒绝该值，影响实时语音功能稳定性。 | [查看](https://github.com/openclaw/openclaw/issues/202910) |
| #167609 | Code Mode 将 guest-script TypeErrors 误报为 code internal_error | 与主机失败无法区分（仅通过 failurePhase 可辨），增加调试难度，属 UX 摩擦问题。 | [查看](https://github.com/openclaw/openclaw/issues/167609) |
| #212019 | 原生应用登录不支持非 Cloudflare 身份感知代理 | macOS/iOS/Android 客户端仅支持 Cloudflare Access，无法通过 oauth2-proxy/OIDC 接入企业网关，影响私有化部署场景。 | [查看](https://github.com/openclaw/openclaw/issues/212019) |
| #229900 | 嵌入式 Runner 轮次活跃时发送的图片未带 image blocks | 图片被错误导入当前轮次，Provider 请求缺少图像块，影响多模态对话体验。 | [查看](https://github.com/openclaw/openclaw/issues/229900) |
| #229891 | Code Mode 将 skills_read 的 before_tool_call blockReason 替换为通用错误 | 插件钩子返回的具体拒绝原因丢失，用户只能看到模糊提示，影响技能调用的可观测性。 | [查看](https://github.com/openclaw/openclaw/issues/229891) |
| #229890 | Code Mode 提示在沙箱会话中推荐 skills.read(name, relativePath) | 该调用在沙箱中始终失败，提示与实际能力不符，容易误导模型产生无效调用。 | [查看](https://github.com/openclaw/openclaw/issues/229890) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 功能/修复内容 | 链接 |
|---|------|--------------|------|
| #229904 | fix(test): 隔离保留重启测试，不依赖宿主 systemd 总线 | 修复 Linux 上保留重启测试因读取 runner systemd user bus 而提前失败的问题，提升 CI 稳定性。 | [查看](https://github.com/openclaw/openclaw/pull/229904) |
| #229898 | fix(codex): 配置重载后保持会话目录刷新 | 修复 #229791，模型配置热重载后 Codex 居民目录不再持续刷新失败，解决后台失败风暴。 | [查看](https://github.com/openclaw/openclaw/pull/229898) |
| #229874 | fix: 显示更新无法移除旧版本的情况 | 为 Windows 更新失败场景补充清理警告，关联 #229544，提升更新结果透明度。 | [查看](https://github.com/openclaw/openclaw/pull/229874) |
| #229253 | fix: 单条笔记读取失败时继续导入记忆 | 知识库导入中单条笔记失败不再中断整个导入流程，避免 140 条笔记中因 1 条失败而丢失其余 137 条。 | [查看](https://github.com/openclaw/openclaw/pull/229253) |
| #229850 | feat: 将发送的提示提升至 75% 视口底部，保持滚动位置 | Control UI 交互优化，解决多轮对话中发送提示被锁定底部、滚动条跳动等阅读体验问题。 | [查看](https://github.com/openclaw/openclaw/pull/229850) |
| #229421 | improve: 大型网关下保持 Control UI 会话搜索响应 | 针对约 5.7 万会话的繁忙网关，优化 sessions.list 主线程占用与搜索重筛逻辑，降低侧边栏卡顿。 | [查看](https://github.com/openclaw/openclaw/pull/229421) |
| #229670 | fix: 打开 Files 时避免加载大型工具结果 | 长对话中打开文件列表不再解析并丢弃大型工具返回，减少网关负载与内存占用。 | [查看](https://github.com/openclaw/openclaw/pull/229670) |
| #229677 | improve: 大型聊天树侧边栏更新减少带宽占用 | 子聊天单条消息不再导致父级侧边栏重发数千个未变更的键，降低六类场景下的流量。 | [查看](https://github.com/openclaw/openclaw/pull/229677) |
| #229848 | fix: 修复内联链接重排、侧边栏悬停卡闪烁及发送时图片跳动 | Control UI 呈现层多个微小闪烁问题的综合修复，提升阅读与导航稳定性。 | [查看](https://github.com/openclaw/openclaw/pull/229848) |
| #229892 | fix: 打开 Side Chat 时保留对话摘要 | 修复在父代理首条消息压缩后打开侧聊时，子代理获取旧对话而非摘要的问题。 | [查看](https://github.com/openclaw/openclaw/pull/229892) |

---

## 功能需求趋势

从近期 Issues 与 PR 可观察到社区关注的四个功能方向：

1. **跨平台身份认证与代理支持**：#212019 反映原生客户端（macOS/iOS/Android）急需支持 oauth2-proxy/OIDC 等通用身份感知代理，而非仅限 Cloudflare Access，企业私有化部署需求明显。
2. **实时多模态与语音稳定性**：#202910（Voice Call 工具缺失）与 #229900（图片未带 image blocks）表明 Realtime Voice 与嵌入式多模态轮次的协议对齐与容错能力是社区痛点。
3. **更新机制可靠性**：#229895（P0 更新失败）与 #229544（Windows EPERM 锁定）集中暴露出 Gateway 自动更新在不同平台上的脆弱性，社区期待更透明的失败报告与锁定文件处理。
4. **Codex 与沙箱工具链稳定性**：#229791（配置热重载后目录协调失败）与 #185552（dash 容器下 stat 未处理错误）显示社区对代理会话状态管理与沙箱文件系统桥接的鲁棒性要求较高。

---

## 开发者关注点

- **更新失败与回滚透明度**：Windows 平台文件锁定导致的 EPERM 重试、Linux 平台 Gateway RPC 更新失败（P0）是当前最高优先级的发布阻塞问题，开发者期待更清晰的失败原因上报与自动清理机制。
- **Code Mode 技能调用体验**：#229891 与 #229890 指出 Code Mode 在技能读取时的错误信息模糊化，以及沙箱环境下提示与实际能力不匹配，开发者希望插件钩子（before_tool_call）的拒绝原因能原样透传，且提示应随

:::
