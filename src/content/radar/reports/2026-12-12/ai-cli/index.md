---
title: "AI CLI 工具社区动态日报"
published: 2026-12-12
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-12

> 生成时间: 2026-12-12 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-12)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单轮对话助手”向“可编排、可持久化、多平台 Agent 操作系统”演进的关键期。各主流工具已进入高频补丁迭代阶段，版本发布节奏加快，但普遍暴露出会话状态丢失、跨平台一致性、插件供应链安全及长上下文管理等共性痛点。安全与可观测性成为社区与官方的双重优先级，插件权限模型、子代理可靠性及多云模型适配是当前创新的主战场。整体呈现“功能扩张与稳定性债务并存”的发展特征。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 数 | 今日 PR 数 | 最新 Release | 发布频率/状态 | 备注 |
|------|------|---------------|-----------|-------------|-------------|------|
| **OpenCode** | anomalyco/opencode | 20 条更新 | 50 条更新 | `@opencode/pty@0.6.1`、`opencode-native v0.1.0-preview.6` | 极高（周度多版本） | 原生 Rust 客户端预览，PR 密集 |
| **Claude Code** | anthropics/claude-code | 10+ 条（精选） | 4 条（1 开放、3 关闭） | v2.1.346 (2026-12-11) | 高（周度补丁） | 企业级桌面端，安全修复为主 |
| **OpenAI Codex** | openai/codex | 10+ 条（精选） | 10 条（近24h） | rust-v0.177.3 / v0.178.0-alpha.3 | 极高（多版本并行） | 跨云厂商集成，桌面端+CLI 双线 |
| **Gemini CLI** | google-gemini/gemini-cli | 10+ 条（精选） | 10 条（近24h） | v0.75.0-nightly (2026-12-11) | 高（Nightly 迭代） | Subagent 与命令安全为核心 |
| **Hermes** | NousResearch/hermes-agent | 10+ 条（新增） | 10 条（精选） | v1.0.2 / canary (2026-12-10~11) | 中高（补丁密集） | 桌面端稳定性问题集中爆发 |
| **OpenClaw** | openclaw/openclaw | 10+ 条（精选） | 10 条（精选） | v2026.12.9 (正式版) | 中高（月度大版本） | 网关架构，P1 稳定性问题突出 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | dsh-v0.3.0-alpha.1 | 低（版本间隔长） | 以 DeepSeek 账号生态集成为主 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 | 过去24小时无社区动态 |

> 注：Issues/PR 数基于日报中“精选”或“更新”条目统计，部分仓库仅披露热点条目而非全量总量。

## 3. 共同关注的功能方向

多个工具社区在近24小时内呈现高度一致的需求集中区：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **会话持久化与数据安全** | Claude Code、Gemini CLI、OpenCode | 会话静默清理不可恢复（#59248、#41458）；子代理上下文缺失（#21763）；长会话连接重置导致全量上下文重发（#69861） |
| **插件/工具供应链安全** | Claude Code、Gemini CLI、OpenClaw | YAML 注入、路径遍历、符号链接凭证覆盖（#76581、#76576）；base64 路径校验、命令安全分类（#30738）；NO_REPLY 令牌泄漏（#218674） |
| **跨平台与桌面端稳定性** | Claude Code、OpenAI Codex、Hermes、OpenClaw | Chrome amazon.com 安全封锁回归（#114233、#114393）；macOS 审批失效、Sandbox 网络配置失效（#53560、#62967）；Windows 客户端卡顿、WebSocket 断连（#168192、#172507） |
| **子代理可靠性与可观测性** | Gemini CLI、OpenCode、Claude Code | Subagent 状态上报不准确（#22323）；两层子代理支持（#70264）；持久化内存与会话管理（#37159） |
| **多云模型与提供商兼容性** | OpenAI Codex、OpenCode | Amazon Bedrock / Google Vertex AI 模型可用性与权限（#67276、#37475）；OpenAI 兼容路由成本计算与推理增量丢失（#66318、#68430） |

## 4. 差异化定位分析

| 工具 | 核心定位 | 目标用户 | 技术路线特征 | 差异化优势 |
|-----|---------|---------|------------|-----------|
| **Claude Code** | 企业级桌面 AI 编程助手 | 专业开发者、企业团队 | Electron/桌面端 + macOS 沙箱 + 插件生态 | 插件安全加固最深入，macOS 沙箱权限模型成熟，但会话数据丢失信任危机突出 |
| **OpenAI Codex** | 跨云厂商模型中台与桌面 Agent | 企业开发者、多云用户 | Rust 端 + TUI + 桌面客户端 + Bedrock/Vertex 适配 | 模型中台能力最强，GPT-6.3 Astra 默认集成，多云适配最全，但桌面端审批与兼容性问题频发 |
| **Gemini CLI** | 命令行原生 Agent 工具 | CLI 重度用户、安全意识开发者 | Go/Node 原生 CLI + Subagent 架构 + AST 感知读取 | 子代理与命令安全治理最前沿，AST 感知文件读取旨在降低 Token 浪费，适合代码精细化操作 |
| **OpenCode** | 可扩展的开源 AI 操作系统 | 开源社区、自托管团队 | Rust 原生客户端 + TypeScript 服务器 + 插件/Code Mode | 原生客户端迭代最快（preview.6），Code Mode 和子代理深度可配置，提供商兼容性与成本透明度是核心竞争力 |
| **Hermes** | 多平台消息与协作 Agent | 团队协作、跨平台消息用户 | Electron 桌面端 + WhatsApp 等多平台网关 | 多平台消息入口（WhatsApp 等）和配置文件隔离，但桌面端渲染竞态与性能问题集中 |
| **OpenClaw** | 企业级 Agent 网关与会话中台 | 大规模 Agent 部署、运维团队 | 网关架构 + SQLite 会话存储 + 跨渠道适配 | 已安装 Agent 登录体验与会话历史检索最完善，但 3.5 GB 数据库启动卡顿等存储层瓶颈明显 |
| **Deepseek Harness** | DeepSeek 账号生态本地化客户端 | DeepSeek 用户 | 会话导入 + 聊天模式 + 远程设备管理 | 与 DeepSeek 云端账号体系集成最深，但社区活跃度极低，生态孤立 |
| **DeepSeek Reasonix** | (无活动) | — | — | 过去24小时无社区动态，生态边缘化 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode（50 PR + 20 Issues 更新）、OpenAI Codex（多版本并行发布 + 10+ PR）、Claude Code（高频安全补丁 + 高参与度 Issues）。这三个工具的 PR 与 Issue 更新密集，处于快速迭代阶段。
- **中等活跃度**：Gemini CLI、Hermes、OpenClaw。均有稳定的 Nightly/补丁发布和社区反馈，但集中在特定领域（如 Subagent、桌面端稳定性、网关架构）。
- **低活跃度/成熟度停滞**：Deepseek Harness（仅有版本发布，无 Issue/PR 更新）、DeepSeek Reasonix（无活动）。前者处于 alpha 阶段，社区尚未形成有效反馈闭环；后者已基本停滞。

从成熟度看，Claude Code 和 OpenAI Codex 的桌面端已相对成熟，但正面临“稳定性债务”爆发；OpenCode 和 Gemini CLI 仍在预览/Nightly 阶段，功能扩张快但稳定性有待验证；OpenClaw 的网关架构偏企业级，成熟度较高但平台适配复杂。

## 6. 值得关注的趋势信号

### (1) 会话状态与数据主权成为信任核心
Claude Code 的会话静默清理、Gemini CLI 的子代理上下文缺失、OpenCode 的长会话 ECONNRESET 等问题指向同一行业痛点：**AI CLI 工具的会话状态管理尚未达到生产级可靠性**。开发者在选型时应重点评估工具的会话持久化、软删除恢复及跨工作区数据迁移能力，避免因工具缺陷导致开发历史不可恢复。

### (2) 插件供应链安全进入合规关注期
Claude Code、Gemini CLI、OpenClaw 近期均集中修复 YAML 注入、路径遍历、凭证泄漏等插件安全漏洞。这表明 AI CLI 的插件生态正从“功能优先”转向“安全优先”。企业用户在引入第三方插件前，应要求工具提供插件权限模型、凭证清理机制及供应链审计日志。

