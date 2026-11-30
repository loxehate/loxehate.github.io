---
title: "AI CLI 工具社区动态日报"
published: 2026-11-30
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-11-30

> 生成时间: 2026-11-30 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具社区动态横向对比分析报告（2026-11-30）

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单轮对话助手”向“生产级自研代理平台”转型的关键期。各主流工具均未在 2026-11-30 发布稳定版新版本，但 Issue 与 PR 活跃度整体保持高位，社区反馈集中于**跨平台沙箱稳定性、会话生命周期管理、多代理编排可靠性以及成本可观测性**四个核心维度。安全与合规需求开始从边缘诉求上升为企业级采购的前置条件，体现出 AI CLI 工具正从开发者实验工具迈向企业基础设施。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新 | PR 更新 | 新版本发布 | 核心活跃特征 |
|------|------|------------|---------|-----------|-------------|
| Claude Code | anthropics/claude-code | 50 条 | 1 条 | 无 | Issue 讨论极为活跃，PR 维护偏保守，以脚本工具修复为主 |
| OpenAI Codex | openai/codex | 49 条 | 25 条 | 无 | PR 合并密度最高，TUI 启动流程与配置层正在集中重构 |
| Gemini CLI | google-gemini/gemini-cli | 50 条 | 26 条 | 无 | Issue 与 PR 双高，子代理稳定性与 AST 感知代码工具是双引擎 |
| OpenCode | anomalyco/opencode | 8 条 | 50 条 | v2.4.3 | PR 数量领先，刚发布桌面端 Automations 管理面板，侧重产品化交付 |
| Hermes | NousResearch/hermes-agent | 10+ 条（精选） | 10+ 条（精选）| 2 个 Canary 版本 | 面向 macOS Apple Silicon 桌面端，Kanban 引擎与多 Profile 隔离是核心痛点 |
| OpenClaw | openclaw/openclaw | 7 条 | 50 条 | v2026.11.12 稳定版 / v2026.12.1-beta.2 | 发布频率最高，邮件触发器安全与跨代理通知是近期重点 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 过去 24 小时无社区活动 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 过去 24 小时无社区活动 |

> 注：Hermes 与 OpenClaw 的 Issue/PR 数基于日报精选条目，实际总量可能略高；DeepSeek 两项目处于社区静默期。

## 3. 共同关注的功能方向

多个工具社区在近 24 小时内出现高度重合的需求集群，表明行业正进入共性基础设施补完阶段：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **跨平台沙箱与权限管理** | Claude Code、OpenAI Codex | Claude Code：Linux `apply-seccomp` 回归、插件工作区写入被拒；Codex：Windows MSIX PowerShell 启动失败、macOS 网络访问设置被强制覆盖 |
| **会话持久化与远程开发** | Claude Code、OpenCode | Claude Code：SSH 远程会话断线后无法恢复、跨机会话迁移失败；OpenCode：免费层限额重置与跨平台表现不一致 |
| **MCP / 插件生态与认证安全** | OpenAI Codex、Gemini CLI、OpenClaw | Codex：MCP OAuth 握手失败、直接 MCP 服务器上下文泄露；Gemini：MCP 诊断错误抑制、OAuth DCR 回退风险；OpenClaw：MCP 登录恢复链接测试非确定性 |
| **成本控制与 Token 可观测性** | Claude Code、OpenAI Codex | Claude Code：定时任务无效轮询导致 ~$500 消费、advisor 缓存参数未暴露；Codex：`exec` 长命令任务完成后仍轮询烧掉 34.6M Token |
| **子代理 / 多代理编排可靠性** | Gemini CLI、Hermes、OpenClaw | Gemini：Subagent 达到 MAX_TURNS 仍上报成功、通用代理挂起；Hermes：Kanban 单卡订阅风暴、Cron worker SIGBUS；OpenClaw：跨代理请求频道通知、定时任务认证回退 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 沙箱安全、远程会话、移动端语音交互、成本预算 | 企业级开发团队、跨平台远程开发者 | 强调 Linux 沙箱与 seccomp，秘密传递与 OAuth Scope 细粒度管控，偏向安全合规导向 |
| **OpenAI Codex** | TUI 启动体验、Windows/macOS 沙盒兼容、MCP/OAuth 认证、Token 浪费控制 | 桌面端 AI 编程用户、多模型提供商集成者 | 配置层加载重构，TUI 与启动流程模块化，MCP 信任边界隔离，侧重客户端稳定性 |
| **Gemini CLI** | 子代理可靠性、AST 感知代码工具、浏览器子代理、手动技能激活 | Agent 构建者、代码导航与自动化工作流用户 | Zero-Dependency OS 沙箱构想、AST 感知文件读取/搜索，技术前沿性强，侧重 Agent 架构创新 |
| **OpenCode** | 桌面端 Automations 管理、消息来源元数据、多模型提供商兼容、本地模型集成 | 桌面端自动化用户、本地/私有模型部署者 | 刚发布 v2.4.3 桌面端 Automations 面板，消息来源溯源（metadata.origin），SQLite Blob API，侧重产品化交付与本地化 |
| **Hermes** | Kanban 引擎、多 Profile 内存隔离、macOS 桌面端字符编码、离线运行 | macOS 生态用户、多 Profile 编排与 CI/CD 管道用户 | Canary 版本快速迭代，Kanban 审计表完整性、Widget 跨设备同步，侧重桌面端生产级编排 |
| **OpenClaw** | 邮件触发器身份校验、超大工具结果恢复、Atlara 模型提供商、跨代理通知 | 开源模型用户、多代理协作场景、自托管团队 | 稳定版与测试版并行发布，原生支持 Atlara 开源模型（GLM 5.3、DeepSeek 等），降低手动配置成本 |
| **DeepSeek Reasonix / Harness** | — | — | 社区静默，暂无可见活跃度数据 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode、OpenClaw、Gemini CLI 在 PR 数量上表现突出（均 ≥50 条或接近），说明这些项目正处于**快速迭代与功能补完阶段**，维护者对外部贡献响应迅速。
- **讨论最密集**：Claude Code 单日 50 条 Issue 更新，其中 #43454 获得 59 个赞和 30 条评论，社区对 Linux 沙箱回归的关注度极高，反映其用户基础广泛且对平台稳定性敏感。
- **产品化交付最快**：OpenCode 昨日即发布 v2.4.3 并引入桌面端 Automations 管理面板，OpenClaw 连续发布稳定版与测试版，两者在**可交付产品节奏**上领先其他工具。
- **成熟度分层**：Claude Code、OpenAI Codex、Gemini CLI 已进入**稳定期深水区**，核心痛点集中在沙箱回归、会话状态一致性、成本失控等“二阶问题”；Hermes、OpenClaw 仍在**功能扩张期**，Canary 版本与测试版频繁发布，适合早期采用者；DeepSeek 两项目社区活动停滞，需关注其后续是否恢复维护。

## 6. 值得关注的趋势信号

### 6.1 沙箱与权限成为跨平台标配痛点
Claude Code（Linux seccomp）、OpenAI Codex（Windows/macOS 沙盒权限回归）均出现沙箱相关回归缺陷。这表明 AI CLI 工具在本地代码执行与系统隔离之间的平衡尚未成熟，**跨平台沙箱一致性将成为下一代 CLI 工具的核心技术护城河**。

### 6.2 成本失控触发企业级预算管理需求
Claude Code 出现定时任务导致 ~$500 无效消费，OpenAI Codex 出现 `exec` 任务完成后仍烧掉 34.6M Token。开发者开始关注 `budget.spent()` 计算偏差、advisor 缓存参数暴露等细粒度成本控制能力，**AI CLI 工具的计费透明度将直接影响企业采购决策**。

### 6.3 多代理编排从“实验性功能”转向“生产级管道”
Gemini CLI（Subagent 状态上报错误）、Hermes（Kanban 订阅风暴、Cron worker 崩溃）、OpenClaw（跨代理通知）均围绕多代理协作的可靠性展开讨论。这预示着 **AI CLI 正从单代理助手演进为多代理编排引擎**，对状态审计、断点续传、资源隔离的要求将显著提升。

