---
title: "AI CLI 工具社区动态日报"
published: 2026-12-18
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-18

> 生成时间: 2026-12-18 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-18）

## 1. 生态全景

当前 AI CLI 工具正处于从“单一对话助手”向“可编排、可扩展的开发操作系统”演进的关键期。各主流工具均在强化 MCP 生态、细化权限与 Hook 控制、提升跨平台（桌面/IDE/浏览器）稳定性三个方向上发力，但版本迭代节奏与社区成熟度存在显著差异。头部工具（Claude Code、Codex、Gemini CLI、OpenCode）近期均出现架构级重构或性能回归问题，社区对成本透明度、安全沙箱及多 Agent 可观测性的诉求日益集中。总体而言，生态正从功能扩张转向稳定性、安全边界与企业级可管控性的深水区。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 数 | 今日 PR 数 | 版本发布情况 | 核心活跃特征 |
|------|------|---------------|-----------|-------------|-------------|
| **Claude Code** | anthropics/claude-code | 10+（精选热点） | 1（已关闭） | v2.1.352（新增 `/code-review --stack`、MCP 参数级权限） | 围绕 Chrome/VS Code 集成回归与成本透明度展开高强度讨论，代码层面 PR 较少 |
| **OpenAI Codex** | openai/codex | 10+（精选热点） | 10（全部合并） | rust-v0.179.0 / v0.180.0-alpha.3 等 | TUI/CLI 交互细节打磨频繁，订阅额度政策引发社区最大争议 |
| **Gemini CLI** | google-gemini/gemini-cli | 49（24h 内更新） | 50（24h 内更新） | v0.76.0-nightly / v0.75.0-preview.1 / v0.74.1 | Issue 与 PR 双高，子代理稳定性与 MCP 沙箱安全是核心战场 |
| **OpenCode** | anomalyco/opencode | 24（今日全部） | 10（重要 PR） | v2.6.3 / v2.6.1 / v2.6.0（Electron → Rust on Rune 架构迁移） | 桌面端技术栈大迁移期，Windows/Linux 输入与渲染回归问题集中爆发 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 过去 24 小时无活动，处于停滞或低维护状态 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | dsh-v0.3.0-rc.4（Bash 工具参数兼容性优化） | 仅发布候选版本，无社区 Issue/PR 互动，活跃度极低 |

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **MCP 与扩展安全沙箱** | Claude Code、Gemini CLI | Claude Code 细化 MCP 工具参数级 `deny/ask` 权限（#112247、v2.1.352）；Gemini CLI 修复扩展/MCP 绕过用户限制（#30809 security）、OAuth 令牌绑定服务器 URL（#30910） |
| **成本与用量透明度** | Claude Code、OpenAI Codex | Claude Code 要求固定每周预算与绝对用量可见性（#117796）；Codex 社区强烈反对 ChatGPT/Codex 额度合并，要求保留 Plus/Pro 对高能力模型的独立访问（#58530、#62938） |
| **跨平台稳定性（桌面/IDE/浏览器）** | Claude Code、Codex、OpenCode | Claude Code Chrome 集成安全限制回归（#114233）、VS Code 扩展上下文膨胀（#116934）；Codex Windows 沙箱插件失效（#25220）；OpenCode 迁移至 Rust on Rune 后 Windows 文本输入卡顿（#72295）、Linux 输入失效（#72452） |
| **多 Agent / 子代理可观测性与稳定性** | Claude Code、Gemini CLI | Claude Code `/workflows` 视图 Token 与 Agent 数据异常（#116083）；Gemini CLI 子代理达 MAX_TURN 后仍上报成功（#22323 P1）、模型主动调用子代理意愿不足（#21968） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 堆叠分支代码审查、MCP 参数级权限、Auto Mode/Hook 自动化 | 企业级开发团队、堆叠式开发流程用户 | Electron/桌面端 + VS Code/Chrome 扩展，侧重 Anthropic 模型生态深度集成 |
| **OpenAI Codex** | TUI 交互体验、Vim 模式、本地文件链路由、订阅额度管理 | 个人开发者、ChatGPT Plus/Pro 订阅用户 | Rust 端 TUI/CLI，紧耦合 OpenAI 模型与订阅体系，跨平台桌面客户端 |
| **Gemini CLI** | 子代理编排、AST 感知代码理解、浏览器代理（Wayland 支持）、MCP 沙箱安全 | AI 原生应用开发者、复杂代码库维护者 | TypeScript/Node 核心，强调子代理与浏览器自动化，安全沙箱与 AST 索引为差异化护城河 |
| **OpenCode** | 桌面端原生性能（Rust on Rune）、侧边栏会话管理、嵌套会话 Tab | 桌面端重度用户、追求低资源占用的开发者 | 从 Electron 迁移至 Rust on Rune，主打零 Chromium、低内存/GPU 占用、快速启动 |
| **Deepseek Harness** | Bash 工具参数兼容性、命令行执行便捷性 | 自动化脚本与轻量级工具链用户 | 简化命令行工具调用，活跃度极低，定位模糊 |
| **DeepSeek Reasonix** | 无活动 | — | — |

## 5. 社区热度与成熟度

- **最高活跃度**：Gemini CLI（24 小时内 49 个 Issue、50 个 PR 更新），处于快速迭代与功能补全阶段，子代理与安全沙箱是核心攻坚点。
- **高讨论热度、低代码活跃度**：Claude Code（单日 1 条已关闭 PR，但 #114233 获 355+ 赞、255 条评论），社区情绪集中在集成回归与成本问题，等待热修复。
- **稳定迭代、工程打磨**：OpenAI Codex（10 条 PR 全部合并，由机器人批量提交），TUI 细节与 Windows 沙箱问题持续修复，但订阅政策引发的社区争议未缓解。
- **架构过渡期、稳定性受挑战**：OpenCode（Electron → Rust on Rune 大迁移），v2.6.x 系列出现 Windows/Linux 输入与渲染回归，正处于从 Web 技术栈向原生 Rust 技术栈的阵痛期。
- **低活跃/停滞**：DeepSeek Reasonix（无活动）、Deepseek Harness（仅发布 RC 版本，无 Issue/PR 互动），两者社区关注度与维护节奏均偏弱。

## 6. 值得关注的趋势信号

1. **权限控制从“全或无”转向参数级细粒度**  
   Claude Code 已支持 MCP 工具参数级 `deny/ask`，Gemini CLI 在修复 OAuth 令牌跨服务滥用，OpenCode 也在完善插件服务注册边界。这表明 AI CLI 正从“信任模型”转向“零信任工具调用”，企业级审计与合规需求开始驱动产品设计。

2. **桌面端技术栈分化：Electron 退潮，Rust 原生兴起**  
   OpenCode 已完成 Electron 到 Rust on Rune 的迁移并宣称性能提升 100×，而 Claude Code、Codex 仍依赖 Electron/桌面 WebView。未来 12 个月，桌面端 AI CLI 的资源占用与启动速度将成为重要竞争维度。

3. **订阅额度合并引发的付费用户信任危机**  
   Codex 社区围绕“ChatGPT + Codex 额度合并”展开大规模抗议（#58530，236 赞），Claude Code 也有每周预算透明度诉求（#117796）。AI 工具定价模型从“按对话”向“按 Token/按 Agent 轮次”转型时，用量可见性与预算控制将成为留存关键。

4. **多 Agent 协作的可观测性成为瓶颈**  
   Claude Code 的 `/workflows` 数据异常、Gemini CLI 的子代理状态上报错误，都指向同一问题：当 AI 从单轮对话演进为多 Agent 编排时，现有 CLI 缺乏统一的执行追踪、回滚与审计能力。这将是下一代 AI 开发工具的核心差异化战场。

5. **浏览器集成的安全边界日益脆弱**  
   Claude Code 在 Chrome 中对 amazon.com、claude.ai 设置页的误封（#114233、#114127），以及 Codex 的网络安全误拦截（#64238），反映浏览器扩展与操作系统安全策略之间的兼容性正在恶化。跨平台 AI 工具需要更成熟的策略误报申诉与白名单机制。