### (3) 跨平台桌面端一致性是下一代体验瓶颈
从 Chrome 安全封锁回归（Claude Code）、macOS 审批失效（Codex）、Windows 客户端卡顿（Hermes）到网关主线程阻塞（OpenClaw），跨平台桌面端的稳定性问题普遍存在。对于需要在 macOS/Windows/Linux 混合环境下部署的团队，建议优先选择提供跨平台一致性测试报告的工具，并避免过度依赖单平台特有

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-12）

## 1. 热门 Skills 排行

基于 PR 更新频率与社区讨论密度，以下为关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 **mcp-builder** | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入变更及自定义 HTTP 头配置问题 | MCP 协议版本迁移导致技能失效，社区关注官方技能与底层 SDK 的兼容性维护 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| 2 | #1298 **skill-creator** | 隔离触发评估（trigger evals），修复 Windows 子进程管道及运行时失败误报 | 技能触发机制的可靠性与跨平台支持，直接影响新技能的质量评估 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| 3 | #1245 **notion-spec-to-implementation / quantitative-resume-auditor** | 新增两个技能：将 Notion 产品/技术规格拆解为可执行任务；定量简历审计 | 企业知识库（Notion）到代码实现的自动化转换，以及简历筛选等 HR 自动化场景 | OPEN | https://github.com/anthropics/skills/pull/1245 |
| 4 | #1980 **webapp-testing** | 移除 `with_server.py` 中 `shell=True`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全加固，社区对执行层安全性的关注度提升 | OPEN | https://github.com/anthropics/skills/pull/1980 |
| 5 | #1792 **docx** | LibreOffice 超时改为报错，并验证输出 DOCX 无修订痕迹 | 文档自动化流程中的容错与结果校验，避免静默失败 | OPEN | https://github.com/anthropics/skills/pull/1792 |
| 6 | #1771 **proofcore-contract-auditor** | 新增 Web3 智能合约审计技能，对 Solidity/Rust 进行静态分析并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计进入官方技能生态，代表垂直领域技能扩展 | OPEN | https://github.com/anthropics/skills/pull/1771 |
| 7 | #1703 **md2video-audio** | 基于 Marp 将 Markdown 转为带真人感配音的 MP4 视频，零成本 | 文档到多媒体内容的自动化转换，满足演示/培训材料生成需求 | OPEN | https://github.com/anthropics/skills/pull/1703 |
| 8 | #525 **pyxel** | 新增 Python 复古游戏开发技能，涵盖实现、头less 运行、帧检测与状态验证 | 游戏开发垂直领域技能，体现社区对娱乐/创意类自动化的需求 | OPEN | https://github.com/anthropics/skills/pull/525 |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼出社区最期待的新 Skill 方向：

1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：希望在 Claude.ai 内直接实现 org-wide 技能共享，避免手动通过 Slack/Teams 传递 `.skill` 文件。
   - Notion 规格到实现的自动化（PR #1245）：企业知识库与开发流程的打通是高频需求。

2. **代码质量与安全审计**
   - 智能合约审计（PR #1771）：Web3 领域对静态分析与链上审计证明的需求。
   - Web 应用测试安全加固（PR #1980）：消除 `shell=True` 等命令注入风险，提升测试技能安全性。

3. **文档与内容生成**
   - 文档排版质量控制（PR #514）：孤行词、寡妇段落、编号错位等 AI 生成文档的排版问题。
   - Markdown 转视频/音频（PR #1703）：文档到多媒体内容的自动化转换。
   - DOCX/PPTX/XLSX 文档处理（PR #1792、#1734、#1975、#2019）：办公文档自动化是社区持续关注的重灾区。

4. **技能开发者工具链**
   - `skill-creator` 稳定性与易用性（Issue #556、#1352、#202、PR #1298、#1681、#1997）：触发率评估、Windows 兼容、YAML frontmatter 解析、直接执行支持等，反映社区希望降低自建技能的门槛。

5. **安全与信任边界**
   - 社区技能命名空间信任漏洞（Issue #492）：社区技能冒用 `anthropic/` 命名空间导致权限滥用风险，亟需官方命名空间治理。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且功能切中社区痛点，大概率近期落地：

- **#1742 mcp-builder**：MCP 2.0 适配是官方技能生态的基础设施问题，修复后可防止大量依赖 MCP 的技能失效，优先级极高。
- **#1298 skill-creator**：触发评估机制是所有新技能质量把关的核心，修复 Windows 与运行时失败问题将直接提升社区自建技能的可靠性。
- **#1245 notion-spec-to-implementation**：企业级 Notion 到代码的自动化转换具有明确商业价值，社区讨论持续超过 4 个月，落地意愿强烈。
- **#1980 webapp-testing**：安全修复类 PR 通常审核路径更短，消除命令注入风险符合官方安全基线，预计近期合并。
- **#1771 proofcore-contract-auditor**：垂直领域（Web3）技能填补生态空白，且作者为协议方本身，合并意愿双向明确。
- **#1423 delivery-verification**：会话末端质量门禁（Quality Gate）是 Agent 工程化的关键环节，Issue #1385 与 PR #1423 形成正反馈，代表社区对端到端质量保障的期待。

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在保障安全与跨平台兼容性的前提下，加速企业工作流自动化（尤其是文档、知识库与代码审计领域）的官方技能落地，并完善技能创建者工具链以降低自建门槛。**

---

# Claude Code 社区动态日报 (2026-12-12)

## 今日速览

Claude Code 昨日发布 v2.1.346，主要针对 macOS 沙箱权限与插件卸载安全性进行了微调。社区高度集中关注 **Chrome 浏览器对 amazon.com 的安全封锁回归问题**（#114233 已获 297 个赞、222 条评论），以及 **会话数据被静默清理导致不可恢复** 的数据丢失类 Bug（#59248、#41458）。插件安全性与多平台一致性成为近期 PR 与 Issue 的双重焦点。

---

## 版本发布

**v2.1.346** (2026-12-11)

- **macOS 沙箱新增 `sandbox.allowNewRepositories`**：开启后，沙箱化命令可在项目内克隆或创建 Git 仓库，扩展本地开发工作流的自动化边界。
- **插件卸载安全警告**：`claude plugin uninstall` 与 `/plugin` 命令在插件保存的选项或密钥可能未被清理时，会提示用户注意残留风险，降低凭证泄露可能性。

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心关注点 | 社区反应 | 链接 |
|---|------|-----------|---------|------|
| #114233 | Chrome 中 Claude 封锁所有 amazon.com 页面（安全限制回归） | 2026-12-05 起回归，影响广告、KDP 报告、商品页等核心电商场景 | 297👍 / 222 评论，讨论最活跃，跨平台用户集中反馈 | [查看](https://github.com/anthropics/claude-code/issues/114233) |
| #59248 | 静默保留清理删除会话记录，无警告、无恢复 | 数据丢失，用户丢失跨工作区的历史会话记录，含前一天会话 | 50👍 / 72 评论，严重程度高，涉及数据不可恢复 | [查看](https://github.com/claude-code/issues/59248) |
| #41458 | `cleanupPeriodDays: 99999` 被忽略，490 会话被静默删除 | 显式设置未生效，配置与实际行为不一致 | 13👍 / 33 评论，用户对清理策略失效表示强烈不满 | [查看](https://github.com/claude-code/issues/41458) |
| #101369 | Projects 升级擦除 classic projects，无 opt-out 路径 | 迁移兼容性，用户私有项目结构被强制转换，无法回退 | 24👍 / 29 评论，涉及工作流中断与数据主权 | [查看](https://github.com/claude-code/issues/101369) |
| #74662 | Claude Desktop 支持跨账户恢复本地会话（多账户支持） | 多账户切换后，其他账户下的本地会话不可见，影响个人/工作切换场景 | 15👍 / 26 评论，明确的功能需求 | [查看](https://github.com/claude-code/issues/74662) |
| #30538 | VS Code 扩展忽略 `CLAUDE_CONFIG_DIR` 环境变量 | IDE 集成，配置隔离失效，影响多工作区/多环境开发者 | 41👍 / 20 评论（已关闭），赞数高表明需求普遍 | [查看](https://github.com/claude-code/issues/30538) |
| #114393 | Windows 版 Chrome 封锁 amazon.com / Seller Central / Vendor Central | 与 #114233 同类回归，扩展至 Windows 平台及卖家中心 | 11👍 / 19 评论，问题正在跨平台扩散 | [查看](https://github.com/claude-code/issues/114393) |
| #77473 | macOS 内置浏览器不支持 Passkey (WebAuthn)，阻断 GitHub 登录 | 认证安全，内置浏览器缺少平台认证器（Touch ID）支持 | 22👍 / 15 评论，影响开发者日常 GitHub 工作流 | [查看](https://github.com/claude-code/issues/77473) |
| #75911 | 工作树池在会话使用中回收，导致 HEAD 脱离 | Git 工作树管理缺陷，可能在主克隆上发生，严重影响代码完整性 | 1👍 / 11 评论，技术影响深远但讨论相对集中 | [查看](https://github.com/claude-code/issues/75911) |
| #113413 | v2.1.334 将 auto-compact 窗口从 ~1M 削减至 ~400K | 上下文窗口策略变更，未充分通知用户，影响长上下文任务 | 8👍 / 8 评论，关注模型能力与默认行为的兼容性 | [查看](https://github.com/claude-code/issues/113413) |

