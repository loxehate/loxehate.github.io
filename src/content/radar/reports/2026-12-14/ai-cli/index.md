---
title: "AI CLI 工具社区动态日报"
published: 2026-12-14
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-14

> 生成时间: 2026-12-14 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-14）

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单一对话助手”向“多代理协作平台”的深水区转型。各主流工具普遍进入功能补全与稳定性修复期，社区反馈高度集中在跨平台体验对齐、会话/项目管理、MCP 生态兼容性以及计费与配额透明度四个维度。桌面端（Electron/原生）与 CLI 端的功能差距成为普遍痛点，而安全沙箱、多租户隔离与企业级账户管理需求正在快速上升。整体呈现“版本发布频率放缓、Issue 与 PR 修复密集”的成熟期特征。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues（24h） | PR（24h） | Release（24h） | 主要活跃方向 |
|------|------|--------------|----------|--------------|------------|
| Claude Code | anthropics/claude-code | 50 | 0 | 无 | 计费异常、桌面端回归、MCP 沙箱、移动端 Remote Control |
| OpenAI Codex | openai/codex | 49 | 24 | 无 | 模型容量/配额、Windows 连接与沙箱、安全检查误报 |
| Gemini CLI | google-gemini/gemini-cli | 未披露总数（精选 10+） | 10+ | 夜间构建 v0.75.0-nightly | Subagent 稳定性、MCP 健壮性、VS Code 伴侣集成 |
| OpenCode | anomalyco/opencode | 19 | 50 | 无 | Rune Desktop 稳定性、工具调用可靠性、插件系统 |
| Hermes | NousResearch/hermes-agent | 13 | 50 | Canary v1.0.3+canary | 桌面端重构（Portal 侧边栏）、Windows/Linux 稳定性、MCP |
| OpenClaw | openclaw/openclaw | 11 | 50 | 无 | Windows 安装/更新、HAOS 部署、iOS 体验、Twilio 语音 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |

> 注：Gemini CLI 未在日报中披露 Issues 总数，仅列出精选热点；DeepSeek Reasonix 与 Deepseek Harness 过去 24 小时无社区活动。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重合的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **跨平台与桌面端体验对齐** | Claude Code、OpenAI Codex、Hermes、OpenCode | 移动端/桌面端功能缺失（如提示建议、侧边栏过滤、会话同步）；Windows 平台连接、沙箱、SSL 下载等平台特定稳定性问题 |
| **会话与项目管理增强** | Claude Code、OpenAI Codex、Hermes、OpenClaw | 历史对话导入项目、侧边栏 Recents 丢失、本地/云端会话过滤、多 Agent 会话分组与排序、Subagent 显示层级修正 |
| **MCP 与沙箱隔离优化** | Claude Code、Gemini CLI、Hermes、OpenCode | MCP 工具架构验证过严（特殊字符拒绝）、PID 命名空间隔离导致 Peer 通信失败、共享 `/tmp` 导致会话隔离失效、MCP 内容块空值保护 |
| **计费、配额与容量透明度** | Claude Code、OpenAI Codex、OpenCode | Max/Plus 计划计量异常快速下降、“Selected model is at capacity”误报、免费层配额重置失效、缺乏用量分解与预警机制 |
| **插件系统与可扩展性** | OpenCode、Gemini CLI、OpenClaw | 插件钩子暴露步骤历史、被动消息追加、插件运行时加固（防事件队列卡死、写逃逸）、MCP 服务器动态发现 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 企业级项目化工作流、MCP 生态、跨平台同步 | 付费专业开发者、团队协作场景 | 桌面端 + Web 端双轨，强调项目归属感与会话压缩状态可见性 |
| **OpenAI Codex** | 模型容量与配额管理、远程协作（Remote Control/handoff）、安全审计 | 个人开发者至企业级用户，重度依赖云端模型 | 桌面端为主，依赖 OpenAI 后端容量，安全检查（Guardian）策略严格 |
| **Gemini CLI** | Subagent 可靠性、AST 感知代码理解、IDE 深度集成 | 代码导航与重构场景，VS Code 用户 | 夜间构建迭代快，强调工具作用域限制与代码映射精度 |
| **OpenCode** | CLI 自动化可靠性、插件系统、Rune Desktop 桌面体验 | 脚本化/CI/CD 开发者、插件扩展爱好者 | Rust CLI 为核心，桌面端基于 CEF，强调可编程性与管道友好 |
| **Hermes** | 桌面端重构（Portal 侧边栏）、本地模型推理、语音会话（GPT-Live） | 桌面端重度用户、多 Agent 配置管理者、本地模型爱好者 | Electron 桌面外壳，支持自定义提供商与 Nous 工具网关，语音优先 |
| **OpenClaw** | 跨平台安装/卸载、边缘设备（HAOS/树莓派）部署、Twilio 语音集成 | 家庭自动化用户、边缘计算场景、语音交互开发者 | CLI 与 Add-on 混合部署，关注低配设备超时与路径长度限制 |

## 5. 社区热度与成熟度

- **高活跃、快速迭代**：OpenCode、Hermes、OpenClaw 均保持约 50 个 PR/24h 的修复节奏，Issue 与 PR 形成较好的闭环（如 OpenCode 的 #70789 ↔ #70790），维护团队响应及时，适合追求快速功能补全的早期采用者。
- **高 Issue 密度、低代码合入**：Claude Code（50 Issues / 0 PR）和 OpenAI Codex（49 Issues / 24 PR）反映出用户基数大，但核心缺陷（计费、容量、桌面回归）尚未通过代码层面快速修复，社区信任面临压力。
- **稳定发布、渐进优化**：Gemini CLI 仅发布夜间构建，PR 集中在防御性编程与 MCP 底层稳定性，处于“夯实基础”阶段，适合对稳定性要求高的生产环境试点。
- **停滞/低活跃**：DeepSeek Reasonix 与 Deepseek Harness 过去 24 小时无任何活动，社区关注度低或处于维护期，短期内功能迭代预期应谨慎。

## 6. 值得关注的趋势信号

1. **从“单模型对话”转向“多代理编排”**：Subagent 状态误报（Gemini CLI）、Parent chat 状态不一致（OpenClaw）、多 Agent 会话分组（Hermes）等问题集中爆发，表明行业正从单轮生成转向多代理协作，状态机可靠性成为核心竞争力。

2. **MCP 成为基础设施瓶颈**：Claude Code、Gemini CLI、Hermes 均出现 MCP 验证、OAuth、内容块空值、协议版本转发等问题，MCP 正从“实验性协议”变为“生产级基础设施”，对隔离性、安全性和向后兼容性提出更高要求。

3. **桌面端体验成为差异化战场**：Claude Code、OpenAI Codex、Hermes、OpenCode 均大量集中在桌面端回归缺陷、内置浏览器兼容性、Toast/侧边栏交互等细节，说明 CLI 工具的下一阶段竞争将在原生桌面集成而非纯终端体验。

4. **计费与配额信任危机**：Claude Code Max 计划计量异常、OpenAI Codex 容量与配额报告不一致、OpenCode 免费层配额重置失效，付费用户对“用量透明度”的敏感度极高，缺乏清晰计费分解与预警机制将直接影响留存。

5. **企业级安全与隔离需求上升**：PID 命名空间隔离、共享 `/tmp` 沙箱泄漏、安全检查误报（固件开发、凭证审查）等问题反映，AI CLI 工具正在渗透企业容器化和多租户环境，沙箱逃逸防护与细粒度权限策略将成为标配。