**对开发者与决策者的建议**：若当前重点在于企业级权限管控与成本可预测性，Claude Code 的 MCP 参数级权限路径值得关注；若追求桌面端极致性能与低资源占用，OpenCode 的 Rust on Rune 迁移可作为参考模板；若需要子代理编排与 AST 级代码理解，Gemini CLI 社区活跃度最高，但需承受快速迭代带来的稳定性风险。避免将核心工作流绑定在活跃度极低的 DeepSeek Reasonix/Harness 上。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-18）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder) | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入路径变更及自定义 HTTP 头配置问题 | MCP 协议版本兼容性是社区当前最紧迫的技术债之一，直接影响技能构建器的稳定性 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 fix(skill-creator) | 修复触发评估（trigger evals）误报，解决 Windows 子进程管道与运行时失败处理问题 | 技能创建工具链的可靠性问题，跨平台支持是社区关注焦点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 Add notion-spec-to-implementation | 新增 Notion 规格转实现技能与定量简历审计技能，将产品/技术规格拆解为可执行的 Notion 任务 | 企业级文档到代码的自动化转换需求强烈，Notion 生态集成受欢迎 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #525 Add pyxel skill | 新增 Pyxel 复古游戏开发技能，涵盖 2D 游戏、像素图、动画精灵、Tilemap 与声音 | 游戏开发垂直领域技能，社区对娱乐/创意类技能有持续兴趣 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 5 | #1980 webapp-testing | 修复 `with_server.py` 中使用 `shell=True` 带来的命令注入风险（CWE-78） | Web 应用测试技能的安全加固，社区开始关注技能脚本的安全边界 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 6 | #1792 fix(docx) | 修复 DOCX 技能中 LibreOffice 超时被误报为成功的问题，增加输出校验 | 文档处理技能的鲁棒性与错误处理机制是文档类技能的共性痛点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1792) |
| 7 | #1771 feat(proofcore-contract-auditor) | 新增智能合约公证技能，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | Web3/智能合约审计是新兴垂直领域，区块链锚定审计引起关注 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 8 | #1703 Add md2video-audio | 新增 Markdown 转视频有声技能，基于 Marp 生成幻灯片并合成真人语音 MP4 | 内容多模态输出（文档→视频）是社区探索的新方向 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1703) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向包括：

1. **工作流自动化与企业协作**
   - 组织内技能共享机制（Issue #228）：期望在 Claude.ai 内直接实现组织级技能共享，避免手动下载/上传 .skill 文件。
   - Notion 规格转实现（PR #1245）：产品规格到可执行任务的自动化拆解，体现企业文档工作流自动化需求。

2. **代码质量与安全审计**
   - 智能合约审计（PR #1771）：静态分析 + 区块链锚定证明，显示社区对代码安全与合规审计的关注。
   - Web 应用测试安全加固（PR #1980）：消除 `shell=True` 注入风险，反映对测试类技能安全性的要求。

3. **测试生成与技能评估**
   - `run_eval.py` 触发率为 0 的 Bug（Issue #556）：技能触发评估机制失效，社区急需可靠的技能触发与评测工具。
   - 并行 Worker 下技能 UUID 交叉匹配导致误报（Issue #1352）：评测工具的并发稳定性问题。

4. **文档处理与多模态输出**
   - DOCX/PPTX/XLSX 系列技能的修复与增强（PR #1792, #1975, #2019）：办公文档自动化处理是高频需求。
   - Markdown 转视频有声（PR #1703）：文档到多媒体内容的转换，探索非文本输出能力。

5. **账号与数据管理**
   - 账号邮箱修改机制（Issue #1143）：虽然非技能直接相关，但反映用户对工作空间数据迁移与账号可控性的关注。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且修复了明确的功能缺陷或安全问题，可能近期落地：

- **#1742 fix(mcp-builder)**：MCP 2.0 兼容性修复，影响所有基于 MCP 构建的技能，优先级极高。
- **#1298 fix(skill-creator)**：触发评估与跨平台支持修复，直接关系到新技能的创建与验证流程。
- **#1980 webapp-testing**：命令注入安全修复，涉及 CWE-78，安全类补丁通常审核通过快。
- **#1792 fix(docx)**：LibreOffice 超时错误处理与输出校验，文档类技能的稳定性补丁。
- **#1245 Add notion-spec-to-implementation**：新增企业级文档转任务技能，功能完整且社区讨论持续。
- **#1771 feat(proofcore-contract-auditor)**：Web3 审计技能，垂直领域创新，若安全审计通过可快速合并。
- **#1975 pptx / #2019 xlsx**：办公文档技能的细节修复，改动集中，合并成本低。

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可靠且可跨组织共享的技能基础设施——即优先修复 MCP 兼容、触发评估与安全漏洞等底层工具链问题，同时扩展企业文档自动化与代码安全审计等垂直能力。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-18  
**数据来源**: github.com/anthropics/claude-code

---

## 1. 今日速览

Claude Code 发布 v2.1.352，新增 `/code-review --stack` 堆叠分支审查能力，并细化 MCP 工具参数级权限规则。社区高度集中关注 **Chrome 浏览器集成的安全限制回归问题**（#114233 已获 355+ 赞、255 条评论），以及 VS Code 扩展在 2.1.346 后导致工具结果体积与上下文消耗异常增长的性能问题。成本透明度、MCP 服务器重连、钩子权限控制等功能需求持续获得社区关注。

---

## 2. 版本发布

### v2.1.352

