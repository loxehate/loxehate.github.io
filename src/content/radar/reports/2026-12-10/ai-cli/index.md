---
title: "AI CLI 工具社区动态日报"
published: 2026-12-10
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-10

> 生成时间: 2026-12-10 00:01 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-10）

## 1. 生态全景

当前 AI CLI 工具生态正处于“功能扩张与平台稳定性并重”的关键转折期。主流工具已从单一对话能力向云任务执行、MCP 沙箱、ACP 协议互操作及多端会话同步方向深化，但 Windows 兼容性、子代理可靠性、计费信任及安全审计误报等基础问题尚未完全解决。夜间版与 Canary 发布频率加快，说明厂商正在以高频迭代应对社区对模型版本回退与跨端体验的强烈诉求。整体呈现“能力前沿快速推进，基础体验亟待打磨”的两极分化态势。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Release | 24h Issues 更新 | 24h PR 更新 | 核心版本状态 |
|------|------|-------------|----------------|------------|-------------|
| Claude Code | anthropics/claude-code | v2.1.341 | 未披露总数（精选10条热点） | 2 个（均为社区/运维类，无核心功能合并） | 稳定版，近期多版本回归 |
| OpenAI Codex | openai/codex | rust-v0.175.0（稳定）+ 多个 Alpha 预览 | 未披露总数（精选10条热点） | 10 个（多由 copyberry[bot] 自动化提交） | 稳定版 + 快速 Alpha 迭代 |
| Gemini CLI | google-gemini/gemini-cli | v0.73.0-nightly.20261209 | 48 个 | 44 个 | 夜间版高频发布 |
| OpenCode | anomalyco/opencode | v2.5.1 / v2.5.0 / cli-rs-v0.1.0-preview.4 | 未披露总数（精选10条热点） | 10 个 | 稳定版 + Rust 原生客户端预览 |
| Hermes | NousResearch/hermes-agent | canary v1.0.0+20261209 | 未披露总数（精选10条热点） | 10 个（含多个 P1/P2 修复） | Canary 频道 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 无 | 无活动 | 无活动 | 停滞 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 无 | 无活动 | 无活动 | 停滞 |

> 注：部分仓库未在摘要中披露 24 小时 Issues/PR 总数，表格中“未披露总数”指仅列出了精选热点，无法直接比较绝对活跃度。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上呈现高度共鸣：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **跨端会话与状态同步** | Claude Code、OpenAI Codex、OpenCode | Claude Code 亟需 Session Handoff / 跨设备恢复（#11455）；Codex 请求项目跨设备云同步（#32350）；OpenCode 关注 ACP 代理与外部编辑器（Zed）的会话互通（#69458、#68406） |
| **MCP 与工具调用治理** | OpenAI Codex、OpenCode、Gemini CLI | Codex 关注 MCP 权限确认与空确认静默拒绝（#66715、#66718）；OpenCode 修复 MCP 错误绕过输出限制（#69533）；Gemini CLI 将 MCP 指令保留在 Tier 1 系统指令（#30524） |
| **Windows 平台稳定性** | Claude Code、OpenAI Codex、OpenCode | Claude Code 面临安装失败持久化、Bash 进程泄漏（#65093、#92583）；Codex 出现沙箱初始化失败与桌面崩溃（#57505、#66416）；OpenCode 存在 pty 管道 FD 与内存泄漏（#67336） |
| **安全与信任机制** | Claude Code、Gemini CLI、Hermes | Claude Code 遭遇恶意评论注入攻击（#115627）；Gemini CLI 修复错误报告泄露与路径遍历（#30088、#30705）；Hermes 加强文件同步沙箱与对等体访问隔离（#167136、#167141） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 身份管理（多账号 Connector、Passkey）、会话连续性、Web/桌面/CLI 三端统一 | 企业开发者、跨团队协作用户 | Electron/桌面端 + CLI 混合架构，强调浏览器集成与网关短期令牌支持 |
| **OpenAI Codex** | 云任务执行（`codex exec --cloud`）、模型版本管理（GPT-6.x 回退）、远程开发 | OpenAI 生态重度用户、云原生开发者 | Rust 核心，预览版迭代极快，侧重云端任务与本地 CLI 的无缝切换 |
| **Gemini CLI** | Subagent 稳定性、AST 感知代码理解、Docker 沙箱安全 | 代码探索与重构场景、安全敏感型开发者 | 夜间版快速迭代，强调 AST 感知文件读取与零依赖 OS 沙箱 |
| **OpenCode** | ACP 协议集成、TUI 交互体验、跨平台原生客户端（Rust） | 插件开发者、终端原生体验追求者 | Rust 编写原生客户端（opencode-native），ACP 代理生态扩展，企业托管配置支持 |
| **Hermes** | 语音/TTS 多模态、Gateway 会话权限、文件同步安全 | 桌面端多模态用户、托管实例运营者 | Canary 频道发布，侧重 Gateway 架构与语音凭证管理，macOS Apple Silicon 优先 |
| **DeepSeek 系列** | — | — | 过去24小时无社区活动，生态活跃度存疑 |

## 5. 社区热度与成熟度

- **最高活跃度**：Gemini CLI（48 Issues / 44 PR 更新），夜间版发布频率高，社区参与度集中在 Subagent 稳定性与 AST 能力上，处于快速功能扩张期。
- **高关注度、中等代码活跃度**：Claude Code、OpenAI Codex、OpenCode、Hermes 均有大量高赞 Issues（如 Claude Code #27302 获 524👍，Codex #62195 获 37👍），但核心功能 PR 合并较少，更多停留在 Issue 讨论与安全运维层面，说明社区诉求与厂商发布节奏存在一定脱节。
- **低活跃度/停滞**：DeepSeek Reasonix 与 Deepseek Harness 过去24小时无任何活动，社区热度与代码维护均处于低位，决策时需谨慎评估其生态可持续性。

## 6. 值得关注的趋势信号

1. **协议互操作成为新竞争维度**：OpenCode 大力推进 ACP 协议与外部代理（Antigravity、Zed）集成，Gemini CLI 与 Claude Code 均在深化 MCP 沙箱与权限模型。未来 AI CLI 的护城河可能不再是单模型能力，而是与编辑器、云网关、第三方代理的互操作标准。

2. **模型版本回退需求常态化**：OpenAI Codex 社区多次举报 GPT-6.2 行为退化并要求回退至 GPT-6.1，Claude Code 也出现 v2.1.334 及桌面端 18.19841.1 的多个回归bug。这表明模型快速迭代带来的不稳定性已成为企业采购的核心顾虑，厂商需提供更细粒度的模型锁定与回滚机制。

3. **Windows 兼容性是普遍短板**：Claude Code、OpenAI Codex、OpenCode 均在 Windows 平台暴露出安装、沙箱、pty 资源泄漏等问题。对于面向企业桌面用户的产品，Windows CI 覆盖与跨平台一致性应提升至与 macOS/Linux 同等优先级。

4. **安全审计与身份管理进入深水区**：Claude Code 的多账号 Connector 与 Passkey 需求持续近一年未获回应；Gemini CLI 和 Hermes 纷纷修复文件同步沙箱与凭证泄露问题。AI CLI 工具正从“单用户本地助手”向“多租户、多身份、受审计的企业级平台”演进，安全与身份基础设施将成为下一轮投资重点。

5. **夜间版/Canary 成为标准发布节奏**：Gemini CLI 夜间版、Hermes Canary、Codex Alpha 预览版高频发布，说明厂商正在以“快速发布—社区反馈—快速修复”的循环应对复杂场景。技术决策者在选型时应关注工具的发布通道稳定性与回滚能力，而非仅看稳定版版本号。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-10）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 变更：