**对开发者的参考建议**：若选型偏向稳定生产环境，Gemini CLI 的夜间构建与防御性修复节奏更可靠；若需要高度可扩展的插件生态，OpenCode 和 OpenClaw 的 PR 密度更高；若核心场景是云端模型与远程协作，需重点评估 OpenAI Codex 和 Claude Code 的容量与计费稳定性；DeepSeek 系列工具目前社区活跃度不足，建议观望。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-14）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #525 Add pyxel skill for retro game development | 为 Python 复古游戏开发框架 Pyxel 提供构建、调试与玩法测试技能，涵盖 2D 游戏、Pyxel Cube、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发类技能需求；持续到 12 月仍在更新，显示社区对娱乐/创意类技能的长尾关注 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |
| 2 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 将 Notion 产品/技术规格拆解为 Claude Code 可执行的任务计划与验收标准；另附定量简历审计技能 | 企业文档转代码工作流；简历审计等垂直场景技能 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| 3 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 技能对 MCP 2.0+ 的兼容性，支持 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迭代导致的技能破坏性变更；社区对 MCP 工具链稳定性关注度高 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| 4 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 skill-creator 的触发评估机制，解决 Windows 下 subprocess 管道问题及运行时失败误判 | 技能创建工具链本身的可靠性；跨平台支持（Windows） | OPEN | [#1298](https://github.com/anthropics/skills/pull/1298) |
| 5 | #1703 Add md2video-audio skill | 基于 Marp 将 Markdown 文档直接编译为带真人感语音的 MP4 视频，零成本生成演示文稿 | 文档转多媒体内容；AI 生成内容的交付形式多样化 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |
| 6 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | Web3 智能合约审计技能，对 Solidity/Rust 合约进行静态分析，并将加密审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计；去中心化证明机制 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| 7 | #1980 webapp-testing: avoid shell=True in with_server.py | Web 应用测试技能安全加固，移除 `shell=True` 以避免命令注入风险（CWE-78） | 技能脚本安全性；供应链与执行环境安全 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |
| 8 | #1975 pptx: reject --cols below 1 in thumbnail.py | PPTX 缩略图生成技能参数校验，提前拒绝非法列数，避免 LibreOffice 渲染后报错 | 办公文档自动化技能的鲁棒性与边界处理 | OPEN | [#1975](https://github.com/anthropics/skills/pull/1975) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。部分 PR（如 #525、#1975）在 12 月仍有更新，说明维护活跃。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进诉求如下：

### 新 Skill 方向
1. **工作流自动化与文档转代码**  
   - `notion-spec-to-implementation`（#1245）：将产品规格自动转为可执行任务，体现社区对“需求→代码”端到端自动化的需求。
   - `compact-memory`（#1329）：面向长运行 Agent 的符号化紧凑状态记忆，解决上下文膨胀问题。

2. **代码审查与安全治理**  
   - `proofcore-contract-auditor`（#1771）：智能合约静态分析与链上审计证明。
   - `agent-governance`（#412）：AI Agent 系统的策略执行、威胁检测、信任评分与审计追踪。

3. **测试与质量保障**  
   - `webapp-testing` 系列（#1980, #1976, #1977）：Web 元素发现、缩略图生成、算法艺术等测试辅助技能。
   - `run_eval.py` 触发率问题（#556, #1352）：社区强烈希望技能触发评估工具更准确、可靠。

4. **文档与办公自动化**  
   - `docx`、`pptx`、`xlsx` 系列修复（#1792, #1975, #2019）：办公文档处理技能的稳定性与跨平台兼容性是高频痛点。
   - `md2video-audio`（#1703）：文档转视频与语音，内容交付形式多样化。

### 核心改进诉求
- **技能触发机制可靠性**：`run_eval.py` 在多 worker 下触发率近乎为零（#556, #1352），是社区最急需修复的基础设施问题。
- **跨平台支持**：Windows 下 `socket.AF_UNIX` 缺失（#1120）、subprocess 管道失效（#1298），跨OS兼容性成为技能落地的门槛。
- **安全与信任边界**：社区技能冒用 `anthropic/` 命名空间（#492），导致权限信任边界被滥用，急需命名空间治理与官方背书机制。
- **组织内技能共享**：目前需手动通过 Slack/Teams 传递 `.skill` 文件，社区期望 Claude.ai 原生支持组织级技能库与直接分享链接（#228）。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新最近，且功能完整，可能在近期落地：

| PR | 技能名称 | 潜力理由 | 状态 | 链接 |
|------|----------|----------|------|------|
| #525 | pyxel | 复古游戏开发是细分但活跃的创意领域；12 月仍在更新，维护者投入度高 | OPEN | [#525](https://github.com/anthropics/skills/pull/525) |
| #1245 | notion-spec-to-implementation / quantitative-resume-auditor | 企业级文档转代码与简历审计，直接对齐生产力场景，商业价值明显 | OPEN | [#1245](https://github.com/anthropics/skills/pull/1245) |
| #1742 | mcp-builder (MCP 2.0 兼容修复) | MCP 协议已升级至 2.0，此修复直接影响所有基于 MCP Builder 的技能可用性，优先级高 | OPEN | [#1742](https://github.com/anthropics/skills/pull/1742) |
| #1703 | md2video-audio | 零成本 Markdown 转视频，填补文档转多媒体的空白，创意传播场景需求强 | OPEN | [#1703](https://github.com/anthropics/skills/pull/1703) |
| #1771 | proofcore-contract-auditor | Web3 审计是高客单价垂直领域，链上证明机制具有技术差异化 | OPEN | [#1771](https://github.com/anthropics/skills/pull/1771) |
| #1980 | webapp-testing (shell=True 安全修复) | 涉及命令注入漏洞（CWE-78），安全补丁通常审核优先级较高 | OPEN | [#1980](https://github.com/anthropics/skills/pull/1980) |

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建一个可信、跨平台、易于组织内共享的技能基础设施，并在此基础上丰富文档转代码、安全审计、办公自动化等垂直场景的实用技能。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-14  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，也无新的 Pull Request 合并或更新。社区活动集中在 Issue 反馈层面，共 50 条 Issue 更新，其中计费异常、桌面端回归缺陷、MCP 沙箱隔离及移动端 Remote Control 功能缺失成为开发者关注的焦点。

---

## 2. 版本发布

过去 24 小时内无新版本发布，该部分暂无内容。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数及问题严重性）筛选：

| # | 标题 | 状态 | 核心指标 | 为什么重要 | 链接 |
|---|------|------|----------|------------|------|
| #108272 | Max 周度计量消耗异常：相同 Opus 5.5 用量下，计量下降速度比上周快 5-7 倍 | OPEN | 8 评论 / 6 👍 | 付费用户（Max 计划，200 美元/月）报告计费异常，74% 额度在 3 天内耗尽，直接影响用户付费信任与成本可控性，属高优先级计费缺陷。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/108272) |
| #97410 | [FEATURE] 移动端 Remote Control：未显示提示建议 | OPEN | 11 评论 / 14 👍 | 移动端（iOS/Android）Remote Control 功能缺失提示建议，影响远程编程场景下的体验完整性，是跨平台功能对齐的关键缺口。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/97410) |
| #103745 | 无法将历史记录中的对话添加到项目 | OPEN | 8 评论 / 0 👍 | Web 端用户无法将历史对话导入项目，影响多会话管理与项目化工作流，属核心协作功能缺陷。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/103745) |
| #106092 | 桌面应用不再显示对话是否已被压缩（回归缺陷） | OPEN | 7 评论 / 0 👍 | 桌面端 Code 标签页丢失会话压缩状态提示，用户无法感知上下文窗口状态，属桌面端回归问题，需尽快修复。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/106092) |
| #92648 | 有效 MCP 工具被静默丢弃：API 架构验证拒绝包含 `[]` 的属性名 | CLOSED | 7 评论 / 0 👍 | MCP 工具因属性名含 `[]` 被架构验证拒绝，影响 Linux + VS Code 环境下的 MCP 扩展兼容性，已关闭但反映 MCP 协议验证仍需优化。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/92648) |
| #112074 | 升级后项目线程不再出现在侧边栏 Recents 列表 | OPEN | 2 评论 / 1 👍 | 侧边栏最近项目列表丢失，用户失去快速返回最近工作的入口，影响项目化工作流效率。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/112074) |
| #108495 | Peer 消息（ListAgents/SendMessage）假设共享 PID 命名空间和 `/tmp`，PID 隔离会话间失败 | OPEN | 3 评论 / 0 👍 | Linux 容器化/沙箱环境下，Agent 间通信因 PID 命名空间隔离失效，影响多 Agent 协作与沙箱化部署场景。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/108495) |
| #108316 | 沙箱 Bash 将 cwd 文件写入共享 `/tmp/claude-<uid>` 根目录，会话无法隔离 | CLOSED | 3 评论 / 1 👍 | macOS 沙箱模式下，Bash 工作目录追踪文件写入账号级临时目录，导致多会话间隔离失效，涉及安全与多租户使用场景。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/108316) |
| #109768 | claude.ai GitHub 仓库访问批准对话缺少“始终允许”选项 | CLOSED | 2 评论 / 0 👍 | 每次附加 GitHub 仓库都需重复确认，缺乏“始终允许”选项，影响频繁使用 GitHub 集成的开发者效率。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/109768) |
| #104655 | 桌面端 Code 标签页：恢复本地 vs 云端会话的侧边栏过滤器 | CLOSED | 2 评论 / 2 👍 | 用户希望恢复按运行位置（本地/云端）过滤会话的功能，反映桌面端会话管理粒度需求。 | [查看 Issue](https://github.com/anthropics/claude-code/issues/104655) |

---

## 4. 重要 PR 进展

过去 24 小时内，**无 Pull Request 更新或合并**。仓库代码层面暂无新增合入记录，社区贡献主要集中在 Issue 讨论与缺陷反馈。

---

## 5. 功能需求趋势

从近 24 小时更新的 50 条 Issue 中，可提炼出以下社区关注的功能方向：

1. **跨平台与移动端体验对齐**  
   移动端 Remote Control 功能不完整（如提示建议未显示）、桌面端侧边栏过滤器缺失，用户期望 iOS/Android 与桌面端功能保持一致。

2. **项目化与会话管理增强**  
   历史对话加入项目、侧边栏 Recents 列表丢失、本地/云端会话过滤，表明开发者希望更强的项目归属感与会话检索能力。

3. **MCP 与沙箱隔离优化**  
   MCP 工具架构验证过严、PID 命名空间隔离导致 Peer 消息失败、沙箱 Bash 缓存目录共享等问题，反映社区对容器化、多租户及 MCP 插件生态的兼容性要求较高。

4. **GitHub 集成与权限管理**  
   缺少“始终允许”GitHub 仓库访问选项，用户希望减少重复确认，提升 CI/CD 与代码仓库集成的流畅度。

5. **桌面端稳定性与回归问题修复**  
   会话压缩状态不显示、Auto-fix 不唤醒会话、模型输出原始 HTML 标签等桌面端回归缺陷，是用户体验的高频痛点。

---

## 6. 开发者关注点（痛点与高频需求）

### 核心痛点
- **计费透明度与异常**：Max 计划用户反馈周度计量异常快速下降，缺乏清晰的用量分解与预警机制，付费用户信任受挑战。
- **桌面端回归缺陷**：多个桌面端功能（会话压缩提示、Auto-fix 唤醒、侧边栏过滤）在升级后出现回归，影响日常开发流程。
- **沙箱与多会话隔离**：Linux/macOS 环境下，PID 命名空间、共享 `/tmp` 目录导致会话间隔离失效，影响企业级及容器化部署场景。

### 高频需求
- **移动端功能补全**：Remote Control 在 iOS/Android 上的提示建议、项目同步等功能亟待补齐。
- **会话与项目管理**：恢复侧边栏 Recents、支持多仓库云端会话、按本地/云端过滤等会话组织能力需求强烈。
- **MCP 生态兼容性**：放宽 API 架构验证对特殊字符（如 `[]`）的限制，修复 MCP 订阅流退出阻塞（~4s 卡顿），提升插件兼容性。
- **GitHub 集成便捷性**：增加“始终允许”仓库访问选项，减少重复弹窗确认。

---

**报告生成时间**: 2026-12-14  
**数据覆盖范围**: 2026-12-13 至 2026-12-14 的 GitHub 仓库活动

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-14  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

过去24小时内，OpenAI Codex 仓库未发布新版本，但社区活跃度依然很高，共更新 49 条 Issue 和 24 条 PR。核心矛盾集中在 **模型容量/配额异常（"Selected model is at capacity"）**、**Windows 平台连接与沙箱问题**、以及 **安全检查误拦截** 三个方面，开发者反馈强烈，多个高评论 Issue 仍未得到官方回复。

---

## 2. 版本发布

过去24小时内无新 Release 发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #64618 | [Windows][Codex Desktop] 重复容量错误与 329–359s 服务端重试延迟 | Windows 11 上，尽管拥有 Plus 配额，仍反复出现容量错误和长达数分钟的重试延迟，影响 gpt-6.2-sol、gpt-6-luna 等模型。 | 评论数最高（65 条），用户集中反馈在 Windows 桌面端的连接稳定性问题，亟待官方回应。 | https://github.com/openai/codex/issues/64618 |
| #20500 | Feature request: 支持每个应用/连接器多个命名账户 | 请求在同一 App/Connector 下连接多个独立授权账户，支持显式账户选择与严格隐私边界。 | 36 条评论、118 👍，是社区点赞最高的功能需求，体现企业/多账户场景的迫切需求。 | https://github.com/openai/codex/issues/20500 |
| #46182 | 桌面应用：归档的 Codex 云任务无删除操作，仅支持取消归档 | 用户希望在“归档聊天”界面永久删除单个云任务，目前仅提供 Unarchive，无法满足数据清理需求。 | 33 条评论、21 👍，长期未解决的产品体验缺口。 | https://github.com/openai/codex/issues/46182 |
| #67099 | ChatGPT 项目和聊天出现在 Windows Codex 侧边栏 | 切换到 Codex 后，侧边栏“项目”和“置顶”区仍显示普通 ChatGPT 项目/聊天，导致工作空间混淆。 | 17 条评论，8 👍，Windows 桌面端 UI 隔离问题。 | https://github.com/openai/codex/issues/67099 |
| #31110 | 远程控制因 Cloudflare-HTML-challenge 失败 | Remote Control 报错 "couldn't check security requirements"，疑似 Cloudflare 挑战页面拦截了连接。 | 13 条评论，8 👍，跨平台远程协作的关键阻塞点。 | https://github.com/openai/codex/issues/31110 |
| #40879 | Codex Remote handoff 提示 "Paginated chats cannot be continued on another host yet" | 用户无法在不同主机间继续分页聊天，影响 Mac 与其他设备间的工作流迁移。 | 11 条评论，9 👍，远程会话迁移功能的局限性。 | https://github.com/openai/codex/issues/40879 |
| #67623 | 所有模型持续 "Selected model is at capacity" 错误，任务在 30–100+ 分钟后死亡 | Plus 订阅用户在 Sol/Terra/Luna 全系模型上反复遇到容量错误，重连耗尽 5/5 次机会后任务直接中断。 | 新建于 12-13，已有 6 条评论，反映近期服务端容量压力集中爆发。 | https://github.com/openai/codex/issues/67623 |
| #67089 | 持续 "Selected model is at capacity"，retry-after ~365s，配额仅 1–6% | 单账户在所有模型上均遇到服务器过载，尽管配额使用率极低，疑似计费/配额系统回归。 | 6 条评论，与 #67623 形成“容量 vs 配额报告不一致”的双重困境。 | https://github.com/openai/codex/issues/67089 |
| #66949 | 重置后严重使用量耗尽与配额报告不一致，疑似 12 月会计迁移回归 | 用户怀疑 12 月底的会计系统迁移导致配额异常扣减，使用量数据与实际不符。 | 6 条评论，涉及计费信任问题，需官方澄清。 | https://github.com/openai/codex/issues/66949 |
| #56252 | 安全检查误报 "This content can’t be shown" | 授权的网络安全相关请求被误拦截，提示申请 Daybreak 以获取更广泛访问权限。 | 9 条评论，2 👍，安全策略误杀开发者合法场景的典型案例。 | https://github.com/openai/codex/issues/56252 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #31911 | Propagate turn metadata to standalone web search | OPEN | 为独立 Web 搜索工具调用附加 per-turn Responses API 元数据，并在请求头 `x-codex-turn-metadata` 中转发，同时增加端到端回归测试。 | https://github.com/openai/codex/pull/31911 |
| #67749 | Use the same side chat archive prompt for `Ctrl+C` and `/archive` | CLOSED | 统一侧边聊天的归档确认逻辑，`Ctrl+C` 与 `/archive` 行为一致；优化警告与选择项不适配时的 UI 表现。 | https://github.com/openai/codex/pull/67749 |
| #67747 | Keep Cloud voice calls bound to their owning backend and account | CLOSED | 修复语音通话跨工作空间/后端绑定异常，防止 TUI 显示错误后端，避免 Cloud 附加时阻塞语音/挂断请求。 | https://github.com/openai/codex/pull/67747 |
| #67745 | Detect system sleep during TUI calls on macOS | CLOSED | macOS TUI 新增系统休眠监听（`powerd` 通知），避免唤醒后收到错误断连或计算错误的会话时长。 | https://github.com/openai/codex/pull/67745 |
| #67743 | Handle existing realtime voice calls in the Cloud app-server client | CLOSED | Cloud 客户端通过独立信令连接处理现有实时语音通话，支持通话期间文本回合继续，并传递语音通知与字幕。 | https://github.com/openai/codex/pull/67743 |
| #67735 | Use the live model catalog for managed Guardian reviews | CLOSED | 企业托管 Guardian 策略改为使用实时模型目录，避免缓存的审核元数据过时导致策略模板或拒绝阈值失效。 | https://github.com/openai/codex/pull/67735 |
| #67732 | Handle Linux system sleep during TUI voice sessions | CLOSED | Linux TUI 新增 `logind` 休眠通知监听，防止系统休眠期间被错误计入语音会话时长。 | https://github.com/openai/codex/pull/67732 |
| #22416 | [codex] Fix macOS sandbox platform allowances for document rendering | CLOSED | 修复 macOS Seatbelt 沙箱策略，允许 LibreOffice 等文档渲染工具在 headless 模式下初始化 AppKit/CoreServices。 | https://github.com/openai/codex/pull/22416 |
| #67700 | Skip unnecessary Git enrichment and hide Git consoles on Windows | CLOSED | Windows 下跳过回放、历史注入、关闭等上下文的 Git 丰富处理，并隐藏 Git 控制台，减少不必要的噪声。 | https://github.com/openai/codex/pull/67700 |
| #67699 | End active TUI voice sessions when Windows goes to sleep | CLOSED | Windows 系统挂起时立即结束活跃 TUI 语音会话，避免连接错误掩盖结束原因，并防止会话时长虚高。 | https://github.com/openai/codex/pull/67699 |

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **多账户与工作空间隔离**：#20500（多命名账户支持）和 #67099（侧边栏 ChatGPT/Codex 混淆）表明，开发者需要更清晰的账户切换、工作空间隔离与隐私边界。
2. **配额与容量透明度**：#67623、#67089、#66949、#67552 集中反映“容量错误”与“配额报告不一致”，用户希望获得更准确的使用量追踪与重置机制说明。
3. **跨平台远程协作**：#31110（Cloudflare 挑战阻断远程控制）、#40879（跨主机会话迁移受限）显示远程 handoff 和多设备协作仍是痛点。
4. **安全策略误报优化**：#56252、#65769、#66667、#67777 均涉及安全检查误杀合法开发场景（固件开发、凭证锁代码审查等），社区呼吁更精细的策略例外机制。
5. **桌面端产品体验细节**：#46182（归档任务无删除操作）、#39233（项目聊天无法重新固定）、#66537（听写失焦）等，反映桌面应用的日常交互仍需打磨。

---

## 6. 开发者关注点

- **服务端容量与配额系统不稳定**：大量用户在 Plus/Pro 订阅下遇到 "Selected model is at capacity"，且重试延迟长达 5–6 分钟，任务频繁中断，严重影响生产力。
- **Windows 平台特有问题**：反复出现的 UAC 提示（#54441）、本地 PC 离线（#49626）、MXC 进程安全环境创建失败（#67604）、图像附件不可用（#53383），表明 Windows 桌面端稳定性有待提升。
- **安全检查误报阻碍合法开发**：嵌入式固件、代码审查、凭证管理等场景被误判

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-14)

