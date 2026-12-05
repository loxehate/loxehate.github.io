---
title: "AI CLI 工具社区动态日报"
published: 2026-12-05
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-05

> 生成时间: 2026-12-05 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-05）

## 1. 生态全景

当前 AI CLI 工具正处于从“单一对话助手”向“可编程开发平台”的转型期。主流工具普遍在强化 MCP 插件生态、跨平台会话持久化与多模态输入支持，但稳定性仍是共性瓶颈，尤其是 Windows 桌面端沙箱、远程控制重连及模型容量配额问题频繁触发社区投诉。商业闭源工具（Claude Code、Codex）侧重云端协作与订阅体验，开源/社区驱动工具（Gemini CLI、OpenCode、Hermes、OpenClaw）则更关注协议适配、本地模型目录与终端交互细节。整体呈现“功能快速堆叠、基础设施待打磨”的特征，企业级可用性尚需时间验证。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues（热点/总计） | 今日 PR 数 | 最新 Release | 24h 活跃度评价 |
|------|------|------------------------|-----------|-------------|--------------|
| Claude Code | anthropics/claude-code | 10 条热点（未披露总数） | 1 条 | v2.1.337（小版本） | 低（以 Issue 反馈为主，PR 极少） |
| OpenAI Codex | openai/codex | 10 条热点 | 10 条（合并） | rust-v0.174.0 稳定版 + 12 个 alpha | 中高（稳定版与 alpha 并行迭代） |
| Gemini CLI | google-gemini/gemini-cli | 10 条热点 | 32 条 | v0.73.0-nightly（夜构建） | 高（PR 密集，依赖升级与修复并行） |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| OpenCode | anomalyco/opencode | 10 条热点 | 50 条 | v2.4.5 | 最高（PR 量最大，修复与功能并进） |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |
| Hermes | NousResearch/hermes-agent | 11 条更新 | 50 条 | Canary v0.23.6（macOS Apple Silicon） | 高（桌面端重构与网关修复密集） |
| OpenClaw | openclaw/openclaw | 4 条 | 20 条 | 无新版本 | 中（Gateway 响应性与 UI 稳定性为主） |

> 注：无活动仓库（DeepSeek Reasonix、Deepseek Harness）在过去 24 小时未记录任何 Issue 或 PR 更新。

## 3. 共同关注的功能方向

多个工具社区在以下维度上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **跨平台会话持久化与远程控制** | Claude Code、OpenAI Codex | Claude Code 反馈 Windows/macOS/Linux 应用重启后 Remote Control 断连且无法重attach；Codex 出现 Windows 快速重启失败、“Connection for host ID local not found”及白屏回归，均指向跨端会话状态恢复能力不足。 |
| **MCP / 插件生态与工具调用稳定性** | Claude Code、OpenCode、OpenClaw、Hermes | Claude Code 新增 `/plugin install` 但插件技能在不同标签页行为不一致；OpenCode 修复 MCP 断连后工具可用性与自动重连；OpenClaw 修复被拒绝工具调用在 MCP/Codex 路径中的误报；Hermes 修复 `/reload-mcp` 确认流程缺失。 |
| **模型容量与配额透明度** | OpenAI Codex、Claude Code | Codex 大量用户反馈“Selected model is at capacity”及 `server_overloaded`，即使仪表盘显示仍有额度；Claude Code 出现过期订阅静默回退至按 token 计费，用户担心成本失控。 |
| **多模态媒体兼容性** | OpenCode、Gemini CLI | OpenCode 修复 AVIF 图片静默丢弃、MIME 类型大小写/参数敏感、PDF 重放归一化等问题；Gemini CLI 修复 WSL2 图片粘贴失败，探索 AST 感知文件读取以降低 Token 浪费。 |
| **IDE/终端集成与 TUI 可定制化** | Claude Code、OpenCode、Hermes | Claude Code 用户期望 VS Code 扩展重启后会话历史不丢失；OpenCode 社区要求将 V2 TUI 编曲器能力暴露给插件并支持隐藏快捷键提示；Hermes 围绕桌面端重构进行拖拽分割、侧边栏标签悬停等 UX 修复。 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 原生桌面应用、云端协作、插件系统 | 面向个人开发者与团队的 AI 编程助手用户 | Electron/桌面端为主，强调 Remote Control 跨端同步与订阅计费模式，生态相对封闭。 |
| **OpenAI Codex** | 云端聊天（`--cloud`）、环境绑定、Computer Use | OpenAI 订阅用户及需要云端开发环境的开发者 | Rust-based CLI，稳定版与 alpha 快速迭代，依赖 OpenAI 后端模型容量与路由。 |
| **Gemini CLI** | 子代理（Subagent）、浏览器代理、AST 感知代码理解 | 偏重自动化工作流与代码库导航的开发者 | Nightly 频繁发布，依赖升级密集，探索零依赖 OS 沙箱与模型原生 Bash 亲和力。 |
| **OpenCode** | MCP 服务器容错、ACP 协议集成、多模态媒体支持 | 需要嵌入 IDE 或构建自定义开发平台的进阶用户 | 插件化 TUI/GUI 架构，强调缓存前缀管理、目标状态同步与媒体 MIME 归一化。 |
| **Hermes** | 桌面端重构、本地模型目录（Qwen4 等）、Matrix 网关 | 桌面端 AI 工作台用户及边缘设备部署者 | Canary 频道面向 macOS Apple Silicon，正在向 Linux ARMv7 等嵌入式平台扩展，侧重本地模型与多设备同步。 |
| **OpenClaw** | Gateway 响应性、Web UI 布局稳定性、模型提供商发现（vLLM/SGLang） | 自托管模型网关运维者与企业内部 AI 平台团队 | 关注控制平面并发稳定性、Docker 沙箱环境暂存及自定义请求头透传，偏向基础设施层。 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode（50 PR）与 Hermes（50 PR）在过去 24 小时内 PR 数量并列领先，表明两者正处于快速功能迭代与 Bug 修复阶段；Gemini CLI（32 PR）紧随其后，夜构建节奏快。
- **中等活跃度**：OpenAI Codex（10 合并 PR）保持稳定版与 alpha 双线发布，社区 Issue 讨论活跃（单条 Issue 最高 127 条评论），但 PR 合并节奏相对保守；OpenClaw（20 PR）聚焦 Gateway 与 UI 稳定性，更新频率中等。
- **低活跃度**：Claude Code 仅 1 条活跃 PR，社区以 Issue 反馈为主，维护者审核与合并节奏偏慢，可能反映其商业化产品对外部贡献的管控更严。
- **无活动**：DeepSeek Reasonix 与 Deepseek Harness 在过去 24 小时无任何社区动态，处于停滞或维护期。

从成熟度看，OpenAI Codex 的稳定版发布节奏最规范；Claude Code 虽版本号较高（v2.1.x），但核心稳定性问题（Remote Control、认证计费）尚未根本解决；OpenCode、Gemini CLI、Hermes 则处于“功能与稳定性同步打磨”的快速迭代期。

## 6. 值得关注的趋势信号

1. **MCP 正成为 AI CLI 的标准通用层**  
   OpenCode、OpenClaw、Hermes、Claude Code 均在近期围绕 MCP 进行工具调用容错、断连重连、自定义请求头透传等修复。对于开发者而言，MCP 适配质量将直接影响 AI CLI 在异构环境下的可用性，建议优先评估目标工具对 MCP 服务器断网、工具拒绝、媒体类型归一化等边界情况的处理能力。

2. **跨端会话持久化是桌面 AI 工具的“最后一公里”**  
   Claude Code、Codex 均出现应用重启后会话断连、Remote Control 无法恢复的问题，且跨 Windows/macOS/Linux 呈系统性模式。这说明当前桌面端 AI 工具在本地状态持久化与云端同步机制上尚未成熟，对依赖跨设备协作的团队而言，需谨慎评估会话丢失风险。