### 6.4 安全与合规前置化
Claude Code 缺乏官方秘密传递通道、OAuth Scope 文档缺失；OpenAI Codex OAuth 回退后静默使用 dummy key；OpenClaw 邮件触发器要求身份校验匹配。安全议题已从“锦上添花”变为“门票”，**具备细粒度权限模型、秘密管理与审计能力的工具将在企业市场获得优势**。

### 6.5 本地优先与私有模型集成加速
OpenCode 支持本地提供商插件注册（LM Studio、vLLM、Ollama），OpenClaw 原生接入 Atlara 开源模型，Hermes 用户询问离线运行能力。开发者对**脱离云端账户

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-11-30）

## 1. 热门 Skills 排行

基于 PR 活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder) | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 重命名及自定义 HTTP 头配置问题，解决 MCP 连接脚本兼容性 | MCP 协议版本迁移与自定义头部支持，影响所有基于 MCP 的技能构建 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 fix(skill-creator) | 修复技能触发评估（trigger evals）的误报问题，解决 Windows 下 `select()` 管道失效及运行时失败误判 | 技能创建工具链的稳定性与跨平台兼容性，直接影响新技能质量评估 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 Add notion-spec-to-implementation | 新增 Notion 规格转实现技能与定量简历审计技能，将产品/技术规格拆解为可执行的 Notion 任务 | 企业文档转代码工作流自动化，社区对 Notion 生态集成需求高 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 4 | #1980 webapp-testing | 移除 `with_server.py` 中 `shell=True` 的子进程调用，修复命令注入风险（CWE-78） | Web 应用测试技能的安全加固，供应链安全成为社区关注焦点 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 5 | #1792 fix(docx) | 修复 DOCX 技能中 LibreOffice 超时被误报为成功的问题，增加输出文件修订标记验证 | 文档处理技能的可靠性与错误处理，防止静默失败 | OPEN | [#1792](https://github.com/anthropics/skills/pull/1792) |
| 6 | #1771 feat(proofcore-contract-auditor) | 新增智能合约公证技能，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | Web3 安全审计与区块链存证，代表社区向垂直领域（区块链）扩展 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 7 | #1703 Add md2video-audio | 新增 Markdown 转视频音频技能，基于 Marp 生成带真人语音的 MP4 演示文稿 | 多模态内容生成，文档到视频的零成本自动化转换 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |
| 8 | #525 Add pyxel | 新增 Pyxel 复古游戏开发技能，支持游戏实现、头less 输入驱动运行、帧检查与状态验证 | 游戏开发垂直领域，体现社区对娱乐/创意类技能的需求 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并入主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼出社区最期待的新 Skill 方向与改进诉求：

1. **工作流自动化与企业协作**
   - 组织内技能直接共享（Issue #228），避免手动通过 Slack/Teams 传递 `.skill` 文件
   - Notion 规格转实现、文档排版质量控制（Issue #1245、#514），体现对企业文档流自动化的强烈需求

2. **代码审查与安全治理**
   - 智能合约审计与区块链存证（Issue #1771、#412 agent-governance）
   - AI Agent 治理模式：策略执行、威胁检测、审计追踪（Issue #412）

3. **测试生成与技能评估**
   - `run_eval.py` 触发率为 0 的 Bug（Issue #556、#1352），社区亟需可靠的技能触发评估工具
   - 技能创建工具链（skill-creator）的最佳实践更新（Issue #202）

4. **文档处理与多模态生成**
   - DOCX/PPTX/XLSX 文档技能的稳定性修复（Issue #1792、#1734、#2019）
   - Markdown 转视频/音频（Issue #1703）、文档排版质量控制（Issue #514）

5. **账号与数据管理**
   - 账号邮箱修改以防工作区数据丢失（Issue #1143，👍20 为 Issues 最高）

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，尚未合并，可能近期落地：