## 今日速览

Gemini CLI 今日发布夜间构建版本 `v0.75.0-nightly.20261213`，社区围绕 **Subagent（子代理）稳定性** 与 **MCP（模型上下文协议）健壮性** 展开密集讨论与修复。开发者反馈的核心痛点集中在子代理挂起、状态误报、以及 MCP 工具调用中的空值与异常处理上。

---

## 版本发布

**v0.75.0-nightly.20261213.g2ecf9dce4**  
- 发布类型：夜间构建（Nightly）  
- 完整变更日志：[查看对比](https://github.com/google-gemini/gemini-cli/compare/v0.75.0-nightly.20261212.g2ecf9dce4...v0.75.0-nightly.20261213.g2ecf9dce4)  
- 相关自动化 PR：#30794（版本号自动 bump）

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/类型 | 评论 | 核心关注点 | 链接 |
|---|------|------------|------|-----------|------|
| #22323 | Subagent recovery after MAX_TURNS 报告为 GOAL 成功，掩盖中断 | P1 / bug | 14 | 子代理达到最大轮次后仍返回 `status: "success"`，导致中断被掩盖，影响任务可靠性 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent 挂起 | P1 / bug | 8 | 通用代理在处理简单操作（如创建文件夹）时无限挂起，需手动取消 | [查看](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | 基于 Zero-Dependency OS Sandboxing 的 Bash 亲和性路由 | P2 / enhancement | 9 | 探索让模型更安全地使用原生 POSIX 工具（grep/sed/awk 等）探索代码库 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | 评估 AST 感知的文件读取、搜索与代码映射 | P2 / feature | 7 | 探索 AST 感知工具是否能减少读取偏差、降低 Token 消耗并提升代码导航精度 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini 不足够使用技能与子代理 | P2 / bug | 7 | 模型不会主动调用自定义技能（如 gradle、git）和子代理，需显式指令才触发 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22232 | browser_agent 弹性：自动会话接管与锁恢复 | P3 / feature | 7 | 浏览器代理在遇到锁定的配置文件时采用 fail-fast 策略，缺乏自动恢复机制 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22267 | Browser Agent 忽略 settings.json 覆盖（如 maxTurns） | P2 / bug | 5 | 浏览器子代理未正确读取全局/项目级 settings.json 配置 | [查看](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #24246 | 超过 128 个工具时遇到 400 错误 | P2 / bug | 3 | 工具数量过多导致请求失败，需要更智能的工具作用域限制 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |
| #22672 | 代理应阻止/劝阻破坏性行为 | P2 / customer-issue | 4 | 模型可能执行 `git reset --force` 等危险操作，缺乏安全提示与拦截 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #21983 | browser subagent 在 Wayland 下失败 | P1 / bug | 4 | 浏览器子代理在 Wayland 显示服务器环境下无法正常工作 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心修复/功能 | 链接 |
|---|------|------|--------------|------|
| #30710 | fix(vscode-ide-companion): 文件夹删除/重命名时更新打开的文件 | 修复 | 修复 VS Code 伴侣在文件夹删除/重命名后，IDE 上下文中仍保留旧路径或已删除文件的问题 | [查看](https://github.com/google-gemini/gemini-cli/pull/30710) |
| #30806 | fix(core): 对 MCPOAuthProvider 中无效 issuer URL 抛出上下文错误 | 修复 | 为 `new URL(issuer)` 增加 try/catch，避免原始 `ERR_INVALID_URL` 异常暴露给用户 | [查看](https://github.com/google-gemini/gemini-cli/pull/30806) |
| #30805 | fix(core): 防御 MCP 内容块为 null 或非对象 | 修复 | 在 `transformMcpContentToParts` 等函数中增加空值保护，防止 MCP 工具执行时抛出未处理的 TypeError | [查看](https://github.com/google-gemini/gemini-cli/pull/30805) |
| #30803 | fix(core): 防御 McpComplianceTransport 中 null result 和 content 项 | 修复 | 针对 JSON-RPC 响应中 `result: null` 或 `content: [null]` 的情况增加同步访问保护 | [查看](https://github.com/google-gemini/gemini-cli/pull/30803) |
| #30802 | fix(core): list_background_processes 显示退出码或信号 | 修复 | 确保后台进程列表只显示退出码或终止信号，避免 `(Exit Code: null)` 等误导性输出 | [查看](https://github.com/google-gemini/gemini-cli/pull/30802) |
| #30564 | perf(telemetry): 缓存 Windows 启动时检测到的 GPU 型号 | 性能 | 减少 Windows 启动时调用 `systeminformation.graphics()` 带来的 8 个 GPU 相关 PowerShell 子进程开销 | [查看](https://github.com/google-gemini/gemini-cli/pull/30564) |
| #30756 | fix(core): 从 MCP OAuth 挑战中请求 scope | 修复 | 按 401 挑战 → 受保护资源 `scopes_supported` → 授权服务器 `scopes_supported` 的顺序回退获取 scope | [查看](https://github.com/google-gemini/gemini-cli/pull/30756) |
| #30801 | fix(core): 通过合规传输转发协商的 MCP 协议版本 | 修复 | 修复 Streamable HTTP 服务器因未收到协商的协议版本而拒绝 `tools/list` 的问题 | [查看](https://github.com/google-gemini/gemini-cli/pull/30801) |
| #30798 | fix(vscode-ide-companion): Windows 上不区分大小写匹配 fsPath | 修复 | 修复 Windows 文件系统路径大小写不一致导致的文件匹配失败 | [查看](https://github.com/google-gemini/gemini-cli/pull/30798) |
| #30796 | fix(core): 在混合模型回合中识别工具调用 | 修复 | 当模型回合同时包含文本/思考和函数调用时，正确匹配响应，避免路由模型历史中出现未匹配的调用 | [查看](https://github.com/google-gemini/gemini-cli/pull/30796) |

---

## 功能需求趋势

从近 24 小时的 Issues 和 PR 中，可以清晰识别出社区关注的四个功能方向：

1. **子代理（Subagent）可靠性与可见性**  
   多个高优先级 Issue 指向子代理状态误报（#22323）、通用代理挂起（#21409）、技能调用不足（#21968）以及子代理轨迹可见性（#22598）。社区希望子代理能更稳定地执行任务，并准确反馈终止原因。

2. **MCP（模型上下文协议）健壮性**  
   PR 集中在 MCP OAuth 认证、内容块空值保护、协议版本转发等底层稳定性修复上，说明 MCP 生态的扩展正在暴露更多边界情况，亟需防御性编程。

3. **IDE 深度集成（VS Code 伴侣）**  
   针对文件夹重命名/删除后的上下文同步、Windows 路径大小写匹配等问题的修复，表明 IDE 插件的体验打磨成为当前重点。

4. **AST 感知与代码理解增强**  
   #22745、#22746、#22747 等 Issue 探索使用 AST 感知工具进行更精确的代码读取、搜索和映射，旨在降低 Token 消耗并提升代码导航质量。

---

## 开发者关注点（痛点与高频需求）

- **子代理状态不准确**：子代理在触发 `MAX_TURNS` 限制后仍上报 `GOAL` 成功，导致上层任务无法感知中断，需修复状态回传逻辑。
- **通用代理挂起**：在执行简单文件系统操作时无响应，严重影响可用性，建议增加超时机制或降级处理。
- **MCP 工具调用脆弱性**：空内容块、null result、无效 issuer URL 等异常输入易导致未处理异常，开发者呼吁更完善的防御性编程。
- **配置覆盖不生效**：Browser Agent 等子代理忽略 `settings.json` 中的 `maxTurns` 等覆盖配置，配置优先级机制需要统一。
- **破坏性操作缺乏防护**：模型可能执行 `git reset --force` 等危险命令，社区期望增加安全拦截或确认机制。
- **Windows 平台体验**：路径大小写不敏感匹配、GPU 检测子进程开销大等平台特定问题仍需持续优化。

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-14)