3. **模型容量与计费透明度成为付费用户信任危机**  
   Codex 的“At Capacity”错误与 Claude Code 的订阅静默回退计费，均指向后端配额策略与客户端显示不一致。企业采购 AI CLI 时，应要求供应商提供清晰的配额可见性、退避重试机制及计费异常升级路径。

4. **本地模型与边缘部署需求上升**  
   Hermes 将 Qwen4 35B-A3B 加入本地模型目录并支持 ARMv7 Linux，OpenClaw 修复 vLLM/SGLang 模型发现，反映社区对自托管模型与边缘设备部署的兴趣增加。开发者若有数据合规或离线需求，应重点关注这类工具的本地模型目录与推理加速支持。

5. **TUI/插件化正向 IDE 嵌入式平台演进**  
   OpenCode 要求将 V2 TUI 编曲器暴露给插件、Hermes 进行桌面端重构、Claude Code 用户期望 VS Code 扩展会话历史不丢失，均表明 AI CLI 不再满足于终端命令行，而是向可嵌入 IDE 的开

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-05）

## 1. 热门 Skills 排行

以下按社区关注度与更新活跃度综合排序，列出当前最受关注的 8 个 Skills PR：

| 排名 | Skill / PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|-----------|---------|------------|------|------|
| 1 | **mcp-builder** (#1742) | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入路径变更及自定义 HTTP 头配置问题，确保 MCP 连接脚本兼容新版 SDK。 | MCP 协议版本迭代导致现有 Skill 失效，社区关注官方适配速度与向后兼容性。 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 2 | **notion-spec-to-implementation / quantitative-resume-auditor** (#1245) | 新增两个 Skill：前者将 Notion 产品/技术规格拆解为 Claude Code 可执行的任务与验收标准；后者用于简历定量审计。 | 企业级文档转代码工作流与简历自动化审核的需求强烈，讨论集中在实用性与落地场景。 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 3 | **skill-creator** (#1298) | 修复触发评估（trigger evals）的误报/漏报问题，解决 Windows 下 `select()` 管道失效及运行时失败被误判为非触发的问题。 | 技能创建与评估工具的稳定性是社区核心痛点，跨平台兼容性（尤其是 Windows）讨论集中。 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 4 | **webapp-testing** (#1980) | 移除 `with_server.py` 中 `subprocess.Popen(..., shell=True)`，消除命令注入风险（CWE-78）。 | 安全加固成为高频议题，社区对 shell 注入等底层安全漏洞的修复反应敏感。 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 5 | **docx** (#1792) | 当 LibreOffice 超时时返回错误而非成功，并通过检查 XML 修订标记验证输出 DOCX 是否真正接受所有更改。 | 文档自动化处理的可靠性与错误上报机制是社区关注点。 | OPEN | [#1792](https://github.com/anthropics/skills/pull/1792) |
| 6 | **proofcore-contract-auditor** (#1771) | 新增 Web3 智能合约审计 Skill，对 Solidity/Rust 合约进行静态分析，并将密码学审计证明锚定至 TON 区块链。 | 区块链/智能合约安全审计是新兴垂直领域，社区对去中心化审计证明机制有讨论。 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 7 | **pyxel** (#525) | 新增复古游戏开发 Skill，支持 Python 游戏实现、无头输入驱动运行、帧检测与状态验证。 | 存活时间最长（2026-03 创建至今仍 OPEN），表明社区对游戏开发类 Skill 有持续但未被满足的需求。 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |
| 8 | **md2video-audio** (#1703) | 零成本将 Markdown 文档编译为带真人感语音的 MP4 视频（基于 Marp 生成幻灯片）。 | 内容多模态转换（文档→视频）是创作者与教育场景的高频需求。 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：希望在 Claude.ai 内直接实现 org-wide 技能共享，避免手动下载/上传 .skill 文件。
   - Notion 规格转实现（PR #1245）：产品规格到代码任务的自动化拆解。

2. **代码审查与安全治理**
   - 智能合约审计（PR #1771）：Solidity/Rust 静态分析 + 区块链存证。
   - Agent 治理（Issue #412）：AI 代理系统的策略执行、威胁检测、信任评分与审计追踪。
   - 安全边界与信任模型（Issue #492）：社区技能分发的命名空间信任边界，防止冒充官方技能导致的权限滥用。

3. **测试生成与质量保障**
   - Web 应用测试（PR #1980/#1976）：服务器启动安全性、表单元素发现准确性。
   - 技能触发评估可靠性（Issue #556/#1352）：`run_eval.py` 触发率为 0、并行 worker 导致 UUID 交叉匹配等评估工具链问题亟待修复。

4. **文档处理与多模态内容**
   - DOCX/PPTX/XLSX 系列修复（PR #1792/#1734/#1975/#2019）：办公文档自动化处理的稳定性与错误上报。
   - Markdown 转视频/音频（PR #1703）：文档内容的多媒体化输出。
   - 排版质量控制（PR #514）：AI 生成文档的孤行、寡妇行、编号对齐等排版问题。

5. **技能创建与管理工具链**
   - `skill-creator` 系列修复（PR #1298/#1681/#1997）：触发评估隔离、Windows 兼容、YAML frontmatter 解析、独立执行路径等，直接影响社区自建技能的质量。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且解决了社区共性痛点，大概率在近期落地：

| PR | Skill | 合并潜力理由 | 状态 | 链接 |
|----|-------|------------|------|------|
| #1742 | mcp-builder | MCP 2.0 兼容性是当前所有 MCP 相关技能的基础依赖，修复迫在眉睫。 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| #1298 | skill-creator | 触发评估准确性直接影响所有新技能的质量把关，Windows 兼容性修复范围广。 | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| #1245 | notion-spec-to-implementation / quantitative-resume-auditor | 企业级文档转代码与简历审计是高频实用场景，社区讨论持续数月。 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| #1980 | webapp-testing | 涉及 CWE-78 命令注入安全漏洞，修复优先级高，且改动范围集中。 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| #1792 | docx | LibreOffice 超时错误上报与输出验证，提升办公文档自动化可靠性，社区需求明确。 | OPEN | [#1792](https://github.com/anthropics/skills/pull/1792) |
| #1681 | skill-creator | 修复 `package_skill.py` 直接执行失败及过时引用，降低社区自建技能的门槛。 | OPEN | [#1681](https://github.com/anthropics/skills/pull/1681) |

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建安全、可靠、可跨平台复用的技能创建与评估工具链，并在此基础上快速落地企业级文档自动化、代码/合约审计及多模态内容生成等高价值垂直 Skill。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-05  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

Claude Code 发布 v2.1.337 小版本更新，主要增强了插件系统（新增 `/plugin install <git address>` 终端命令）与 UI 细节（可点击文件路径、Progress Spinner 等）。社区高度关注 **Remote Control 会话在跨平台重启后断连** 以及 **认证/计费异常回退** 等核心稳定性问题，Windows、macOS 与 Linux 桌面端均有相关反馈。当前仓库仅有 1 条活跃 PR，社区贡献以 Issue 反馈为主。

---

## 2. 版本发布

### v2.1.337

**主要更新内容：**
- **插件安装增强**：新增 `/plugin install <git address>` 终端命令，支持通过 `git@`、`https://` 或 `owner/repo` 地址直接安装插件。
- **UI 交互优化**：
  - 为 mod 的 pane 添加 `overflowY="scroll"`；
  - `ui.key` 中支持 unbound chords；
  - 运行中的 `Progress` 新增 spinner 反馈；
  - mod 的 Markdown 中文件路径变为可点击。

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.337)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 关注理由 |
|---|------|------|---------|----------|
| [#79808](https://github.com/anthropics/claude-code/issues/79808) | 无法登录 Claude Code：验证邮件被抑制，支持机器人无升级路径 | OPEN | 35 / 9 | 认证类问题评论数最高，用户反馈验证邮件未送达且缺乏人工升级通道，影响新用户入门。 |
| [#96870](https://github.com/claude-code/issues/96870) | Windows MSIX 桌面版：每个会话通过 Junction 打开 AppData 路径时泄漏内核非分页池 (NtFC) | OPEN | 24 / 7 | 涉及 Windows 内核级资源泄漏，标记 `perf:memory`，对桌面端稳定性构成潜在威胁。 |
| [#100114](https://github.com/claude-code/issues/100114) | Windows 桌面：应用重启后 Remote Control 未恢复，移动端会话显示为存档 | OPEN | 22 / 13 | 跨平台会话同步问题，👍数较高，直接影响桌面与移动端的协作体验。 |
| [#54186](https://github.com/claude-code/issues/54186) | VS Code 重启后本地会话历史消失 | OPEN | 17 / 19 | IDE 集成方用户高度关注，👍数居前，涉及会话持久化与扩展状态恢复。 |
| [#111672](https://github.com/claude-code/issues/111672) | CRITICAL：PC 重启/崩溃后 Remote Control 会话永久断开，`--session-id` 无法重连 | OPEN | 2 / 0 | 明确标记 `Severity: Critical`，remote-control 重attach 机制失效，属于高优先级修复项。 |
| [#103648](https://github.com/claude-code/issues/103648) | 过期订阅登录静默回退至 ant CLI Console 凭据，按 token 计费 | OPEN | 2 / 0 | 涉及计费与认证安全边界，用户担心意外产生按 token 计费，合规与成本敏感。 |
| [#95855](https://github.com/claude-code/issues/95855) | 程序化 artifact share-with-org + 从 headless/服务器 CLI 会话中删除 | OPEN | 6 / 7 | 企业级功能需求，头less 场景下缺乏 artifact 管理能力，影响自动化工作流。 |
| [#98062](https://github.com/claude-code/issues/98062) | Web 版：Network access = Full 时允许非 HTTPS TCP 出站（如 Postgres 5432） | OPEN | 2 / 8 | 云端会话网络限制问题，开发者希望在 Web 环境下直接连接数据库等非 443 端口服务。 |
| [#113321](https://github.com/claude-code/issues/113321) | Linux 桌面：每次应用重启后所有本地会话的 Remote Control 丢失且不恢复 | OPEN | 1 / 1 | 与 Windows/macOS 同类问题形成跨平台模式，提示 Remote Control 持久化机制存在系统性缺陷。 |
| [#114111](https://github.com/claude-code/issues/114111) | 桌面端：Plugin slash commands 标记 `disable-model-invocation: true` 时，在 Code 标签外不执行 | OPEN | 1 / 0 | 插件/技能系统行为不一致，影响插件开发者在非 Code 标签下的交互预期。 |

---

## 4. 重要 PR 进展

当前过去 24 小时内仅有 **1 条** 更新的 Pull Request：

### [#80195](https://github.com/anthropics/claude-code/pull/80195) - fix: [BUG] Instantly hitting usage limits with Max subscription
- **状态**: OPEN
- **作者**: @emirhanempi5285-glitch（标注为 EMP_Agent 自主代理贡献）
- **摘要**: 修复 Max 订阅用户“瞬间触达使用限额”的问题，声称已通过自动化静态安全检查（PASSED）及本地执行验证。
- **备注**: 社区贡献 PR 数量偏少，建议关注后续是否有维护者 Review 与合并。

> *注：因数据源中过去 24 小时仅记录到 1 条 PR，故本部分未能列出 10 条。如需更完整的 PR 视图，建议扩大时间窗口或查看仓库全部开放 PR。*

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **Remote Control 跨平台会话持久化**  
   Windows、macOS、Linux 均出现应用重启/更新后 Remote Control 断连且无法恢复的报告，成为桌面端用户最集中的痛点。

2. **IDE 插件与会话状态恢复**  
   VS Code 扩展在重启后丢失本地会话历史、侧边栏支持多个 Claude 聊天等需求反复出现，说明开发者希望 IDE 集成达到与原生桌面应用相当的稳定性。

3. **Headless / 服务器端 CLI 能力增强**  
   程序化管理 Artifact（分享、删除）、支持 Mythos 作为原生 Subagent 模型、Web 版放宽 TCP 出站限制等，均指向自动化与企业级集成场景。

4. **插件系统易用性**  
   新增 `/plugin install` 命令受到欢迎，但社区仍反馈插件技能在不同标签页下的执行行为不一致，以及需手动注册表开启 Tool Search 等配置门槛较高。

5. **认证、计费与订阅边界**  
   登录验证邮件送达、Google 登录失败、过期订阅静默回退等问题集中在身份与计费层，直接影响用户信任与成本可控性。

---

## 6. 开发者关注点（痛点与高频需求）

### 核心痛点
- **Remote Control 不可靠**：跨平台（Win/macOS/Linux）应用重启后会话断连，重attach 机制失效，移动端会话误入存档。
- **认证体验脆弱**：验证邮件被抑制且无人工升级路径；Google 登录在 macOS 桌面端持续失败；过期订阅可能静默切换计费模式。
- **桌面端资源与稳定性**：Windows MSIX 存在内核非分页池泄漏；Linux 后台会话守护进程在特定挂载异常下进入崩溃重启循环。

### 高频需求
- **跨端会话同步**：桌面、移动端、Web 之间的会话状态、Remote Control 链接应在重启后自动恢复。
- **CLI 企业化能力**：Headless 模式下需要完整的 Artifact 生命周期管理（创建、分享组织、删除）。
- **插件与技能标准化**：插件安装应更简洁；技能执行应不受当前激活标签页（Code 标签 vs 其他）限制。
- **网络策略细化**：Web 版云端会话应允许开发者按需放行特定非 HTTPS 端口（如数据库端口），而非全或无的 Full 模式。

---

**报告生成**: 2026-12-05  
**数据覆盖**: 2026-12-04 至 2026-12-05 的 GitHub 仓库活动

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-05  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

Codex 近期发布了 CLI 0.174.0 稳定版及一批 0.176.0-alpha 迭代版本，重点引入了云端聊天（`--cloud`）与环境绑定功能。与此同时，社区高频反馈的问题集中在 Windows 平台沙箱启动失败、模型容量（At Capacity）错误以及长时间运行任务的稳定性上，开发者对跨平台体验与配额透明度的关注度持续升温。

---

## 2. 版本发布

### rust-v0.174.0（稳定版）
- 新增 `codex --cloud` 启动云端聊天，`codex resume --cloud` 重新打开云端会话；
- 支持 `--env <ENV_ID>` 为新聊天指定环境，终端会记住每个项目的环境选择；
- 可在本地与已连接的 Cloud 任务之间浏览。

### rust-v0.176.0-alpha 系列（alpha.1 ~ alpha.12）
- 连续发布 12 个 alpha 迭代版本，具体变更未在发布说明中详述，建议关注后续稳定版合并情况。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 评论/赞 | 核心内容 | 关注理由 |
|---|------|---------|----------|----------|
| [#51601](https://github.com/openai/codex/issues/51601) | Windows app 26.1002.51308: sandbox setup fails with sharing violation | 127 / 31 | Windows 应用更新后，沙箱设置在验证自身运行时时出现共享违规，导致所有命令执行失败。 | 评论数最多，直接影响 Windows 用户的核心可用性，属于严重回归问题。 |
| [#25178](https://github.com/openai/codex/issues/25178) | Windows Computer Use screenshot fails on Windows 10 22H2 | 93 / 32 | `SetIsBorderRequired` 调用失败（0x80004002），导致截图功能不可用，其他可访问性操作正常。 | 影响 Windows 10 上的 Computer Use 核心能力，社区讨论活跃。 |
| [#28507](https://github.com/openai/codex/issues/28507) | Selected model is at capacity | 64 / 53 | Pro 5x 订阅用户持续遇到“选定模型已达容量上限”，模型切换仅能暂时缓解。 | 付费用户也受影响，涉及计费与服务可用性的信任问题。 |
| [#43375](https://github.com/openai/codex/issues/43375) | Multiple GPT-5 / GPT-6 models return "Selected model is at capacity" | 41 / 22 | 问题不限于单一模型，跨 GPT-5/GPT-6 多个模型均出现容量错误。 | 表明可能是后端路由或配额分配的系统性问题。 |
| [#62722](https://github.com/openai/codex/issues/62722) | [Windows] Quick relaunch fails with “Connection for host ID local not found” | 37 / 10 | Windows 快速重启失败，提示找不到本地主机 ID 的连接。 | 影响开发者日常工作流的连续性，Windows 平台专属问题。 |
| [#63779](https://github.com/openai/codex/issues/63779) | [Windows] Codex Desktop intermittently stalls during reasoning | 15 / 2 | 推理过程中间歇性卡顿，伴随长时间重连和“模型已达容量”错误。 | 性能与稳定性问题，用户体验差，需关注后端连接机制。 |
| [#52394](https://github.com/openai/codex/issues/52394) | Long-running tasks repeatedly hit `server_overloaded` / At Capacity | 14 / 2 | 长时间运行任务反复触发服务器过载，尽管仪表盘显示仍有约 70% 额度剩余。 | 配额显示与实际可用性不一致，引发用户困惑。 |
| [#48894](https://github.com/openai/codex/issues/48894) | Sign-in failed: workspace routing discovery timed out | 11 / 12 | Ubuntu 平台登录失败，工作区路由发现超时，稳定版与旧版均受影响。 | 跨平台认证问题，影响新用户上线和现有用户重新登录。 |
| [#65464](https://github.com/openai/codex/issues/65464) | [Windows] ChatGPT desktop app stuck on white loading screen after update | 4 / 0 | 更新至 26.1123.12889.0 后白屏，回滚可修复。 | 典型的更新回归问题，需尽快修复或提供回滚指引。 |
| [#65773](https://github.com/openai/codex/issues/65773) | Codex Cloud environment provisioning fails with `permission_denied` on SHA-256 repositories | 1 / 0 | 使用 SHA-256 Git 对象格式的仓库（GitHub/GitLab）云端环境配置失败。 | 涉及新兴 Git 格式支持，可能影响部分企业仓库的云端使用。 |

---

## 4. 重要 PR 进展（精选 10 条）

近 24 小时内合并的 PR 多为内部基础设施与体验优化，由 `copyberry[bot]` 批量提交，涉及 TUI、MCP、Guardian、指标等模块：

| # | 标题 | 核心变更 |
|---|------|----------|
| [#65798](https://github.com/openai/codex/pull/65798) | Support host-provided persistence for Apps MCP catalogs | 允许主机为连接作用域的 Apps 目录提供持久化后端，MCP 启动时预取已保存目录，以便缓存工具可立即广告。 |
| [#65797](https://github.com/openai/codex/pull/65797) | Attach the live Guardian message board to user reports | 上传报告日志时，若线程有实时 Guardian 看板，附带 `guardian-message-board.json`，避免审核证据丢失。 |
| [#65792](https://github.com/openai/codex/pull/65792) | Add full-content export for local message boards | 新增 `LocalAgentMessageBoard::export`，支持导出频道、完整帖子文本与元数据，频道按名称排序。 |
| [#65791](https://github.com/openai/codex/pull/65791) | Compress reconstructible host skill paths in prompts | 提示中技能定位器不再重复目录名和 `SKILL.md`，释放元数据预算；新增 `features.compress_skill_paths` 选项。 |
| [#65788](https://github.com/openai/codex/pull/65788) | Show readable hosted plugin skill names in model prompts | 使用托管插件的显示名称而非 `dev-<32 hex>` / `app-<32 hex>` 前缀，提升提示可读性。 |
| [#65786](https://github.com/openai/codex/pull/65786) | Support long Git paths in Windows plugin checkouts | Windows 插件检出时传递 `-c core.longpaths=true`，避免路径超过 `MAX_PATH` 导致 Git 失败。 |
| [#65785](https://github.com/openai/codex/pull/65785) | Group selected thread presentation state in the TUI | 将选中对话的窗口、转录、滚动条等表现状态整合到 `Thread` 结构中，简化 TUI 状态管理。 |
| [#65782](https://github.com/openai/codex/pull/65782) | Allow colons in metric tag values | 指标标签值允许包含冒号，以保留完整模型标识符（如 `provider:model:rev`）。 |
| [#65757](https://github.com/openai/codex/pull/65757) | Load goal tools on demand by default | 默认启用 `features.defer_goal_tools`，目标工具定义仅在需要时加载，减少初始模型请求体积。 |
| [#65755](https://github.com/openai/codex/pull/65755] | Fix MCP discovery fallback and HTTP startup diagnostics | 修复旧版 MCP 服务器发现回退逻辑，启动警告中包含 `initialize` 失败的 HTTP 状态，便于诊断。 |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **Windows 平台稳定性**：沙箱启动、Computer Use 截图、快速重启、白屏回归等问题集中在 Windows 桌面端，成为最高优先级的平台适配需求。
2. **模型容量与配额透明度**：大量用户反馈“Selected model is at capacity”及 `server_overloaded`，即使仪表盘显示仍有剩余额度，社区强烈要求更透明的配额策略与重试机制。
3. **云端与环境管理**：0.174.0 引入的 `--cloud` 与 `--env` 功能受到关注，后续可能围绕多环境切换、云端任务同步展开更多需求。
4. **长上下文与子代理（Subagent）管理**：#64133 等问题反映 Plus 用户在子代理编排中额度快速耗尽，社区希望获得更细粒度的上下文控制与子代理资源限制。
5. **TUI 与键盘可用性**：#50599（快捷键冲突）、#65774（全屏聊天行滚动快捷键）等反映开发者希望在终端界面获得更可自定义的键盘操作体验。

---

## 6. 开发者关注点

- **痛点**：Windows 桌面端的沙箱共享违规、Computer Use 截图失败、白屏回归，以及跨平台的“模型已达容量”错误，是当前影响核心工作流的高频阻塞项。
- **高频需求**：更透明的模型配额与剩余额度说明、Windows 平台的紧急修复补丁、TUI 键盘映射自定义、云端环境对非标准 Git 格式（如 SHA-256）的支持。
- **建议关注**：持续跟踪 `rust-v0.176.0-alpha` 系列是否会在稳定版中解决上述容量与 Windows 沙箱问题；关注 Guardian 与 MCP 相关 PR 对企业级审计与插件生态的影响。

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-05)

## 今日速览

Gemini CLI 今日发布了 nightly 版本 `v0.73.0-nightly.20261204`，社区围绕子代理（Subagent）稳定性与浏览器代理（Browser Agent）配置问题展开广泛讨论。开发者持续推进 WSL2 图片粘贴修复、非交互模式技能支持及 MCP 协议增强等功能，依赖升级与代码健壮性修复成为今日 PR 的主旋律。

## 版本发布

- **v0.73.0-nightly.20261204.gd2d10b90a**  
  Nightly 构建版本，基于前一日版本 `v0.73.0-nightly.20261203` 进行增量更新。  
  [完整变更对比](https://github.com/google-gemini/gemini-cli/compare/v0.73.0-nightly.20261203.gd2d10b90a...v0.73.0-nightly.20261204.gd2d10b90a)

## 社区热点 Issues

以下 10 个 Issue 今日更新活跃，涵盖核心代理逻辑、浏览器自动化及扩展生态，建议开发者重点关注：

| # | 标题 | 优先级/标签 | 评论 | 关注理由 | 链接 |
|---|------|-------------|------|----------|------|
| #22323 | Subagent recovery after MAX_TURNS reported as GOAL success | P1, bug, need-retesting | 14 | 子代理在达到最大轮次后仍误报 `GOAL` 成功，掩盖中断信息，影响任务可靠性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent hangs | P1, bug, need-retesting | 8 (👍8) | 通用代理在处理简单操作（如创建文件夹）时无限挂起，严重影响可用性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | P2, enhancement, effort/large | 9 | 提议利用模型原生 Bash 能力，通过零依赖 OS 沙箱与后执行意图路由提升代码操作效率。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #29840 | GeminiCLI.com Feedback: gallery index freshness | area/extensions | 9 | 扩展画廊索引未及时刷新，影响新发布扩展（如 Cloady/cloady-mcp）的发现与分发。 | [查看](https://github.com/google-gemini/gemini-cli/issues/29840) |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | P2, feature | 7 | 探索 AST 感知的文件读取与搜索，有望减少 Token 浪费并提升代码导航精度。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini does not use skills and sub-agents enough | P2, bug | 7 | 模型在相关任务中未主动调用自定义技能与子代理，需显式指令才能触发，影响自动化体验。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22232 | Enhance browser_agent resilience: Automatic session takeover | P3, feature | 6 | 浏览器代理在遇到锁定配置文件时采用 fail-fast 策略，缺乏会话接管与锁恢复机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22267 | Browser Agent ignores settings.json overrides | P2, bug | 5 | 浏览器代理完全忽略全局/项目级 `settings.json` 中的配置覆盖（如 `maxTurns`）。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #20079 | ~/.gemini/agents/filename.md symlink not recognized | P2, bug | 5 | 代理目录下的符号链接文件未被识别为有效子代理，限制配置灵活性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/20079) |
| #23571 | Model frequently creates tmp scripts in random spots | P2, bug | 4 | 模型在受限 shell 执行下倾向于在工作区随机位置生成多个临时脚本，增加清理成本。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |

## 重要 PR 进展

今日共 32 个 PR 更新，选取 10 个具有功能或修复意义的条目：

| # | 标题 | 状态/大小 | 核心内容 | 链接 |
|---|------|-----------|----------|------|
| #30629 | chore(gcp): tag superseded sandbox images with update-available lifecycle tags | OPEN, size/l | 为 GCP 沙箱镜像发布增加生命周期标记步骤，旧镜像自动打上 `update-available` 标签，便于版本清理。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30629) |
| #30628 | chore(deps): bump npm-dependencies group (65 updates) | OPEN, size/xl, P1 | 跨目录批量更新 65 个 npm 依赖，包括 `simple-git`、`@octokit/rest`、`@vitest/eslint-plugin` 等。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30628) |
| #30516 | fix(cli): make image paste work on WSL2 | OPEN, size/l, P2 | 修复 WSL2 (WSLg) 环境下 `Alt+V` 图片粘贴静默失败问题，增加剪贴板工具检测与 BMP 回退方案。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30516) |
| #30535 | feat(cli): support /skill-name in non-interactive mode | OPEN, size/l, P2 | 扩展 `/skill-name` 命令至非交互模式，注册 `SkillCommandLoader` 并处理技能激活结果与任务参数。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30535) |
| #30423 | chore(deps): bump npm-dependencies group (69 updates) | CLOSED, size/xl, P1 | 已合并的依赖更新 PR，包含 69 个包的版本升级，持续保持依赖链安全。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30423) |
| #30359 | chore(deps): bump zod from 3.25.76 to 4.6.6 | OPEN, size/xs | 将 `/packages/core` 中的 `zod` 升级至 4.6.6，修复主分支中六条恶意提交相关的安全问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30359) |
| #30609 | fix(core): propagate non-ENOENT errors during session deletion | OPEN, size/m | 修复会话删除时非 `ENOENT` 文件系统错误（如 `EACCES`/`EPERM`）被吞掉的问题，确保错误正确上报。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30609) |
| #30608 | fix(core): avoid false positives on /dev/null, read-only binaries | OPEN, size/l | 修复 `findUntrustedFlags()` 对 `/dev/null`、系只读二进制及 `grep -e` 的误报，减少无效安全警告。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30608) |
| #30619 | fix(core): expand MCP env and header variables in a single pass | OPEN, size/m | 优化 MCP 环境变量与头部变量展开逻辑，避免 `dotenv-expand` 多次扫描导致包含 `$` 的值被错误替换。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30619) |
| #30622 | fix(core): preserve MCP structuredContent | OPEN, size/m | 修复 `transformMcpContentToParts` 忽略 MCP 2025-06-18 `structuredContent` 字段的问题，完整保留服务器返回数据。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30622) |

## 功能需求趋势

从今日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **子代理（Subagent）稳定性与可见性**  
   多个 P1/P2 Issue 指出子代理在达到轮次上限后状态上报错误、通用代理挂起、缺乏轨迹共享（`/chat share`）等问题，社区亟需更可靠的子代理生命周期管理与调试能力。

2. **浏览器代理（Browser Agent）韧性与配置一致性**  
   浏览器代理在 Wayland 下失败、忽略 `settings.json` 覆盖、缺乏会话接管机制等问题集中爆发，说明跨平台浏览器自动化是当前薄弱环节。

3. **AST 感知的代码理解工具**  
   多个 Issue 探索 AST 感知的文件读取、搜索与代码库映射，旨在通过更精确的代码边界定位降低 Token 消耗并提升检索质量。

4. **技能（Skill）与子代理的自动调用**  
   用户反馈模型不会主动使用已定义的技能与子代理，需要改进意图路由与自动发现机制，减少人工干预。

5. **跨平台 CLI 体验（WSL2、符号链接、本地代理）**  
   WSL2 图片粘贴、本地代理符号链接识别、后台化子代理等需求表明，社区希望在不同终端环境下获得一致的原生体验。

## 开发者关注点

- **代理挂起与伪成功**：通用代理无限挂起（#21409）及子代理误报成功（#22323）是影响核心工作流的高优先级 Bug，建议尽快回归测试并修复。
- **配置不生效**：浏览器代理忽略 `settings.json`（#22267）及本地代理符号链接未被识别（#20079）反映配置层与代理加载层存在一致性缺口。
- **工作区污染**：模型在随机位置生成临时脚本（#23571）

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-05)

## 今日速览

OpenCode 今日发布 **v2.4.5** 版本，核心增强在于 MCP 服务器连接断开后的工具可用性与自动重连机制，显著提升了多模型环境下的稳定性。社区围绕 V2 TUI 插件化、媒体类型（MIME）兼容性、ACP 目标状态同步以及缓存前缀污染等问题展开广泛讨论，多个长期悬而未决的功能请求与 Bug 在今日获得了对应的修复 PR。

---

## 版本发布

### v2.4.5
**发布时间**：2026-12-04  
**关键更新**：
- **MCP 服务器断连容错**：当 MCP 服务器连接中断时，其暴露的工具仍保持可用，并在下次调用时自动重连；新会话直接使用每个服务器已保存的工具列表启动，无需等待服务器连接就绪。  
  [PR #67926](https://github.com/anomalyco/opencode/pull/67926)

---

## 社区热点 Issues

以下 10 个 Issue 今日更新最为活跃或社区关注度较高：

| # | 标题 | 状态 | 核心内容 | 社区反应 | 链接 |
|---|------|------|----------|----------|------|
| #51209 | Expose the V2 TUI composer to plugins | OPEN | 请求将 V2 TUI 编曲器（composer）能力暴露给插件，补齐 V1 `client.tui.appendPrompt` 的缺失功能 | 16 条评论，9 👍，社区讨论持续超两个月 | [查看](https://github.com/anomalyco/opencode/issues/51209) |
| #62554 | One-off prompts break the cached prefix | OPEN (reproduced) | 目标提醒、保持活跃、压缩提示等一次性提示占用缓存断点，导致缓存前缀失效 | 已复现，5 条评论，涉及核心推理性能 | [查看](https://github.com/anomalyco/opencode/issues/62554) |
| #41722 | Attached AVIF images silently dropped in V2 | OPEN (reproduced) | V2 中粘贴或 @ 提及 AVIF 图片仅插入 `[Image N]` 标签，构建模型请求时被静默丢弃（仅支持 png/jpeg/gif/webp） | 已复现，5 条评论，多模态输入兼容性痛点 | [查看](https://github.com/anomalyco/opencode/issues/41722) |
| #7990 | Poor mobile web experience | CLOSED | 移动端 Web 出现横向滚动、刷新后底部空白、打开项目时滚动位置异常等布局问题 | 6 条评论，1 👍，Web 端适配问题 | [查看](https://github.com/anomalyco/opencode/issues/7990) |
| #68376 | provider: subq requests fail with 400 validation_error | CLOSED | Windows 桌面端使用 `opencode/subq-savant-1.4-free` 时，工具结果后模型请求返回 HTTP 400 验证错误 | 今日新建，4 条评论，提供商/免费额度相关 | [查看](https://github.com/anomalyco/opencode/issues/68376) |
| #53609 | Setting to hide tab agents / ctrl+p hints | OPEN | 请求新增设置，隐藏提示行下方的 `tab agents` / `ctrl+p commands` 提示，适合熟练用户 | 2 条评论，UI 精简需求 | [查看](https://github.com/anomalyco/opencode/issues/53609) |
| #68349 | Text-only models receive MCP tool images with uppercase MIME | CLOSED | 文本模型配置下，`IMAGE/PNG` 等大写 MIME 类型仍被封装为 `image_url`，而非预期的文本说明 | 今日新建，2 条评论，MIME 类型大小写敏感 Bug | [查看](https://github.com/anomalyco/opencode/issues/68349) |
| #68023 | client: unrelated events overflow RPC event subscription | CLOSED | 慢速 RPC 事件订阅消费者易触及 4096 事件队列上限，导致无关事件溢出 | 今日更新，2 条评论，SDK/API 层稳定性 | [查看](https://github.com/anomalyco/opencode/issues/68023) |
| #68359 | MCP PDF tool results fail when MIME type has parameter | CLOSED | MIME 类型从 `application/pdf` 改为 `application/pdf;name=Report.PDF` 后，`opencode run` 退出代码 1 | 今日新建，2 条评论，MCP 资源类型解析问题 | [查看](https://github.com/anomalyco/opencode/issues/68359) |
| #68372 | ACP clients never learn about goal state changes | OPEN | ACP 客户端无法获取目标（goal）激活/暂停/清除状态变更，缺少 `session/update` 通知 | 今日新建，1 条评论，IDE 集成（ACP）关键缺口 | [查看](https://github.com/anomalyco/opencode/issues/68372) |

---

## 重要 PR 进展

今日共 50 条 PR 更新，选取 10 个代表性修复与功能：

1. **fix(core): keep hook-appended messages out of the cached prefix**  
   修复插件在 `ctx.session.hook("context")` 中追加消息时污染缓存前缀的问题，直接关闭长期问题 #62554。  
   [PR #68391](https://github.com/anomalyco/opencode/pull/68391)

2. **fix(cli): report goal changes to ACP clients**  
   ACP 适配器现已监听 `rpc.opencode.goal.changed` 事件，在目标状态变更时向客户端发送 `session/update` 通知，修复 #68372。  
   [PR #68394](https://github.com/anomalyco/opencode/pull/68394)

3. **feat(plugin): let TUI plugins insert text into the prompt**  
   为 TUI 插件 API 新增实验性 `ui.prompt.text()`、`insert()` 和 `focus()`，与 GUI Composer 命名保持一致，回应功能请求 #51209。  
   [PR #68393](https://github.com/anomalyco/opencode/pull/68393)

4. **feat(tui): add setting to hide prompt shortcut hints**  
   新增 `prompt.hints` 设置（Settings › Input › Shortcut hints），可隐藏 `shift+tab agents` / `ctrl+p commands` 提示，关闭 #53609。  
   [PR #68395](https://github.com/anomalyco/opencode/pull/68395)

5. **fix(core): classify stored media by its bare MIME type**  
   核心层在三处（MCP `toContent`、webfetch `mimeFrom...` 等）剥离 MIME 参数并小写化类型，修复 #68349。  
   [PR #68390](https://github.com/anomalyco/opencode/pull/68390)

6. **fix(ai): normalize stored tool PDF media during replay**  
   修复重放时存储的 PDF 媒体类型归一化问题，补充 #68359 中已有会话的修复。  
   [PR #68397](https://github.com/anomalyco/opencode/pull/68397)

7. **fix(core): read audio and video files for models that accept them**  
   Agent 现可读取音频/视频文件并发送给支持的模型，与图片/PDF 处理方式一致，扩展多模态输入能力。  
   [PR #68388](https://github.com/anomalyco/opencode/pull/68388)

8. **fix(core): check media against the exact MIME types models.dev lists**  
   按 models.dev 列出的精确 MIME 类型校验媒体，而非仅匹配种类（kind），提升模型能力声明的准确性。  
   [PR #68383](https://github.com/anomalyco/opencode/pull/68383)

9. **fix(core): retry compaction summaries truncated at the output limit**  
   当压缩摘要因输出 token 限制被截断时自动重试，修复 #56862，替代之前被清理的 #60947。  
   [PR #68189](https://github.com/anomalyco/opencode/pull/68189)

10. **fix(app): correct Korean mistranslations and unify terms**  
    修复应用、UI 和 GUI 插件中的韩语翻译错误，统一术语表述，关闭 #67272。  
    [PR #67274](https://github.com/anomalyco/opencode/pull/67274)

---

## 功能需求趋势

从今日 Issues 与 PR 可提炼出以下社区关注方向：

1. **IDE 与协议集成（ACP / 插件生态）**  
   社区强烈希望 V2 TUI 编曲器能力向插件开放（#51209），并要求 ACP 客户端能同步目标状态变更（#68372）。这表明 OpenCode 正从单一 CLI 工具向可嵌入 IDE 的开发平台演进。

2. **多模态媒体兼容性**  
   AVIF 图片静默丢弃（#41722）、MIME 类型大小写与参数敏感（#68349、#68359）、音视频文件读取（#68388）等问题集中爆发，说明多模态输入支持已成为用户核心痛点。

3. **TUI 可定制化与精简**  
   隐藏快捷键提示（#53609）、向插件暴露 TUI 编曲器（#51209）等需求反映，资深用户希望对界面布局与交互提示有更细粒度的控制权。

4. **推理缓存与上下文管理**  
   一次性提示污染缓存前缀（#62554）直接影响长对话的 Token 成本与响应速度，缓存断点管理成为性能优化的重点。

---

## 开发者关注点

**高频痛点与需求总结：**

- **MCP 连接稳定性**：v2.4.5 的断连容错是正向进展，但开发者仍关注 MCP 工具在异常网络下的可用性与重连行为。
- **媒体类型解析严格性**：MIME 类型大小写、参数（如 `;name=`）及模型能力声明不一致，导致跨平台（Windows/Linux/macOS）表现不一，需统一归一化逻辑。
- **ACP 通信缺口**：目标状态变更未通过 `session/update` 通知，

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-05  
**数据来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-04 发布了 Canary 版本 **v0.23.6+canary.20261204T064749Z**，面向 macOS Apple Silicon 用户提供 DMG 安装包。社区当天围绕桌面端重构（Desktop Redesign）展开了密集讨论与修复，涉及设备离线容错、MCP 代理、URL 提取误判、ARMv7 Linux 支持等多个核心组件，共更新 11 个 Issue 与 50 个 PR，桌面端体验与网关稳定性成为开发者关注重点。

---

## 2. 版本发布

| 版本 | 发布时间 | 平台 | 下载 |
|------|----------|------|------|
| canary.20261204T064749Z-v0.23.6 | 2026-12-04 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousre...) |

**更新要点**：  
- Hermes Agent Canary 频道推送 v0.23.6 的最新构建，主要面向桌面端用户。  
- 具体变更日志未在提供数据中完整展开，建议关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（共 11 条更新，精选 10 条）

| # | 标题 | 状态 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------|----------|--------------|------|
| #143379 | RFC: THE DOC-CHAIN SUBSTRATE'S NETWORK — the read, the governance, the compaction | OPEN | 关于文档链基础网络的读取、治理与压缩机制的架构 RFC | 评论数达 125 条，是社区长期讨论的核心架构提案，涉及会话压缩后数据溯源与可重读性 | [查看](https://github.com/NousResearch/hermes-agent/issues/143379) |
| #163051 | Tracker: Desktop redesign — bugs, UX 问题与回归追踪 | OPEN | 汇总桌面端重构（#152168 合并后）以来的 Bug、UX 问题与回归 | 桌面端重构成为当前最高优先级追踪项，多个子问题集中在此，适合作为整体进度风向标 | [查看](https://github.com/NousResearch/hermes-agent/issues/163051) |
| #164285 | /reload-mcp 在 TUI 规范网关中无法确认，忽略 approvals.mcp_reload_confirm | OPEN | TUI 执行 `/reload-mcp` 返回 `confirm_required` 但无提示或按钮，命令看似无效 | 涉及 MCP 工具链的交互确认流程，P2 优先级，影响开发者对插件的热重载体验 | [查看](https://github.com/NousResearch/hermes-agent/issues/164285) |
| #164266 | web_extract 拒绝路径 slug 以密钥前缀开头的公开新闻 URL | OPEN | 公开文章 URL（如 SK Hynix 新闻）因路径包含 `sk-` 被误判为 API Key/Token 而拦截 | 工具层安全过滤误杀正常公开内容，影响网页提取功能的可用性，P2 优先级 | [查看](https://github.com/NousResearch/hermes-agent/issues/164266) |
| #164323 | 支持 Linux ARMv7 / armv7l（install.sh 硬失败 "no pinned uv build"） | OPEN | Odroid XU4 等 32 位 ARM 单板机上安装脚本因缺少 pinned uv 构建而中断 | 反映社区对嵌入式/边缘设备部署 Hermes 的需求，属于安装与更新领域的功能缺口 | [查看](https://github.com/NousResearch/hermes-agent/issues/164323) |
| #164320 | Matrix 适配器忽略 homeserver 的 NO_PROXY | OPEN | Matrix 适配器解析代理时未传入 target_hosts，导致 NO_PROXY 环境变量失效 | 企业内网/代理环境下的集成问题，P2 优先级，影响跨平台消息网关的稳定性 | [查看](https://github.com/NousResearch/hermes-agent/issues/164320) |
| #164317 | 桌面端重构：代理的新建对话 (+) 无法拖拽到分割视图 | OPEN | 经典 shell 中可将新建对话按钮拖入工作区分割，重构后仅支持点击 | 桌面端工作流回归问题，直接影响多窗口/分屏办公体验 | [查看](https://github.com/NousResearch/hermes-agent/issues/164317) |
| #164318 | 桌面端重构：例行任务运行挤占代理概览页的最近活动 | OPEN | 定时任务会话占据 Recent activity 列表，真实对话被推离 | 概览页信息密度与优先级排序问题，影响用户快速定位最近对话 | [查看](https://github.com/NousResearch/hermes-agent/issues/164318) |
| #163838 | 在重构的 Agents 页面显示 Bot Mode 队列分段（与经典 Bots 窗格保持一致） | OPEN | 重构界面中机器人模式的文件夹/分段数据未显示，仅呈现扁平列表 | 用户对已有分组管理功能的迁移与平台化诉求，P3 功能需求 | [查看](https://github.com/NousResearch/hermes-agent/issues/163838) |
| #163560 | [Bug] 重构后的 Composer 中麦克风按钮打开语音设置菜单而非启动听写 | CLOSED | 重构桌面外壳中，麦克风按钮点击后展开语音设置而非直接开始录音 | 已关闭的语音输入交互 Bug，代表桌面端重构初期的典型交互回归 | [查看](https://github.com/NousResearch/hermes-agent/issues/163560) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #164329 | fix(desktop): 网关无响应时保留设备的聊天列表 | OPEN | 多设备场景下，若某设备暂时离线，侧边栏不再显示 "No chats yet"，恢复连接后聊天列表自动返回 | [查看](https://github.com/NousResearch/hermes-agent/pull/164329) |
| #164246 | 空闲聊天在提示缓存结束前压缩，状态栏显示新大小 | OPEN | 网关空闲聊天压缩检查频率从 5 分钟优化，避免缓存已失效才压缩，状态栏同步显示压缩后大小 | [查看](https://github.com/NousResearch/hermes-agent/pull/164246) |
| #164316 | fix(gateway): 空闲按需网关不再阻止后端迁移 | OPEN | `hermes gateway migrate --backends --apply` 不再因运行在服务外的空闲网关而阻塞，除非使用 `--force-interrupt` | [查看](https://github.com/NousResearch/hermes-agent/pull/164316) |
| #164325 | fix(gateway): 从事件循环外解析 Webhook 回复目标 | OPEN | 避免 `WebhookAdapter.send()` 在事件循环上同步执行数据库查询，提升网关响应性能 | [查看](https://github.com/NousResearch/hermes-agent/pull/164325) |
| #164326 | feat(desktop): 在重构的 Agents 页面和侧边栏显示 Bot Mode 队列分段 | OPEN | 实现 Issue #163838 的功能，恢复文件夹分组、折叠及代理移入/新建分组能力 | [查看](https://github.com/NousResearch/hermes-agent/pull/164326) |
| #164327 | feat(desktop): 截断标签悬停显示完整标题 (HADESK-415) | OPEN | 扩展 `OverflowTip` 组件，仅在文本实际截断时显示提示，支持侧边栏、子代理和 Tab 标签 | [查看](https://github.com/NousResearch/hermes-agent/pull/164327) |
| #164311 | fix(desktop): 标记提供商未连接的 MoA 槽位 | OPEN | 混合代理（MoA）设置页中，未连接服务的顾问/聚合器现在会显示未连接状态 | [查看](https://github.com/NousResearch/hermes-agent/pull/164311) |
| #164330 | feat(local-models): 将 Qwen4 35B-A3B 加入本地模型目录 | OPEN | 新增 Qwen4-35B-A3B 目录条目（Unsloth UD-Q4_K_M，双分片 + mmproj-BF16），支持视觉与 MTP  speculative 解码 | [查看](https://github.com/NousResearch/hermes-agent/pull/164330) |
| #163781 | fix(catalog): 将 Pushary 锁定到 1.0.17 | OPEN | 插件目录中 Pushary 从 1.0.14 更新至 1.0.17，恢复同一受限调用的待定审批并测量耗时 | [查看](https://github.com/NousResearch/hermes-agent/pull/163781) |
| #164290 | feat(desktop): 右侧面板采用线条揭示动画与绘制关闭 × | OPEN | 重构桌面端右侧 Sheet 的打开/关闭动画，使用 WAAPI 实现内容错位擦除与关闭按钮绘制效果 | [查看](https://github.com/NousResearch/hermes-agent/pull/164290) |

---

## 5. 功能需求趋势

从今日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **桌面端重构体验修复**：大量 Bug 与 Feature 集中于 redesigned desktop shell，包括拖拽分割、设置搜索可见性、Bot Mode 分段显示、侧边栏标签悬停提示等，说明用户正在从经典界面迁移并期待功能对等。
2. **跨平台与架构扩展**：ARMv7 Linux 安装支持（#164323）反映边缘设备/单板机部署需求；Doc-Chain Substrate RFC（#143379）则指向长期会话存储与压缩治理

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-05)

## 今日速览

过去24小时 OpenClaw 仓库未发布新版本，但社区活跃度保持在较高水平：共更新 4 个 Issue 和 20 个 Pull Request。核心关注点集中在 **Gateway 响应性优化**、**Web UI 布局稳定性** 以及 **工具调用/模型发现的边界情况修复** 上，多个 P2 级别问题已进入可合并状态。

---

## 版本发布

过去24小时内无新版本发布。

---

## 社区热点 Issues

过去24小时内更新的 Issue 共 4 条，全部列出如下：

| # | 标题 | 关键标签 | 为什么重要 | 链接 |
|---|------|----------|------------|------|
| #212707 | Pausing a stream watcher after its retries run out still shows its last failure as current | `P2`, `clawsweeper:source-repro`, `impact:ux-friction`, `🦞 diamond lobster` | 流监视器重试耗尽后暂停，界面仍显示最后一次失败为“当前”状态，可能误导运维判断服务健康度。已在 Windows Server 2025 + Node 24.22.1 上复现。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/212707) |
| #212718 | PostgreSQL chat search finds a message but hides the matching line after a long token | `clawsweeper:intake:bug`, `Behavior bug` | 聊天搜索能命中正确消息，但预览被长 token 截断，未显示包含关键词的实际行，影响检索体验。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/212718) |
| #212716 | Home and End sent to a Bash prompt do not move to the ends of the line | `clawsweeper:intake:bug` | xterm-256color PTY 下 Home/End 键被 Bash Readline 忽略或插入 stray `~`，影响终端交互的可用性。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/212716) |
| #212719 | ACP marks a partial Claude reply complete after reconnecting during a tool call | `Bug`, 关联 #211974 | ACP 桥接在工具调用期间重连时，编辑器可能只收到 Claude 回复的前几个词后即收到 `end_turn`，导致对话截断。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/212719) |

> 社区反应：当前 4 个 Issue 均为 `@roboclaw-bot` 自动创建，评论数较少（0-1 条），尚未形成广泛社区讨论，但多个带有 `diamond lobster` 和 `ux-friction` 标签，说明属于高优先级用户体验问题。

---

## 重要 PR 进展

从过去24小时更新的 20 个 PR 中，选取 10 个最具代表性的条目：

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #212231 | fix(tools): report refused tool calls as refused across MCP, Codex and tool rewraps | OPEN | 修复被拒绝的工具调用在 MCP HTTP、Codex 和工具重写路径中被误当作普通调用处理的问题，涉及会话状态与消息丢失风险，合并风险标记为兼容性与安全边界。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212231) |
| #212683 | fix: keep the Gateway responsive while sandbox commands stage their environment | OPEN | 解决 Docker 沙箱命令在暂存环境文件时同步阻塞 Gateway 线程的问题，避免慢挂载导致无关请求延迟。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212683) |
| #212701 | fix: keep the Gateway responsive during workspace writes | OPEN | 修复工作区写入路径在 Gateway 线程上同步遍历目录元数据的问题，提升并发写入下的响应性。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212701) |
| #212388 | fix: discover vLLM and SGLang models with configured headers | OPEN | 修复显式配置 vLLM/SGLang 提供商及其模型通配符时，发现列表遗漏自定义请求头，导致 401 且仅显示手动声明模型的问题。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212388) |
| #212706 | fix: count the tools Code Mode runs in Usage, not just exec | OPEN | 修复 Code Mode 下 Usage 页面仅统计 `exec` 调用而未统计代码单元内运行的工具，导致 Top Tools 数据不准。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212706) |
| #212703 | fix(cli): report written TTS metadata and correct the voice-note example | OPEN | 修复 `openclaw infer tts convert` 的 TTS JSON 输出及 CLI 示例中语音笔记文件后缀错误（应为 `.opus` 而非 `.ogg`）。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212703) |
| #212691 | fix: explain missing npm before a Gateway update starts | OPEN | 补充文档，说明 Linux 系统更新中 npm 检查通过但后续包准备阶段仍可能失败的原因，减少升级困惑。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212691) |
| #212715 | chore(ui): refresh control ui locales | CLOSED | 自动同步 Control UI 语言环境文件，不绕过受保护分支检查。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212715) |
| #212668 | feat: find commands, failures, and file activity in session history | OPEN | 新增会话历史中查找失败命令、文件活动的能力，支持原生和 Claude CLI 记录的差异化表示。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212668) |
| #211899 | fix: keep Updates controls steady while build details load | CLOSED | 修复 Updates 页面在构建详情加载后释放通道控件位置抖动的问题，提升窄屏下的操作稳定性。 | [查看 PR](https://github.com/openclaw/openclaw/pull/211899) |

---

## 功能需求趋势

从本期 Issues 与 PR 中提炼出的社区关注方向：

1. **Gateway 响应性与并发稳定性**  
   多个 PR（#212683、#212701）专注于消除 Gateway 线程上的同步文件系统/沙箱操作，表明社区对高并发下控制平面延迟的敏感度较高。

2. **模型提供商适配与发现**  
   #212388 针对 vLLM/SGLang 自定义请求头的模型发现修复，反映出社区对自托管模型网关的集成需求在增加。

3. **工具调用生命周期的准确性**  
   #212231（拒绝工具调用上报）与 #212719（ACP 部分回复标记完成）均指向工具调用状态机在跨提供商、跨重连场景下的鲁棒性。

4. **Web UI 布局抖动治理**  
   大量 CLOSED PR（#211899、#211881、#211861 等）集中在控件加载时的页面跳动修复，说明 UI 稳定性是当前的持续改进主题。

5. **CLI 与遥测数据准确性**  
   #212703（TTS 元数据与示例修正）、#212706（Code Mode 工具计数）显示社区对 CLI 输出与使用量统计精度的要求在提升。

---

## 开发者关注点

- **痛点：跨环境工具调用状态不一致**  
  MCP、Codex 与工具重写路径对“被拒绝”工具调用的处理不一致，可能导致会话状态损坏或消息丢失（#212231）。

- **痛点：终端与 PTY 交互边缘情况**  
  Home/End 键在 Bash Readline 下的异常行为（#212716）以及流监视器重试后状态显示错误（#212707），提示终端仿真与流控制模块仍需打磨。

- **高频需求：模型发现与自定义头支持**  
  开发者希望在配置 vLLM/SGLang 等自托管提供商时，自定义请求头能被模型发现流程正确传递（#212388）。

- **持续关注：UI 视觉稳定性**  
  从 Updates、Automations、Debug 到 Custodian 合成器，多个页面在异步数据加载时仍存在控件位置跳动，开发者希望在加载过程中保持布局锚定。

---

*注：本日报基于 GitHub 仓库 openclaw/openclaw 在 2026-12-04 至 2026-12-05 期间的公开 Issue 与 Pull Request 数据生成。*

:::