---

## 重要 PR 进展（近 24 小时更新共 4 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #116004 | Check flag values in `gh.sh` | OPEN | 使 `scripts/gh.sh` 对 flag 值更严格：拒绝以 `-` 开头的值；缺少必需值时报错；`--comments` 要求数字参数，增强脚本鲁棒性。 | [查看](https://github.com/anthropics/claude-code/pull/116004) |
| #76581 | fix(plugins): harden YAML, path, and symlink handling | CLOSED | 修复插件脚本中的 YAML 前注入、路径遍历及基于符号链接的凭证覆盖风险，提升插件供应链安全性。 | [查看](https://github.com/anthropics/claude-code/pull/76581) |
| #76576 | fix(plugin-dev): align userConfig docs and hook validator with v2.1.207 shell-injection fix | CLOSED | 与 v2.1.207 的 Shell 注入修复对齐，拒绝 `${user_config.*}` 在 shell 形式的插件 hook/MCP headersHelper 中使用，并停止从项目级 `.claude/settings.json` 读取 `pluginConfigs`。 | [查看](https://github.com/anthropics/claude-code/pull/76576) |
| #37159 | Add persistent memory and session management system for agents | CLOSED | 引入面向 Agent 的持久化内存与会话管理系统，支持跨对话知识保留、多轮上下文窗口及自动学习提取至记忆库。 | [查看](https://github.com/anthropics/claude-code/pull/37159) |

> 注：过去 24 小时内仓库仅有 4 条 PR 更新，其中 3 条已关闭，1 条仍处于开放审核中。

---

## 功能需求趋势

从近期 Issue 与 PR 中可提炼出以下社区关注方向：

1. **数据安全与会话持久化**  
   用户强烈要求对会话清理机制增加确认对话、可恢复机制及更透明的配置生效策略（#59248、#41458、#64911）。

2. **多平台与多账户一致性**  
   Chrome 浏览器安全策略回归（#114233、#114393）、VS Code 环境变量支持（#30538）、Claude Desktop 多账户会话恢复（#74662）均指向跨平台体验统一的需求。

3. **插件与供应链安全**  
   近期多个 PR 围绕 YAML 注入、路径遍历、符号链接凭证覆盖及 Shell 注入展开，插件安全加固已成为官方与社区的共同优先级（#76581、#76576）。

4. **内置浏览器与认证能力**  
   Passkey/WebAuthn 支持缺失（#77473）直接阻断 GitHub 等关键平台的登录流程，内置浏览器的现代认证支持成为迫切需求。

5. **计费与用量透明度**  
   API 余额与订阅余额标签混淆（#67083）、缺乏 per-surface 活动日志（#67073）、速率限制倒计时精度问题（#67048）反映用户对计费信息可审计性的诉求。

---

## 开发者关注点（痛点与高频需求）

- **数据丢失风险最高**：会话记录被静默删除且无法恢复，是当前社区最核心的信任危机，建议优先提供“软删除”恢复窗口与清理前确认机制。
- **Chrome 集成稳定性**：amazon.com 及卖家中心被安全策略封锁的回归问题，已在 macOS 和 Windows 双平台爆发，影响电商与广告运营类用户，需尽快回溯或提供白名单豁免。
- **配置与环境变量生效不一致**：`CLAUDE_CONFIG_DIR` 被忽略、`cleanupPeriodDays` 设置失效等问题，表明客户端配置层与实际行为存在脱节，需加强配置校验与 fallback 透明度。
- **插件安全加固仍在进行中**：虽然近期已合并多个安全修复 PR，但社区仍期待更完整的插件权限模型与凭证清理保障（与 v2.1.346 的卸载警告相呼应）。
- **长上下文与自动压缩策略**：v2.1.334 将 auto-compact 窗口大幅削减，用户希望恢复完整上下文窗口作为默认行为，或至少提供更明显的版本变更通知。

---

*本日报基于 github.com/anthropics/claude-code 近 24 小时的 Release、Issue 与 PR 数据生成，仅供技术参考。*

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-12  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

OpenAI Codex 近期集中发布了多个 Rust 端版本，其中 **v0.177.3** 将 **GPT-6.3 Astra** 设为默认模型，并扩展至 Amazon Bedrock 与 Google Vertex AI；同时社区持续围绕 macOS/Windows 桌面端的审批失效、Sandbox 网络权限、CLI 兼容性崩溃等问题展开高强度讨论。TUI 持续模块化改进，持久化模式（Persistent Mode）与插件机制成为本周 PR 的核心关注点。

---

## 2. 版本发布