**主要更新：**
- **`/code-review --stack`**：支持一次性审查当前分支及其堆叠（stacked）上的所有分支，审查结果按分支分组展示。配合 `--comment` 参数，可将每个分支的发现直接发布到对应的 Pull Request 中，适合堆叠式开发流程。
- **MCP 工具参数级权限**：设置文件现支持对单个 MCP 工具参数配置 `deny` 和 `ask` 规则，进一步细化工具调用的权限控制粒度。

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 关注理由 |
|---|------|------|---------|----------|
| [#114233](https://github.com/anthropics/claude-code/issues/114233) | Claude in Chrome 封锁全部 amazon.com，提示 "not allowed due to safety restrictions" | OPEN | 255 / 355 | **社区最高热度**。自 2026-12-05 起出现回归，导致 Amazon Ads、KDP 报表及商品页面不可用，严重影响电商卖家工作流。 |
| [#116934](https://github.com/claude-code/issues/116934) | VS Code 扩展 2.1.346 后 Bash 工具结果体积增 3–7×，上下文增长 2.4× | OPEN | 17 / 52 | 明确的性能/成本回归，回滚至 2.1.339 可恢复正常，建议关注是否在 v2.1.352 中修复。 |
| [#101957](https://github.com/claude-code/issues/101957) | Cloud sessions：支持向 GitHub Issues/PR 上传截图（`gh --attach`） | OPEN | 7 / 39 | 高赞功能需求，涉及 Claude Code Web 与 GitHub 集成，提升跨平台协作效率。 |
| [#117796](https://github.com/claude-code/issues/117796) | 固定每周使用预算与绝对用量透明度（动态 5 小时窗口） | OPEN | 5 / 3 | 社区对成本管控需求强烈，付费用户希望获得更精确的用量可见性。 |
| [#108202](https://github.com/claude-code/issues/108202) | 桌面端 Code 会话无法重连 MCP 服务器（`/mcp reconnect` 不可用） | OPEN | 4 / 0 | MCP 生态关键缺口，CLI 可用而桌面端不可用，影响跨设备工作流。 |
| [#112247](https://github.com/claude-code/issues/112247) | 让用户自定义规则与 Hook 成为 Auto Mode 分类器的首要门禁 | OPEN | 4 / 0 | 权限控制方向，开发者希望以 Hook 替代或优先于自动分类器，提升自动化可控性。 |
| [#114127](https://github.com/claude-code/issues/114127) | Claude in Chrome 拒绝访问 claude.ai 设置页（自 ~11-27 起回归） | OPEN | 4 / 1 | 与 #114233 同属 Chrome 集成安全限制问题，说明该领域存在系统性回归。 |
| [#59974](https://github.com/claude-code/issues/59974) | Chrome 提示 "blocked by your organization's policy"（个人 Ubuntu 机器无托管策略） | CLOSED | 14 / 4 | 历史高评论问题，反映 Chrome 扩展策略误判的长尾困扰。 |
| [#116083](https://github.com/claude-code/issues/116083) | `/workflows` 视图显示 0 Token 与 0/N Agent，尽管 Agent 正在工作 | OPEN | 1 / 0 | 工作流可观测性缺陷，影响多 Agent 协作的进度跟踪。 |
| [#113032](https://github.com/claude-code/issues/113032) | Windows 上 Bun 1.4.6 JSC 正则解析器 "Illegal instruction" 导致 mid-session 崩溃 | OPEN | 2 / 0 | 平台特定稳定性问题，涉及底层运行时崩溃，需关注 Windows 用户体验。 |

---

## 4. 重要 PR 进展

过去 24 小时内仅有 **1 条 PR 更新**，且已关闭：

- [#51395](https://github.com/anthropics/claude-code/pull/51395) `Claude/arrowhead gps logging pe arx` — 作者 @j7f7vr5997-netizen，已关闭，无详细描述，社区活跃度低。

> **注**：近期社区活动主要集中在 Issues 讨论与版本发布，代码层面的 PR 合并较少，建议关注后续是否有针对 #116934（性能回归）和 #114233（Chrome 安全限制）的修复 PR。

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **成本与用量透明度**  
   用户普遍希望获得更精细的 Token/费用可见性，如每周预算固定、绝对用量透明、上下文增长控制等（#117796、#116934）。

2. **IDE 与浏览器集成稳定性**  
   Chrome 扩展与 VS Code 扩展的回归问题集中爆发，涉及安全策略误判、远程会话连接失败、进程泄漏等（#114233、#114127、#108795、#111125）。

3. **MCP 生态完善**  
   桌面端 MCP 服务器重连、参数级权限规则等需求表明，开发者正在将 Claude Code 构建为可扩展的工具调用平台（#108202、v2.1.352 新增特性）。

4. **权限与 Hook 自动化**  
   社区希望以用户自定义规则和 Hook 取代或优先于 Auto Mode 分类器，提升自动化任务的可控性（#112247）。

5. **多 Agent 工作流可观测性**  
   `/workflows` 视图数据不准确等问题反映出对 Agent 协作状态跟踪的需求（#116083）。

---

## 6. 开发者关注点（痛点总结）

| 类别 | 具体痛点 | 涉及 Issue |
|------|---------|------------|
| **浏览器安全限制** | Chrome 中 Claude 被误判为不安全站点，封锁 amazon.com、claude.ai 设置页等核心域名，且为近期回归 | #114233、#114127、#59974 |
| **性能与成本回归** | VS Code 扩展更新后工具结果体积激增，导致上下文消耗加速，直接影响使用成本 | #116934 |
| **平台稳定性** | Windows 上 Bun 运行时崩溃；macOS 上 CLI 进程未被杀死导致内存泄漏；VS Code 插件进程孤立 | #113032、#111155、#111125 |
| **MCP 连接断裂** | 桌面端 Code 会话无法重连 MCP 服务器，CLI 与桌面端能力不一致 | #108202 |
| **权限控制粒度** | Auto Mode 分类器缺乏用户自定义规则作为首要门禁，频繁询问已授权操作 | #112247、#117555 |
| **工作流可观测性** | `/workflows` 视图 Token 和 Agent 数据显示异常，影响多 Agent 任务监控 | #116083 |

---

**建议**：后续关注 Anthropic 是否针对 #114233（Chrome 安全限制）和 #116934（VS Code 性能回归）发布热修复版本，以及 v2.1.352 中 MCP 参数级权限是否能缓解社区对 Hook 权限控制的诉求。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-18  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

Codex 社区今日围绕 **12 月使用限制调整** 与 **跨平台稳定性问题** 展开激烈讨论，Plus 与 Pro 用户对 ChatGPT/Codex 共享额度合并后的额度快速耗尽表示强烈关切。与此同时，CLI 与 TUI 侧持续收到关于文件链接打开行为、Windows 沙箱插件失效以及网络安全误报的 Bug 反馈，开发团队通过多个快速迭代 PR 修复了 Vim 光标、本地文件链路由及 MCP 任务进度等问题。

---

## 2. 版本发布

过去 24 小时内发布了以下 Rust 端版本：

| 版本 | 更新亮点 |
|------|---------|
| **rust-v0.179.0** | 新增 `Ctrl+X` 后 `o` 隐藏双侧边栏并聚焦对话（不丢失草稿）；支持 Vim 风格动作复制转录文本，按 `Enter` 在选中模式下打开链接；支持在代理概览中 Pin 云端任务。 |
| **rust-v0.180.0-alpha.3** | Alpha 预览版，未详细列出变更。 |
| **rust-v0.179.0-alpha.5.2 / .5.1** | Alpha 预览版，未详细列出变更。 |

> 稳定版 v0.179.0 的交互体验改进值得关注，尤其是针对 TUI 专注模式的快捷键优化。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数及代表性）筛选：

### #58530 — 12 月使用限制：保留 Plus 用户对 ChatGPT High 与 Codex/Work 的访问权限
- **评论**: 217 | **👍**: 236  
- **为何重要**: 这是社区讨论最热烈的 Issue，核心诉求是反对 ChatGPT 与 Codex 合并为单一基于 Token 的额度，Plus 订阅用户担心失去对高能力模型的访问权限。  
- **链接**: https://github.com/openai/codex/issues/58530

### #25220 — Windows：捆绑插件（Computer Use、Browser、Chrome、LaTeX）不可用，EFS 加密文件拷贝失败
- **评论**: 60 | **👍**: 8  
- **为何重要**: 影响 Windows 11 中国区用户的核心插件功能，涉及 EFS 加密文件系统兼容性，属于平台特定的严重可用性 Bug。  
- **链接**: https://github.com/openai/codex/issues/25220

### #62732 — CLI：本地文件链接在侧边栏查看器打开，而非 OS 默认应用；file_opener 配置无效
- **评论**: 33 | **👍**: 68  
- **为何重要**: 点赞数高，直接影响 macOS CLI 用户的本地文件工作流，配置项不生效增加了排查难度。  
- **链接**: https://github.com/openai/codex/issues/62732

### #62938 — 停止 12 月共享 ChatGPT/Codex 限制，保护付费用户并应对上升的使用成本
- **评论**: 21 | **👍**: 20  
- **为何重要**: 付费用户（Pro）对额度合并后的快速耗尽表示不满，与 #58530 形成对“限制政策”的双重反馈。  
- **链接**: https://github.com/openai/codex/issues/62938

### #64238 — Codex 反复以“Extra care for cybersecurity”为由停止任务，但未说明触发的动作或任务部分
- **评论**: 22 | **👍**: 0  
- **为何重要**: 安全拦截缺乏透明度，用户无法定位触发点，影响正常开发任务的可预测性。  
- **链接**: https://github.com/openai/codex/issues/64238

### #46792 — Windows 桌面：新聊天中 Live Voice Chat 按钮缺失（ChatGPT Projects）
- **评论**: 16 | **👍**: 13  
- **为何重要**: Windows 客户端功能缺失，影响语音交互入口的可用性，属于跨平台体验不一致问题。  
- **链接**: https://github.com/openai/codex/issues/46792

### #53071 — VS Code 扩展：支持一键编辑器标签页打开多个同时聊天
- **评论**: 8 | **👍**: 13  
- **为何重要**: IDE 集成方向的典型功能需求，社区希望在 VS Code 中实现多会话并行，提升开发效率。  
- **链接**: https://github.com/openai/codex/issues/53071

### #68580 — [ChatGPT Projects][Windows + Web] 现有项目卡在 GPT-6.2 Sol Instant，更高推理等级被锁定
- **评论**: 8 | **👍**: 8  
- **为何重要**: 涉及模型能力降级与项目状态异常，用户在系统管理场景中受影响，需关注模型版本回退问题。  
- **链接**: https://github.com/openai/codex/issues/68580

### #68973 — [Critical][ChatGPT Plus] 用量耗尽锁定现有对话并禁用无限 Instant 模式
- **评论**: 2 | **👍**: 0  
- **为何重要**: 标记为 Critical，Plus 用户在额度耗尽后连历史对话都无法访问，属于高优先级客户影响问题。  
- **链接**: https://github.com/openai/codex/issues/68973

### #65773 — Codex Cloud 环境配置失败（permission_denied），针对使用 SHA-256 仓库的 GitHub/GitLab 项目
- **评论**: 11 | **👍**: 7  
- **为何重要**: 涉及云端开发环境与现代 Git 对象格式的兼容性，影响企业级代码仓库接入。  
- **链接**: https://github.com/openai/codex/issues/65773

---

## 4. 重要 PR 进展（精选 10 条）

以下 PR 均于 2026-12-17 创建并合并（CLOSED），主要由 `copyberry[bot]` 提交，涉及 CLI/TUI、Windows 沙箱、MCP 及分析模块：

| PR | 功能/修复内容 | 链接 |
|----|--------------|------|
| #68989 | TUI 合成器中 Vim 普通模式显示稳定块状光标，区分插入模式条形光标 | https://github.com/openai/codex/pull/68989 |
| #68987 | 按文件类型路由本地 TUI 转录文件链接（HTML/文档/媒体在桌面应用打开，压缩包/安装程序揭示） | https://github.com/openai/codex/pull/68987 |
| #68988 | 对不支持 `--worktree` 的命令从帮助中隐藏该标志，但保留解析以给出命令特定错误 | https://github.com/openai/codex/pull/68988 |
| #68986 | 将 TUI 转录文件链接扩展至除 Rex 以外的终端，使用 OSC 8 文件链接渲染可见文档标签 | https://github.com/openai/codex/pull/68986 |
| #68980 | 将共享成本预算范围限定为原生 V2 工作器的根轮次，避免延迟工作器继承较新根轮次的持久成本预算 | https://github.com/openai/codex/pull/68980 |
| #68979 | 以新线程的首个请求作为推理努力基准，仅在努力变化时发出配置更新 | https://github.com/openai/codex/pull/68979 |
| #68976 | 防止 TUI 转录导出在分页历史有空白时静默遗漏消息，增加完整性检查与回退策略 | https://github.com/openai/codex/pull/68976 |
| #68975 | 集中 Windows 沙箱文件系统覆盖项解析，消除提升令牌与受限令牌后端的重复逻辑 | https://github.com/openai/codex/pull/68975 |
| #68972 | 为由任务支撑的 MCP 工具调用显示实时进度，让用户在结果到达前跟踪长时间调用 | https://github.com/openai/codex/pull/68972 |
| #68970 | 项目发现期间并发检查 `.codex` 目录（最多 256 个并发查找），按项目根到工作目录顺序处理结果 | https://github.com/openai/codex/pull/68970 |

---

## 5. 功能需求趋势

从 Issues 与 PR 中提炼出的社区关注方向：

1. **订阅与额度管理（Rate Limits / Billing）**  
   12 月 ChatGPT 与 Codex 额度合并是最大争议点，社区强烈要求保留 Plus/Pro 用户对高能力模型（GPT-6.2 Sol High、GPT-6.3 Astra 等）的独立访问权限，并对额度快速耗尽导致对话锁定表示不满。

2. **IDE 与编辑器集成**  
   VS Code 扩展的多聊天标签页需求（#53071）反映开发者希望在主流 IDE 中获得更流畅的多会话管理体验。

3. **跨平台稳定性（Windows / macOS / Linux）**  
   Windows 端捆绑插件失效、EFS 文件拷贝、Voice Chat 按钮缺失、沙箱权限配置等问题集中暴露，跨平台一致性仍是短期痛点。

4. **CLI/TUI 交互体验**  
   本地文件链接打开行为、Vim 模式光标、转录导出完整性、实时 MCP 进度等，表明终端用户对 CLI 的日常使用频率较高，对细节打磨要求提升。

5. **安全拦截透明度**  
   网络安全误报（如 Wii 游戏模组、金融软件开发）频繁触发但缺乏触发原因说明，用户希望获得更细粒度的安全审计信息与白名单机制。

---

## 6. 开发者关注点（痛点与高

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-18)

## 今日速览

Gemini CLI 今日发布了三个版本（v0.76.0-nightly、v0.75.0-preview.1、v0.74.1），核心修复集中在工具响应折叠幂等性及补丁回溯。社区活跃度持续高位，49 个 Issue 与 50 个 PR 在过去 24 小时内更新，子代理稳定性、MCP/扩展安全沙箱、以及浏览器代理在 Wayland 环境下的兼容性成为开发者关注焦点。

---

## 版本发布

### v0.76.0-nightly.20261217.g34a994f4e
- **fix(core)**: 使旧工具响应折叠（tool response collapsing）具备幂等性，并增加批处理门控（batch-gated），避免重复或异常的工具历史处理。
- **fix(ci)**: 将 Linter 缓存按运行时作用域，并忽略 `.gemini-linters` 目录，提升 CI 构建稳定性。
- [查看完整发布](https://github.com/google-gemini/gemini-cli/releases/tag/v0.76.0-nightly.20261217.g34a994f4e)

### v0.75.0-preview.1
- 通过 cherry-pick 提交 `34a994f` 修复预览版 v0.75.0-preview.0，生成补丁版本 v0.75.0-preview.1。
- [查看完整发布](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-preview.1)

### v0.74.1
- 同上，将修复回溯至稳定版 v0.74.0，生成 v0.74.1。
- [查看完整发布](https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.1)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 评论 | 关注理由 |
|---|------|-------------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURN is reported as GOAL success, hiding interruption | P1 / bug / need-retesting | 14 | 子代理在达到最大轮次后仍错误上报 `status: "success"`，掩盖任务中断，直接影响代理可靠性，亟待修复。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 / enhancement / effort-large | 9 | 探索让模型以原生 Bash 用户身份操作的零依赖 OS 沙箱方案，属于重大架构增强方向。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / customer-issue / feature | 8 | 浏览器代理在持久会话锁定时采用“快速失败”策略，缺乏会话接管与锁恢复机制，影响自动化场景。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / customer-issue / feature | 7 | 追踪 AST 感知型文件读取、搜索与代码映射的价值评估，有望大幅减少上下文膨胀与轮次浪费。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / bug / need-retesting | 7 | 模型主动调用自定义技能与子代理的意愿不足，仅在显式指令下才会使用，影响 Agent 工作流效率。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / bug / agent-browser | 5 | 浏览器子代理在 Wayland 显示服务器下失败，影响 Linux 桌面用户的自动化浏览体验。 |
| [#30809](https://github.com/google-gemini/gemini-cli/issues/30809) | Extensions and MCP servers escape the user's limits | need-triage / security | 3 | 涉及扩展与 MCP 服务器绕过用户限制（如 `extensions.disabled` 被忽略、stdio MCP 未被沙箱覆盖），属安全高危问题。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / customer-issue | 4 | 模型可能执行 `git reset --force` 等破坏性命令，社区呼吁增加安全拦截与行为阻止机制。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / bug | 4 | 模型在受限 shell 执行下倾向于在多个目录生成临时脚本，增加工作区清理与提交成本。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / bug / need-information | 3 | 工具数量超过阈值时触发 400 错误，反映工具作用域限制与上下文管理存在瓶颈。 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#30914](https://github.com/google-gemini/gemini-cli/pull/30914) | fix(cli): load ~/.gemini/.env in untrusted folders | OPEN | 修复非受信任文件夹下不加载 `~/.gemini/.env` 的问题，解决用户因缺少 `GOOGLE_CLOUD_PROJECT` 导致的登录循环。 |
| [#30691](https://github.com/google-gemini/gemini-cli/pull/30691) | fix(core): preserve agent mcp_servers under overrides and apply tools override | OPEN | 修复 `AgentRegistry.applyOverrides()` 重建代理定义时丢失自定义 `mcp_servers` 的问题，确保 MCP 服务器配置不被覆盖。 |
| [#30851](https://github.com/google-gemini/gemini-cli/pull/30851) | fix(core): harden local subagent execution and improve failure feedback | OPEN | 增强本地子代理执行的鲁棒性，解决中流重试历史损坏、聊天压缩失败等问题，并将原始 JSON 错误替换为结构化反馈。 |
| [#30909](https://github.com/google-gemini/gemini-cli/pull/30909) | fix(cli): handle registry ports when deriving sandbox container names | CLOSED | 修复 `parseImageName()` 在镜像引用包含显式端口（如 `localhost:5000/my-image:v1`）时的解析错误。 |
| [#30894](https://github.com/google-gemini/gemini-cli/pull/30894) | fix(core): honor settings.json overrides for Browser Agent | CLOSED | 修复浏览器代理忽略 `settings.json` 中 `runConfig.maxTurns`、`maxTimeMinutes`、`modelConfig` 等覆盖配置的问题。 |
| [#30174](https://github.com/google-gemini/gemini-cli/pull/30174) | fix(core): stop body timeouts from killing and replaying long model turns | CLOSED | 解决长模型轮次因 undici body 超时被中止并重播多达 3 次的问题，改善大思考量场景下的稳定性。 |
| [#30910](https://github.com/google-gemini/gemini-cli/pull/30910) | Fixes #30391: bind stored MCP OAuth tokens to the server URL they were issued for | OPEN | 将存储的 MCP OAuth 令牌绑定到颁发其的服务器 URL，防止令牌被跨服务滥用。 |
| [#30864](https://github.com/google-gemini/gemini-cli/pull/30864) | fix(core,cli): add directory content signatures and filter CLI-managed files during extension copy | CLOSED | 为扩展完整性记录添加目录内容签名，并在扩展复制过程中过滤 CLI 管理文件，保证生命周期一致性。 |
| [#30893](https://github.com/google-gemini/gemini-cli/pull/30893) | fix(core): enforce tool output byte cap on JSON-escaped UTF-8 length | CLOSED | 对 JSON 转义后的 UTF-8 字节长度强制执行 64 KiB 工具输出上限，防止高度转义输出导致膨胀。 |
| [#30911](https://github.com/google-gemini/gemini-cli/pull/30911) | fix(core): keep atomic-write temp names within the file name limit | OPEN | 修复原子写入临时文件命名导致 `ENAMETOOLONG` 的问题，避免文件名接近 255 字节限制时写入失败。 |

---

## 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **子代理（Subagent）稳定性与可见性**  
   多个 Issue 指出子代理在达到轮次上限后错误报告成功、主动调用意愿不足、轨迹不可见等问题。社区期待更可靠的子代理恢复机制，以及通过 `/chat share` 查看子代理轨迹的能力。

2. **MCP 与扩展安全沙箱**  
   #30809 暴露了扩展与 stdio MCP 服务器可能绕过用户策略的风险，令牌绑定（#30910）与沙箱逃逸修复成为安全优先级，反映企业用户对工具边界控制的需求日益增长。

3. **AST 感知型代码理解**  
   #22745 等 EPIC 追踪基于 AST 的文件读取、搜索与代码映射，旨在通过更精确的代码边界定位降低上下文膨胀，提升大型代码库的 Agent 效率。

4. **浏览器代理跨平台兼容性**  
   Wayland 失败（#21983）、会话锁恢复（#22232）表明浏览器自动化在 Linux 桌面环境下仍存在兼容性短板，是社区持续反馈的痛点。

5. **破坏性操作防护**  
   社区多次提及模型可能执行 `git reset --force` 等危险命令，期待 CLI 增加

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-18)

## 今日速览

OpenCode 桌面端完成从 Electron 到 Rust on Rune 的架构迁移，v2.6.3 发布后桌面侧边栏 Home 功能回归，但随之而来的 Windows 文本输入卡顿、数字 `6` 字形异常及 Linux 输入失效等问题引发社区高度关注。开发团队当日集中修复了 Web 粘贴、嵌套会话 Tab、macOS 快捷键等多个回归问题，并为 v2.6.4 做好了 Rune 依赖 pin 更新与性能优化准备。

## 版本发布

过去 24 小时内 OpenCode 发布了三个版本，重点在于桌面端技术栈迁移与 Web UI 稳定性修复：

- **v2.6.3** — 桌面端 Home 回归侧边栏与标题栏，按天分组列出项目会话并按服务器聚合，支持 `Alt+Home` / `Cmd+B` 快捷键打开；Settings 迁移至 Home 页面。  
  [查看详情](https://github.com/anomalyco/opencode/pull/72242)

- **v2.6.1** — Web UI 升级修复，恢复 `v2.5.1` 的 Web 标签页与设置面板，显示真实版本与发布渠道，并对次要 Wasm 分块实现懒加载。  
  [查看详情](https://github.com/anomalyco/opencode/pull/72087)

- **v2.6.0** — **告别 Electron**：桌面端与 Web 端均迁移至 Rust on Rune。据官方称，Windows 任务管理器中 CPU 占用低至 40 MB、GPU 低至 90 MB，启动零 Chromium，安装包缩小 40%，性能最高提升 100×，并支持从 v2.5.1 自动迁移。  
  [查看详情](https://github.com/anomalyco/opencode/pull/72045)

## 社区热点 Issues

以下 10 个 Issue 今日社区关注度最高或对用户影响最大：

| # | 标题 | 状态 | 核心内容与重要性 | 社区反应 |
|---|------|------|------------------|----------|
| [#59387](https://github.com/anomalyco/opencode/issues/59387) | [zen] Free tier issues: read this first, then post your report here | OPEN | 免费层问题总楼，涵盖“免费额度已用完、重置失效、Desktop 版本过期”等报错，是免费用户的主要反馈入口。 | 481 条评论，35 👍，社区活跃度极高 |
| [#55446](https://github.com/anomalyco/opencode/issues/55446) | desktop/web: group sidebar sessions by project like Codex Projects view | OPEN | 请求将侧边栏会话按项目折叠分组（完整项目路径标题 + 命名会话子项），对标 Codex App 的 Projects 视图。 | 43 条评论，47 👍，持续受到关注 |
| [#72295](https://github.com/anomalyco/opencode/issues/72295) | desktop: text fields lag severely in 2.6.x (Rune build) on Windows | OPEN | Windows 上 2.6.x Rune 构建的文本输入字段严重卡顿，字符输入延迟明显，导致桌面端几乎不可用。 | 新提交，6 条评论，紧急程度高 |
| [#72449](https://github.com/anomalyco/opencode/issues/72449) | desktop: every digit `6` renders with a distorted glyph in code text (Windows, Cascadia Code) | OPEN | v2.6.3 Windows 桌面端，代码文本中数字 `6` 渲染为畸形字形，仅 Cascadia Code 字体受影响。 | 新提交，6 条评论，典型字体渲染回归 |
| [#72446](https://github.com/anomalyco/opencode/issues/72446) | compaction: legacy reserved: 2000 becomes buffer: 2000 and caps summary output | OPEN | 旧版 `compaction.reserved: 2000` 被转换为 `buffer: 2000`，导致大型会话手动压缩因输出 token 限制失败。 | 核心功能缺陷，4 条评论 |
| [#72466](https://github.com/anomalyco/opencode/issues/72466) | desktop: Tabs.Open creates a separate tab for an unloaded nested session | CLOSED | 通过 GUI 插件 API 打开未加载的嵌套子会话时，会创建独立 Tab 而非复用根会话 Tab。 | 已关联 PR #72468 修复 |
| [#72308](https://github.com/anomalyco/opencode/issues/72308) | Phantom assistant turn fires 10ms after auto-compaction | CLOSED | 自动压缩完成 10ms 后触发助手回合，但中间无用户消息，导致模型幻觉用户请求。 | 核心逻辑缺陷，已修复 |
| [#72452](https://github.com/anomalyco/opencode/issues/72452) | desktop/dev-1485: Can't type on any text inputs (Linux x64, Debian 13) | CLOSED | Linux x64 (Debian 13) 上所有文本输入与快捷键均不响应，其他 GUI 应用正常。 | 2 条评论，平台特定回归 |
| [#72442](https://github.com/anomalyco/opencode/issues/72442) | web: ⌘V silently fails after clicking the conversation on macOS | CLOSED | macOS Web 端点击对话空白处后，⌘V 无法粘贴，需先点击提示框才能生效。 | 已通过 PR #72450 修复 |
| [#72475](https://github.com/anomalyco/opencode/issues/72475) | Desktop: macOS trackpad pinch over the browser pane zooms the whole window | OPEN | macOS 触控板捏合手势会缩放整个 OpenCode 窗口，而非仅缩放内置浏览器内容。 | 新提交，0 评论，待跟进 |

## 重要 PR 进展

今日合并或活跃的 10 个重要 PR，涵盖 Bug 修复、性能优化与构建工程：

1. **[#72468](https://github.com/anomalyco/opencode/pull/72468) fix(desktop): fetch session info and reconcile unloaded child session tabs**  
   修复 #72466，打开未加载的嵌套会话时获取缺失元数据，将临时 Tab 协调至根会话 Tab 祖先链下，保持嵌套会话路由正确。

2. **[#72450](https://github.com/anomalyco/opencode/pull/72450) fix(desktop): use runtime KeyPlatform for type-to-compose paste shortcut**  
   修复 #72442，macOS Web 端在无可编辑焦点时按 ⌘V 现会聚焦 Composer 并请求剪贴板粘贴，与原生桌面端及 Linux/Windows 的 Ctrl+V 行为一致。

3. **[#72444](https://github.com/anomalyco/opencode/pull/72444) fix(desktop): use runtime KeyPlatform for Home background-tab click**  
   修复 #72440，macOS Web 端 ⌘-点击 Home 会话行或搜索结果现可在后台标签页打开会话，保持 Home 及搜索查询打开。

4. **[#72445](https://github.com/anomalyco/opencode/pull/72445) fix(desktop): pass raw 16-bit Windows scan code to CEF 158 for event.code**  
   Windows 嵌入式浏览器标签页中物理键盘输入现正确填充 `KeyboardEvent.code`（如 `"KeyA"`、`"Space"`），修复依赖 `event.code` 的 Web 应用与游戏。

5. **[#72451](https://github.com/anomalyco/opencode/pull/72451) fix(core): bound artifact uploads and report progress**  
   修复 #72448，为 Console 目录 artifact 发布增加上传截止时间与进度上报，避免后台无限期挂起。

6. **[#72433](https://github.com/anomalyco/opencode/pull/72433) feat(core): set non-interactive environment defaults for shell commands**  
   为管道支持的 Shell.Service 命令设置非交互环境默认值（`TERM=dumb`、`NO_COLOR=1` 等），避免交互式程序阻塞。

7. **[#72461](https://github.com/anomalyco/opencode/pull/72461) perf(desktop): tune local dev/dev-fast Cargo profiles**  
   调整桌面端本地 `dev` / `dev-fast` Cargo 配置，缩短冷编译时间，不影响 release 及 wasm32 产物。

8. **[#72465](https://github.com/anomalyco/opencode/pull/72465) perf(desktop): type-erase generated plugin service registrars**  
   将生成的插件服务注册表改为非泛型 `Rc<dyn Service>`，将约 36 个注册表主体（~220 个闭包）移出 `opencode-desktop` 单独编译单元，优化本地构建。

9. **[#72457](https://github.com/anomalyco/opencode/pull/72457) perf(desktop): drop dead story monomorphization and duplicate value visitors**  
   移除 `libsession_view.rlib` 中链接器会丢弃的示例代码（story/fixture 模块与重复访问者），减少所有原生构建的冗余优化工作。

10. **[#72472](https://github.com/anomalyco/opencode/pull/72472) chore(desktop): bump rune pin to 5366c8c73d**  
    为切割 v2.6.4 做准备，将 `anomalyco/rune` 工作区 pin 向前推进 3 个提交，包含对 `anomalyco/rune#9447` 的回退。

## 功能需求趋势

从今日全部 24 条 Issue 中可观察到社区关注的四个主要功能方向：

1. **侧边栏与会话管理增强**  
   #55446 要求按项目分组会话，#72463 希望新建聊天时携带所选模型，#72469 请求 Web 端“跳转至最新”的交互优化，反映用户在多项目、多会话场景下对导航与上下文保留的需求日益增长。

2. **跨平台输入与剪贴板一致性**  
   #72442（macOS ⌘V）、#

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报 (2026-12-18)

## 今日速览
Deepseek Harness 于今日发布 **dsh-v0.3.0-rc.4** 候选版本，主要针对 Bash 工具的参数兼容性进行体验优化，允许执行时省略 `description` 参数。过去 24 小时内社区未产生新的 Issue 或 Pull Request 更新，整体活动处于低位。

---

## 版本发布

### dsh-v0.3.0-rc.4
**发布时间**：2026-12-18  
**发布页面**：[https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.3.0-rc.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.3.0-rc.4)

**中文更新内容**：
- **体验优化**：优化 Bash 工具的参数兼容性，执行时支持省略 `description` 参数直接运行命令。(@koalazf99)

**英文更新内容**：
- **Improvements**：Improve Bash tool parameter compatibility so commands run directly when `description` is omitted at execution.

---

## 社区热点 Issues
过去 24 小时内，**无新 Issues 更新**（共 0 条）。

社区可关注仓库 Issues 页面以获取历史讨论与长期待办事项：  
[https://github.com/deepseek-ai/deepseek-harness/issues](https://github.com/deepseek-ai/deepseek-harness/issues)

---

## 重要 PR 进展
过去 24 小时内，**无新 Pull Requests 更新**（共 0 条）。

社区可关注仓库 PR 页面以获取代码贡献与合并记录：  
[https://github.com/deepseek-ai/deepseek-harness/pulls](https://github.com/deepseek-ai/deepseek-harness/pulls)

---

## 功能需求趋势
基于本次 `v0.3.0-rc.4` 的发布内容，可初步推断社区当前关注的功能方向包括：

1. **工具调用体验优化**：Bash 工具参数简化（如 `description` 字段可选化）表明开发者更倾向于降低工具调用的模板代码量，提升交互效率。
2. **参数兼容性增强**：对现有工具接口进行向后兼容优化，减少升级成本。
3. **命令行执行便捷性**：支持省略非必要参数直接运行命令，反映社区对轻量化、即插即用工具链的需求。

> 注：由于过去 24 小时无新 Issue 数据，上述趋势主要基于最新 Release 的变更方向推断，不代表完整的社区需求全貌。

---

## 开发者关注点
从本次更新及社区活动情况可总结出以下开发者关注点：

- **痛点**：Bash 工具在执行时强制要求 `description` 参数，增加了脚本调用和自动化场景的冗余。
- **高频需求**：简化工具调用签名，支持可选参数与默认值，降低集成门槛。
- **社区活跃度**：近期 Issue 和 PR 更新较少，可能处于版本稳定期或假期低谷，建议关注后续正式版 `v0.3.0` 的发布节奏。

---

**仓库主页**：[https://github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-18  
**数据来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 近 24 小时连续发布两个 Canary 版本（v1.0.6+canary），社区活跃度保持高位，共 6 个 Issue 和 50 个 PR 更新。本周核心动态围绕 **桌面端语音交互体验优化**、**插件/钩子体系标准化** 以及 **跨终端会话关联（/ide 配对）** 展开，多位核心维护者（@teknium1 等）主导了大量功能与安全修复。

---

## 2. 版本发布

过去 24 小时内发布了两个 Canary 版本，均基于 v1.0.6 分支：

| 版本 | 发布日期 | 平台/架构 | 下载 |
|------|---------|----------|------|
| `canary.20261217T064500Z-v1.0.6` | 2026-12-17 | macOS Apple Silicon (M-series) | [DMG](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261217T064500Z-v1.0.6) |
| `canary.20261216T232433Z-v1.0.6` | 2026-12-16 | macOS Apple Silicon (M-series) | [DMG](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261216T232433Z-v1.0.6) |

> 注：当前为 Canary 频道构建，主要面向 macOS 桌面端用户，建议生产环境谨慎升级。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区讨论热度与技术影响力筛选，包含过去 24 小时更新的 6 个 Issue 及 4 个高关注度历史 Issue：

| # | 标题 | 状态 | 核心内容 | 为何重要 | 链接 |
|---|------|------|---------|---------|------|
| #64231 | chore(plugins): lifecycle-event catalog, hook taxonomy, and batch disposition of pending hook PRs | OPEN | 定义生命周期事件目录与钩子验收标准，批量处理积压的 observer-hook PR | 插件体系标准化的关键议题，33 条评论显示社区高度关注钩子治理 | [查看](https://github.com/NousResearch/hermes-agent/issues/64231) |
| #101910 | Add a universal continuation-capable before_final hook for retrieval and policy gates | OPEN | 增加在模型返回文本前执行的通用钩子，用于检索与策略拦截 | 涉及确定性检索强制执行，是安全与策略层的重要补丁 | [查看](https://github.com/NousResearch/hermes-agent/issues/101910) |
| #150255 | [Feature]: GPT-Live voice chat mode on ChatGPT/Codex subscription | OPEN | 支持通过 OpenAI Codex 订阅登录使用 GPT-Live 全双工语音，而非仅限 API Key | 降低语音对话使用门槛，扩大订阅用户覆盖面 | [查看](https://github.com/NousResearch/hermes-agent/issues/150255) |
| #172130 | Desktop voice conversation: progress asides have no off switch or cadence setting | CLOSED | 桌面语音对话中“One moment / Still working”等提示语无法关闭或调整频率 | 已关闭，反映桌面端语音 UX 细节正在被快速响应 | [查看](https://github.com/NousResearch/hermes-agent/issues/172130) |
| #172166 | Library — clear/delete stale items from old or deleted chats | OPEN | 桌面 Library 面板缺乏清理过期链接/文件/图片的功能 | 长期使用后状态数据膨胀，用户迫切需要数据清理能力 | [查看](https://github.com/NousResearch/hermes-agent/issues/172166) |
| #171218 | Desktop Voice UX: toggle for wait-fillers, volume slider, Settings voice preview button | OPEN | 新增禁用等待填充语、应用内音量滑块、语音预览按钮 | 桌面语音交互体验优化的高频需求 | [查看](https://github.com/NousResearch/hermes-agent/issues/171218) |
| #172169 | Pair a running terminal chat with one editor window (/ide) | OPEN (PR) | 终端聊天与编辑器窗口通过一次性码配对，实现上下文互通 | 打通终端与 IDE 的协作边界，提升开发者工作流连贯性 | [查看](https://github.com/NousResearch/hermes-agent/pull/172169) |
| #172176 | Approvals can ask before a send reaches someone your message never named | OPEN (PR) | 新增选项：向未提及的收件人发送邮件/消息/付款前要求额外确认 | 强化数据外发安全，防止意外泄露 | [查看](https://github.com/NousResearch/hermes-agent/pull/172176) |
| #172175 | Desktop: mute one agent's notifications without hiding it | OPEN (PR) | 单个 Agent 通知支持 All / Only when it needs me / Off 三档设置 | 解决多 Agent 环境下通知干扰问题，提升桌面端可用性 | [查看](https://github.com/NousResearch/hermes-agent/pull/172175) |
| #172110 | fix(bot-relay): a gateway keeps one roster per Desktop | OPEN (PR) | 修复共享网关下多个 Desktop 因“local”地址簿冲突导致的消息丢失 | 网关层稳定性修复，影响多机器协同场景 | [查看](https://github.com/NousResearch/hermes-agent/pull/172110) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #172169 | Pair a running terminal chat with one editor window (/ide) | Feature | 终端与编辑器会话配对，跨终端共享上下文 | [查看](https://github.com/NousResearch/hermes-agent/pull/172169) |
| #172176 | Approvals can ask before a send reaches unnamed recipient | Feature | 发送/删除/付款涉及未提及联系人时，可开启额外审批确认 | [查看](https://github.com/NousResearch/hermes-agent/pull/172176) |
| #172175 | Desktop: mute one agent's notifications | Feature | 侧边栏 Agent 菜单新增通知三档控制，Off 仅关闭系统弹窗 | [查看](https://github.com/NousResearch/hermes-agent/pull/172175) |
| #172110 | fix(bot-relay): gateway roster per Desktop | Bug | 修复共享网关下多 Desktop 地址簿互相覆盖导致的消息丢失 | [查看](https://github.com/NousResearch/hermes-agent/pull/172110) |
| #172173 | Memory recall as dated historical evidence | Feature | 记忆召回改为“历史证据”而非“权威指令”，避免过期信息覆盖新指令 | [查看](https://github.com/NousResearch/hermes-agent/pull/172173) |
| #172174 | Compaction hooks can postpone compaction once per turn | Feature | `pre_compression` 钩子可请求延迟一次自动压缩，给插件更多处理时间 | [查看](https://github.com/NousResearch/hermes-agent/pull/172174) |
| #172171 | Policy plugins can block single model request | Feature | 策略插件可拦截单次模型请求（如工具返回后的跟进请求、子 Agent 请求等） | [查看](https://github.com/NousResearch/hermes-agent/pull/172171) |
| #172172 | fix(cli): load plugin secret sources before provider credential checks | Bug | 修复 CLI 启动时插件密钥源（Proton Pass、1Password 等）加载晚于凭证检查的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/172172) |
| #172165 | Chats can read memory and skills without learning (/nolearn) | Feature | 新增 `/nolearn` 指令，使会话以只读方式使用记忆/技能，不写入新记忆 | [查看](https://github.com/NousResearch/hermes-agent/pull/172165) |
| #172164 | Projects can recommend plugins per project | Feature | 项目可推荐特定插件，用户在项目内接受后仅对该项目新会话生效 | [查看](https://github.com/NousResearch/hermes-agent/pull/172164) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 中可清晰识别出以下社区关注方向：

1. **桌面端语音交互体验（Voice UX）**
   - 等待填充语（wait-fillers）开关、音量滑块、语音预览按钮（#171218）
   - 进度提示语（progress asides）可关闭/调节频率（#172130）
   - GPT-Live 全双工语音支持订阅登录而非仅 API Key（#150255）

2. **插件与钩子体系标准化（Plugin/Hook Governance）**
   - 生命周期事件目录与钩子分类学（#64231）
   - `before_final` 通用钩子用于检索与策略拦截（#101910）
   - 策略插件拦截单次模型请求（#172171）、压缩钩子延迟（#172174）

3. **跨终端与跨环境协作（Cross-Context Collaboration）**
   - 终端聊天与编辑器窗口配对 `/ide`（#172169）
   - 受限租户读取团队房间讨论（#172170）
   - 项目级插件推荐（#172164）

4. **数据隐私与安全（Privacy & Security）**
   - 向未提及联系人发送前的审批确认（#172176）
   - 仪表盘健康探测 Bearer Token 重定向泄露修复（#172167）
   - Matrix MAS Token 过期后保持机器人在线（#85813）

5. **记忆与会话管理（Memory & Session Management）**
   - 记忆召回作为历史证据而非指令（#172173）
   - `/nolearn` 只读记忆模式（#172165）
   - Library 面板过期条目清理（#172166

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-18)

---

## 1. 今日速览

OpenClaw 今日发布 **v2026.12.15-beta.3**，重点修复了 Gateway 在大规模会话存储及后台预热场景下的启动可靠性问题；社区围绕 **Anthropic 缓存清理、Discord 消息丢失、iMessage 文档缺失** 等核心问题展开讨论，同时多个与 Codex 插件注册、会话状态、远程设备验证相关的 PR 进入待审核阶段。

---

## 2. 版本发布

### v2026.12.15-beta.3
- **Gateway 启动可靠性**：在会话存储规模较大，以及后台预热中断模型准备时，Gateway 能更可靠地启动（#223582、#218343，关联 #218309）。
- **一次性 Watcher 编辑**：修复编辑一次性 Watcher 时的相关问题（内容被截断，具体详情见 Release Notes）。
- 贡献者：@steipete（作者），@SunnyShu0925、@vincentkoc、@alexph-dev（致谢）。

### v2026.12.14（近期大版本）
- 177 个提交，104 个 Pull Requests，44 名贡献者参与。
- 完整 Release Notes 与 Changelog 已同步至 [docs.openclaw.ai](https://docs.openclaw.ai/releases/20...)。

---

## 3. 社区热点 Issues（共 5 条，均已列出）

| # | 标题 | 状态/优先级 | 核心摘要 | 社区反应与重要性 | 链接 |
|---|------|------------|---------|----------------|------|
| #195680 | Anthropic 服务端 tool-result 清理（contextPruning cache-ttl）每次清理都重写整个缓存历史，观察者无法归因 | OPEN / P2 / platinum hermit | 行为 Bug，导致错误的成本/缓存行为，非崩溃类问题。环境涉及 Anthropic `claude-opus-5-5` 及 `cacheRetention: "long"`。 | 问题已悬而未决超一个月（创建于 11-09），涉及缓存一致性与可观测性，对长上下文工作流影响较大，亟待维护者决策与复现。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/195680) |
| #226451 | 编辑 `channels.modelByChannel.discord` 导致 Discord Provider 重启，消息丢失 | OPEN / P2 / gold shrimp | 配置重载触发 Discord Provider 断连，期间产生的消息被丢弃。 | 影响消息可靠性，属于 P2 级行为 Bug，社区已有 2 条评论跟进，需关注 Provider 生命周期管理。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/226451) |
| #226453 | iMessage 配置示例展示 `service` 和 `region` 但未解释含义 | OPEN / P3 / diamond lobster | 文档 Bug：JSON5 示例中出现 `service: "auto"`、`region: "US"`，但字段说明未解释这两个键。 | 直接影响新用户配置体验，已有配套 PR #226454 准备修复，属于典型的 UX 摩擦点。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/226453) |
| #226432 | Codex 注册在 Turn 开始前加载完整 Harness 运行时 | CLOSED / P2 / diamond lobster | Codex 插件注册时提前加载 session、配置等运行时模块，导致注册导入测试在 main 分支失败。 | 已通过 PR #226433 修复，体现社区对插件边界与启动性能的关注。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/226432) |
| #226459 | 生产环境死代码检查因会话菜单过期导出失败 | OPEN / clawsweeper:intake:bug | 生产环境死代码检查报告 Control UI 会话菜单中未使用的导出，导致检查非零退出。 | 影响 CI/CD 稳定性，已有配套 PR #226460 修复，属于工程基础设施类问题。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/226459) |

> **说明**：过去 24 小时内更新的 Issue 共 5 条，已全部列出。未出现数量更多的高优先级新 Issue，社区讨论集中在文档完善、Provider 稳定性及插件注册边界上。

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 功能或修复内容 | 状态 | 链接 |
|---|------|------------|-------------|------|------|
| #226462 | perf(gateway): 会话回填时复用当前终端预览 | gateway / size: S | 避免在会话 Turn 结束时重复构建终端预览，减少会话工作等待，提升 Gateway 响应。 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/226462) |
| #226461 | fix: 保持 Linux Gateway 在工作区 Git 操作期间保持响应 | gateway / scripts / P2 | 修复云工作区补丁应用/恢复时，Linux 端因 Git worker fork 导致的短暂卡顿。 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/226461) |
| #226433 | fix(codex): 注册时不加载 Harness 运行时 | extensions: codex / P2 | 解决 Codex 插件注册提前加载 session/配置模块导致的导入边界问题，关闭 #226432。 | CLOSED | [查看 PR](https://github.com/openclaw/openclaw/pull/226433) |
| #226454 | docs(imessage): 解释配置示例中的 service 和 region 值 | docs / P3 | 补充 iMessage 配置参数说明，关闭 #226453，改善新用户上手体验。 | OPEN / 等待维护者审查 | [查看 PR](https://github.com/openclaw/openclaw/pull/226454) |
| #226460 | fix: 阻止会话菜单导出导致生产死代码检查失败 | app: web-ui / XS / P3 | 移除 Control UI 会话菜单中未被生产调用的导出，修复 CI 守卫，关闭 #226459。 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/226460) |
| #226444 | fix: 在 claude-cli Agent Turn 中显示 Claude 的思考过程 | extensions: anthropic / P2 | 修复使用自适应思考模型（如 Opus 5.5）时，即使开启 `/reasoning on` 也不显示思考文本的问题。 | OPEN / 等待维护者审查 | [查看 PR](https://github.com/openclaw/openclaw/pull/226444) |
| #226438 | fix: 将被拒绝的 Active Memory 结果排除在用户 Turn 之外 | extensions: active-memory / P2 | 防止被拒绝的主动内存结果污染用户会话，关闭 #210960。 | OPEN / 等待维护者审查 | [查看 PR](https://github.com/openclaw/openclaw/pull/226438) |
| #226429 | fix: 防止计划 Agent 在失败后重复写入 | agents / P2 | 修复计划 Agent 在 Provider 过载失败后重复执行写操作的缺陷，替代早前的 #223283。 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/226429) |
| #226449 | fix: OpenAI 服务层不支持时尝试回退模型 | extensions: openai / P2 | 在本地拒绝不支持的服务层时，尝试配置的回退模型，提升模型切换的鲁棒性。 | OPEN / 等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/226449) |
| #226442 | feat: 在 Mac 上通过代码匹配或恢复包打开远程 Claw | app: macos / P2 / clawsweeper:intake:feature | 支持新 Mac 加入现有 Claw 而无需移动设备，并提供地址变更后的重连方式。 | OPEN / 等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/226442) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 中可观察到以下社区关注方向：

1. **Provider 稳定性与消息可靠性**  
   Discord 消息丢失（#226451）、Anthropic 缓存清理导致历史重写（#195680）等问题表明，社区高度关注第三方 Provider 断连、配置重载及缓存一致性下的消息不丢失保障。

2. **插件注册边界与启动性能**  
   Codex 注册加载运行时（#226432/#226433）、Gateway 启动可靠性（v2026.12.15-beta.3）反映出开发者希望插件与核心运行时解耦，降低启动开销与导入副作用。

3. **多模型与回退机制**  
   OpenAI 服务层回退（#226449）、Claude CLI 思考过程显示（#226444）显示社区正在推动对不同模型厂商特性（思考流、服务层、回退策略）的更细粒度支持。

4. **跨平台与远程设备管理**  
   Mac 远程 Claw 接入（#226442）、OpenClaw ID 设备验证与恢复（#226428）表明远程协作与多设备场景是当前产品重点。

5. **文档与开发者体验（DX）**  
   iMessage 参数说明缺失（#226453/#226454）、死代码检查误报（#226459/#226460）等问题集中在文档完备度和 CI 工程守卫上，社区希望降低新贡献者的上手门槛。

---

## 6. 开发者关注点

- **缓存与可观测性**：Anthropic 服务端缓存清理时，观察者无法正确归因操作，导致成本与缓存行为难以追踪，需要更清晰的事件追踪机制。
- **Provider 生命周期管理**：配置变更触发 Provider 重启时

:::