## 今日速览

OpenCode 社区今日无新版本发布，但活跃度保持高位：19 个 Issue 和 50 个 PR 在过去 24 小时内更新。社区核心关注点集中在 **桌面端（Rune Desktop）稳定性**、**核心工具调用可靠性** 以及 **插件系统扩展性** 三个方向，其中免费层配额问题（#59387）继续以 458 条评论占据社区讨论热度。

## 版本发布

过去 24 小时内无新版本 Release。

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 关注理由 |
|---|------|------|----------|----------|
| [#59387](https://github.com/anomalyco/opencode/issues/59387) | [zen] Free tier issues: read this first | OPEN | 免费层配额超限、重置失效、桌面版本过期提示等问题的主跟踪楼 | 社区最大热点，458 条评论，持续数月未完全解决，直接影响免费用户体验 |
| [#65790](https://github.com/anomalyco/opencode/issues/65790) | desktop: Google Cloud sign-in rejected after 2.4.0 | OPEN | 2.4.0 更新后 macOS 上 Google Cloud 登录被拒，内置 Chrome 导入也失败 | 2.4.0 版本回归问题，涉及身份认证和浏览器集成，已在今日更新 |
| [#67809](https://github.com/anomalyco/opencode/issues/67809) | app: Stop takes about a second to put the prompt back | OPEN | 按 Escape 或 Stop 后，提示词约 1 秒才回到作曲桌 | 桌面端交互延迟，影响操作流畅度，15 条评论显示社区关注度 |
| [#66160](https://github.com/anomalyco/opencode/issues/66160) | desktop: built-in browser fails Cloudflare Turnstile | OPEN | 内置浏览器无法通过 ANEP 门户的 Cloudflare Turnstile 验证 | 内置浏览器兼容性瓶颈，与外部浏览器形成对比，今日更新 |
| [#57344](https://github.com/anomalyco/opencode/issues/57344) | Code Mode: model writes tool call markup as plain text | OPEN | Code Mode 下模型将工具调用写为纯文本，导致调用被丢弃 | 核心功能缺陷，直接导致 Code Mode 步骤空转，持续近两月未解决 |
| [#70775](https://github.com/anomalyco/opencode/issues/70775) | core: revert + switch-back leaves stale divider | OPEN | 切换模型/思维等级后 revert 再切回，会残留过时的 "Switched to" 分割线 | 会话状态管理缺陷，今日新增，已有对应修复 PR #70792 |
| [#70762](https://github.com/anomalyco/opencode/issues/70762) | webfetch URL rule case, MCP deny on reload | OPEN | webfetch 拒绝规则对 URL 大小写敏感；MCP 重载后拒绝失效 | 配置规则一致性问题，涉及安全策略和 MCP 生态 |
| [#70764](https://github.com/anomalyco/opencode/issues/70764) | cli: opencode run writes failed draft to stdout before retry | OPEN | 重试成功后，stdout 文件包含部分失败答案和完整答案混合 | CLI 输出可靠性问题，影响自动化脚本和管道使用 |
| [#70785](https://github.com/anomalyco/opencode/issues/70785) | read: a file with one very long line fails | OPEN | 单行超长文件（如 57 KB 单行 JSON）读取失败，不返回截断页 | 工具鲁棒性问题，影响日志和大文件处理场景 |
| [#70789](https://github.com/anomalyco/opencode/issues/70789) | session-view: denied shell tool call still counted as ran | OPEN | 拒绝的 shell 工具调用未执行，但活动摘要仍显示 "Ran 1 command" | 统计指标不准确，已有修复 PR #70790 跟进 |

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复内容 |
|---|------|------|--------------|
| [#70758](https://github.com/anomalyco/opencode/pull/70758) | feat(release): modular unified Rune desktop release pipeline | OPEN | 完成 OpenCode Desktop (Rune) 模块化统一发布流水线，基于 opencode.ai/update |
| [#69799](https://github.com/anomalyco/opencode/pull/69799) | feat: turn /btw into side threads you can follow up in | OPEN | `/btw <question>` 启动可跟进的侧边线程，增强会话分支能力 |
| [#70778](https://github.com/anomalyco/opencode/pull/70778) | feat(plugin): expose visible step history and append passive messages | OPEN | 为插件钩子暴露可见步骤历史列表，支持追加被动系统消息 |
| [#70792](https://github.com/anomalyco/opencode/pull/70792) | fix(core): preserve active switch rows after revert commit | OPEN | 修复 revert 提交后活跃切换行丢失，关闭 #70775 |
| [#70790](https://github.com/anomalyco/opencode/pull/70790) | fix(session-view): do not count permission-declined shell calls | OPEN | 拒绝的 shell 工具调用不再计入 "Ran commands"，关闭 #70789 |
| [#70788](https://github.com/anomalyco/opencode/pull/70788) | fix(desktop): show new session drafts first in sidebar | OPEN | 修复新会话草稿在侧边栏排序问题，关闭 #66968 |
| [#70783](https://github.com/anomalyco/opencode/pull/70783) | fix(desktop): pin toasts to the bottom corner | CLOSED | 将桌面 Toast 固定在右下角，不再随作曲桌高度变化，关闭 #70780 |
| [#70782](https://github.com/anomalyco/opencode/pull/70782) | fix(desktop): harden plugin effect drains, path validation | CLOSED | 加固桌面插件运行时：防止事件队列卡死、符号链接写逃逸、TOCTOU 竞争等 |
| [#70774](https://github.com/anomalyco/opencode/pull/70774) | fix(desktop): copy selected browser text via native CEF DOM visitor | CLOSED | 修复侧边栏浏览器中 Ctrl+C/Cmd+C 复制选中文本失效问题 |
| [#70768](https://github.com/anomalyco/opencode/pull/70768) | fix(cli-rs): keep turn durations stable across pagination | CLOSED | 修复 Rust CLI 长会话分页时 turn duration 抖动回归问题 |

## 功能需求趋势

从今日 Issues 和 PR 中提炼，社区最关注的功能方向包括：

1. **侧边会话与线程管理**：`/btw` 侧边线程（#69799）、会话草稿可视化指示器（#70776）、步骤历史暴露给插件（#70778），表明用户希望在单个会话中更灵活地管理多线程上下文。
2. **桌面端（Rune）体验打磨**：Toast 位置修复（#70783）、Escape 停止会话范围扩大（#67582）、自动压缩阈值设置（#67583）、macOS 原生文本选择（#70757），桌面端交互细节成为持续优化重点。
3. **插件系统与可扩展性**：插件钩子能力增强（#70778）、插件运行时加固（#70782），社区正在推动 OpenCode 向可插拔的 AI 开发平台演进。
4. **CLI 自动化可靠性**：`opencode run` 输出一致性（#70764）、无效 flag 日志（#70554）、turn duration 稳定性（#70768），面向脚本化和 CI/CD 场景的需求明显。

## 开发者关注点

**高频痛点：**
- **免费层配额与订阅问题**：#59387 仍是社区最大未解决痛点，大量用户反馈配额重置失效和订阅状态不同步。
- **桌面端内置浏览器兼容性**：Google Cloud 登录失败（#65790）、Cloudflare Turnstile 验证失败（#66160），说明内置浏览器在身份认证和反机器人验证方面仍有缺陷。
- **Code Mode 工具调用可靠性**：模型将工具调用写为纯文本导致调用丢失（#57344），直接影响代理式编程体验。
- **会话状态一致性**：系统提示词日期过期（#70687）、revert 后残留分割线（#70775）、后台作业 ID 重复报告（#70787），均指向会话状态机需要进一步加固。

**开发者反馈倾向：**
社区更倾向于通过 Issue 跟踪 + 对应 PR 修复的闭环模式处理缺陷（如 #70789 ↔ #70790，#70775 ↔ #70792），且大量修复 PR 集中在 2026-12-13 当天创建并更新，显示维护团队响应节奏较快。

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-14  
**仓库**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-13 发布了 Canary 版本 **v1.0.3+canary.20261213T065224Z**，主要面向桌面端用户。过去 24 小时社区活跃度较高，共更新 13 个 Issue 和 50 个 PR，核心讨论集中在桌面端重构（Portal 侧边栏、会话分组、模型选择器）、Windows/Linux 平台稳定性（更新崩溃、SSL 下载、主进程卡死）以及 MCP 与本地模型推理配置等方面。

---

## 2. 版本发布

**Hermes Agent v1.0.3+canary.20261213T065224Z**  
- 发布时间：2026-12-13  
- 发布渠道：Canary  
- 下载：提供 macOS Apple Silicon (M-series) DMG 包，详见 [Release 页面](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261213T065224Z-v1.0.3)  
- 注：当前发布信息未附详细变更日志，建议关注后续稳定版本的完整 Release Notes。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 类型 | 核心内容 | 社区反应 | 链接 |
|---|------|------|----------|----------|------|
| #49422 | 希望能自行设置 Enter 换行、Ctrl+Enter 发送 | Feature | 桌面端快捷键自定义，参照微信/QQ/飞书等即时通讯软件，避免误触发送 | 创建于 6 月，持续更新至 12 月，14 条评论，9 👍，社区长期关注的 UX 改进 | [查看](https://github.com/NousResearch/hermes-agent/issues/49422) |
| #162911 | Desktop (redesign) - portal 侧边栏丢失分组/排序控制，每个 Agent 仅显示 3 个聊天 | Bug | 重构后的 Portal 桌面外壳移除了经典侧边栏的筛选/排序功能，且每个 Agent 聊天数上限为 3，重度多 Agent 用户查找会话需多次点击 | 10 条评论，3 👍，设计回归类诉求集中 | [查看](https://github.com/NousResearch/hermes-agent/issues/162911) |
| #148036 | Linux: `hermes update` 在桌面运行时导致崩溃，GPU 进程不可用 (SIGTRAP) | Bug | Linux 下从 git 安装运行更新时，运行中的桌面实例崩溃并核心转储，Chromium 尝试重启网络/GPU 进程失败 | 8 条评论，影响 Linux 桌面用户的更新体验 | [查看](https://github.com/NousResearch/hermes-agent/issues/148036) |
| #167238 | Desktop (redesign) - 按 Agent/会话/项目分组，并增加全局状态排序，将 "需输入" 会话置顶 | Feature | 用户管理约 7 个 Agent 配置和 6 个项目，期望侧边栏支持分组和状态排序，优先展示待处理会话 | 6 条评论，多 Agent/多项目场景的典型需求 | [查看](https://github.com/NousResearch/hermes-agent/issues/167238) |
| #169504 | Desktop 模型选择器无默认排序，用户选择不被记住，"最近使用" 失效 | Bug | 每次打开均回退到硬编码的字母顺序，无法记忆用户偏好，排序模式本身也失效 | 新建于 12-13，已有 2 条评论，桌面端日常使用痛点 | [查看](https://github.com/NousResearch/hermes-agent/issues/169504) |
| #168931 | 从自定义提供商的 /v1/models 响应中读取每模型推理等级 (discover_models) | Feature | 本地模型（如 llama-swap）通过自定义提供商使用 discover_models 时，推理等级为静态配置，无法动态从模型端发现 | 新建于 12-12，涉及本地模型与自定义提供商集成 | [查看](https://github.com/NousResearch/hermes-agent/issues/168931) |
| #169538 | 重叠的 Dashboard MCP 测试会取消健康冷探测 (HTTP 500) | Bug | 配置两个启动时间不同的 stdio MCP 服务器，独立测试正常，同时启动时冷探测被取消 | 新建于 12-14，MCP 生态相关稳定性问题 | [查看](https://github.com/NousResearch/hermes-agent/issues/169538) |
| #169533 | Windows: 桌面主进程冻结、启动缓慢、网关存活检测在 restore_native_media 中被杀 | Bug/Perf | Windows 11 上单网关服务 15 个配置文件，约 8 个 MCP 服务器，state.db 约 3.9 GB，出现主进程卡死和启动缓慢 | 新建于 12-13，Windows 平台性能瓶颈 | [查看](https://github.com/NousResearch/hermes-agent/issues/169533) |
| #169530 | 会话标签页上下文菜单未列出远程机器会话所属的项目 | Bug | 重构后桌面端右键会话标签页 "移动到项目" 子菜单为空，而侧边栏列表行可正常显示远程 Agent 项目 | 新建于 12-13，远程机器会话管理缺陷 | [查看](https://github.com/NousResearch/hermes-agent/issues/169530) |
| #169526 | Webapp 在任何客户端上均不渲染，React 未挂载，静默启动，包含回环地址 (v1.0.3 bundle) | Bug | Webapp 启用后页面空白，React 未挂载，Linux 网关作为 systemd 用户服务运行，重新构建渲染器未解决 | 新建于 12-13，Web 端核心功能不可用 | [查看](https://github.com/NousResearch/hermes-agent/issues/169526) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #169536 | feat(desktop): 在终端中使用查找栏查找文本 | Feature | 修复桌面终端 Cmd/Ctrl+F 查找栏始终显示 0/0 的问题，现在可搜索终端输出，高亮所有匹配项，计数器显示 N/M，支持回车/方向键在匹配项间跳转 | [查看](https://github.com/NousResearch/hermes-agent/pull/169536) |
| #169494 | perf(sessions): 批量重置血缘读取并缩小固定侧边栏查询范围 | Performance | 按重置收据仅获取项目所有者和血缘，分块解析结束原因，将昂贵的固定回填过滤限制在固定 ID 范围，保留相同时间戳的插入顺序，74 个合同测试通过 | [查看](https://github.com/NousResearch/hermes-agent/pull/169494) |
| #169535 | feat(desktop): 展开 Agent 后显示折叠聊天计数并直接提供 Load more | Feature | 在 "显示更多" 上显示折叠计数（如 "显示更多 (12)" 或 "显示更多 (32+)"），告知用户存在更多旧会话；保持侧边栏简洁，展开后立即显示 "加载更多" | [查看](https://github.com/NousResearch/hermes-agent/pull/169535) |
| #169531 | fix(desktop): 让打开的聊天在侧边栏中优先于活动 Agent 卡片 | Fix | 提升当前聊天行的视觉优先级，使用 Portal 品牌选中填充色和 1px 插入品牌规则，改善当前会话的可见性 | [查看](https://github.com/NousResearch/hermes-agent/pull/169531) |
| #169534 | feat(desktop): 可调整大小的固定/Agent 分隔条和可选固定元数据切换 | Feature | 支持拖拽或键盘调整固定/Agent 分隔条大小，双击/Delete/Backspace 重置为默认 45%，状态持久化，修复自 #163738 | [查看](https://github.com/NousResearch/hermes-agent/pull/169534) |
| #169532 | fix(desktop): 为会话标签菜单提供 owner 路由，使远程 Agent 的 "移动到项目" 列出项目 | Fix | 会话标签的上下文菜单未向 SessionActionsMenu 传递 ownerRoute，导致远程机器会话的项目列表为空，现已修复 | [查看](https://github.com/NousResearch/hermes-agent/pull/169532) |
| #169529 | fix(desktop): 后台完成时保持答案可见 | Fix | 后台进程或子代理完成时，保持用户正在阅读的答案可见，避免重复已报告内容的后续消息 | [查看](https://github.com/NousResearch/hermes-agent/pull/169529) |
| #169525 | fix(pm): 每个下载线程使用一个 SSL 上下文 | Fix | 修复 Windows 上 `hermes pm install chromium` 等并行下载因共享 truststore SSLContext 锁导致的 SSL: UNEXPECTED_EOF_WHILE_READING，现每线程独立上下文 | [查看](https://github.com/NousResearch/hermes-agent/pull/169525) |
| #169527 | fix(update): 当排除列表过长时暂存遗留条目 | Fix | Windows 上 `hermes update` 因命令行过长失败 ([WinError 206])，现对遗留条目分块暂存 | [查看](https://github.com/NousResearch/hermes-agent/pull/169527) |
| #169515 | feat(voice): GPT-Live 通过 Nous 工具网关使用 Nous 积分运行 | Feature | 付费 Nous 账户可无需 ChatGPT 登录或 OpenAI API Key 运行 GPT-Live 语音会话，通过 Nous 工具网关按秒计费，挂断即结束会话并停止计费 | [查看](https://github.com/Nous

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-14)

## 今日速览

今日社区围绕 **Windows 端安装/更新残留、Home Assistant OS 部署持久性、npm 安装超时** 等核心痛点展开讨论，共 11 条 Issue 更新，50 个 PR 活跃。iOS 端体验修复与会话状态一致性成为 PR 审核的重点，同时多个 P2 级别的 UX 摩擦问题尚待维护者决策。

> 注：过去 24 小时内无新版本发布。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 为何值得关注 | 社区反应 |
|---|------|---------|-------------|---------|
| [#200610](https://github.com/openclaw/openclaw/issues/200610) | Windows 保留的 updater runtime 无法被标准工具删除（路径超 MAX_PATH） | `%TEMP%` 下的更新运行时路径超过 260 字符，Explorer/cmd/PowerShell 均无法删除，`openclaw uninstall` 也未清理 | 影响 Windows 用户的卸载干净度与磁盘空间，属典型 UX 摩擦 | 8 条评论，@DonnieFi 持续跟进，尚无修复 PR |
| [#200747](https://github.com/openclaw/openclaw/issues/200747) | npm install EIDLETIMEOUT：默认 fetch 超时/重试预算过低 | Windows 11 安装 `openclaw@2026.11.5-beta.2` 因超时失败，延长超时后成功 | 影响大规模依赖安装的可靠性，直接关系到新用户首次安装体验 | 7 条评论，已有用户提供临时 workaround |
| [#200184](https://github.com/openclaw/openclaw/issues/200184) | Windows 终端更新在 candidate-state-cleanup 后 CPU 卡住于 validating | 更新流程完成所有验证子步骤后，updater 进程持续占用 CPU 且不退出 | 可能导致更新后进程僵死，阻塞后续操作 | 6 条评论，需维护者复现 |
| [#200672](https://github.com/openclaw/openclaw/issues/200672) | Headless onboarding 网关就绪超时过短，慢主机失败 | 树莓派 4 (1GB RAM) 网关需约 168s 绑定端口，onboarding 在 88s 后放弃 | 影响低配设备/头less 部署场景，限制 OpenClaw 在边缘设备的适用性 | 5 条评论，需调整超时策略 |
| [#200692](https://github.com/openclaw/openclaw/issues/200692) | Home Assistant OS SSH add-on 安装后状态短暂，缺乏持久化路径/文档 | CLI 安装成功但非持久或服务化，重启后丢失 | HAOS 是核心部署场景之一，缺乏官方持久化指南会阻碍家庭自动化用户采用 | 7 条评论，需补充文档或 add-on 支持 |
| [#204594](https://github.com/openclaw/openclaw/issues/204594) | Artifact download abort cleanup 在首个失败 release 处停止并泄漏剩余 grants | `removeDownload()` 在 `grant.release()` 前删除 ticket，连接中断监听器缺乏 per-grant 隔离 | 涉及资源泄漏与崩溃循环，属 P2 级稳定性问题 | 1 条评论，已标记 `fix-shape-clear` |
| [#221960](https://github.com/openclaw/openclaw/issues/221960) | Parent chat 在 worker 保存成功结果后仍报告失败 | 父级接受 watchdog 失败，同一 worker 后续保存成功报告，最终化停滞 | 消息丢失与状态不一致，影响多代理协作场景的可信度 | 1 条评论，@roboclaw-bot 已在 main 复现 |
| [#199886](https://github.com/openclaw/openclaw/issues/199886) | Twilio 入站呼叫被接受但仅返回 30 秒静默暂停 | Voice Call 插件返回仅含 `<Pause/>` 的 XML，呼叫以 busy 结束 | 直接影响语音功能可用性，属核心功能缺陷 | 2 条评论，需排查 Webhook 逻辑 |
| [#199885](https://github.com/openclaw/openclaw/issues/199885) | 文档：使入站 Twilio 设置在 Voice Call 快速入门中更明确 | 配置凭证和公共 Webhook 不足以让入站呼叫生效，缺少 Twilio Voice URL 指引 | 文档缺口导致开发者踩坑，提升上手体验 | 2 条评论，需补充文档 |
| [#221952](https://github.com/openclaw/openclaw/issues/221952) | Sessions 页面将 subagents 显示为独立对话（父级缺失时） | Subagent 被列为顶级对话，"全选" 可能误选这些行 | 会话列表混乱，影响多代理会话管理体验 | 已关闭，对应 PR #221954 已合并 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 作者 | 功能/修复摘要 | 状态 |
|---|------|------|--------------|------|
| [#221954](https://github.com/openclaw/openclaw/pull/221954) | fix: 保持 subagents 在其对话下方（Sessions 页面） | @vyctorbrzezowski | 修复 Sessions 页面将 subagent 列为独立对话的问题，仅对话显示在顶层，展开会话后可见子代理 | CLOSED |
| [#221953](https://github.com/openclaw/openclaw/pull/221953) | fix: 从后台 exec 释放已结算回复 | @steipete | 修复嵌入式回复因后台命令异步上下文而长期驻留内存的问题，涉及安全敏感变更 | OPEN |
| [#221961](https://github.com/openclaw/openclaw/pull/221961) | fix: 当手动选择的聊天模型被限流时使用配置的 fallback | @roboclaw-bot | 当用户手动选择的模型被限流时，回退到配置的备份模型，避免对话无响应 | OPEN |
| [#221962](https://github.com/openclaw/openclaw/pull/221962) | fix(release): 修复锁定 ClawHub CLI 中的 tar | @vincentkoc | 将 ClawHub 发布工具链中的 tar 从 7.5.24 升级至修补的 8.x 版本，修复 GHSA-7c32-79xj-j3jp | OPEN |
| [#221963](https://github.com/openclaw/openclaw/pull/221963) | improve(pr): 避免在 review 文件缓存时写入额外 Git 树 | @vincentkoc | 优化 PR 审查流程，当 Git 已拥有所需文件时不再写入额外临时索引和树对象 | OPEN |
| [#219468](https://github.com/openclaw/openclaw/pull/219468) | fix(ios): 技能启用完成时保留较新编辑 | @vyctorbrzezowski | 修复 iOS 端“打开并使用”期间，晚期命令可能覆盖用户新输入的问题 | OPEN |
| [#219461](https://github.com/openclaw/openclaw/pull/219461) | fix(ios): 切换聊天后保持 Stop 可用 | @vyctorbrzezowski | 修复停止回复后整个聊天模型被标记为忙碌，导致其他聊天无法停止的问题 | OPEN |
| [#219339](https://github.com/openclaw/openclaw/pull/219339) | fix(ios): 重新打开聊天历史后等待滚动停止 | @vyctorbrzezowski | 修复从 Sessions 返回后，响应可能读取离屏列表导致消息错位的问题 | OPEN |
| [#221368](https://github.com/openclaw/openclaw/pull/221368) | fix(cli): 当 keyed automations 添加显式选项未应用时发出警告 | @indra622 | 重复执行 `automations add` 时，对未变更的字段（名称、描述、唤醒模式等）给出明确提示 | OPEN |
| [#218904](https://github.com/openclaw/openclaw/pull/218904) | chore(cron): 验证公告恢复后的实时状态 | @mcaxtr | 针对定时公告在任务完成后才送达的情况，补充实时状态校验，避免误判发送失败 | OPEN |

---

## 功能需求趋势

从本周 Issues 与 PR 中可提炼出以下社区关注方向：

1. **跨平台安装与卸载可靠性**  
   Windows 路径长度限制（MAX_PATH）、npm 安装超时、Home Assistant OS 持久化部署等问题集中暴露，社区亟需更健壮的跨平台安装/更新/卸载流程。

2. **多代理（Multi-Agent）会话状态一致性**  
   Subagent 显示、Parent chat 失败状态、会话列表混乱等问题表明，多代理协作下的会话状态管理与 UI 呈现仍是核心痛点。

3. **移动端（iOS）体验打磨**  
   大量 PR 集中于 iOS 聊天历史滚动、Stop 按钮状态、技能启用编辑冲突等细节，说明移动端用户规模较大，对交互流畅度要求高。

4. **语音/通信集成（Twilio）**  
   入站呼叫静默、Webhook 文档缺失等问题显示，语音通话功能正处于早期采用阶段，文档与容错能力需加强。

5. **发布工具链安全与性能**  
   tar 漏洞修补、Git 树对象优化、Artifact 下载资源泄漏等，反映社区对发布流水线安全性与资源清理的关注度提升。

---

## 开发者关注点

- **高频痛点**：Windows 端更新残留与 CPU 卡死、npm 安装超时、低配/头less 设备超时过短，均直接影响首次安装与日常更新体验。
- **审核瓶颈**：多个 P2 Issue 带有 `clawsweeper:needs-maintainer-review` / `needs-product-decision` 标签，等待维护者决策，建议优先梳理这些阻塞项。
- **稳定性

:::