- **#1681 fix(skill-creator): support direct execution of package_skill.py**  
  最近更新于 2026-11-19，修复技能打包脚本直接运行失败及过时路径问题，直接影响社区贡献新技能的门槛。  
  [链接](https://github.com/anthropics/skills/pull/1681)

- **#1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills**  
  更新于 2026-10-15，涉及企业级文档转代码工作流，社区关注度持续较高。  
  [链接](https://github.com/anthropics/skills/pull/1245)

- **#1980 webapp-testing: avoid shell=True in with_server.py**  
  更新于 2026-11-01，修复命令注入安全漏洞，属于高优先级安全补丁。  
  [链接](https://github.com/anthropics/skills/pull/1980)

- **#1792 fix(docx): report LibreOffice timeout as an error**  
  更新于 2026-11-01，修复文档处理静默失败问题，提升核心文档技能可靠性。  
  [链接](https://github.com/anthropics/skills/pull/1792)

- **#1742 fix(mcp-builder): support mcp>=2 streamable_http_client**  
  更新于 2026-10-08，解决 MCP 2.0 协议兼容性，影响所有 MCP 相关技能。  
  [链接](https://github.com/anthropics/skills/pull/1742)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在强化技能创建与评估工具链（skill-creator/run_eval）稳定性的同时，加速企业文档自动化、Web3 安全审计及多模态内容生成等垂直领域技能的落地，并修复文档处理与 Web 测试技能中的安全与可靠性缺陷。**

---

# Claude Code 社区动态日报
**日期**: 2026-11-30  
**数据来源**: [anthropics/claude-code](https://github.com/anthropics/claude-code)

---

## 1. 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，但社区活跃度保持高位，共 50 条 Issue 更新，其中 Linux 沙箱回归问题（#43454）以 30 条评论和 59 个赞成为关注焦点。SSH 远程会话断线重连、移动端语音模式、秘密传递安全机制等功能需求持续引发社区讨论，开发者对跨平台稳定性与成本控制的关注度尤为突出。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心指标 | 为什么重要 | 社区反应 | 链接 |
|---|------|---------|-----------|---------|------|
| #43454 | [BUG] apply-seccomp fails on Linux - cannot write /proc/self/setgroups | 30 评论 / 59 👍 | Linux 沙箱回归缺陷，直接影响 Linux 用户的核心沙箱功能，标记为 `regression` 且有复现步骤，优先级高。 | 评论数最多，社区对 Linux 平台稳定性关注度高。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/43454) |
| #49790 | Feature request: Claude Desktop SSH remote — session should survive client disconnect | 18 评论 / 48 👍 | 远程 SSH 会话在客户端断开后终止，无法恢复，影响长时间运行的后台任务和远程开发体验。 | 点赞数高，远程开发场景下的刚需功能。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/49790) |
| #104372 | [FEATURE] Voice mode (talk + spoken replies) in the mobile Code tab | 8 评论 / 21 👍 | 移动端 Remote Control 会话缺乏语音交互，限制了移动办公场景下的使用效率。 | 移动端用户需求明确，点赞数较高。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/104372) |
| #90301 | [Security] No sanctioned channel to hand Claude a secret | 9 评论 / 1 👍 | 涉及 18 个相关开放请求，缺乏官方机密传递原语，存在安全泄露风险。 | 安全与合规方向的长期痛点，社区讨论持续。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/90301) |
| #86153 | [BUG] using heredoc consistently incorrectly | 10 评论 / 2 👍 | 模型在处理 heredoc 时持续出错，直接影响代码生成质量和可用性。 | 模型行为类缺陷，开发者在代码编写场景中频繁遇到。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/86153) |
| #104631 | [BUG] plugin eval: sandbox denies every write in the agent's workspace | 6 评论 / 0 👍 | 插件评估时沙箱拒绝工作区写入，`//tmp denyWrite` 覆盖了临时目录根，阻断插件生态正常运作。 | Linux 平台回归缺陷，影响插件开发者和评估流程。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/104631) |
| #91110 | [FEATURE] Expose the advisor tool's `caching` parameter | 6 评论 / 6 👍 | 成本控制相关，用户希望暴露 advisor 缓存参数以优化调用成本。 | 成本敏感型用户关注，点赞与评论数均衡。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/91110) |
| #69585 | [BUG] Desktop app fails to display/index sessions migrated from another machine | 9 评论 / 1 👍 | 桌面端无法显示/索引从其他机器迁移的会话，CLI 正常，影响跨设备工作流。 | Windows 桌面端用户反馈的迁移体验问题。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/69585) |
| #109755 | [DOCS] Document what each Claude Code OAuth scope allows | 2 评论 / 0 👍 | OAuth 权限范围缺乏清晰文档，用户无法按需申请最小权限，存在安全最小化原则缺失问题。 | 认证与安全文档需求，企业用户关注度高。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/109755) |
| #74547 | [BUG] Claude Code scheduled task caused ~$500 no-op polling spend | 11 评论 / 0 👍 | 定时任务导致约 500 美元的无效轮询消费，涉及成本失控和账单争议。 | 成本控制类严重问题，已关闭但社区仍在讨论赔偿与机制改进。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/74547) |

---

## 4. 重要 PR 进展

过去 24 小时内仅有 1 条 PR 更新，详情如下：

| # | 标题 | 作者 | 核心内容 | 状态 | 链接 |
|---|------|------|---------|------|------|
| #65344 | fix(scripts): correct premature return in markStale and add --debug flag to auto-close-duplicates | @FrancescoCastaldi | 修复 `scripts/sweep.ts` 中 `markStale()` 的过早返回逻辑缺陷，并为 `scripts/auto-close-duplicates.ts` 增加 `--debug` 标志以改善日志可观测性。 | OPEN | [查看 PR](https://github.com/anthropics/claude-code/pull/65344) |

> **说明**：本周期内仓库仅同步了 1 条 PR，未出现核心功能代码的合并或重大架构变更，社区活动主要集中在 Issue 讨论与脚本工具维护层面。

---

## 5. 功能需求趋势

从近 24 小时更新的 50 条 Issue 中，可提炼出以下社区关注方向：

1. **远程开发与会话持久化**  
   SSH 远程会话断线重连（#49790）、跨机会话迁移（#69585）、桌面端会话同步等需求集中，用户期望在多设备、不稳定网络环境下获得无缝体验。

2. **移动端体验增强**  
   移动端 Code 标签页语音模式（#104372）等请求表明，Remote Control 场景下的语音交互成为移动办公的高频需求。

3. **安全与秘密管理**  
   缺乏官方秘密传递通道（#90301）、OAuth 权限范围文档缺失（#109755）、反馈记录敏感数据脱敏（#93138），安全合规与最小权限原则成为企业用户关注重点。

4. **成本控制与计费透明度**  
   advisor 缓存参数暴露（#91110）、定时任务无效消费（#74547）、子 Agent 超额计费（#75757、#79735），用户对计费失控和预算执行机制敏感度高。

5. **跨平台稳定性（Linux / Windows / macOS）**  
   Linux 沙箱回归（#43454、#104631）、Windows 桌面端会话索引（#69585）、macOS Keychain 认证（#104547），跨平台一致性仍是主要痛点。

---

## 6. 开发者关注点

**高频痛点：**
- **沙箱与权限**：Linux 平台 `apply-seccomp` 及插件工作区写入被拒，直接影响本地开发和插件评估流程。
- **会话生命周期管理**：远程会话断开后进程未销毁（#91034）、定时任务会话冻结（#92753）、跨机会话迁移失败（#69585），会话状态同步与资源释放机制亟待优化。
- **模型行为一致性**：heredoc 处理错误（#86153）、自动 compact 过度消耗配额（#79793）、Agent 自动分叉导致配额浪费（#79735），模型工具调用与会话管理的稳定性有待提升。
- **计费与预算**：`budget.spent()` 计算偏差（#83048）、订阅转 API 计费后无警告（#79602），成本失控风险引发用户担忧。

**待改进的开发者体验：**
- OAuth Scope 文档缺失，建议提供细粒度权限说明与最小权限登录选项（#109755）。
- Hooks stdin 编码文档不足，Windows 下 Python Hooks 因 ANSI 码页导致非 ASCII 输入损坏（#96285）。
- 插件/技能（Skill）元数据在不同宿主（VS Code、桌面端）间传递不一致（#85027、#88058），影响技能自动激活与路由准确性。

---

**报告生成时间**: 2026-11-30  
**数据覆盖范围**: 2026-11-29 至 2026-11-30（过去 24 小时 GitHub 更新）

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-11-30  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去 24 小时内 OpenAI Codex 仓库未发布新版本，但社区活跃度依然较高，共更新 49 条 Issue 和 25 条 PR。核心关注点集中在 **Windows/macOS 沙盒权限回归问题**、**OAuth/MCP 认证失效** 以及 **CLI 执行导致的意外 Token 消耗** 上；TUI 启动流程与配置层加载也迎来了一批自动化修复 PR。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 评论/👍 | 关键标签 | 为何值得关注 | 链接 |
|---|------|---------|----------|-------------|------|
| #62943 | [Windows][ChatGPT Work] Nov 21 更新回归：新对话丢失权限和执行位置选择器，Max 推理等级消失 | 45 / 22 | bug, windows-os, sandbox, app, session | **最高热度**。近期桌面端更新引入的回归性 Bug，直接影响 Windows 用户的核心交互与模型参数设置，社区讨论集中。 | [查看](https://github.com/openai/codex/issues/62943) |
| #62967 | [macOS Desktop 26.1117.41037] Local Work 忽略启用的网络访问设置，强制 `CODEX_SANDBOX_NETWORK_DISABLED=1` | 26 / 7 | bug, sandbox, app, app-server | macOS 沙盒网络策略失效，用户配置被系统强制覆盖，影响需要联网的本地开发工作流。 | [查看](https://github.com/openai/codex/issues/62967) |
| #38495 | Code-mode `exec` 将长时间命令静默降级为全上下文模型轮询（任务完成后仍烧掉 34.6M Token） | 12 / 10 | bug, rate-limits, CLI, tool-calls | **成本与性能重灾区**。任务已完成但 CLI 未回传完成信号，导致模型持续轮询并大量消耗用户购买的积分，亟需修复。 | [查看](https://github.com/openai/codex/issues/38495) |
| #37192 | OAuth 回退后静默使用硬编码 "dummy" API Key，导致 401 | 12 / 0 | bug, auth, CLI, connectivity, app-server | 网络切换后认证降级为伪密钥且不提示重新认证，存在安全与可用性隐患。 | [查看](https://github.com/openai/codex/issues/37192) |
| #35871 | Windows 沙盒：当解析的 shell 为 MSIX（商店版）pwsh 时，`CreateProcessAsUserW` 失败，错误 5 | 18 / 5 | bug, windows-os, sandbox, CLI | 长期未解决的 Windows 沙盒兼容性问题，MSIX 版 PowerShell 在受限令牌下无法启动，影响本地命令执行。 | [查看](https://github.com/openai/codex/issues/35871) |
| #38417 | Linux/WSL2: `codex-code-mode-host` 0.147.0 每次 shell 执行均崩溃 SIGTRAP，0.146.1 正常 | 14 / 0 | bug, linux, CLI, tool-calls | CLI 版本回归崩溃，Linux/WSL2 用户无法正常使用 code mode，属于严重稳定性问题。 | [查看](https://github.com/openai/codex/issues/38417) |
| #34873 | `model_reasoning_summary="detailed"` 仅产生标题式推理摘要，无解释性文本 | 11 / 14 | bug, model-behavior, CLI | 推理透明度功能未达预期，影响开发者调试模型决策链路的能力。 | [查看](https://github.com/openai/codex/issues/34873) |
| #43881 | Windows CLI 0.153.4：只读 `Get-Content` 被策略拒绝，且无规则归因 | 9 / 0 | bug, windows-os, sandbox, CLI, tool-calls | 沙盒策略拦截读取操作却不提示具体规则，增加 Windows 上调试排查难度。 | [查看](https://github.com/openai/codex/issues/43881) |
| #47756 | [MCP OAuth][Windows] Codex CLI 0.156.1 读取 401 元数据挑战失败 | 7 / 0 | bug, windows-os, auth, mcp, CLI | MCP 服务器 OAuth 握手在 Windows 上断裂，0.155.0 正常，为版本回归问题。 | [查看](https://github.com/openai/codex/issues/47756) |
| #63865 | Codex CLI 省略 `turn.failed` 中的 `x-request-id`（通用 HTTP 400） | 3 / 0 | bug, CLI, connectivity | 可观测性缺失：调用方无法通过请求 ID 向支持团队定位失败，影响企业级集成排障。 | [查看](https://github.com/openai/codex/issues/63865) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #64645 | Reload TUI preferences from configuration layers | CLOSED | 从配置层重新加载 `LocalSettings`，保留活跃转录和备用屏幕模式；在文件夹信任变更及从代理启动会话后复用设置。 | [查看](https://github.com/openai/codex/pull/64645) |
| #64643 | Carry local TUI settings through startup | CLOSED | 将层派生的 `LocalSettings` 传递至启动草稿、引导流程、会话选择器和应用启动；在恢复或分叉选择后刷新设置。 | [查看](https://github.com/openai/codex/pull/64643) |
| #64641 | Build TUI startup preferences from the final config layers | CLOSED | 在应用 TUI 启动偏好前，使用本地设置引导解析器处理最终内存配置层；扩展测试以验证与完整配置派生偏好的一致性。 | [查看](https://github.com/openai/codex/pull/64641) |
| #64629 | Make Ctrl+C quit the startup folder trust prompt | CLOSED | 启动文件夹信任提示新增独立控制：`Esc` 或“返回代理命令中心”回到概览，`Ctrl+C` 取消启动。 | [查看](https://github.com/openai/codex/pull/64629) |
| #64616 | Fix untracked file handling in the TUI Git diff | CLOSED | 修复 TUI Git 差异视图在文件名被 Git 引号、包含前后空格或列表与比较间消失时，静默遗漏未跟踪文件的问题；改为读取 NUL 分隔路径。 | [查看](https://github.com/openai/codex/pull/64616) |
| #31092 | fix(login): improve device auth contrast on dark terminals | OPEN | 将设备认证提示的固定亮黑色 ANSI 改为终端默认前景色的 dimming；钓鱼警告使用全对比度默认前景色；新增样式序列快照测试。 | [查看](https://github.com/openai/codex/pull/31092) |
| #31201 | Reduce repeated plugin discovery work during tool assembly | OPEN | 工具建议插件元数据缓存 30 秒后过期；远程插件目录条目在磁盘字节未变时复用，避免进程生命周期内的元数据过期。 | [查看](https://github.com/openai/codex/pull/31201) |
| #31116 | [multi-agent] Preserve child environments across reload | OPEN | 子代理重载时保留显式选择的环境变量，不再被管理器默认值覆盖，修复多代理工作流中的环境丢失问题。 | [查看](https://github.com/openai/codex/pull/31116) |
| #31328 | [apps] stop exposing Codex turn context to direct MCP servers | OPEN | 取消向直接配置和插件 MCP 服务器暴露原始 turn、thread、workspace、plugin 和 trace 上下文，加强信任边界隔离。 | [查看](https://github.com/openai/codex/pull/31328) |
| #31591 | Enable parallel tool calls for Codex Apps | OPEN | 新增默认关闭的 `codex_apps_parallel_tool_calls` 特性；启用后允许宿主代管的 `codex_apps` MCP 服务器并行调用工具，第三方服务器行为不变。 | [查看](https://github.com/openai/codex/pull/31591) |

---

## 5. 功能需求趋势

从近期 Issue 与 PR 中可观察到以下社区关注方向：

1. **跨平台沙盒稳定性**：Windows（MSIX PowerShell、受限令牌、UAC 机密轮换）和 macOS（网络访问设置被强制覆盖）的沙盒权限问题反复出现，是社区最迫切的修复需求。
2. **MCP 与 OAuth 认证体系**：MCP 服务器 OAuth 握手失败、OAuth 回退后静默使用伪密钥、直接 MCP 服务器上下文泄露等问题表明，社区对更安全、更透明的代理认证与授权机制有强烈需求。
3. **Token 成本与执行效率**：长时间 `exec` 命令静默轮询导致大量 Token 浪费，开发者开始关注 CLI 执行生命周期的完成信号与成本控制。
4. **TUI 与启动体验**：本周多个自动化 PR 集中于 TUI 配置层加载、启动信任提示、Git 差异渲染等，说明桌面端交互流程正在经历重构。
5. **可观测性与调试**：缺少 `x-request-id`、推理摘要仅含标题、DB 差异日志等问题反映开发者希望在失败和异常路径上获得更完整的上下文信息。

---

## 6. 开发者关注点

- **高频痛点**：Windows 沙盒权限（CreateProcessAsUserW 失败、受限令牌下无法枚举用户配置文件）、macOS 网络策略被强制禁用、OAuth 网络切换后静默失效。
- **成本风险**：`exec` 命令在任务完成后仍触发模型轮询，导致已购买积分被无谓消耗，建

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-11-30)

## 今日速览

今日 Gemini CLI 社区活跃度保持高位，共 50 条 Issue 和 26 条 PR 在过去 24 小时内更新。核心关注点集中在 **子代理（Subagent）稳定性**、**浏览器代理兼容性** 以及 **AST 感知代码工具** 三个方向。值得注意的是，出现了首条带 `[security]` 标签的 Issue（#30534），涉及后台技能提取代理的审核门禁缺失，值得维护团队优先评估。

## 版本发布

过去 24 小时内无新版本发布。

---

## 社区热点 Issues（Top 10）

| # | 标题 | 优先级/类型 | 评论 | 关注理由 |
|---|------|------------|------|---------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 / Bug | 14 | 子代理在达到最大轮次限制后仍错误上报 `status: "success"`，掩盖了任务中断，直接影响代理可靠性与任务可追溯性。 |
| [#21409](https://github.com/google-gemini/gemini-cli/issues/21409) | Generalist agent hangs | P1 / Bug | 8 (👍 8) | 通用代理在处理简单操作（如创建文件夹）时无限挂起，社区反馈强烈，已有用户等待长达一小时。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | P2 / Enhancement | 9 | 提出利用 Gemini 3 模型的原生 Bash 亲和力，构建零依赖 OS 沙箱与后执行意图路由，属于重大架构增强方向。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 探索 AST 感知的文件读取、搜索与代码映射，旨在减少上下文膨胀并提升代码导航精度，是提升 Agent 代码能力的关键方向。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 模型在未显式指令的情况下极少自主调用自定义技能和子代理，限制了 Agent 工作流的自动化程度。 |
| [#22267](https://github.com/google-gemini/gemini-cli/issues/22267) | Browser Agent ignores settings.json overrides (e.g., maxTurns) | P2 / Bug | 5 | 浏览器子代理完全忽略全局/项目级 `settings.json` 配置覆盖，导致配置管理失效。 |
| [#20079](https://github.com/google-gemini/gemini-cli/issues/20079) | ~/.gemini/agents/filename.md is not recognized as an agent if filename.md is a symlink | P3 / Bug | 5 | 符号链接形式的代理文件未被识别，影响用户通过 dotfiles 管理代理的场景。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 4 (👍 1) | 浏览器子代理在 Wayland 显示服务器下失败，涉及 Linux 桌面环境兼容性。 |
| [#30534](https://github.com/google-gemini/gemini-cli/issues/30534) | [security] Background skill-extraction agent: skills-directory write terminal state has no review gate | need-triage / Security | 3 | **今日新增安全相关 Issue**，指出后台技能提取代理的技能目录写入终端状态缺乏审核门禁（与 `.inbox` 路径形成对比），潜在供应链/权限风险。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过阈值时触发 400 错误，反映工具作用域限制与上下文管理存在瓶颈。 |

---

## 重要 PR 进展（Top 10）

| # | 标题 | 类型 | 核心内容 |
|---|------|------|---------|
| [#30538](https://github.com/google-gemini/gemini-cli/pull/30538) | fix(core): load symlinked .md files as agents | Bug Fix | 修复 `~/.gemini/agents/` 下符号链接的 `.md` 文件不被识别为代理的问题（对应 Issue #20079），通过 `fs.stat` 判断链接目标是否为常规文件。 |
| [#30535](https://github.com/google-gemini/gemini-cli/pull/30535) | feat(cli): support manual skill activation via /skill-name | Feature | 新增手动技能激活斜杠命令（`/<skill-name>` / `/<skill-name> <task>`），与 Claude Code 的手动技能调用保持一致，支持非交互模式。 |
| [#30539](https://github.com/google-gemini/gemini-cli/pull/30539) | docs(hooks): document missing HookDecision values (ask, approve) | Documentation | 补充 Hooks 参考文档中缺失的 `ask` / `approve` 决策值，与 `packages/core/src/hooks/types.ts` 定义保持一致。 |
| [#30527](https://github.com/google-gemini/gemini-cli/pull/30527) | fix(core): propagate underlying errors in headless MCP diagnostics | Bug Fix | 修复无头/非交互模式下 MCP 诊断抑制底层错误并错误建议运行交互式 `/mcp list` 的问题。 |
| [#30533](https://github.com/google-gemini/gemini-cli/pull/30533) | fix(core): cancel media token counts with the turn | Bug Fix | 用户取消回合时取消媒体 Token 计数请求，通过传递 AbortSignal 避免无谓的模型生成等待。 |
| [#30521](https://github.com/google-gemini/gemini-cli/pull/30521) | fix(cli): report error status and exit code in stream-json tool_result | Bug Fix | 修复 `run_shell_command` 在 `--output-format stream-json` 模式下退出码非零时仍上报 `status: "success"` 的问题，现正确暴露错误对象和退出码。 |
| [#30524](https://github.com/google-gemini/gemini-cli/pull/30524) | fix(core): keep MCP server instructions in Tier 1 system instruction | Bug Fix | 将 MCP 服务器 `initialize.instructions` 保留在 Tier 1 `systemInstruction` 中，而非拼接到 Tier 2 `projectMemory`，确保交互模式下模型能收到指令并保持同步。 |
| [#30523](https://github.com/google-gemini/gemini-cli/pull/30523) | fix(hooks): split trigger matcher alternations into literal entries on migrate | Bug Fix | 修复 Claude SessionStart 匹配器（正则 alternation）迁移到 Gemini HookPlanner 后失效的问题，将 alternation 拆分为字面量条目。 |
| [#30516](https://github.com/google-gemini/gemini-cli/pull/30516) | fix(cli): make image paste work on WSL2 | Bug Fix | 修复 WSL2 (WSLg) 环境下图片粘贴（Alt+V）静默失败问题，增加剪贴板工具检测与 BMP 回退。 |
| [#30519](https://github.com/google-gemini/gemini-cli/pull/30519) | fix(core): abort SDK OAuth DCR fallback on revoked stored MCP tokens | Bug Fix | 防止在 MCP 服务器拒绝存储 OAuth Token（401/403）时触发未验证的 OAuth 发现或动态客户端注册，改为抛出 `UnauthorizedError`。 |

---

## 功能需求趋势

从本日 Issue 与 PR 中提炼出的社区关注方向：

1. **子代理（Subagent）可靠性与可见性**  
   多个 P1/P2 Issue 指向子代理状态上报错误（#22323）、挂起（#21409）、自主调用不足（#21968）、错误报告缺乏子代理上下文（#21763）。社区期望子代理能更稳定、更透明，并支持轨迹共享（#22598）。

2. **AST 感知的代码工具**  
   #22745、#22746、#22747 形成一个小的 EPIC 集群，探索 AST 感知的文件读取、搜索与代码映射，以减少 Token 膨胀并提升代码导航精度。这是提升 Agent 代码理解能力的重要方向。

3. **浏览器子代理与跨平台兼容性**  
   #22232、#22267、#21983 分别关注浏览器代理的会话恢复、配置覆盖失效及 Wayland 兼容性，说明浏览器自动化是当前用户痛点集中区。

4. **手动技能激活与交互增强**  
   PR #30535 引入 `/<skill-name>` 手动激活命令，呼应 Issue #21165，显示用户希望对 Agent 技能调用有更显式的控制权。

5. **安全与审计门禁**  
   #30534 作为首条 `[security]` Issue，揭示后台技能提取代理缺乏审核门禁，预示社区开始关注 Agent 自主操作的安全边界与审计机制。

---

## 开发者关注点（痛点与高频需求）

- **配置不生效**：浏览器子代理忽略 `settings.json` 覆盖（#22267）、符号链接代理未被识别（#20079），配置系统在边缘场景下表现不一致。
- **任务中断与状态不一致**：子代理在达到 `MAX_TURNS` 后仍报告成功（#22323），通用代理无故挂起（#21409），导致用户难以信任 Agent 执行长链路任务。
- **工具与上下文管理**：工具数量过多触发 400 错误（#24246）、模型在随机位置创建临时脚本（#23571）、上下文膨胀导致 Token 浪费（#19561），开发者亟需更精细的工具作用域控制与上下文压缩机制。
- **破坏性操作防护**：#22672 提出 Agent 应阻止

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报

**日期**: 2026-11-30  
**数据来源**: github.com/anomalyco/opencode

---

## 1. 今日速览

OpenCode 昨日发布 **v2.4.3**，桌面端新增 Automations 管理面板，支持查看、暂停、恢复和删除跨服务器的计划与事件驱动自动化。社区活跃度较高，8 个 Issue 更新，其中免费层（Free Tier）限额重置问题持续引发广泛讨论（#59387 已积累 425 条评论）；50 个 PR 中，开发者集中于核心包代码清理、TUI 稳定性修复以及消息来源元数据等实验性功能。

---

## 2. 版本发布

### v2.4.3

**主要更新**：
- **桌面端 Automations**：可从侧边栏或 Home 打开 Automations 页面，查看所有服务器上的计划任务与事件驱动自动化，查看每个自动化唤醒的会话，并支持暂停、恢复或删除操作。

**相关 PR**: [#66393](https://github.com/anomalyco/opencode/pull/66393), [#66899](https://github.com/anomalyco/opencode/pull/66899)

---

## 3. 社区热点 Issues（共 8 条更新，精选如下）

| # | 标题 | 状态 | 关键指标 | 为什么重要 |
|---|------|------|----------|------------|
| [#59387](https://github.com/anomalyco/opencode/issues/59387) | [zen] Free tier issues: read this first, then post your report here | OPEN | 425 评论 / 32 👍 | 免费层问题的主集散地，涉及“免费使用已超限”“重置时间不生效”“Desktop 版本不再支持”等多种报错，社区反应强烈，是当前用户痛点集中区。 |
| [#56250](https://github.com/anomalyco/opencode/issues/56250) | [reproduced] Step-capped agents fail with an assistant prefill 400 | OPEN | 6 评论 / 2 👍 | 步数限制 Agent 在不支持 assistant prefill 的提供商（如 GitLab Duo）上触发 400 错误，已复现，影响多模型供应商兼容性。 |
| [#54861](https://github.com/anomalyco/opencode/issues/54861) | reasoning: v2.0.19 + opencode-go/deepseek-v4.1-flash — replies hidden inside reasoning, and CoT fragments leaked into text | OPEN | 4 评论 / 1 👍 | DeepSeek V4.1 Flash 在 v2.0.19 上出现推理/文本分类断裂，用户回复被误标为推理部分，且思维链片段泄漏到可见文本，涉及输出可信度与隐私。 |
| [#57180](https://github.com/anomalyco/opencode/issues/57180) | [reproduced] web: tool-result metadata.diagnostics renders in TUI but is dropped in the web timeline | OPEN | 4 评论 / 0 👍 | 工具结果诊断元数据在 TUI 正常显示，但在 Web/桌面端时间线中静默丢失，跨端表现不一致，影响调试体验。 |
| [#67207](https://github.com/anomalyco/opencode/issues/67207) | [FEATURE]: prioritize providers in /model and /connect TUI dialogue from detected env vars | OPEN | 新建 / 2 评论 | 用户希望 TUI 启动时根据环境变量自动优先排序提供商，减少重复输入 API Key，属于配置体验优化需求。 |
| [#67046](https://github.com/anomalyco/opencode/issues/67046) | xcode: mcpbridge requires unavailable device-interaction skill | OPEN | 新建 / 2 评论 | macOS 上 Xcode mcpbridge 虽能暴露构建和模拟器工具，但缺少 device-interaction 技能，阻断自动化模拟器验证流程。 |
| [#67204](https://github.com/anomalyco/opencode/issues/67204) | TUI crash: t.setSelectionColors is not a function | OPEN | 新建 / 1 评论 | Android 平台 TUI 崩溃，缺少 `setSelectionColors` 函数，属于移动端兼容性缺陷。 |
| [#67199](https://github.com/anomalyco/opencode/issues/67199) | Free tier limit reset time keeps moving forward even without using any messages | CLOSED | 新建 / 1 👍 | Windows 桌面端免费层重置时间在未使用消息的情况下也在前移，已关闭，但与 #59387 同属免费层计费/重置逻辑问题。 |

---

## 4. 重要 PR 进展（精选 10 个）

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#67208](https://github.com/anomalyco/opencode/pull/67208) | feat(session): add experimental message origin metadata and timeline cards | OPEN | 为由自动化、其他会话、语音或外部监视触发的消息添加实验性 `metadata.origin` 来源元数据，避免在时间线中冒充用户，旧客户端和缓存兼容。 |
| [#67200](https://github.com/anomalyco/opencode/pull/67200) | fix(core): reuse parsed models.dev catalog across refresh and get | OPEN | 避免在 `ModelsDev.refresh()` 下载变更目录时重复解析 10–12 MB JSON，提升模型目录刷新性能。 |
| [#67209](https://github.com/anomalyco/opencode/pull/67209) | [contributor] fix(app): normalize uppercase file URI schemes | OPEN | 修复 `stripFileProtocol` 仅处理小写 `file://`，导致 `FILE://` 路径规范化不一致的问题，匹配 URI 方案大小写不敏感语义。 |
| [#66746](https://github.com/anomalyco/opencode/pull/66746) | fix(app): keep queued edit notes and attachments consistent | CLOSED | 修复编辑排队消息时，原始模型可见后缀被原样保留为笔记，导致移除文件卡片后引用残留的问题。 |
| [#67206](https://github.com/anomalyco/opencode/pull/67206) | [contributor] refactor(core): prune dead query builders from internal drizzle adapter | OPEN | 从内部 Drizzle 数据库适配器中移除约 750 行未被调用的查询构建器代码，纯代码清理，不影响用户可见行为。 |
| [#67205](https://github.com/anomalyco/opencode/pull/67205) | [contributor] refactor(core): deduplicate local plugin, formatter, and session shims | OPEN | 移除 core 包中约 130 行重复或未使用代码（如 Prettier/Biome 重复的 26 种文件扩展名列表），无用户可见变更。 |
| [#67203](https://github.com/anomalyco/opencode/pull/67203) | [contributor] chore(core): remove unused internal methods and dead ambient types | OPEN | 清理 core 包中未被调用的内部方法和复制粘贴的数据库写入，确保服务器、CLI、SDK、插件和测试仍正常使用的代码被保留。 |
| [#67202](https://github.com/anomalyco/opencode/pull/67202) | [contributor] fix(core,server): harden workerd durability, hibernation, and machine framing | OPEN | 加固 Cloudflare Durable Object 持久性、WebSocket 休眠、工作区生命周期锁和机器 framing/加密边界，修复可能导致死锁的单次回调和 DB 信号量问题。 |
| [#66747](https://github.com/anomalyco/opencode/pull/66747) | fix(core): stop claiming the automation lease when automations are off | OPEN | 当 `automations: false` 时，服务器进程不再申请和续租 SQLite 调度器租约，避免在共享数据库上阻塞有权运行自动化的进程。 |
| [#67016](https://github.com/anomalyco/opencode/pull/67016) | feat(core): experimental blob API backed by SQLite | OPEN | 新增基于 SQLite 的实验性 Blob API（上传、按会话列表、读取、编辑名称和元数据、删除），生成的视频已通过该 API 处理，且仅通过 `DELETE` 删除 Blob。 |

---

## 5. 功能需求趋势

从近 24 小时的 Issues 和 PR 中，可提炼出以下社区关注方向：

1. **免费层与计费透明度**：#59387 和 #67199 表明用户对免费额度重置逻辑、订阅提示及跨平台表现（Windows/Desktop）高度敏感，计费体验是当前最大的社区反馈集中点。
2. **TUI / 桌面端稳定性与跨端一致性**：#67204（Android TUI 崩溃）、#57180（Web 与 TUI 渲染不一致）显示社区期望不同客户端（TUI、Web、Desktop、Android）之间的功能表现保持一致。
3. **多模型提供商兼容性**：#56250（assistant prefill 400）、#54861（DeepSeek 推理/文本分类断裂）反映开发者在接入非 OpenAI 原生模型（GitLab Duo、DeepSeek 等）时仍遇到协议层兼容问题。
4. **自动化与会话来源管理**：#67208 引入消息来源元数据，#66747 优化自动化租约，表明社区正在推动自动化系统的可观测性与资源隔离能力。
5. **本地/私有模型集成**：#67046（Xcode mcpbridge）、#67192（本地提供商插件注册）显示用户希望更好地接入本地模型服务（LM Studio、vLLM、Ollama 等）及 Apple 生态工具。

---

## 6. 开发者关注点

**高频痛点**：
- **免费层限额与重置机制**：无论是主集散地 #59387 还是个别平台报告 #67199，开发者和用户都在关注免费消息额度的重置时机、订阅提示准确性以及桌面端是否继续支持免费层。
- **跨平台渲染差异**：TUI 与 Web/桌面端在工具结果元数据（#57180）、权限提示（#65820）等方面的表现不一致，增加了调试和排障成本。
- **移动端 TUI 脆弱性**：Android 上的 `setSelectionColors` 缺失（#67204）提示移

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-11-30)

## 1. 今日速览

Hermes Agent 于 2026-11-29 连续发布两个 canary 版本（v0.23.5+canary），主打 macOS Apple Silicon 桌面端构建。社区当天集中爆发了大量与 **Kanban 引擎稳定性**、**会话/内存隔离**、**桌面端字符编码** 相关的 P1/P2 级缺陷，同时出现多个针对插件目录、工作流编排和离线运行的功能需求，反映出用户正从单体使用转向多 Profile、多卡片的生产级编排场景。

## 2. 版本发布

| 版本 | 发布时间 | 平台/架构 | 下载 |
|------|---------|----------|------|
| canary.20261129T161541Z-v0.23.5 | 2026-11-29 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousre...) |
| canary.20261129T064533Z-v0.23.5 | 2026-11-29 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousre...) |

**更新要点：** 两个 canary 版本同属 v0.23.5 系列，均为 Hermes Agent 桌面端构建，面向 macOS M 系列芯片提供 DMG 安装包。具体变更日志未在发布说明中详细列出，建议追踪后续稳定版 Release Notes。

[查看完整 Release 页面](https://github.com/NousResearch/hermes-agent/releases)

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级 | 核心内容 | 为何值得关注 | 链接 |
|---|------|--------|----------|-------------|------|
| #147839 | session persistence: 20s worker_receipt_timeout 毒化存储并摧毁整个 turn | P1 | 单次 20s 接收超时导致 store 被毒化，用户端显示 "No reply"，单装机出现 11 次集群故障 | **P1 级严重缺陷**，直接导致 turn 中断且无回复，15 条评论显示社区高度关注，属于会话持久化核心路径问题 | [查看](https://github.com/NousResearch/hermes-agent/issues/147839) |
| #104462 | Token accounting: 所有 compaction/overflow 决策应使用 provider 真实用量，而非 bytes/4 估算 | P2 | 要求上下文压缩与溢出决策基于 provider 真实 token 计数，本地启发式仅作为"是否询问"提示 | 涉及上下文管理与计费准确性，影响长对话稳定性，7 条评论讨论较为深入 | [查看](https://github.com/NousResearch/hermes-agent/issues/104462) |
| #146837 | Kanban: 单卡累积 5-6 个 notify+wake 订阅，单终端事件唤醒 5 个会话 | P2 | 一个 kanban 卡片可被多个会话订阅，一次 terminal event 触发 N 个无关会话的 agent turn | 典型的订阅泄漏/风暴问题，在多会话并发场景下会放大资源消耗，4 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/146837) |
| #146217 | Tool-loop guard 计数器在 context compaction 后存活，导致合法技能/文件重载被误判为无进展 | P2 | `ToolCallGuardrailController` 的 `_no_progress` 记录跨 turn 保留，compaction 清除工具结果后，合法重复调用被当作卡死 | 影响工具循环与上下文压缩的交互，4 条评论，涉及 agent 核心逻辑 | [查看](https://github.com/NousResearch/hermes-agent/issues/146217) |
| #156416 | Cron worker 在 SQLite walFindFrame 中 SIGBUS，伴随 receipt-recovery 风暴，网关重启后仍存活 | P2 | Linux Mint 环境下 Cron 外部 worker 崩溃，UnscopedSecretError (MATRIX_HOME_ROOM) 导致恢复风暴 | 涉及 SQLite WAL 并发与定时任务可靠性，对自托管/多 Profile 部署影响大 | [查看](https://github.com/NousResearch/hermes-agent/issues/156416) |
| #161541 | Kanban runs 表丢失 terminal rows，完成的 gate 工作被"reclaim"，编排卡片记录零 runs | P2 | Kanban 引擎审计表数据完整性缺陷，已完成工作无 terminal run，编排驱动的 dev/review/QA 管道无法审计 | 新建 Issue（11-29），直接影响 CI/CD 编排场景的可审计性，2 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/161541) |
| #150281 | Desktop 大粘贴标题预览拆分 emoji 时产生孤立 UTF-16 surrogate，导致 JsonRpcGatewayError | P2 | macOS 桌面端粘贴 ~4.8KB 附件时，emoji 被切半产生非法字符，prompt 丢失且 session 无法写入 | 桌面端字符编码边界问题，用户输入直接丢失，2 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/150281) |
| #161553 | 启用 multiplex_profiles 时，默认 Profile 的 memory hooks 被拒绝 (memory_caller_profile_unresolved) | P2 | 多 Profile 网关下，default Profile 的 `on_memory_write`/`sync_turn`/`on_session_end` 被拒，provider 工具正常 | 暴露多 Profile 模式下内存提供商的隔离缺陷，新建 Issue，1 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/161553) |
| #158789 | Kanban: 缺少 per-task 运行频率断路器，无法将卡片保留在 triage 状态 | P2 | 现有 loop guard 仅针对特定 re-queue 路径，缺乏对高频重试卡片的限流与 triage 保持机制 | 指向 Kanban 引擎的可观测性与流控缺失，1 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/158789) |
| #161625 | Hermes Agent 能否在不创建云账户的情况下离线运行？ | P3 | 用户询问是否可脱离云 B/S 个人使用，安装页似乎强制要求云账户 | 代表社区对**本地优先/离线模式**的强烈需求，新建 Issue，0 条评论但象征意义明显 | [查看](https://github.com/NousResearch/hermes-agent/issues/161625) |

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #161629 | fix: deduplicate Core session_rules, SQLite helpers, hosted-room validators, and TUI HSL conversion | Refactor | 删除 18 个文件中约 987 净 LOC 的重复实现（`session_rules.*`、`sqlite_support`、`ui-tui/src/lib/color.ts`），统一核心与 TUI 实现，防止未来分歧 | [查看](https://github.com/NousResearch/hermes-agent/pull/161629) |
| #161628 | fix: repair drifted guards in TUI prompts/scrollbar, relay serialization, and backup integrity | Bug | 修复 Core 与 TUI 之间四处漂移的守护逻辑（TUI vault prompt 新鲜度守护、relay 序列化、备份完整性等），每处均配有在 main 上失败、修复后通过的不变量测试 | [查看](https://github.com/NousResearch/hermes-agent/pull/161628) |
| #161630 | fix(kanban): a card with its own notify route stops copying its parents' routes | Bug | 修复 `create_task`/`link_tasks` 时子卡片继承所有父卡片 notify 订阅的问题，避免订阅路由漏斗导致无关会话被唤醒（关联 #146837） | [查看](https://github.com/NousResearch/hermes-agent/pull/161630) |
| #161619 | Shortened text in Desktop and TUI no longer cuts emoji in half | Bug | 修复桌面端与 TUI 文本截断时切断 emoji/旗帜的问题（状态栏路径、工具摘要、通知标题、粘贴文件标题），关联 #150281，修复 #150481 | [查看](https://github.com/NousResearch/hermes-agent/pull/161619) |
| #161603 | fix(desktop): file the widget client marker before each turn | Bug | 桌面端在每个 turn 前写入 widget 客户端标记，解决同一会话在 iPhone 与 Desktop 切换时 widget 指令错配问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/161603) |
| #161627 | fix(desktop): clip transcript only behind sticky prompts | Bug | 修复粘性提示截断逻辑，避免任何 `aui_user-message-root` 行因 rect 位置错误而抢占 transcript clip | [查看](https://github.com/NousResearch/hermes-agent/pull/161627) |
| #158497 | fix(oneshot,gateway,agent): query-file/stdin oneshot, SIGTERM/disconnect cancellation, and execute_code iteration budget | Bug | 一次性运行新增 `-Q/--query-file`/`--prompt-file` 和 stdin 支持；增加 SIGTERM/断连取消；对 `execute_code` 迭代预算进行强制执行 | [查看](https://github.com/NousResearch/hermes-agent/pull/158497) |
| #150540 | fix(cli): keep version probes local | Bug | 使全局 `hermes --version` 探测仅在本地进行，防止 Desktop 安装发现进入被动发布检查，保留交互式 `/version` 表面，并添加回归测试 | [查看](https://github.com/NousResearch/hermes-agent/pull/150540) |
| #161313 | feat(workflows): visual editor for Desktop, Webapp, and Dashboard | Feature | 为 Hermes Desktop、Webapp 和独立 Dashboard 添加可选可视化工作流编辑器；支持签名 webhook、定时任务或手动运行启动保存图；Python/JS 步骤归一化输入，If/Switch 路由 | [查看](https://github.com/NousResearch/hermes-agent/pull/161313) |
| #152237 | Add AgentStatus hosted public MCPs | Feature | 增加 159

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-11-30)

## 今日速览

OpenClaw 今日发布稳定版 **v2026.11.12**（122 commits、89 PR、38 贡献者）及测试版 **v2026.12.1-beta.2**，重点修复了邮件触发器身份校验与超大工具结果截断问题。社区活跃度持续高位，过去24小时新增7个Issue与50个PR，核心关注点集中在会话冷存储检索、跨代理通知、CLI/网关稳定性及文档完善。

---

## 版本发布

### OpenClaw v2026.11.12（稳定版）
- **规模**：122 commits · 89 pull requests · 38 contributors
- **发布说明**：[Release notes](https://docs.openclaw.ai/releases/2026.11.12)
- 本版本与变更日志内容同步，涵盖多项功能改进与 Bug 修复。

### OpenClaw v2026.12.1-beta.2（测试版）
**主要亮点：**
- **邮件触发器安全加固**：现要求经过身份验证的发件邮箱必须与允许列表地址匹配（#206758，@daniel-lxs 贡献）。
- **超大工具结果恢复**：修复聊天记录中被截断的工具结果丢失问题，现可恢复结果末尾细节（#206880、#201795）。

### OpenClaw v2026.11.11（稳定版）
- **规模**：134 commits · 100 pull requests · 40 contributors
- 详见：[Release notes](https://docs.openclaw.ai/releases/2026.11.11)

---

## 社区热点 Issues（精选 10 条）

以下按社区影响度与紧急程度排序，包含过去24小时更新的全部7个Issue及3条高关注度历史Issue：

| # | 标题 | 状态/优先级 | 核心摘要 | 链接 |
|---|------|------------|---------|------|
| #204970 | sessions search 无法检索冷存储转录，且排除逻辑被三重强制执行 | OPEN · P2 · 🦞 diamond lobster | 启用 `session.maintenance.coldStorage` 后，超过7天的转录将完全从文本搜索中消失，影响会话状态检索。 | [查看](https://github.com/openclaw/openclaw/issues/204970) |
| #208635 | 浏览器面板隐藏 CLI 打开的标签页，`browser_show` 报成功却无呈现反馈 | OPEN · P2 · 🦞 diamond lobster | CLI 代理通过 `screen(action="browser_show")` 打开的托管浏览器页面未与面板关联，用户无法看到页面或收到有效反馈。 | [查看](https://github.com/openclaw/openclaw/issues/208635) |
| #162547 | Telegram DM 在长时间运行期间不显示输入指示器 | CLOSED · P2 · 🦞 diamond lobster | 消息排队在活跃运行后时，整个等待期间无输入指示器，与文档承诺不符。 | [查看](https://github.com/openclaw/openclaw/issues/162547) |
| #208650 | Cron 隔离运行未应用 `agentRuntime.id=claude-cli`，回退至 API-key 认证 | OPEN · clawsweeper:intake:bug | 导致订阅认证模式下的定时任务因 API Key 无余额而计费失败。 | [查看](https://github.com/openclaw/openclaw/issues/208650) |
| #208640 | 跨代理请求的可选频道通知（Feature） | OPEN · P3 · 🌊 off-meta tidepool | 希望在代理间 `sessions_send` 被接受、完成或失败时，向频道发送可选通知，改善多代理协作可见性。 | [查看](https://github.com/openclaw/openclaw/issues/208640) |
| #208641 | 文档缺失：如何从源码构建可安装的 OpenClaw 本地 tarball | OPEN · P3 · clawsweeper:fix-shape-clear | CLI 和 Bun 文档仅说明如何从 `.tgz` 更新，未说明如何从源码检出制作安装包。 | [查看](https://github.com/openclaw/openclaw/issues/208641) |
| #208639 | 暴露技能可见性生成令牌，以便发现捕获可围栏与新鲜度检查 | OPEN · P3 · 🌊 off-meta tidepool | 外部审计工具需要在扫描多个根目录期间获得原子性保证，防止插件启用/禁用导致结果不一致。 | [查看](https://github.com/openclaw/openclaw/issues/208639) |
| #208652 | 修复：说明视频描述为何跳过文件 | OPEN · docs/cli · P2 | `openclaw infer video describe` 的错误提示未区分“文件缺失”与“超过大小限制”，导致用户无法定位问题。 | [查看](https://github.com/openclaw/openclaw/pull/208652) |
| #208540 | 修复：Windows 网关在更新剩余时间过少时保持运行 | OPEN · docs/cli · P2 | 原位更新可能耗尽超时后停止健康网关，中断 Doctor 流程，用户无网关可用。 | [查看](https://github.com/openclaw/openclaw/pull/208540) |
| #207601 | 修复(openclaw-id)：当一人发起多个登录时，保留其他人的待处理登录 | OPEN · gateway · P2 · auth-provider | 共享多网关下，16个设备登录/64个ID令牌池满后会无差别丢弃最旧条目，影响他人登录流程。 | [查看](https://github.com/openclaw/openclaw/pull/207601) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/优先级 | 功能或修复内容 | 链接 |
|---|------|------------|-------------|------|
| #208652 | fix: explain why video description skipped a file | docs, cli, P2 | 区分视频描述因“文件缺失”还是“超出大小限制”而跳过，给出明确错误提示。 | [查看](https://github.com/openclaw/openclaw/pull/208652) |
| #208540 | fix: keep the Windows Gateway running when an update has too little time left | docs, cli, P2 | 防止 Windows 原位更新因超时误停健康网关，保障 Doctor 流程连续性。 | [查看](https://github.com/openclaw/openclaw/pull/208540) |
| #207601 | fix(openclaw-id): keep other people's pending sign-ins when one person starts many | gateway, P2, auth-provider | 修复共享网关下登录令牌池满时无差别丢弃他人待处理登录的问题。 | [查看](https://github.com/openclaw/openclaw/pull/207601) |
| #208645 | fix(ui): keep the previous chat collapsed while a new chat loads | app: web-ui, P3 | 修复侧边栏缓存导致切换聊天时出现错误的首屏展开/高亮。 | [查看](https://github.com/openclaw/openclaw/pull/208645) |
| #206265 | fix(agent-core): opt-in completed-effect budget for side-effecting tools | web-ui/gateway/agents, P2, 兼容性风险 | 为副作用工具引入可选的已完成效果预算，解决定时任务代理重复发送 Telegram 卡片的问题。 | [查看](https://github.com/openclaw/openclaw/pull/206265) |
| #208647 | fix: keep Linux Quick Chat drafts from going to a different agent | docs, P2, message-loss | 修复 Linux 快速聊天草稿因代理更替而被发送给错误代理的问题。 | [查看](https://github.com/openclaw/openclaw/pull/208647) |
| #208651 | fix: make the MCP sign-in recovery-link test deterministic | app: web-ui, P3 | 修复受阻 MCP 登录弹出窗口的恢复链接测试在冷启动下的非确定性失败。 | [查看](https://github.com/openclaw/openclaw/pull/208651) |
| #208653 | fix: let /default switch a session back to the default model | docs, P2 | 新增 `/default` 内置简写命令，一键清除会话模型固定，回归默认模型。 | [查看](https://github.com/openclaw/openclaw/pull/208653) |
| #208352 | feat: add Atlara model provider | docs/app: web-ui/scripts, P2, 认证提供商 | 原生支持 Atlara 开源模型（GLM 5.3、DeepSeek V4.1 Flash、Kimi K3.1 Pro、Qwen3.5、Nemotron 3 Ultra 等），无需手动配置 OpenAI 兼容端点。 | [查看](https://github.com/openclaw/openclaw/pull/208352) |
| #208649 | fix: let workspace projection tests use the macOS temporary directory | gateway, P2 | 修复 macOS 工作空间投影测试因临时目录解析路径差异导致的沙盒工作空间失败。 | [查看](https://github.com/openclaw/openclaw/pull/208649) |

---

## 功能需求趋势

从本期 Issues 与 PR 中可观察到以下社区关注方向：

1. **多代理协作可见性**：跨代理请求的频道通知（#208640）、技能可见性围栏令牌（#208639），表明用户正在构建更复杂的多代理编排场景，对协作状态透明度需求上升。
2. **会话状态与冷存储检索**：冷转录搜索缺失（#204970）与会话超时路由（#208644）反映出社区对长周期会话管理、归档数据可访问性的关注。
3. **跨平台客户端稳定性**：Windows 网关更新（#208540）、Linux Quick Chat 草稿路由（#208647）、macOS 测试目录（#208649）显示桌面端跨平台一致性仍是持续投入领域。
4. **模型提供商生态扩展**：Atlara 模型提供商接入（#208352）延续了 OpenClaw 对开源模型与第三方端点原生支持的趋势，降低用户手动配置成本。
5. **认证与身份管理**：openclaw-id 登录池隔离（#207601）、MCP 登录

:::