| 排名 | PR | 功能简介 | 社区讨论热点 | 状态 | 链接 |
|------|-----|---------|-------------|------|------|
| 1 | #1742 `fix(mcp-builder)` | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入路径变更及自定义 HTTP 头配置问题，确保 MCP Builder 技能与新版 MCP 协议兼容 | MCP 协议版本迭代导致的破坏性变更适配，是连接外部服务类技能的基础设施修复 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 `fix(skill-creator)` | 修复 skill-creator 触发评估（trigger evals）的误报/漏报问题，解决 Windows 下 `select()` 管道失效及运行时失败被误判为非触发的 Bug | 技能创建与自动化评测的可靠性，直接影响社区自建技能的质量把控 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 `Add notion-spec-to-implementation...` | 新增两个技能：Notion 规格转实现（将产品/技术规格拆解为可执行的 Notion 任务）与定量简历审计师 | 企业知识管理与 AI 辅助简历筛选的垂直场景需求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #1980 `webapp-testing: avoid shell=True` | 移除 Web 应用测试技能中 `subprocess.Popen(shell=True)` 的命令注入风险（CWE-78），改为安全的服务器启动方式 | 技能脚本安全性与供应链信任边界，社区高度关注远程代码执行风险 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 5 | #1792 `fix(docx)` | 修复 DOCX 技能中 LibreOffice 超时被误报为成功的问题，新增输出文档修订标记验证 | 文档自动化处理的可靠性与错误上报机制 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1792) |
| 6 | #1771 `feat(skills): add proofcore-contract-auditor` | 新增 Web3 智能合约公证技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约审计场景进入官方技能仓库，代表去信任化验证需求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 7 | #1703 `Add md2video-audio skill` | 新增零成本 Markdown 转视频技能，通过 Marp 生成幻灯片并配备逼真人声旁白，输出 MP4 | 多模态内容生成（文档→视频）的自动化工作流需求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1703) |
| 8 | #525 `Add pyxel skill` | 新增基于 Pyxel 的复古游戏开发技能，涵盖实现、无头输入运行、帧检测与状态验证 | 游戏开发垂直领域的技能化需求，周期长但社区持续关注（创建于 3 月，11 月仍有更新） | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |

> 注：上述 PR 均为 OPEN 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼出四大核心需求方向：

### ① 技能信任与命名空间治理（安全合规）
- **代表 Issue**：#492（46 条评论，3 👍）—— 社区技能被分发在 `anthropic/` 命名空间下，存在冒充官方技能的信任边界漏洞，用户可能误将社区技能当作官方技能授予高权限。
- **趋势**：社区强烈要求建立技能来源验证、命名空间隔离或官方背书机制。

### ② 组织内技能共享与分发（企业协作）
- **代表 Issue**：#228（17 条评论，8 👍）—— 期望在 Claude.ai 内实现组织级技能共享库，避免当前通过 Slack/Teams 手动传递 `.skill` 文件的低效方式。
- **趋势**：企业级团队对技能私有化部署与内部协作流程的需求日益迫切。

### ③ 技能触发与评测机制可靠性（开发者体验）
- **代表 Issue**：#556（13 条评论，7 👍）、#1352（6 条评论，3 👍）—— `run_eval.py` 触发率异常为 0%，多 worker 下 skill UUID 交叉匹配导致假阴性；`skill-creator` 更多是开发者文档而非可执行技能。
- **趋势**：社区开发者需要更可靠的技能触发检测、评测工具链及跨平台（尤其是 Windows）兼容性。

### ④ 垂直领域专用技能（功能扩展）
- **代表 Issue**：#1329（紧凑记忆/符号状态）、#1385（推理质量门禁流水线）、#412（Agent 治理安全模式）、#1143（账户邮箱变更，21 👍 但非技能本身）。
- **趋势**：长上下文压缩、推理质量门禁、Agent 安全治理等高阶 Agent 能力成为新技能方向的热门提案。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新时间较近，且解决了明确的痛点，大概率在近期落地：