| 版本 | 核心更新 |
|------|---------|
| **rust-v0.177.3** | - **GPT-6.3 Astra** 成为 bundled catalog 默认模型，现已在 Amazon Bedrock 和 Google Vertex AI 上可用 (#67276)<br>- 修复：在 Bedrock 和 Vertex AI 上隐藏不支持的 Persistent reasoning 选项，以及 Vertex AI 上的 Fast mode (#67276) |
| **rust-v0.177.1** | 完整变更日志：https://github.com/openai/codex/compare/rust-v0.177.0...rust-v0.177.1 |
| **rust-v0.176.1** | 完整变更日志：https://github.com/openai/codex/compare/rust-v0.176.0...rust-v0.176.1 |
| **rust-v0.178.0-alpha.3** | 预览版发布，具体变更未详述 |
| **rust-v0.177.0** | - 新增 `/plugins` 命令，可搜索已安装的 ChatGPT 插件并在 Cloud 中通过自动补全引用 (#66558, #66567, #66589)<br>- 支持在对话、侧边聊天和 Command Center 任务间切换，同时保留 live output 和 editor 状态 (#66555, #66565, #66586, #66599)<br>- 部分内容被截断，详见 Release 页面 |

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 评论/👍 | 关注理由 | 链接 |
|---|------|---------|---------|------|
| #62212 | Codex 桌面端：不支持的音频工具输出导致后续纯文本轮次返回 HTTP 400 | 37 / 9 | 音频工具异常会污染后续对话会话，影响多模态工作流稳定性，社区讨论活跃 | https://github.com/openai/codex/issues/62212 |
| #62967 | macOS 桌面端 Local Work 忽略已启用的网络访问设置，强制 `CODEX_SANDBOX_NETWORK_DISABLED=1` | 36 / 10 | Sandbox 网络配置失效直接影响本地开发工作流，macOS 用户反馈集中 | https://github.com/openai/codex/issues/62967 |
| #53560 | macOS 桌面端 Work 审批立即失败，提示 "approval request is no longer active" | 25 / 6 | 阻断 ChatGPT Work 核心审批链路，桌面端不可用，严重影响生产力 | https://github.com/openai/codex/issues/53560 |
| #66930 | Codex CLI 0.176.0 在无 AVX 支持的 Linux x86_64 CPU 上崩溃 (SIGILL) | 17 / 11 | 0.175.0 正常，0.176.0 引入回归兼容性问题，影响老旧服务器和边缘设备 | https://github.com/openai/codex/issues/66930 |
| #63924 | Linux 桌面端 App-server 进程继承 `NoNewPrivs`，阻断 Full Access 模式下的 `sudo` | 13 / 4 | 涉及权限模型与安全边界，Linux 高级用户和企业部署场景受影响 | https://github.com/openai/codex/issues/63924 |
| #46792 | Windows 桌面端：ChatGPT Projects 中新建对话时 Live Voice Chat 按钮缺失 | 10 / 12 | 核心语音交互入口缺失，Windows 用户体验不一致，点赞数较高 | https://github.com/openai/codex/issues/46792 |
| #37475 | Codex CLI 0.147.0 拒绝 Amazon Bedrock 输入并损坏 subagent 交接 | 10 / 27 | 跨云厂商集成问题，历史未解决且赞数最高，企业 BYOK 用户关注度高 | https://github.com/openai/codex/issues/37475 |
| #67287 | GPT-6.3 Astra 可选但被 ChatGPT 账户拒绝 | 3 / 1 | 与最新版本 v0.177.3 直接相关，新模型权限分发存在账户层级限制 | https://github.com/openai/codex/issues/67287 |
| #64129 | Codex 未经明确同意下载并运行本地模型，导致 MacBook 几乎无响应 | 3 / 0 | 涉及本地模型自动下载行为与资源管控，隐私与性能双重隐患 | https://github.com/openai/codex/issues/64129 |
| #67323 | Windows Store 扫描限流导致显示 "up to date"，而新版 MSIX 已发布，GPT-6.3 Astra 缺失 | 1 / 0 | Windows 商店分发渠道同步延迟，影响新模型可用性 | https://github.com/openai/codex/issues/67323 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|-------------|------|
| #67324 | 保留整体凭证文件掩码时的尾随换行符 | OPEN | 修复整文件掩码会将尾随 `\r`/`\n` 计入凭证并从行导向读取器可见的文件中移除的问题 | https://github.com/openai/codex/pull/67324 |
| #67322 | 安装和移除远程插件包及其收据 | CLOSED | 分阶段写入收据与删除文件，避免插件部分移除或 ID 缺失导致的状态不一致 | https://github.com/openai/codex/pull/67322 |
| #67321 | 重试 macOS 语音发布构建的瞬时 GitHub 下载失败 | CLOSED | 增加 Bazel 构建重试机制，解决 macOS 语音发布因网络超时中断的问题 | https://github.com/openai/codex/pull/67321 |
| #67320 | 客户端恢复运行线程时重放未完成项 | CLOSED | 客户端重连后通过 `item/started` 通知补全已流式输出的内容，保证断点续传连续性 | https://github.com/openai/codex/pull/67320 |
| #67313 | TUI 显示持久轮次状态并允许 Tab 导航 | CLOSED | 增加 `∞ Persistent` 空闲状态标识，优化持久模式下 Tab 键的提示行为 | https://github.com/openai/codex/pull/67313 |
| #67315 | 符合条件的新 TUI 聊天中为目标使用持久模式 | CLOSED | 新线程创建时自动启用持久模式（若目标模型目录支持），恢复/分叉聊天保留原设置 | https://github.com/openai/codex/pull/67315 |
| #67314 | TUI 中通过 `/goal` 启用持久模式 | CLOSED | `/goal` 任务发送为普通消息，模型不支持时弹出合格模型选择器 | https://github.com/openai/codex/pull/67314 |
| #67312 | 向 TUI 添加 `/persistent` 切换命令 | CLOSED | 即时切换持久推理模式，关闭后恢复之前的推理等级 | https://github.com/openai/codex/pull/67312 |
| #67306 | 为代理文件凭证添加每命令撤销 | CLOSED | 新增 `NetworkProxy::revoke_credential_files`，允许凭证生命周期独立于代理进程 | https://github.com/openai/codex/pull/67306 |
| #67305 | 预加载可见云端线程而非选中 | CLOSED | 增加 `prepare_visible_thread`，在后台加载对话设置与分页历史，保持前台导航响应 | https://github.com/openai/codex/pull/67305 |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **持久化推理与 TUI 交互增强**  
   多个 PR 集中在 `/persistent`、`/goal`、持久轮次状态显示等功能上，表明开发者希望在终端交互中获得更稳定、可控的长周期推理体验。

2. **跨平台桌面端稳定性（macOS / Windows / Linux）**  
   审批失效、网络 Sandbox 强制禁用、语音入口缺失、远程控制中断等问题集中在桌面客户端，跨平台一致性成为迫切需求。

3. **多云与模型供应商集成**  
   Amazon Bedrock、Google Vertex AI 的模型可用性、权限拒绝、子代理交接损坏等问题反复出现，企业级多云部署对兼容性要求更高。

4. **插件与权限生命周期管理**  
   远程插件包安装/移除、凭证撤销、插件物料化独立 Crate 等 PR 显示社区对插件系统模块化与安全隔离的关注度提升。

5. **本地模型行为与资源管控**  
   未经同意下载本地模型导致设备卡顿（#64129）反映用户对本地模型触发机制、资源占用与隐私边界的敏感度在增加。

---

## 6. 开发者关注点

**高频痛点：**
- **审批与会话状态失效**："approval request is no longer active" 在 macOS Work 场景中高频出现，直接导致任务中断，是当前桌面端最严重的可用性问题。
- **CLI 兼容性回归**：0.176.0 在无 AVX 机器上的 SIGILL 崩溃提示发布前需加强低端硬件兼容性测试。
- **Sandbox 权限与网络隔离**：macOS/Linux 上网络设置被忽略、`NoNewPrivs` 阻断 `sudo` 等问题

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-12)

## 1. 今日速览

Gemini CLI 昨日发布 nightly 版本 v0.75.0-nightly，主要修复了错误报告目录隔离及 POSIX 路径规范化问题。社区围绕 **Subagent 稳定性**、**浏览器代理兼容性** 及 **命令安全性** 展开密集讨论与修复，多个 P1 级缺陷与安全加固 PR 获得关注，整体呈现出对代理（Agent）可靠性与安全边界的持续强化态势。

## 2. 版本发布

**v0.75.0-nightly.20261211.g3b93d2ada**

- **fix(core)**: 将错误报告保留在共享临时目录之外，避免敏感诊断信息泄露或污染临时空间（@Neal006，PR #30088）
- **fix(core)**: 在 POSIX 路径规范化过程中保留反斜杠字面量，修复跨平台路径处理异常（@DavidAPierce）

[查看完整 Release](https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-nightly.20261211.g3b93d2ada)

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/类型 | 核心关注点 | 链接 |
|---|------|------------|-----------|------|
| #22323 | Subagent recovery after MAX_TURNS 报告为 GOAL 成功，掩盖中断 | P1 / bug | 子代理在达到最大轮次后仍返回成功状态，导致真实任务失败被隐藏，影响任务可靠性 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent 挂起 | P1 / bug | 通用代理在处理简单操作（如创建文件夹）时无限挂起，需手动取消，严重影响可用性 | [查看](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #21983 | browser subagent 在 Wayland 下失败 | P1 / bug | 浏览器子代理在 Wayland 显示服务器环境下无法正常工作，限制 Linux 桌面用户体验 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #22186 | get-shit-done 输出钩子导致崩溃 | P1 / bug | 输出钩子在打印用户摘要时触发 CLI 崩溃，影响工作流结束体验 | [查看](https://github.com/google-gemini/gemini-cli/issues/22186) |
| #21763 | Bug 报告不包含子代理上下文 | P1 / bug | `/bug` 报告仅包含主会话信息，缺少子代理诊断上下文，增加调试难度 | [查看](https://github.com/google-gemini/gemini-cli/issues/21763) |
| #19873 | 基于零依赖 OS 沙箱的模型 Bash 亲和性路由 | P2 / enhancement | 探索让模型以原生 Bash 用户方式操作 POSIX 工具，同时保持安全边界，属于大型架构增强 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | 评估 AST 感知文件读取、搜索和映射的影响 | P2 / feature | 追踪基于 AST 的代码精确读取与导航，旨在减少 Token 浪费并提升代码理解精度 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini 不足够使用技能和子代理 | P2 / bug | 模型不会主动调用自定义技能与子代理，需显式指令才触发，影响自动化程度 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #24246 | 超过 128 个工具时遇到 400 错误 | P2 / bug | 工具数量过多导致请求失败，需要更智能的工具作用域限制机制 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |
| #22672 | 代理应阻止/劝阻破坏性行为 | P2 / customer-issue | 模型可能执行 `git reset --force` 等危险操作，需要安全引导与行为约束 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #30738 | fix(core): 验证 base64 选项和路径在命令安全中 | OPEN | 严格验证 BSD/macOS 与 GNU `base64` 参数，防止 URL 解码路径遍历，统一危险命令分类 | [查看](https://github.com/google-gemini/gemini-cli/pull/30738) |
| #30760 | fix(core,cli): 验证 Vertex 区域格式和工作区 .env 加载 | CLOSED | 限制未授权文件夹的 `GOOGLE_CLOUD_LOCATION` 覆盖，硬化 `.env` 路径规范化，拒绝非法 Vertex AI 区域 | [查看](https://github.com/google-gemini/gemini-cli/pull/30760) |
| #30736 | fix(core,cli): 在 /bug 报告中包含受限的清洗子代理上下文 | OPEN | 为 `/bug` 报告添加子代理诊断上下文，修复 `agentId` 链接缺失，便于调试子代理内部失败 | [查看](https://github.com/google-gemini/gemini-cli/pull/30736) |
| #30731 | fix(core): 阻止 InvalidStream 和钩子终止的轮次落入 checkNextSpeaker | CLOSED | 防止终止事件后出现无限 "Please continue." 循环，修复轮次控制逻辑 | [查看](https://github.com/google-gemini/gemini-cli/pull/30731) |
| #30753 | fix(core): 命令钩子超时时杀死整个进程树 | OPEN | 钩子在独立进程组运行，超时时使用 `killProcessGroup`，避免 CLI 假死 | [查看](https://github.com/google-gemini/gemini-cli/pull/30753) |
| #30754 | fix(core): 不在 read_file 中阻塞于 FIFO | OPEN | 非常规文件直接返回错误，安全读取使用 `O_NONBLOCK`，防止 libuv 线程池阻塞 | [查看](https://github.com/google-gemini/gemini-cli/pull/30754) |
| #30751 | fix(cli): 清理窗口标题和确认队列中的终端控制序列 | OPEN | 修复 `computeTerminalTitle` 等位置的控制字符遗留问题，防止终端注入或显示异常 | [查看](https://github.com/google-gemini/gemini-cli/pull/30751) |
| #30747 | fix(sdk): 序列化 undefined 和 bigint 工具结果 | OPEN | 修复 `SdkToolInvocation.execute()` 对 `undefined` 和 `BigInt` 返回值的 `JSON.stringify` 崩溃 | [查看](https://github.com/google-gemini/gemini-cli/pull/30747) |
| #30732 | fix(core): 确保在未终止的 JSONL 会话文件追加前有换行符 | OPEN | 防止 JSONL 记录拼接到上一行末尾导致文件不可解析，增强会话持久化可靠性 | [查看](https://github.com/google-gemini/gemini-cli/pull/30732) |
| #30516 | fix(cli): 使图片粘贴在 WSL2 上可用 | OPEN | 修复 WSL2/WSLg 环境下 `Alt+V` 图片粘贴静默失败，增加剪贴板检测与 BMP 回退 | [查看](https://github.com/google-gemini/gemini-cli/pull/30516) |

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 讨论中，可提炼出以下社区关注方向：

1. **子代理（Subagent）可靠性与可观测性**  
   多个 P1/P2 Issue 指向子代理状态上报不准确（MAX_TURNS 被标记为成功）、上下文缺失、调用不足等问题。社区期望子代理能更稳定地执行任务，并向主会话透明其执行轨迹。

2. **命令安全与沙箱化**  
   连续多个 PR 聚焦于命令校验（base64 路径、Shell 注入、Vertex 区域、.env 加载），以及破坏性行为劝阻（`git reset --force` 等），说明安全边界与执行沙箱是当前高优先级方向。

3. **跨平台与环境兼容性**  
   Wayland 浏览器代理失败、WSL2 图片粘贴、POSIX 路径规范化等问题反映出社区对 Linux 桌面环境及 WSL 兼容性的需求日益增长。

4. **工具作用域与上下文管理**  
   工具数量过多导致 400 错误、AST 感知读取以减少 Token 浪费、持久化任务追踪替代内存中的 WriteToDo，均指向上下文效率与工具治理的优化需求。

## 6. 开发者关注点

- **痛点**：子代理挂起（Generalist agent hangs）、浏览器代理在特定显示服务器下失效、输出钩子导致 CLI 崩溃，这些 P1 缺陷直接影响日常使用稳定性。
- **高频需求**：更智能的子代理调用机制、AST 感知的代码读取/搜索以节省 Token、持久化任务追踪以避免上下文丢失、以及针对破坏性命令的安全拦截。
- **安全合规**：对 Vertex 区域配置、工作区 `.env` 加载、命令路径遍历等安全配置的加固需求明显，开发者希望在不牺牲便利性的前提下提升执行安全性。

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-12)