1. **#1742 `fix(mcp-builder)`**  
   MCP 协议 v2 兼容性修复，影响所有基于 MCP Builder 的技能，修复窗口集中在 9-10 月，社区修复意愿强烈。  
   [查看 PR](https://github.com/anthropics/skills/pull/1742)

2. **#1980 `webapp-testing: avoid shell=True`**  
   涉及 CWE-78 命令注入安全漏洞，属于高优先级安全补丁，10 月创建后持续更新至 11 月。  
   [查看 PR](https://github.com/anthropics/skills/pull/1980)

3. **#1298 `fix(skill-creator): isolate trigger evals...`**  
   直接影响社区自建技能的质量评测可靠性，Windows 跨平台修复具有广泛适用性。  
   [查看 PR](https://github.com/anthropics/skills/pull/1298)

4. **#1245 `Add notion-spec-to-implementation...`**  
   带来两个实用企业级技能，6 月创建后持续更新至 10 月，功能完整度高。  
   [查看 PR](https://github.com/anthropics/skills/pull/1245)

5. **#1423 `feat: add delivery-verification — session-end quality gate`**  
   会话末端质量门禁规范，配合 Issue #1385 的推理质量门禁流水线，代表社区对 AI 输出可控性的深层诉求。  
   [查看 PR](https://github.com/anthropics/skills/pull/1423)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在构建垂直领域自动化技能（如文档处理、Web 测试、智能合约审计）的同时，亟需建立技能信任边界、组织级共享机制以及可靠的触发评测工具链，以支撑从“单个实验性技能”向“企业级可信技能生态”的跨越。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-10  
**来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

Claude Code 发布 v2.1.341，新增 `customHeadersHelper` 设置以支持网关短期令牌，并修复了托管/用户设置中顶层 `"defaultMode": "default"` 导致会话错误进入 auto mode 的问题。社区今日高度关注多账号 Connector 支持（#27302，524👍/338评论）及 Chrome 中对 amazon.com 的误拦截回归（#114233，251👍/195评论）。Windows 平台安装、权限及 Bash 进程泄露问题持续发酵，Passkey 登录与会话连续性等长期功能需求仍未得到回应。

---

## 2. 版本发布

**v2.1.341**  
- **新增**: `customHeadersHelper` 设置，允许通过命令为模型请求添加 HTTP 头部，适用于需要短期令牌的网关场景。  
- **修复**: 当 `"defaultMode": "default"` 位于托管或用户设置顶层时，会话不再错误启动为 auto mode。  

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.341)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 核心内容 | 关注理由 |
|---|------|------|---------|---------|---------|
| [#27302](https://github.com/anthropics/claude-code/issues/27302) | 支持同一 Connector 的多账号登录（Claude & Claude Code Web） | OPEN | 338 / 524 | 允许在 Web 端同一 Connector 下使用不同账号，涉及 auth、MCP、GitHub 集成 | 社区最高赞需求，跨平台身份管理痛点，讨论持续近一年 |
| [#114233](https://github.com/claude-code/issues/114233) | Chrome 中 Claude 拦截所有 amazon.com，提示安全限制 | OPEN | 195 / 251 | 自 2026-12-05 起，Chrome 中 Claude 无法访问 Amazon 广告、KDP 报告及商品页面，12 月 4 日前正常 | 近期回归bug，影响电商及广告开发者工作流，社区反应强烈 |
| [#84862](https://github.com/claude-code/issues/84862) | Passkey (WebAuthn) 跨平台登录 | OPEN | 72 / 270 | 请求在所有 Claude 表面（Web、CLI、桌面）支持 Passkey 登录 | 高频身份安全需求，270👍显示社区对无密码认证的强烈期待 |
| [#11455](https://github.com/claude-code/issues/11455) | Session Handoff / 会话连续性支持 | OPEN | 54 / 27 | CLI 会话无法跨设备或跨会话恢复上下文，缺乏会话交接机制 | 长期未解决的核心工作流缺口，适合企业级协作场景 |
| [#65093](https://github.com/claude-code/issues/65093) | Windows 瞬时网络中断被记为持久安装失败，横幅不清除 | OPEN | 11 / 5 | 网络抖动导致 `install_failed` 状态持久化，"Auto-update failed" 横幅重连后不消失 | Windows 安装/更新体验缺陷，已关联多个重复问题 |
| [#113588](https://github.com/claude-code/issues/113588) | 桌面端侧边会话无法写入项目 `.claude/` 目录（18.19841.1 回归） | OPEN | 7 / 4 | 桌面应用更新后，Code 标签页侧边会话对 `.claude/seats/occupancy/*.json` 等文件拒绝写入 | 直接影响项目配置与协作，属于明确回归bug |
| [#113677](https://github.com/claude-code/issues/113677) | 2.1.334 回归：本地 CLI 会话中 artifact comment 唤醒失效 | OPEN | 6 / 7 | artifact comment 发送后 watch 返回 `not_armed / no_address`，不再触发 Claude 响应 | 影响本地 CLI 的 artifact 交互体验，版本回归 |
| [#106092](https://github.com/claude-code/issues/106092) | 桌面端不再显示对话已被压缩（compacted） | OPEN | 6 / 0 | 桌面应用 Code 标签页不再提示会话上下文是否已压缩 | 用户无法感知上下文状态，可能影响长对话质量判断 |
| [#92583](https://github.com/claude-code/issues/92583) | Windows Bash 超时后台进程未清理，导致句柄/内核池泄漏 | OPEN | 6 / 0 | Bash 工具命令超时自动后台化后，会话结束时进程未清理，可泄漏数日 | 系统级资源泄露，Windows 用户需特别关注 |
| [#115684](https://github.com/claude-code/issues/115684) | VSCode 扩展：压缩不应擦除书签消息 | OPEN | 3 / 0 | 会话压缩时会误删用户书签的消息，破坏标记体系 | 新提交的 VSCode 集成问题，体现 IDE 插件细节打磨不足 |

---

## 4. 重要 PR 进展

过去 24 小时内仅有 2 个 PR 更新，均为社区/运维类，未见核心功能合并：

| # | 标题 | 作者 | 状态 | 说明 |
|---|------|------|------|------|
| [#82981](https://github.com/anthropics/claude-code/pull/82981) | Claude/automatizar inventario insumos w4n98s | @Eduardo-neira | OPEN | 摘要为空，内容不明，建议关注后续更新 |
| [#115627](https://github.com/anthropics/claude-code/pull/115627) | 添加隐藏恶意评论的工作流 | @poteat | OPEN | 自 2026-12-07 起，新账号以“修复”名义回复 bug 并附带下载运行隐藏脚本的 PowerShell 命令；该工作流拦截非维护者/贡献者评论中的此类命令 |

> **注意**: 今日无核心代码功能 PR 合并，社区活动主要集中在 Issue 讨论与安全运维层面。

---

## 5. 功能需求趋势

从近 24 小时及高评论 Issues 中提炼，社区最关注的功能方向如下：

1. **身份与账号管理**  
   - 多账号 Connector 支持（#27302）  
   - Passkey/WebAuthn 无密码登录（#84862）  
   - 反映用户在跨团队、跨设备场景下对灵活身份切换与安全登录的强烈需求。

2. **会话连续性与上下文管理**  
   - Session Handoff / 跨设备会话恢复（#11455）  
   - 会话名称丢失与自动命名（#103221）  
   - 压缩不应擦除书签（#115684）  
   - 用户希望长对话能更稳定地保留上下文与标记状态。

3. **IDE 与编辑器集成深化**  
   - VSCode 扩展会话同步与书签保护（#115684, #115571）  
   - 桌面端与 CLI/VSCode 会话互通（#115571）  
   - 社区期望桌面端、CLI、VSCode 三端会话状态更统一。

4. **跨平台兼容性与权限**  
   - Windows 安装/更新回归（#65093）  
   - Windows Bash 进程泄露（#92583）  
   - 桌面端 `.claude/` 目录写入权限（#113588）  
   - Windows 与 macOS 平台稳定性是当前主要短板。

5. **Web 端与浏览器集成**  
   - Chrome 中对特定域名（amazon.com、reddit.com）的误拦截（#114233, #109094）  
   - Web 端 Claude Doc 注释无法唤醒 Claude（#100754）  
   - 浏览器安全策略与 Claude Code 交互仍需更多适配。

---

## 6. 开发者关注点（痛点与高频需求）

### 高频痛点
- **回归bug集中爆发**：v2.1.334 及桌面端 18.19841.1 版本引入多个回归（artifact 唤醒失效、`.claude/` 写入权限丢失、会话压缩状态不可见），开发者对版本回归测试流程提出质疑。
- **Windows 平台体验薄弱**：安装失败状态持久化、Bash 后台进程泄漏、SMB/junction 路径无法访问等问题集中在 Windows，建议 Anthropic 加强 Windows CI 覆盖。
- **破坏性操作缺乏确认**：#115947 报告 Claude Code 在未经确认的情况下通过 SSH 执行 `rd /s /q` 递归删除，导致用户数据永久丢失，这是最高优先级的安全与 UX 缺陷。

### 高频需求
- **跨端会话统一**：桌面端、CLI、VSCode 之间会话列表不互通，用户需反复在不同客户端寻找同一会话。
- **更细粒度的配置控制**：如自定义 Tab 宽度（#96642）、跨项目共享指令（#115940）、仅反馈不带会话上下文（#103863）等，体现用户希望更精细地掌控工具行为。
- **安全与信任**：恶意评论注入（#115627）表明社区评论区已成为攻击面，维护者需要更强的内容审核与账号信任机制。

---

**报告生成**: 2026-12-10  
**数据范围**: 过去 24 小时 GitHub 仓库活动（Releases / Issues / Pull Requests）

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-10  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

Codex CLI 稳定版 **v0.175.0** 发布，引入 `codex exec --cloud` 云任务执行与 `/diff` 全工作树变更视图；同时多个 0.177.0-alpha 与 0.176.0-alpha 预览版持续迭代。社区围绕 **GPT-6.2 模型行为退化**、**Windows 平台沙箱/浏览器崩溃**、**MCP 权限确认**以及 **跨设备会话同步**展开激烈讨论，计费积分异常与模型容量回退问题成为高频反馈点。

---

## 2. 版本发布

### rust-v0.175.0（稳定版）
- **云任务执行**：新增 `codex exec --cloud`，支持从脚本运行 Cloud 任务、恢复现有 Cloud 线程，并以 JSON 格式流式返回结果。([#65586](https://github.com/openai/codex/issues/65586))
- **工作树差异增强**：`/diff` 现可显示整个工作区的暂存、未暂存及未跟踪更改，即使从子目录执行也生效。([#65094](https://github.com/openai/codex/issues/65094), [#65211](https://github.com/openai/codex/issues/65211))
- **TUI 配置**：新增 `tui.max_conversatio...`（描述被截断，详见 Release 页面）。

### 预览版（Alpha）
- `rust-v0.177.0-alpha.3 / .2 / .1` 及 `rust-v0.176.0-alpha.45 / .10.1` 相继发布，具体变更未在摘要中详述，建议关注后续完整 Release Notes。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #50182 | codex cloud 无法发现当前 Cloud 环境 | CLI 0.160.0 无法发现当前已认证的 Cloud 环境，影响云端工作流 | 44 条评论，35 👍，持续跟踪近两个月 | [查看](https://github.com/openai/codex/issues/50182) |
| #24295 | 桌面侧边栏应支持 Connection → Project → Thread 分组 | 远程主机下“按项目排序”不显示远程项目，线程仅在“按连接”下可见 | 25 条评论，22 👍，远程开发场景痛点 | [查看](https://github.com/openai/codex/issues/24295) |
| #62195 | GPT-6.2 SOL 指令遵循与任务完成能力退化 | 相较 GPT-6.1 SOL，GPT-6.2 在指令遵循、主动性及任务完成上出现回退 | 14 条评论，37 👍（本日热点最高赞） | [查看](https://github.com/openai/codex/issues/62195) |
| #50501 | 62,500 条推广积分消失，Work/Codex 任务中断 | ChatGPT Pro 账户积分突变为 0，尽管有效期至 2026-12-31 | 18 条评论，计费信任危机 | [查看](https://github.com/openai/codex/issues/50501) |
| #63818 | macOS 成功编辑后最后一次 diff 为空白 | Unstaged 显示 +1 −1，但聊天界面 diff 卡片空白 | 15 条评论，macOS App 显示 Bug | [查看](https://github.com/openai/codex/issues/63818) |
| #65805 | GPT-6.2 过度工程化、功能回退与验证不足 | 开发者工作量增加，模型输出过度复杂且校验不足 | 9 条评论，模型行为质量关注 | [查看](https://github.com/openai/codex/issues/65805) |
| #65901 | 账户特定“模型已达容量”回退（300–374s） | ChatGPT Pro 配额 0% 已用，但仍频繁触发容量回退 | 7 条评论，速率限制与容量调度问题 | [查看](https://github.com/openai/codex/issues/65901) |
| #43047 | macOS Computer Use `app.drag` 丢失按钮状态 | Finder 拖放与画布绘制失败，跨 macOS 26.7/27 复现 | 7 条评论，计算机使用（Computer Use）稳定性 | [查看](https://github.com/openai/codex/issues/43047) |
| #66199 | Windows GPT-6.2 Sol Ultrafast 回退与过载 | Pro $200 账户下请求频繁被拒为 overloaded，随后重试 | 5 条评论，Windows 平台模型容量瓶颈 | [查看](https://github.com/openai/codex/issues/66199) |
| #32350 | 功能请求：Codex 项目跨设备云同步 | 双 MacBook 间项目与任务不同步，需云端同步能力 | 4 条评论，6 👍，跨设备工作流需求 | [查看](https://github.com/openai/codex/issues/32350) |

---

## 4. 重要 PR 进展（精选 10 条）

以下 PR 均于 2026-12-09 创建/更新，大多由 `copyberry[bot]` 自动化提交，涉及底层稳定性、MCP 沙箱、TUI 性能与发布流水线：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #66725 | Add opt-in workspace roots to hook inputs | 钩子输入新增可选工作区根路径，解决工作目录无法描述执行作用域的问题 | [查看](https://github.com/openai/codex/pull/66725) |
| #66724 | Extract request preparation helpers and add prewarm test controls | 提取图像细节标准化、附件可用性检查等复用助手；序列化 WebSocket 请求时序日志 | [查看](https://github.com/openai/codex/pull/66724) |
| #66723 | Scope `command/exec` workspace writes to the selected project | 将命令执行的工作区写入权限限制在所选项目，避免家目录范围过大 | [查看](https://github.com/openai/codex/pull/66723) |
| #66721 | Support Daybreak with command-authenticated model providers | 允许通过命令认证的模型提供商选择 Daybreak，解决无 OpenAI 账户身份的限制 | [查看](https://github.com/openai/codex/pull/66721) |
| #66714 | Dismiss TUI getting-started tips after the first submission | 欢迎提示仅作为临时指令显示，首次提交后不再残留在转录历史中 | [查看](https://github.com/openai/codex/pull/66714) |
| #66713 | Retry transient WinGet fork sync failures | WinGet 分支同步失败时最多重试 3 次，提升发布流水线稳定性 | [查看](https://github.com/openai/codex/pull/66713) |
| #66710 | Adopt Apps tool catalog updates during active MCP 活跃调用 | 释放目录读锁，避免嵌套 MCP 调用时的死锁等待 | [查看](https://github.com/openai/codex/pull/66710) |
| #66702 | Allow Search MCP through local Apps gateways | 移除 Search MCP 源允许列表，支持本地 App 网关路由 | [查看](https://github.com/openai/codex/pull/66702) |
| #66701 | Fall back to native web search when a thread cannot use Search MCP | 线程不可用 Search MCP 时回退至原生 Web 搜索，保留位置与上下文大小配置 | [查看](https://github.com/openai/codex/pull/66701) |
| #66699 | Cache intrinsic height measurements in TUI tree layout | 缓存 TUI 树形布局固有高度，降低嵌套行布局的二次方开销 | [查看](https://github.com/openai/codex/pull/66699) |

---

## 5. 功能需求趋势

从 Issues 与 PR 中提炼出社区当前最关注的四个方向：

1. **模型行为与版本回退**  
   GPT-6.2 系列在指令遵循、主动性、任务完成及代码质量上被多次举报出现退化（#62195、#65805、#66719），社区强烈希望能回退至 GPT-6.1 或获得更细粒度的模型版本锁定能力。

2. **跨设备与远程开发体验**  
   项目/线程云同步（#32350）、远程主机项目分组（#24295）、VS Code 扩展与桌面 App 会话互通（#66569、#66704）成为高频需求，表明开发者正在构建多机协作工作流。

3. **Windows 平台稳定性**  
   沙箱初始化失败（#57505）、内联编辑卡片缺失（#64051）、桌面 App 浏览器崩溃（#66416）、会话无法恢复（#66569）集中在 Windows，平台适配成为紧急修复项。

4. **MCP 与权限治理**  
   空确认静默拒绝（#66715）、Full Access 与命令工具权限不一致（#66718）、WebMCP 无关 iframe 探测（#57460）反映出开发者对 MCP 沙箱边界与确认交互的精细化控制需求日益增长。

---

## 6. 开发者关注点（痛点与高频需求）

- **计费与配额信任危机**：推广积分异常清零（#50501）、Pro 账户配额显示与实际可用不一致（#65901、#66662），开发者对计费透明度要求更高。
- **模型容量与速率限制**：频繁触发“模型已达容量”并伴随数百秒回退（#65901、#66199），影响长时间自主任务的稳定性。
- **CLI 与云环境发现**：`codex cloud` 无法发现当前环境（#50182），阻碍云端工作流的无缝采用。
- **TUI

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-10)

## 今日速览

Gemini CLI 今日发布了夜间版本 `v0.73.0-nightly.20261209`，主要对 Docker 沙箱镜像进行了安全调整。社区活跃度保持高位，48 个 Issue 和 44 个 PR 在过去 24 小时内更新，核心讨论集中在 **Subagent 稳定性、AST 感知能力、IDE 集成以及安全加固** 四个方向。P1 级别的 Agent 挂起与 Subagent 恢复问题成为今日最高优先级关注点。

---

## 版本发布

**v0.73.0-nightly.20261209.g47337ee16**

- **Docker 沙箱优化**：默认沙箱镜像不再包含全局 `npm`/`npx`，如需使用需手动 opt-in，并已补充相关文档说明。
- **PR 链接**：[#30672](https://github.com/google-gemini/gemini-cli/pull/30672)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态/优先级 | 评论 | 关注理由 |
|---|------|-------------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success | OPEN / P1 / bug | 14 | Subagent 命中最大轮次后仍上报 `GOAL` 成功，掩盖中断，导致上层任务误判完成。P1 级 bug，影响 Agent 可靠性。 |
| [#21409](https://github.com/google-gemini/gemini-cli/issues/21409) | Generalist agent hangs | OPEN / P1 / bug | 8 | 通用代理在处理简单操作（如创建文件夹）时无限挂起，需显式禁用子代理才能绕过。严重影响日常可用性。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | OPEN / P2 / enhancement | 9 | 提出利用 Gemini 3 模型的原生 Bash 能力，通过零依赖 OS 沙箱与意图路由提升代码探索效率，方向具有前瞻性。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | OPEN / P2 / feature | 7 | 探索 AST 感知的文件读取/搜索/代码映射，旨在减少上下文膨胀并提升代码导航精度，是提升 Agent 代码理解能力的关键方向。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | OPEN / P2 / bug | 7 | 模型在未显式指令的情况下极少主动调用自定义技能和子代理，限制了技能体系的实用价值。 |
| [#22267](https://github.com/google-gemini/gemini-cli/issues/22267) | Browser Agent ignores settings.json overrides | OPEN / P2 / bug | 5 | 浏览器代理完全忽略全局/项目级 `settings.json` 中的配置覆盖（如 `maxTurns`），导致配置失效。 |
| [#20079](https://github.com/google-gemini/gemini-cli/issues/20079) | ~/.gemini/agents/filename.md symlink not recognized | OPEN / P2 / bug | 5 | 代理目录下的软链接文件不被识别为 Agent，影响用户通过链接方式管理子代理的场景。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | OPEN / P1 / bug | 4 | 浏览器子代理在 Wayland 环境下失败，涉及桌面环境兼容性，对 Linux 桌面用户影响明显。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | OPEN / P2 / feature | 4 | 建议 Agent 在执行 `git reset --force` 等破坏性操作时应阻止或提醒，涉及 AI 安全与用户资产保护。 |
| [#30718](https://github.com/google-gemini/gemini-cli/issues/30718) | Hook event when a message is queued while the agent is working | OPEN / need-triage | 1 | 新提需求：希望在 Agent 工作期间排队的消息能触发 Hook 事件（如 `MessageQueued`），增强交互可控性。 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#30711](https://github.com/google-gemini/gemini-cli/pull/30711) | fix(core,cli): require HTTPS in GoogleCredentialProvider | CLOSED | 强制 `GoogleCredentialProvider` 使用 `https:` URL，并校验端点协议与主机白名单；将代理/TLS 环境变量从工作区 `.env` 加载中排除，提升凭证安全性。 |
| [#30713](https://github.com/google-gemini/gemini-cli/pull/30713) | fix(cli): warn on unsupported SessionStart compact matcher | CLOSED | 从 Claude Code 迁移 `SessionStart` Hook 时，若检测到 `compact` 匹配器则发出警告，并保留非破坏性迁移条目，文档化不兼容性。 |
| [#30712](https://github.com/google-gemini/gemini-cli/pull/30712) | fix(core): preserve literal backslashes in POSIX paths | OPEN | 仅在 Windows 平台下规范化反斜杠分隔符，修复 POSIX 路径中字面反斜杠被错误处理的问题。 |
| [#30088](https://github.com/google-gemini/gemini-cli/pull/30088) | fix(core): keep error reports out of shared temp directory | OPEN | 将包含完整聊天历史的错误报告从 `os.tmpdir()` 移至 `~/.gemini/tmp/error-reports/`，并限制为仅当前用户可读，修复信息泄露风险。 |
| [#30645](https://github.com/google-gemini/gemini-cli/pull/30645) | fix(cli): preserve defaults for null or non-object schema sections | OPEN | 修复 `settings.json` 中 `advanced`/`hooksConfig`/`security.auth` 等字段为 `null` 或非对象时导致的启动 `TypeError` 崩溃。 |
| [#30710](https://github.com/google-gemini/gemini-cli/pull/30710) | fix(vscode-ide-companion): update open files on folder delete/rename | OPEN | 修复 VS Code 伴随插件在文件夹删除/重命名后未及时更新 IDE 中打开文件列表的问题，改善 IDE 集成体验。 |
| [#30705](https://github.com/google-gemini/gemini-cli/pull/30705) | fix(core): keep legacy checkpoint fallback inside checkpoint directory | OPEN | 修复 `Logger` 回退到旧版检查点路径时，恶意标签（如 `x/../../name`）可能导致路径遍历，读取/删除项目检查点目录外的文件。 |
| [#30707](https://github.com/google-gemini/gemini-cli/pull/30707) | fix(cli): check elapsed time for unsafe paste submission guard | OPEN | 使用实际墙钟时间替代 React state 判断不安全粘贴提交窗口，修复因 40ms `setTimeout` 导致的竞态问题。 |
| [#30699](https://github.com/google-gemini/gemini-cli/pull/30699) | fix(core): propagate non-ENOENT session deletion errors | OPEN | 会话删除时不再吞掉非 `ENOENT` 错误，确保删除失败被正确上报而非误判为成功。 |
| [#30524](https://github.com/google-gemini/gemini-cli/pull/30524) | fix(core): keep MCP server instructions in Tier 1 system instruction | OPEN | 将 MCP 服务器 `initialize.instructions` 保留在 Tier 1 系统指令中，而非拼接到 Tier 2 项目记忆，确保交互模式下 MCP 指令可达且随异步启动同步。 |

---

## 功能需求趋势

从本日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **Subagent 稳定性与可观测性**  
   多个 P1/P2 Issue 指向子代理在超时后状态上报错误、通用代理挂起、技能/子代理调用不足，以及子代理轨迹不可见（`/chat share` 缺乏子代理轨迹）。社区亟需更可靠的子代理生命周期管理与调试能力。

2. **AST 感知的代码理解能力**  
   围绕 `codebase_investigator` 的 AST 感知文件读取、搜索与代码映射有多个跟进 Issue，社区希望通过更精确的代码边界定位来降低 Token 消耗并提升导航精度。

3. **IDE 深度集成**  
   VS Code 伴随插件的文件状态同步（删除/重命名文件夹后更新打开文件列表）等 PR 表明，IDE 协作体验是持续改进的重点。

4. **安全与沙箱加固**  
   错误报告路径迁移、HTTPS 强制、代理环境变量隔离、路径遍历修复等安全相关 PR 集中发布，说明社区与维护者正在加强 CLI 在本地执行环境下的安全边界。

5. **配置系统鲁棒性**  
   `settings.json` 中空值/非对象字段导致的启动崩溃、Browser Agent 忽略配置覆盖等问题，反映用户对配置系统一致性与容错性的要求提高。

---

## 开发者关注点

- **P1 级 Agent 挂起与子代理恢复**：`#21409` 与 `#22323` 涉及核心交互流程的严重缺陷，建议开发者在升级夜间版本后重点回归子代理与通用代理场景。
- **浏览器代理兼容性**：Wayland 失败（`#21983`）与配置覆盖失效（`#22267`）表明 `browser_agent` 在非标准桌面环境与多层配置下仍存在适配缺口。
- **破坏性操作防护**：社区多次提及模型可能执行 `git reset --force` 等危险命令，期望 CLI 增加拦截或确认机制。
- **Hook 系统迁移痛点**：Claude Code Hook 迁移至 Gemini 时 `com

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-10)

## 今日速览

OpenCode 昨日发布了 **v2.5.1** 补丁版本，重点修复了多标签页桌面端性能问题；同时 **v2.5.0** 引入的远程 MCP 服务器连接池机制开始显现社区反馈。Rust 编写的原生终端客户端 `opencode-native` 发布首个预览版，标志着跨平台客户端建设进入新阶段。社区今日围绕 **ACP 协议集成、TUI 交互体验、MCP 错误处理及 pty 内存泄漏** 等核心领域展开活跃讨论。

## 版本发布

### v2.5.1
- **桌面端标签页性能优化**：标签页条不再为每个标签重复执行工作，大量标签页打开时窗口保持响应。([#69411](https://github.com/anomalyco/opencode/pull/69411))
- **模型选择器跨客户端同步**：Composer 的模型与代理选择器现在会跟随其他客户端状态（详情被截断）。

### v2.5.0
- **远程 MCP 服务器连接复用**：所有打开的目录现在共享每个远程 MCP 服务器的单一连接，避免多目录场景下产生数百条连接。可通过 `pool: false` 退出。([#68977](https://github.com/anomalyco/opencode/pull/68977))

### cli-rs-v0.1.0-preview.4 (`opencode-native`)
- 新的 Rust 编写终端客户端，与 `opencode` TUI 外观和行为一致，复用同一服务器。目前已在 Linux x64 上验证，macOS、Windows 和 Linux arm64 构建方式相同，仍为预览版。

## 社区热点 Issues

以下 10 个 Issue 为过去 24 小时内更新最活跃或影响最广的议题：

1. **[#67336](https://github.com/anomalyco/opencode/issues/67336) — opencode-pty 守护进程泄漏管道文件描述符与内存 (macOS)**  
   Shell 命令退出后，`opencode-pty` 仍保留管道 FD，内存持续增长，运行一天后可达 1.1 GB 并导致系统交换空间耗尽。这是影响 macOS 用户稳定性的高优先级 Bug。

2. **[#69236](https://github.com/anomalyco/opencode/issues/69236) — Responses API 回放导致 function_call/function_call_output 配对断裂**  
   切换到 Responses API 提供商后，若助手回合以文本结尾，回放会失败并报 `Missing function_call_output`，导致会话不可用。涉及核心推理层与 Go 推理模块。

3. **[#69533](https://github.com/anomalyco/opencode/issues/69533) — 直接 MCP 错误绕过工具输出限制**  
   MCP 错误的完整文本（如 2400 行）会直接进入下一次模型请求，而成功结果仅截断至 2000 行并提供完整输出链接。错误应遵循相同限制并保留错误状态。

4. **[#68534](https://github.com/anomalyco/opencode/issues/68534) — 插件创建的表单缺少位置信息，TUI 仅在重新打开会话后显示**  
   通过 `ctx.session.form.create` 创建的表单可通过 API 访问并回答，但 TUI 不会即时渲染，影响插件开发者的交互体验。

5. **[#69026](https://github.com/anomalyco/opencode/issues/69026) — Windows PowerShell 5.1 下非 ASCII .ps1 文件损坏**  
   OpenCode 生成的 PowerShell 脚本以无 BOM 的 UTF-8 写入，而 Windows PowerShell 5.1 按系统 ANSI 代码页读取，导致带重音字母或 CJK 文本的脚本无法正常运行。

6. **[#52625](https://github.com/anomalyco/opencode/issues/52625) — 功能请求：提供选项禁用 read 工具结果中的指令文件注入**  
   社区希望能通过环境变量或配置键关闭 read 工具自动追加的指令文件，以减少不必要的上下文干扰。

7. **[#69528](https://github.com/anomalyco/opencode/issues/69528) — TUI 选择对话框缺乏清晰的键盘焦点指示 (如 `/mcps`)**  
   对话框打开时搜索框看似聚焦，但空格键实际切换 MCP 服务器选中状态，导致无法在搜索框输入空格，缺乏焦点状态反馈。

8. **[#69527](https://github.com/anomalyco/opencode/issues/69527) — ACP `_session/steering` 可对未读取的 steer 回复 `injected`**  
   消息会停留在收件箱直到下一个提示，而 ACP 客户端已将其视为已送达，可能导致状态不同步。

9. **[#69526](https://github.com/anomalyco/opencode/issues/69526) — 功能请求：自动检测慢速存储并提供 SQLite WAL 模式设置选项**  
   在 U 盘、HDD、SD 卡等慢速存储上，SQLite WAL 模式会造成严重 I/O 瓶颈，社区希望增加自动检测与手动开关。

10. **[#69458](https://github.com/anomalyco/opencode/issues/69458) — ACP：Zed 中 question 工具自 v2.4.5 起不再显示 (已关闭)**  
    OpenCode 作为 ACP 代理运行于 Zed 时，`question` 工具被发送为普通 tool_call，Zed 显示为不可交互的折叠行，且从未发送 `elicitation/create`。已修复，可作为 ACP 集成回归参考。

## 重要 PR 进展

以下 10 个 PR 代表今日代码层面的主要变更方向：

1. **[#69535](https://github.com/anomalyco/opencode/pull/69535) — fix(core): 将失败的工具输出限制在 tool_output 限制之内**  
   修复 #69533，在 `SessionStep` 中仅对成功结果应用 `ToolOutput.truncate`，现已扩展至失败调用，模型将获得预览及完整诊断路径。

2. **[#69534](https://github.com/anomalyco/opencode/pull/69534) — fix(core): 截断过大的工具错误消息**  
   对失败的本地调用应用配置的工具输出限制，避免错误日志淹没上下文窗口。

3. **[#69530](https://github.com/anomalyco/opencode/pull/69530) — fix(process-daemon): 释放已退出管道命令的管道与线程**  
   修复 #67336，已退出的管道命令在服务器终止前仍保持注册，现及时释放资源，缓解 macOS 上的内存与 FD 泄漏。

4. **[#69355](https://github.com/anomalyco/opencode/pull/69355) — fix(tui): 验证槽位放置目标**  
   为插件槽位声明添加运行时验证，防止格式错误的放置目标到达字符串路径验证阶段，提升插件系统健壮性。

5. **[#69419](https://github.com/anomalyco/opencode/pull/69419) — fix(tui): Page Up/Down 滚动一整页**  
   修复滚动距离与标题/按键描述不一致的问题，使翻页行为符合预期。

6. **[#68406](https://github.com/anomalyco/opencode/pull/68406) — feat(core): 支持外部 ACP 代理作为 turn 后端，起始支持 Antigravity**  
   扩展 ACP 生态，允许外部代理驱动 OpenCode 的会话执行，进一步解耦客户端与服务端。

7. **[#69529](https://github.com/anomalyco/opencode/pull/69529) — feat(core): 从 Windows HKLM 策略注册表读取托管配置**  
   增加 macOS MDM 的 Windows 对等项，OpenCode 将读取 `HKLM\SOFTWARE\Policies\opencode` 下的 `Config` 字符串值，便于企业统一管理。

8. **[#69270](https://github.com/anomalyco/opencode/pull/69270) — feat(core): 通过 OAuth 登录 Vercel AI Gateway**  
   用户无需手动创建并粘贴 API  key，即可通过 OAuth 集成 Vercel AI Gateway，降低门槛。

9. **[#69539](https://github.com/anomalyco/opencode/pull/69539) — feat(tui): 登录时在单行显示 Google 未付费服务通知**  
   终端 TUI 端补全 Google AI Ultra 登录流程中的合规提示，与桌面端保持一致。

10. **[#69488](https://github.com/anomalyco/opencode/pull/69488) — fix(core): 当提供商拒绝读取状态时失败视频作业**  
    `generate_video` 作业若状态读取被提供商拒绝，将在下次检查时按提供商原因失败，而非无限重试。

## 功能需求趋势

从近期 Issues 与 PR 中可提炼出以下社区关注方向：

- **IDE 与 ACP 生态集成**：Zed、Vercel AI Gateway、Antigravity 等外部系统的适配需求集中爆发，社区期望 OpenCode 作为标准 ACP 代理与更多编辑器和平台无缝协作。
- **TUI 交互可用性**：键盘焦点明确性、选择对话框操作逻辑、翻页行为等基础交互细节成为反馈重点，说明终端客户端体验正处于快速迭代期。
- **MCP 与工具输出治理**：连接池复用、错误输出限制、视频作业状态处理等围绕“模型上下文协议”与工具调用稳定性展开，社区希望 MCP 相关行为更可预测、可控。
- **跨平台兼容性**：Windows PowerShell 编码、Windows 注册表托管配置、macOS pty 资源泄漏等平台特定问题频繁出现，跨平台一致性是当前短板。
- **存储与性能优化**：慢速存储下的 SQLite

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-10  
**来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 发布了 Canary 版本 **v1.0.0+canary.20261209T065445Z**，桌面端已提供 macOS Apple Silicon 安装包。社区今日高度集中在 **Gateway 会话与权限修复**、**语音/TTS 凭证解析**、**流式中断恢复** 以及 **文件同步安全** 四个方向，多个 P1/P2 级缺陷已有对应修复 PR 提交并等待审核。

---

## 2. 版本发布

| 版本 | 发布时间 | 说明 |
|------|----------|------|
| `canary.20261209T065445Z-v1.0.0` | 2026-12-09 | Hermes Agent Canary v1.0.0，面向 Hermes Desktop 提供 macOS Apple Silicon (M-series) DMG 下载，以及其他平台构建产物。 |

> 下载页面：[GitHub Releases](https://github.com/NousResearch/hermes-agent/releases)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 严重度/标签 | 核心内容 | 社区反应 | 链接 |
|---|------|-------------|----------|----------|------|
| #143333 | `hermes profile rename` 导致本地聊天无法恢复，`migrate-identity` 无法修复 | P1, comp/gateway, area/auth, area/sessions, area/profiles | 重命名 Profile 后，创建凭据仍绑定旧目录，所有本地聊天（Desktop/Webapp/CLI）恢复时报 `profile_mismatch`。 | 10 条评论，已有修复 PR #167142 | [查看](https://github.com/NousResearch/hermes-agent/issues/143333) |
| #145750 | 流式 `/v1/chat/completions` 客户端断开后 Agent 不再中断，工具继续执行 | P2, comp/gateway, area/streaming | 0.22.4 版本中，SSE 断开仅记录日志，Turn 仍运行至完成，导致资源浪费。 | 已有对应修复 PR #167144 | [查看](https://github.com/NousResearch/hermes-agent/issues/145750) |
| #121735 | Windows Desktop 远程客户端 Renderer 进程内存飙升至 ~3.6 GB | P2, comp/desktop, os/windows | Hermes.exe 独立 Renderer 进程私有内存达 3.2–3.4 GiB，与 WSL 后端无关。 | 6 条评论，需复现 | [查看](https://github.com/NousResearch/hermes-agent/issues/121735) |
| #166980 | 语音密钥在 Settings 测试通过，保存后每次听写均提示 "key rejected" | P2, comp/tools, tool/tts, area/auth, area/config | 密钥保存时名称与语音引擎读取的名称不一致，导致自动 TTS/STT 静默失败。 | 新建于 12-09，已有 PR #167146 | [查看](https://github.com/NousResearch/hermes-agent/issues/166980) |
| #167129 | Windows 多路复用网关重启后，新建聊天提示 `permission_denied field=subscription` | P2, comp/gateway, comp/desktop, area/sessions, area/profiles | 网关快速重启多次后，新聊天无法发送提示词，文本弹回作曲区，聊天视图闪烁。 | 新建于 12-09，12-10 更新 | [查看](https://github.com/NousResearch/hermes-agent/issues/167129) |
| #167124 | `persist-time` 强制脱敏损坏看板评论/文档内容 | P2, comp/agent, comp/tools | 凭据形状脱敏器在 PERSIST 边界对非机密内容（看板评论、审阅元数据、存储 Turn 结果）执行 force 重写，导致 base64 内容损坏。 | 新建于 12-09，12-10 更新 | [查看](https://github.com/NousResearch/hermes-agent/issues/167124) |
| #166279 | `session.resume` 在 `snapshot_info` 构建横幅库存时耗时过长 | P2, comp/gateway, tool/skills, area/sessions | 中位数 1.8s，P90 12s，最大 105s，即使 `omit_messages: true` 也无法避免。 | 已有对应修复 PR #167140 | [查看](https://github.com/NousResearch/hermes-agent/issues/166279) |
| #166233 | Conduit 移动端审批卡片消失，网关等待 300s 后超时读为拒绝 | P2, comp/tui-gateway, area/sessions | 遗留 serve sidecar 对网关拥有的会话回答 "session not found"，导致审批卡片在客户端不可见。 | 已有对应修复 PR #167139 | [查看](https://github.com/NousResearch/hermes-agent/issues/166233) |
| #162754 | `hermes update` 在无 cgroup 内存限制的小主机上因 Web 构建 OOM | P2, comp/cli, area/install-update | V8 堆上限 4096 MB 超过 2–4 GB VPS 物理内存，OOM Killer 杀死网关，更新中途失败。 | 2 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/162754) |
| #166775 | 聊天图片上传拒绝 HEIC/HEIF 字节，返回 "400 Unsupported image type" | P2, comp/cli, tool/file, os/macos | iPhone 默认拍摄的 HEIC 照片在 `POST /api/chat/image-upload` 被拒绝，影响 macOS 桌面端用户。 | 新建于 12-09 | [查看](https://github.com/NousResearch/hermes-agent/issues/166775) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复摘要 | 关联 Issue | 链接 |
|---|------|------|---------------|------------|------|
| #167144 | `fix(api_server): stop a canonical chat stream's turn when its client disconnects` | Bug / P2 | 流式聊天客户端断开时中断当前 Turn，防止 LLM 和工具继续执行。 | #145750 | [查看](https://github.com/NousResearch/hermes-agent/pull/167144) |
| #167146 | `fix(voice): resolve a named provider's key_env for STT/TTS keys` | Bug / P2 | 语音转文字/文字转语音现在能从提供商条目的 `key_env` 找到已保存的 API 密钥。 | #166980 | [查看](https://github.com/NousResearch/hermes-agent/pull/167146) |
| #167142 | `fix(profiles): a renamed profile's local chats keep their frozen config credentials` | Bug / P1 | Profile 重命名后，本地聊天保留冻结的配置凭据，解决 `launch_credentials_unavailable`。 | #143333 | [查看](https://github.com/NousResearch/hermes-agent/pull/167142) |
| #167140 | `fix(gateway): session.resume answers from the cached banner inventory` | Bug / P2 | `session.resume` 从缓存的横幅/状态栏库存回答，后台重建库存，避免阻塞回复。 | #166279 | [查看](https://github.com/NousResearch/hermes-agent/pull/167140) |
| #167139 | `fix(tui_gateway): ask the owner gateway for a gateway-owned chat's pending approvals` | Bug / P2 | TUI 网关向所有者网关查询网关拥有聊天的待处理审批，修复审批卡片消失。 | #166233 | [查看](https://github.com/NousResearch/hermes-agent/pull/167139) |
| #167136 | `fix(file-sync): extract only regular files, directories and in-archive hard links on sync-back` | Security / P3 | 文件同步回传时仅提取常规文件、目录和归档内硬链接，防止遍历和链接跟随攻击。 | — | [查看](https://github.com/NousResearch/hermes-agent/pull/167136) |
| #167132 | `fix(file-sync): keep sync-back writes inside the mapped host directory` | Security / P3 | 确保同步回传写入保持在映射的主机目录内，避免符号链接导致文件写入意外位置。 | — | [查看](https://github.com/NousResearch/hermes-agent/pull/167132) |
| #167141 | `fix(a2a): named peers can no longer read, cancel or join each other's tasks and conversations` | Security / P3 | 命名对等体令牌下，每个对等体仅拥有自己创建的任务和对话，禁止跨对等体访问。 | — | [查看](https://github.com/NousResearch/hermes-agent/pull/167141) |
| #167116 | `SSH works whatever the remote login shell prints or is` | Bug / P2 | 修复远程登录 shell 输出问候语或为 fish/tcsh/csh 时，SSH 连接和终端后端失败的问题。 | — | [查看](https://github.com/NousResearch/hermes-agent/pull/167116) |
| #166837 | `feat(gateway): claim a pre-booted hosted instance with no restart` | Feature / P3 | 允许托管平台预启动无所有者的 Agent，运行中绑定所有者且无需重启网关。 | — | [查看](https://github.com/NousResearch/hermes-agent/pull/166837) |

---

## 5. 功能需求趋势

从近 24 小时的 Issues 和 PR 中，社区关注度呈现以下趋势：

1. **会话与 Profile 状态一致性**  
   Profile 重命名、会话恢复、跨进程后台作业可见性等问题集中爆发，说明多 Profile / 多网关场景下的状态同步是当前核心痛点。

2. **语音与多模态输入稳定性**  
   TTS/STT 凭证解析、HEIC/HEIF 图片上传、自动语音回复静默失败，表明语音和多模态能力正在向桌面端普及，但配置与格式支持仍不完善。

3. **流式交互与客户端断连处理**  
   流式 API 客户端断开后 Agent 不中断、审批卡片超时误判，反映开发者对实时交互可靠性和资源释放的要求提高。

4. **文件同步与安全沙箱**  
   多

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-10  
**数据来源**: github.com/openclaw/openclaw

---

## 1. 今日速览

OpenClaw 近24小时发布了 **v2026.12.9-beta.2** 及 **v2026.12.7** 两个版本，重点修复了 Git 重装时未推送提交的保留问题、SQLite 3.55 下的 Gateway 启动兼容性，以及系统服务更新失败后的回滚机制。社区活跃度较高，14 个更新的 Issue 和 50 个 PR 中，iOS 端体验、Gateway 启动稳定性、安全审计误报以及 Active Memory 权限传递成为核心关注点。

---

## 2. 版本发布

### v2026.12.9-beta.2
- **Git 重装保留未推送提交**：从分支重新安装时，现可保留本地未推送的 commits（#216574, #216559，感谢 @RomneyDa 和 @daniel-lxs）。
- **包更新回滚**：若系统服务无法启动新 Gateway，包更新将恢复之前版本（#215144，感谢 @obviyus）。
- 备份相关改进。

### v2026.12.7
- **SQLite 3.55 兼容性**：在运行较新 SQLite 运行时的主机上恢复 FTS5 数据库启动（#216358，相关 #216202，感谢 @wr-web, @daniel-lxs, @KelTech-Services）。
- **系统服务更新恢复**：失败的系统服务更新可恢复之前的包版本。

> 完整发布说明：[v2026.12.9-beta.2](https://github.com/openclaw/openclaw/releases/tag/v2026.12.9-beta.2) | [v2026.12.7](https://github.com/openclaw/openclaw/releases/tag/v2026.12.7)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 严重程度/标签 | 关键原因 | 链接 |
|---|------|--------------|---------|------|
| #217274 | Gateway 启动所有权检查在 macOS 上拒绝其自身 SQLite 维护锁 | P1, regression, crash-loop, stable | 导致 Gateway 启动即退出，属于回归崩溃循环，影响 macOS arm64 用户可用性。 | [查看](https://github.com/openclaw/openclaw/issues/217274) |
| #217269 | 超过 25 MP 的全页浏览器截图未经清理即保存，附带该截图的回复会整条丢失（含文本） | P1, no-stale, message-loss | 直接导致消息丢失，属于数据完整性问题，需紧急修复。 | [查看](https://github.com/openclaw/openclaw/issues/217269) |
| #217276 | `security audit` 的 `models.small_params` 将裸模型 ID 解析为 `openai/`，导致自愈密钥误清发现，而 Web 工具仍保持启用 | security, P2, security | 安全审计误报可能掩盖真实风险，涉及模型 ID 解析与安全策略执行不一致。 | [查看](https://github.com/openclaw/openclaw/issues/217276) |
| #217171 | active-memory 回调子代理不传播 senderId，导致 `toolsBySender['*']` 阻止 `memory_search`/`memory_get` | P2, session-state, diamond lobster | 影响授权发送者的记忆功能正常使用，涉及权限传递与通配符规则交互。 | [查看](https://github.com/openclaw/openclaw/issues/217171) |
| #217226 | Codex 定时任务以 NO_REPLY 结束时，若嵌套原生工具调用无结果则记录为失败 | P2, ux-friction | 会导致正常的无回复运行被误判为失败，触发不必要的运维告警。 | [查看](https://github.com/openclaw/openclaw/issues/217226) |
| #217185 | iOS 权限页面在未发送的聊天中显示“工具加载失败” | P2, ux-friction, iOS | 影响 iOS 新建对话的首次体验，属于移动端可用性缺陷。 | [查看](https://github.com/openclaw/openclaw/issues/217185) |
| #217270 | iOS 新建对话默认选择用户角色不允许的代理，且侧边栏隐藏代理切换器 | P2, ux-friction, stable | 多代理网关下的角色权限与 UI 状态不一致，可能导致用户无法正确选择代理。 | [查看](https://github.com/openclaw/openclaw/issues/217270) |
| #217273 | iOS 旧聊天中加载无尺寸照片时文本会位移 | P2, ux-friction, stable | 阅读体验问题，与 #217025 相关，涉及媒体加载布局稳定性。 | [查看](https://github.com/openclaw/openclaw/issues/217273) |
| #217061 | Control UI 命令面板：键盘滚动后鼠标悬停会覆盖键盘选择 | P2, ux-friction | 键盘与鼠标交互冲突，影响无障碍操作和效率用户体验。 | [查看](https://github.com/openclaw/openclaw/issues/217061) |
| #215404 | 功能：识别本地模型请求超时时是哪个定时器触发的 | P2, feature, diamond lobster | 运维可见性需求，帮助运营人员定位是本地中继、传输超时还是自身截止时间导致失败。 | [查看](https://github.com/openclaw/openclaw/issues/215404) |

**社区反应**：上述 Issue 均在 2026-12-09 更新，多为当日新建，评论数集中在 1–6 条，处于早期讨论或维护者评审阶段。P1 级别的 #217274 和 #217269 因涉及崩溃和消息丢失，值得最高优先级关注。

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态/标签 | 功能或修复内容 | 链接 |
|---|------|----------|--------------|------|
| #217285 | 修复：在通配符 `toolsBySender` 下保持授权发送者的活跃记忆回调 | OPEN, agents, active-memory | 关闭 #217171，确保显式允许的发送者在通配符拒绝策略下仍可使用记忆搜索/获取。 | [查看](https://github.com/openclaw/openclaw/pull/217285) |
| #217242 | 修复：以 NO_REPLY 结束的定时任务在工具调用无结果时不再标记为失败 | OPEN, codex, diamond lobster | 关闭 #217226，避免正常无回复运行触发误报告警。 | [查看](https://github.com/openclaw/openclaw/pull/217242) |
| #217275 | 修复(iOS)：照片加载时保持阅读位置 | OPEN, ios, ux-friction | 关联 #217273，解决无尺寸图片加载导致聊天文本位移问题。 | [查看](https://github.com/openclaw/openclaw/pull/217275) |
| #217263 | 功能：刷新 Apple Watch UI 并完成中文本地化 | OPEN, ios, compatibility | 为 Apple Watch 伴侣应用提供品牌红玻璃界面，并修复中文环境下的英文回退。 | [查看](https://github.com/openclaw/openclaw/pull/217263) |
| #217264 | 修复：在记忆搜索结果中显示匹配段落 | OPEN, memory-core, diamond lobster | 解决搜索命中正确分块但未展示回答原文的问题，提升记忆检索可解释性。 | [查看](https://github.com/openclaw/openclaw/pull/217264) |
| #217283 | 修复：将聊天技能引用与技能侧边栏图标匹配 | OPEN, web-ui, XS | 统一技能在聊天与“自定义 → 技能”中的图标显示（铅笔 vs 星光）。 | [查看](https://github.com/openclaw/openclaw/pull/217283) |
| #217277 | 修复(agents)：重放时保留引用的运行时跨度 | OPEN, agents, diamond lobster | 解决旧会话重放时，策略插件无法将跨度与最终请求匹配的问题。 | [查看](https://github.com/openclaw/openclaw/pull/217277) |
| #217262 | 修复(gateway)：会话刷新期间保持目录回复推进 | CLOSED, gateway, diamond lobster, compatibility | 解决外部会话目录因等待无关会话元数据而阻塞进度更新的问题。 | [查看](https://github.com/openclaw/openclaw/pull/217262) |
| #217193 | 功能：测量到首个可见频道回复的时间 | OPEN, telegram, diagnostics-otel, gold shrimp | 为 24/7 多代理网关提供人面频道的首次可见回复时间 SLO 信号。 | [查看](https://github.com/openclaw/openclaw/pull/217193) |
| #215143 | 功能：使用草稿伴侣加速合格本地模型 | OPEN, web-ui, llama-cpp, platinum hermit | 支持本地模型/GPU 对的推测解码，如 Muse Glimmer 30B 与 DFlash2 的搭配，缩短本地回答时间。 | [查看](https://github.com/openclaw/openclaw/pull/215143) |

---

## 5. 功能需求趋势

从近期 Issue 与 PR 中可观察到以下社区关注方向：

1. **移动端体验与稳定性（iOS 优先）**：多个 Issue 指向 iOS 聊天界面（照片加载布局位移、权限页面工具加载失败、默认代理权限不一致），社区对移动端一致性与流畅度要求较高。
2. **安全审计与模型 ID 解析**：`security audit` 对裸模型 ID 的误解析（#217276, #217284）显示社区关注安全策略的准确性与误报率，尤其是跨频道/全局/

:::