## 今日速览

OpenCode 今日发布了两个重要版本：终端 PTY 组件 `@opencode/pty@0.6.1` 稳定版，以及 Rust 原生客户端 `opencode-native` 的第 6 个预览版（目前支持 Linux x64）。社区活跃度持续高位，24 小时内产生 20 条 Issue 更新和 50 条 PR 更新，核心关注点集中在提供商兼容性、长会话稳定性、Code Mode 性能以及模型成本计算准确性上。

## 版本发布

| 版本 | 更新内容 | 链接 |
|------|---------|------|
| **opencode-pty v0.6.1** (protocol 9) | 从 `packages/process-daemon` 发布，已同步发布到 npm `@opencode/pty@0.6.1`。 | [process-daemon-v0.6.1](https://github.com/anomalyco/opencode/releases/tag/process-daemon-v0.6.1) |
| **opencode-native v0.1.0-preview.6** | 用 Rust 编写的新终端客户端，外观和操作与 `opencode` TUI 一致，共用同一服务器。当前为预览版，已在 Linux x64 上验证，macOS、Windows 和 Linux arm64 构建方式相同。 | [cli-rs-v0.1.0-preview.6](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.6) |

## 社区热点 Issues

以下 10 个 Issue 在过去 24 小时内更新最为活跃或影响范围较广：

1. **[CLOSED] [UX] Ctrl+C 应不应退出 OpenCode — 与通用复制快捷键冲突**  
   作者：@SYRS-AI · 20 条评论 · 65 👍  
   Windows/Linux 用户习惯性按 `Ctrl+C` 复制文本时会误触发退出，社区反响强烈，已关闭但讨论持续。  
   [#7957](https://github.com/anomalyco/opencode/issues/7957)

2. **[OPEN] v2.4.1 记录提供商上报成本，忽略配置的 cost: 0**  
   作者：@kros · 6 条评论  
   自 v2.4.1 起，使用模型变体的自定义 OpenAI 兼容提供商会累积非零成本，即使配置显式设置 `cost: 0`，疑似从外部目录定价而非继承模型配置。  
   [#66318](https://github.com/anomalyco/opencode/issues/66318)

3. **[OPEN] [reproduced] 提供商切换导致包含提供商执行工具结果的历史记录编译失败**  
   作者：@abigfatstone · 3 条评论  
   从自执行工具的提供商切换到 OpenAI Chat 兼容提供商时，会话历史转换器保留提供商执行结果，导致请求发送前失败。  
   [#57044](https://github.com/anomalyco/opencode/issues/57044)

4. **[OPEN] [BUG] openai-compatible-responses 丢弃 response.reasoning_text.delta — vLLM 推理直到结束才显示**  
   作者：@xpc123 · 3 条评论 · 1 👍  
   在 `openai-compatible-responses` 路由上，vLLM 的 `/v1/responses` 流式推理增量（`response.reasoning_text.delta`）被丢弃，导致推理内容仅在结束时才出现。  
   [#68430](https://github.com/anomalyco/opencode/issues/68430)

5. **[OPEN] opencode-go: deepseek-v4.1-flash 长会话中罕见 ECONNRESET，重试重发全量上下文**  
   作者：@playmakel2 · 2 条评论  
   缓存上下文达 200K–830K Token 的长会话中出现连接重置，每次重试都重新发送整个对话历史，性能影响显著。  
   [#69861](https://github.com/anomalyco/opencode/issues/69861)

6. **[OPEN] [reproduced] models.dev: 缓存目录损坏导致插件失效，隐藏所有模型/提供商**  
   作者：@fdragos · 2 条评论  
   `kv` 表中单条损坏值（`key = models-dev:catalog`）会导致内置 `opencode.models.dev` 插件每次启动失败，清理缓存目录也无法修复。  
   [#59272](https://github.com/anomalyco/opencode/issues/59272)

7. **[OPEN] core: 插件工具调用因结果 metadata 包含 undefined 而永不结算**  
   作者：@NecrosisDev · 2 条评论  
   工具结果的 `metadata` 字段值为 `undefined` 时，工具调用永远保持 `running` 状态，客户端无法获取结果，且无错误日志。  
   [#70262](https://github.com/anomalyco/opencode/issues/70262)

8. **[OPEN] [reproduced] Code Mode: 大型工具结果在 JSON 转换期间阻塞事件循环**  
   作者：@rekram1-node · 2 条评论  
   返回大字符串的工具会导致服务器在脚本可使用前序列化并立即解析整个结果，影响耐用启动数据和核心工具数据存储。  
   [#70261](https://github.com/anomalyco/opencode/issues/70261)

9. **[OPEN] TUI: 附带图片的会话卡在 "thinking" 状态（nvidia/z-ai/glm-5.3-flash）**  
   作者：@michael-ava-dev · 1 条评论  
   使用 NVIDIA NIM 模型发送带图片的消息后，TUI 会话无限期卡在思考状态，服务器日志仅记录超时错误，UI 无任何提示。  
   [#70279](https://github.com/anomalyco/opencode/issues/70279)

10. **[OPEN] Code Mode 版本变更时丢弃挂起的脚本**  
    作者：@rekram1-node · 1 条评论  
    OpenCode 更新会取消挂起 `execute` 中的耐用工具调用并删除保存的脚本，即使解释器和宿主全局变量相同。  
    [#70260](https://github.com/anomalyco/opencode/issues/70260)

## 重要 PR 进展

以下 10 个 PR 涵盖了核心修复、功能增强和构建恢复：

1. **feat(ai): 支持 OpenAI 持续推理（实验性）**  
   作者：@rekram1-node  
   为 `@opencode/ai` 和 `opencode-ai` 添加 OpenAI 持续推理（beta，`gpt-6.3-astra`），为选中且实验性功能。  
   [#70282](https://github.com/anomalyco/opencode/pull/70282)

2. **fix(core): 将 shell 输出文件上限设为 128 MiB**  
   作者：@rekram1-node  
   修复单条失控命令可写入 105 GB 文件的问题，输出文件将在 7 天后清理。  
   [#70248](https://github.com/anomalyco/opencode/pull/70248)

3. **[contributor] fix(nix): 使 Nix 包可构建并运行**  
   作者：@jerome-benoit  
   修复 `nix build github:anomalyco/opencode` 在 dev 分支上的多个构建失败，包括桌面构建暂存问题。  
   [#70251](https://github.com/anomalyco/opencode/pull/70251)

4. **fix(cli-rs): 重新测量适配对话框并在登录后显示模型加载中**  
   作者：@simonklee  
   将 `dev` 分支的两个 TUI 修复移植到原生客户端，解决登录后 UI 状态不一致问题。  
   [#70270](https://github.com/anomalyco/opencode/pull/70270)

5. **fix(ai): 报告 OpenRouter BYOK 用量的上游成本**  
   作者：@jackgopack4  
   修复 OpenRouter 自带密钥（BYOK）请求中 `usage.cost` 仅显示 OpenRouter 自身费用，未包含提供商收费的问题。  
   [#70133](https://github.com/anomalyco/opencode/pull/70133)

6. **fix: 短暂断连后保留客户端提供的工具列表**  
   作者：@rekram1-node  
   修复桌面应用 `browser` 和客户端托管的 MCP 服务器（如 `rune`）在短暂断连后丢失的问题。  
   [#70276](https://github.com/anomalyco/opencode/pull/70276)

7. **fix(core): 保持 OpenCode 更新期间的挂起 Code Mode 运行**  
   作者：@rekram1-node  
   更新不再取消挂起 `execute` 中的耐用工具调用，只要新服务器能够恢复即可。  
   [#70263](https://github.com/anomalyco/opencode/pull/70263)

8. **feat(ai): 支持 OpenAI 的 video_read 工具**  
   作者：@rekram1-node  
   为 `@opencode/ai` 和 `opencode-ai` 添加 OpenAI 托管的 `video_read` 工具（仅限 Responses API，`gpt-6.3-astra`）。  
   [#70277](https://github.com/anomalyco/opencode/pull/70277)

9. **fix(codemode): 一次性转换工具结果**  
   作者：@rekram1-node  
   优化 Code Mode 大文本结果的 JSON 转换，避免多次序列化导致事件循环阻塞。  
   [#70265](https://github.com/anomalyco/opencode/pull/70265)

10. **feat(core): 允许两层子代理，包括 general**  
    作者：@rekram1-node  
    将默认 `experimental.subagent_depth` 从 1 提升至 2，并允许内置 `general` 子代理启动子代理。  
    [#70264](https://github.com/anomalyco/opencode/pull/70264)

## 功能需求趋势

从本日 Issue 和 PR 中提炼出的社区关注方向：

- **提供商兼容性与成本透明度**：OpenAI 兼容路由、LiteLLM 响应头、OpenRouter BYOK 成本上报等问题频繁出现，用户期望跨提供商的成本计算与模型配置保

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报
**日期**: 2026-12-12  
**数据来源**: [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

---

## 1. 今日速览

Deepseek Harness 社区今日迎来 v0.3.0-alpha.1 版本发布，重点增强了与 DeepSeek 账号生态的集成能力。新版本引入了 DeepSeek 会话导入与“聊天模式”体验，并新增远程连接下的已登录设备与在线状态管理。过去 24 小时内仓库无新 Issue 和 Pull Request 更新，社区活动主要集中在新版本的功能体验上。

---

## 2. 版本发布

### dsh-v0.3.0-alpha.1

**发布链接**: [Releases · deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/releases)

本次版本包含以下两项核心新增功能：

| 功能 | 说明 | 贡献者 |
|------|------|--------|
| DeepSeek 会话导入与聊天模式 | 支持导入已登录 DeepSeek 账号的历史会话，并提供“聊天模式”对话体验。详见 [导入 DeepSeek 对话指南](https://deepseek-harness.github.io/deepseek-harness/guide/deepseek-chat-import)。 | @LegGasai |
| 远程设备与在线状态管理 | 在设置的远程连接中，支持查看和管理已登录设备及其在线状态。 | @EricMoin |

---

## 3. 社区热点 Issues

**过去 24 小时内 Issue 更新数量：0**

根据提供的数据，过去 24 小时内该仓库无新 Issue 创建或更新，因此无法列出 10 个值得关注的 Issue。建议开发者通过以下链接持续关注社区讨论：

- [Issues 页面](https://github.com/deepseek-ai/deepseek-harness/issues)

---

## 4. 重要 PR 进展

**过去 24 小时内 PR 更新数量：0**

根据提供的数据，过去 24 小时内该仓库无新 Pull Request 创建或更新，因此无法列出 10 个重要 PR。建议开发者通过以下链接查看合并队列与待审核 PR：

- [Pull Requests 页面](https://github.com/deepseek-ai/deepseek-harness/pulls)

---

## 5. 功能需求趋势

虽然过去 24 小时无新 Issue 数据，但从本次 v0.3.0-alpha.1 的发布内容可以推断出当前社区及核心开发者的功能关注方向：

1. **DeepSeek 生态深度集成**：会话导入与“聊天模式”表明社区希望将本地工具与 DeepSeek 云端账号体系打通，实现跨端对话数据的统一管理。
2. **远程连接与设备管理**：对已登录设备与在线状态的可见性需求上升，暗示用户场景正从单机本地使用向多设备、远程协作方向扩展。
3. **账号体系与身份管理**：登录状态、设备绑定等功能的加强，显示社区对身份认证与会话持久化的关注度提升。

---

## 6. 开发者关注点

基于本次发布的两项功能，开发者当前的高频关注点与潜在痛点包括：

- **会话导入的兼容性与完整性**：用户关心导入的 DeepSeek 历史会话是否保真，以及“聊天模式”与原生对话体验的差异。
- **远程设备管理的安全性**：查看和管理已登录设备涉及账号安全，开发者可能关注设备指纹、会话过期、远程注销等安全机制。
- **文档与上手指南**：新功能配套的 [导入 DeepSeek 对话指南](https://deepseek-harness.github.io/deepseek-harness/guide/deepseek-chat-import) 成为当前关注焦点，说明社区对清晰的操作文档有强烈需求。

---

> **说明**：本日报严格基于提供的 GitHub 数据生成。由于过去 24 小时内 Issues 和 Pull Requests 均为 0 条，第 3、4 部分未能列出 10 个条目，属于数据无更新的真实反映。建议开发者定期访问仓库主页获取最新社区动态。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-12)

## 今日速览

Hermes Agent 近日连续发布 v1.0.1 与 v1.0.2 补丁版本，并推送 canary 构建，主要补齐桌面端安装包与 Docker 分发缺失。社区今日集中爆发大量桌面端与 CLI 层的 P2 级缺陷，涉及 Windows 性能卡顿、升级 rebase 状态异常、消息渲染丢失及安全隔离问题，亟待后续稳定版修复。

## 版本发布

| 版本 | 发布日期 | 类型 | 核心内容 |
|------|---------|------|---------|
| **v1.0.2** | 2026-12-10 | Patch | 补齐 v1.0.1 遗漏的桌面端构建：macOS (.dmg/.zip)、Windows (x64/arm64/通用包)、Linux AppImages (x64/arm64)，以及 Microsoft Store 应用、Docker 和 CLI 分发。 |
| **v1.0.1** | 2026-12-10 | Patch | 汇总自 v1.0.0 以来约 311 个 PR 的稳定版发布，涵盖 CLI、安装程序、Microsoft Store、Docker 和 Hermes Cloud。完整变更日志将随 v1.1.0 发布。 |
| **canary.20261211T065518Z-v1.0.1** | 2026-12-11 | Canary | 基于 v1.0.1 的金丝雀构建，面向早期采用者持续交付。 |

> 链接：[NousResearch/hermes-agent Releases](https://github.com/NousResearch/hermes-agent/releases)

## 社区热点 Issues（精选 10 条）

以下按影响范围与严重程度筛选，均为 2026-12-11 新增或更新的高优先级问题：

1. **[Bug] Windows 桌面极度卡顿，工具审批提示过期 (#168192)**  
   稳定版更新后 Windows 客户端出现长时间冻结，工具调用审批弹窗未能及时送达用户，直接阻断 Agent 交互流程。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168192

2. **[Bug] `hermes upgrade` rebase 冲突导致仓库处于脏态 (#168377)**  
   升级流程执行 `git pull --rebase` 冲突中断后，版本号仍显示新提交，用户无法判断升级是否真正完成，存在误导风险。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168377

3. **[Bug] 渲染的回复在 turn 结束时消失 (#168326)**  
   Windows 桌面长工具密集型 turn 中，多段助手报告渲染完成后随 gateway 注入的用户 turn 竞态导致从可见记录中消失，state.db 完整但前端同步失效。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168326

4. **[Bug] 图像生成 30 秒超时修复不完整 (#168364)**  
   仅 `generateAvatarImage()` 获得了 90 秒客户端超时，桌面端其他两个 `image.generate` 调用点仍回退到通用 30 秒 RPC 截止，导致自定义头像和群聊图片生成失败。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168364

5. **[Security] CLI 启动的 gateway 泄露启动者环境变量 (#168380)**  
   首次 `hermes chat` 启动的 gateway 继承启动 shell 的环境变量，后续会话的工具可能可见敏感凭据，存在跨会话信息泄露风险。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168380

6. **[Feature] MCP 调用缺少会话 ID 元数据 (#168381)**  
   共享 MCP 服务器无法通过 `tools/call` 的 `_meta` 区分不同会话，影响多会话并发场景下的审计与隔离能力。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168381

7. **[Bug] 委托子代理在父 turn 拆除后仍显示运行中 (#168374)**  
   父 turn 因上下文压缩或 tear-down 终止子代理批次后，桌面子代理面板仍保留 `running` 状态并继续累计墙钟时间，与磁盘端终止状态不一致。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168374

8. **[Bug] 桌面模型可见性与收藏为全局而非按配置文件隔离 (#168372)**  
   "Edit models" 对话框写入单一 `localStorage` 键，修改某个配置文件的模型可见性或收藏会影响所有配置文件，破坏多配置文件隔离语义。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168372

9. **[Bug] 项目下聊天无法通过拖拽固定到侧边栏 (#168371)**  
   新 Portal 侧边栏中，位于项目下的聊天无法通过拖拽至 "Pinned" 区域固定（无悬停环，放置无效），仅可通过行菜单操作，体验不一致。  
   🔗 https://github.com/NousResearch/hermes-agent/issues/168371

10. **[Bug] Clarify 表单点击外部后消失且无法恢复 (#168369)**  
    用户在未提交两问题 clarify 表单时点击外部，表单直接消失且看似已保存，实际未提交，用户无法继续作答。  
    🔗 https://github.com/NousResearch/hermes-agent/issues/168369

## 重要 PR 进展（精选 10 条）

1. **fix(release): 稳定运行失败前自动重试前进行分类 (#167778)**  
   对 CI/发布流程中的稳定运行失败进行分类，仅在基础设施层失败（如 502）时触发重试，避免整个作业日志被重复跑，提升发布流水线效率。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/167778

2. **ci(e2e): 为触及的桌面核心规格增加 shift-left 重复测试去 flake 门禁 (#167775)**  
   在 PR CI 中对触及的桌面核心规格执行 `--repeat-each=5` 压力测试，在合并前尽早暴露 flaky 测试，避免发布阶段才发现问题。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/167775

3. **fix(gateway): 原生准入阶段静默丢弃未授权发送者 (#168382)**  
   WhatsApp 平台网关在原生准入重新校验拒绝发送者（`permission_denied` / `user_not_authorized`）时，不再让错误逃逸至基础平台适配器，提升多平台消息入口的安全性。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/168382

4. **plugin-catalog: hermes-recruiter 0.1.4 (#168378)**  
   插件目录更新 `hermes-recruiter` 至 0.1.4，锁定上游提交，扩展插件生态。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/168378

5. **fix(desktop-plugins): 按内容而非 mtime 协调已安装的插件半部分 (#154773)**  
   修复桌面插件仅根据源文件 mtime 决定是否重新拷贝的问题，解决字节变更但时间戳未变（如 `cp -p`、时间戳保留检出）导致插件不同步的缺陷。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/154773

6. **fix(desktop): 审批芯片显示并写入所选聊天自身的网关模式 (#168338)**  
   双网关连接时，状态栏审批芯片之前对所有聊天都显示主网关模式，现已修正为显示并写入当前聊所属网关的模式。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/168338

7. **fix(gateway): 将有界控制读取移出串行队列 (#144701)**  
   `session.control.read` 此前可能因等待同 WebSocket 上的慢请求而错过 30 秒客户端截止，现将其移出串行队列，改善桌面端与 Webapp 切换后的响应性。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/144701

8. **fix(desktop): 唤醒词捕获处理静默帧与慢后端，唤醒 RPC 按配置文件路由 (#168352)**  
   修复桌面端唤醒捕获丢弃静默帧导致 openWakeWord 无法在噪声抑制麦克风上触发，以及失败麦克风重连后自动重启的问题，唤醒 RPC 现按配置文件正确路由。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/168352

9. **fix: Electron 应用由 Hermes 或 Agent 启动时不再作为裸 Node 启动 (#168376)**  
   当 Hermes 从另一个 Electron 应用内启动时，子进程会继承 `ELECTRON_RUN_AS_NODE=1` 导致 GUI 无法打开，现启动前会清理该环境变量副本。  
   🔗 https://github.com/NousResearch/hermes-agent/pull/168376

10. **feat(curator): 将技能学习与修订分离 (#168375)**  
    自动评审默认不做更改，仅记录可复用观察；后续 curator 遍读技能及其引用，提出完整修订并在写入前校验，提升技能管理的可控性。  
    🔗 https://github.com/NousResearch/hermes-agent/pull/168375

## 功能需求趋势

从近 24 小时 Issues 与 PR 中可观察到以下社区关注方向：

- **桌面端稳定性与性能**：Windows 客户端卡顿、渲染竞态、侧边栏交互（拖拽固定、表单保留）成为最高频反馈，用户期望桌面体验与 CLI 保持一致的流畅度。
- **多

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-12)

## 今日速览

OpenClaw 今日发布 **v2026.12.9** 正式版，包含 2,752 个提交和 201 位贡献者的贡献，重点完善了已安装 Agent 的 Antigravity 登录体验与会话历史检索功能。社区围绕 macOS 网关主线程阻塞、大型 Agent 数据库启动卡顿、SQLite 并发冲突等 P1 级稳定性问题展开密集讨论，同时多个针对 NO_REPLY 控制令牌泄漏、子代理结果重复保存的修复 PR 已进入待审核阶段。

## 版本发布

### OpenClaw v2026.12.9

- **规模**：2,752 commits · 1,745 pull requests · 201 位 credited accounts
- **主要变更**：
  - **Installed agents**：支持在不离开 OpenClaw 的情况下登录 Antigravity，并在登录失败时查看失败原因（#210956、#212366，致谢 @obviyus 和 @daniel-lxs）
  - **Session history**：可在历史对话中查找命令、失败记录和文件活动（#212668）
- **前置版本**：v2026.12.9-beta.1 已发布上述高亮功能

[查看完整 Release Notes](https://github.com/openclaw/openclaw/releases/tag/v2026.12.9)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 严重度/评级 | 评论 | 核心问题 | 链接 |
|---|------|------------|------|---------|------|
| #181120 | macOS Gateway 主线程在关闭 worker MessagePort 时阻塞，导致网关无响应 | P1 · 🦪 silver shellfish | 11 | 网关间歇性卡死，需重启恢复；主线程等待写锁 | [查看](https://github.com/openclaw/openclaw/issues/181120) |
| #181459 | 3.5 GB Agent 数据库导致启动耗时 4–6 分钟，SQLite checkpoint 过期 | P1 · 🦪 silver shellfish | 10 | 启动时阻塞于数据库完整性校验，Agent 进入 UNAVAILABLE 状态 | [查看](https://github.com/openclaw/openclaw/issues/181459) |
| #167876 | Talk 会话设置完成后丢失 caller authority，后续 Agent 咨询失败 | P1 · 🦞 diamond lobster · 安全 | 10 | 回调保留但缺少执行所需的调用方权限 | [查看](https://github.com/openclaw/openclaw/issues/167876) |
| #170001 | 网关平滑重启导致会话通道卡住，消息被消费但不启动新 Turn | P1 · 🦪 silver shellfish | 9 | 影响第三方插件（如微信）渠道的消息流转 | [查看](https://github.com/openclaw/openclaw/issues/170001) |
| #162637 | Native Codex 子完成交付在源提交前失败，SESSION_WORK_START_CHANGED | P1 · 🦪 silver shellfish | 9 | 子完成反复交付失败，影响代码补全工作流 | [查看](https://github.com/openclaw/openclaw/issues/162637) |
| #181078 | 升级后 Agent Turn 间歇性失败："Canonical session reader continuation is no longer current" | P1 · 🦪 silver shellfish | 9 | 已关闭，但为 2026.10.5–2026.10.8 回归问题，值得参考 | [查看](https://github.com/openclaw/openclaw/issues/181078) |
| #175861 | 所有已安装 Agent-harness 插件均加入每个 Agent 运行加载计划 | P1 · 🦪 silver shellfish | 6 | 未使用的插件（含 node_modules）每次 Turn 都被重新捕获，浪费资源 | [查看](https://github.com/openclaw/openclaw/issues/175861) |
| #184289 | Codex invalid_content 终结失败导致会话启动永久冲突 | P1 · 🦐 gold shrimp | 6 | WhatsApp 群会话在 Codex 回合结束后持续拒绝新工作 | [查看](https://github.com/openclaw/openclaw/issues/184289) |
| #172507 | Windows Gateway 2026.10.3 回归：Control UI WebSocket 升级失败 | P1 · 🦪 silver shellfish | 5 | 控制台频繁显示断开，网关进程本身正常 | [查看](https://github.com/openclaw/openclaw/issues/172507) |
| #218674 | Message 工具将 `NO_REPLY` 控制令牌原文发送到渠道 | P2 · 🦞 diamond lobster | 1 | 私有最终答案令牌泄漏为普通聊天消息，违反文档契约 | [查看](https://github.com/openclaw/openclaw/issues/218674) |

**社区反应特征**：P1 级 Issue 占据绝对主体，评论集中在 10 月–12 月的版本回归问题上；🦪 silver shellfish 与 🦞 diamond lobster 评级的稳定性与安全问题获得最多关注。

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心修复/功能 | 链接 |
|---|------|------|--------------|------|
| #218494 | fix: keep unavailable tools outside a CLI grant | OPEN · P2 | 确保不可用工具不进入 CLI 授权目录，避免 per-grant 目录丢失排除标记 | [查看](https://github.com/openclaw/openclaw/pull/218494) |
| #218682 | fix: keep saved subagent results from repeating after a Gateway restart | OPEN · P2 | 网关重启后避免父代理收到重复的子代理结果 | [查看](https://github.com/openclaw/openclaw/pull/218682) |
| #218675 | fix: stop the message tool from sending NO_REPLY as a chat message | OPEN · P2 | 拦截 `NO_REPLY` 控制令牌，防止其作为普通消息发送 | [查看](https://github.com/openclaw/openclaw/pull/218675) |
| #218680 | fix: keep command automations silent on NO_REPLY when stderr has output | OPEN · P2 | 命令自动化在 stderr 有输出时保持静默，不泄露哨兵值 | [查看](https://github.com/openclaw/openclaw/pull/218680) |
| #218678 | fix(compaction): refit cold checkpoints after provider overflow | OPEN · P2 | 手动压缩时冷检查点重新适配，避免重复发送超大冷请求 | [查看](https://github.com/openclaw/openclaw/pull/218678) |
| #218594 | feat(browser): let the agent pause so you can sign in privately | OPEN · P1 | 浏览器面板支持“接管”登录表单，Agent 暂停让用户私密登录 | [查看](https://github.com/openclaw/openclaw/pull/218594) |
| #218048 | fix: reject unsupported pairing in Synology Chat | OPEN · P2 | 配置校验层拒绝 Synology Chat 的 `dmPolicy: "pairing"` | [查看](https://github.com/openclaw/openclaw/pull/218048) |
| #218681 | fix: require approval for package-manager commands | OPEN · P2 | 执行允许列表中的直接可执行文件时，禁止隐式授权 `npx` 等包管理器命令 | [查看](https://github.com/openclaw/openclaw/pull/218681) |
| #217380 | fix: remove migrated secrets from config backups | OPEN · P2 | 将凭据迁移到 SecretRef 后，从配置备份中删除旧明文值 | [查看](https://github.com/openclaw/openclaw/pull/217380) |
| #204977 | fix: keep gateway responsive during async provider discovery | OPEN · P2 | 异步提供商发现不再同步阻塞网关主线程，保护健康检查与 WebSocket 心跳 | [查看](https://github.com/openclaw/openclaw/pull/204977) |

---

## 功能需求趋势

从近 24 小时 Issues 与 PR 中提炼，社区关注度最高的四个方向：

1. **会话状态与消息可靠性**  
   多个 P1 Issue 指向会话通道卡住、消息丢失、子代理结果重复、会话读取器过期等问题，说明“会话状态机”是当前稳定性的核心薄弱环节。

2. **跨平台网关稳定性（macOS / Windows）**  
   macOS 主线程阻塞、Windows 控制台 WebSocket 断连、Windows `doctor --fix` 空转等平台特定问题频繁出现，跨平台一致性成为运维痛点。

3. **SQLite 并发与大规模数据库处理**  
   3.5 GB Agent 数据库启动卡顿、SQLite WAL 撕裂、并发写入冲突等存储层问题集中爆发，社区对数据库迁移、并发控制和大文件处理能力需求强烈。

4. **Agent 安全边界与权限隔离**  
   Talk 会话丢失 caller authority、`ask_user` 问题路由错误、包管理器命令隐式授权、配置备份中的明文凭据等安全类问题频发，权限模型与凭据管理成为审计重点。

---

## 开发者关注点

- **高频痛点**：网关重启/平滑升级导致会话卡死或消息丢失；SQLite 数据库在高并发或大体积场景下的锁竞争与损坏；跨平台（尤其是 macOS 与 Windows）的表现不一致。
- **安全与合规**：凭据迁移后的备份残留、未经审批的包管理器命令执行、跨 Agent 的 `ask_user` 权限越界，均被标记为 `security-sensitive` 或 `security-review-required`。
- **审核瓶颈**：大量 P1/P2 PR 处于 `waiting on maintainer` 或 `ready for maintainer look` 状态，维护者审查压力较大，社区期待更快的合并节奏。
- **新渠道适配**：Synology Chat 配对策略不一致等问题显示，第三方通道插件的能力声明与实际行为仍存在差距，需加强配置校验与文档对齐。

:::
