---
title: "AI CLI 工具社区动态日报"
published: 2026-12-28
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-28

> 生成时间: 2026-12-28 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-28）

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单一对话界面”向“多平台、多代理、可扩展操作系统级集成”转型的关键期。桌面端稳定性、跨设备会话同步、计费透明度与 MCP/插件生态成为四大共性瓶颈，各工具在 Rust 重构、SDK 可编程性及本地模型支持上投入显著。整体呈现“商业闭源工具侧重桌面体验与计费合规，开源/社区工具侧重 SDK 能力与跨平台适配”的分化格局，但普遍存在 Windows 平台适配不足和长上下文会话性能瓶颈。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新数 | PR 更新数 | 24 小时内 Release | 主要版本状态 |
|------|------|--------------|-----------|-------------------|-------------|
| Claude Code | anthropics/claude-code | 50 | 1 | 无 | 无新版本 |
| OpenAI Codex | openai/codex | 未披露总数（热点≥10） | ≥10（多为机器人提交） | 9 个 Rust Alpha | rust-v0.181.0-alpha.24 ~ .32 |
| Gemini CLI | google-gemini/gemini-cli | 未披露总数（热点≥10） | ≥10 | 无 | 无新版本 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| OpenCode | anomalyco/opencode | 25 | 50 | 无 | 无新版本 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |
| Hermes | NousResearch/hermes-agent | 11 | 50 | 1 个 Canary | v1.1.1+canary.20261227T064431Z |
| OpenClaw | openclaw/openclaw | 7 | 50 | 无 | 无新版本 |

**数据读取要点**：OpenCode、Hermes、OpenClaw 的 PR 活跃度最高（均约 50 个），但 Hermes 唯一发布可下载的 Canary 版本；OpenAI Codex 以高频 Alpha 迭代（9 个版本）维持桌面端/CLI Rust 重构势头；Claude Code 尽管 Issue 讨论热烈（50 条更新），但 PR 和 Release 停滞，可能处于版本发布窗口期之间。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **桌面端会话与连接稳定性** | Claude Code、OpenAI Codex、OpenCode | Claude Code：Windows/macOS Remote Control 会话重启后不恢复、4 小时空闲强制断开；Codex：Windows 终端浏览器访问失败、macOS 云任务侧边栏丢失；OpenCode：OpenChamber 2.12.1 后 `UND_ERR_SOCKET` 空闲网络中断、PTY 守护进程重连卡顿 |
| **跨平台推送与多设备同步** | Claude Code、OpenAI Codex | Claude Code：iOS 项目协作消息无推送；Codex：跨设备对话同步变 stale、iPhone 与 Windows/Web 端不一致 |
| **MCP/插件生态与认证互通** | OpenAI Codex、Gemini CLI、Hermes | Codex：OAuth MCP 桌面端返回 "Auth required"，CLI 与桌面端工具发现不一致；Gemini：MCP `resource_link` 需非信任上下文包裹，沙箱写入路径校验；Hermes：多平台机器人/用户身份鉴别不一致 |
| **计费、配额与使用量透明度** | Claude Code、OpenAI Codex | Claude Code：计费重置记录消失、异常自动续费；Codex：5 小时额度在 4 分 26 秒内耗尽的计量异常 |
| **长对话/大规模会话性能** | Gemini CLI、OpenClaw、OpenCode | Gemini：>128 工具触发 400 错误、会话压缩截断跨会话覆盖；OpenClaw：PostgreSQL 会话存储全量转录重投影耗时 7 秒、长对话滚动加载卡顿；OpenCode：小窗口本地 MoE 模型压缩失效导致会话死锁 |
| **Windows 平台适配** | OpenAI Codex、OpenCode、Hermes | Codex：Windows 浏览器终端访问失败；OpenCode：Windows Shell 引号解析缺陷、PTY 进程锁定工作目录；Hermes：Windows 预推送超时留下孤儿进程、文件锁竞态 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 桌面端 Remote Control、跨设备协作、计费计量 | 企业/个人付费用户，依赖 Anthropic 模型生态 | Electron 桌面端 + CLI，强调 macOS/iOS 优先体验，Linux 能力滞后 |
| **OpenAI Codex** | Rust 客户端重构、TS/Python SDK 可编程性、MCP 集成 | 开发者、AI Agent 构建者、企业级云工作空间用户 | Rust 客户端高频 Alpha 迭代，SDK 侧重 turn 级控制（steer、per-thread 指令、模型中途切换） |
| **Gemini CLI** | Subagent 稳定性、AST 感知代码理解、沙箱安全 | 代码导航与重构场景的开发者，Google 生态用户 | Go/TypeScript 核心，侧重工具作用域控制（callTimeout）、破坏性操作防护、AST 感知文件读取 |
| **OpenCode** | ACP 代理、TUI 插件系统、多代理子会话协作 | 高级开发者、本地模型/多模态输入用户 | TypeScript 核心，强调 TUI 插件系统、ACP 协议、多目录会话作用域、本地模型长上下文支持 |
| **Hermes** | 跨平台消息适配（Discord/Slack/Telegram 等）、桌面端稳定性、Cron 自动化 | 跨平台机器人开发者、自动化工作流用户 | Electron 桌面端 + CLI，侧重多适配器身份鉴别、Fallback 链容错、消息归属端到端贯通 |
| **OpenClaw** | 长对话性能、多账户切换、移动端（iOS/Android）体验、语音渠道 | 多账户管理用户、语音/实时通信场景用户 | 侧重会话状态一致性（PostgreSQL 存储）、Gateway 架构、Plivo 等语音通道集成 |
| **DeepSeek Reasonix / Deepseek Harness** | — | — | 过去 24 小时无社区活动，处于低活跃或维护停滞状态 |

## 5. 社区热度与成熟度

- **高热度、快速迭代**：OpenAI Codex（9 个 Alpha 版本连续发布，SDK PR 密集）、OpenCode（50 个 PR，Issue 讨论集中在网络层回归缺陷）、Hermes（50 个 PR + Canary 版本发布）。这三个工具正处于功能补全与平台适配的密集迭代期，适合早期采用者跟进，但稳定性风险较高。
- **高讨论、低发布**：Claude Code（50 条 Issue 更新，但无 Release 和仅 1 个 PR）。社区反馈强烈，但工程交付节奏相对滞后，可能处于版本发布窗口期或内部测试阶段。
- **中等活跃**：Gemini CLI（Issue/PR 均有精选热点，但无版本发布），OpenClaw（50 个 PR，但 Issue 仅 7 条，侧重长尾性能优化）。
- **低活跃/停滞**：DeepSeek Reasonix、Deepseek Harness（过去 24 小时无任何活动），社区关注度低或项目处于维护期。

## 6. 值得关注的趋势信号

### 6.1 桌面端 AI 工具正从“聊天窗口”向“操作系统协作层”演进
Claude Code 的 Remote Control、Codex 的桌面端浏览器终端、OpenCode 的 ACP 代理与 TUI 插件，均指向 AI CLI 不再仅是终端命令，而是需要深度嵌入操作系统（文件系统、PTY、浏览器、通知中心）。**对开发者的参考价值**：未来选型应重点评估工具与操作系统原生能力的集成深度，而非仅比较模型调用能力。

### 6.2 MCP 与插件生态的认证与沙箱成为标配痛点
Codex、Gemini CLI、Hermes 均出现 MCP 认证互通、资源链隔离、沙箱写入校验等问题。**对开发者的参考价值**：构建基于 AI CLI 的插件或 MCP 服务器时，需预先设计跨平台认证流程和非信任上下文边界，避免重复踩安全沙箱的坑。

### 6.3 长上下文会话的读取性能成为瓶颈
OpenClaw 的 PostgreSQL 全量转录重投影、Gemini 的 >128 工具 400 错误、OpenCode 的小窗口模型压缩失效，均反映长对话场景下会话状态管理的性能瓶颈。**对开发者的参考价值**：若产品涉及长对话或大规模代码库，应优先评估工具的会话压缩、增量索引和分页加载能力，而非仅关注单轮响应速度。

### 6.4 计费透明度与自动化预警是付费用户的核心信任点
Claude Code 的计费重置记录消失、Codex 的额度异常耗尽，显示用户对 AI 使用成本的可审计性要求极高。**对开发者的参考价值**：商业化 AI CLI 产品必须提供清晰的计费重置记录、异常充值预警和使用量导出功能，否则将直接影响用户留存。

### 6.5 Windows 平台仍是 AI CLI 体验的短板
Codex、OpenCode、Hermes 均在 Windows 上出现终端访问、PTY 守护进程、文件锁、进程回收等问题。**对开发者的参考价值**：跨平台团队应将 Windows CI/PTY/Shell 引号处理纳入发布

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-28）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 变更：

| 排名 | PR | Skill | 功能简介 | 社区讨论热点 | 状态 | 链接 |
|:--:|---|---|---|---|---|---|
| 1 | #2045 | webapp-testing | 修复 `with_server.py` 启动的开发服务器进程组未被杀死，导致重复测试或中断时产生孤儿进程 | 资源泄露与测试环境干净度，反复出现的服务器残留问题 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2045) |
| 2 | #525 | pyxel | 为复古游戏开发添加 Pyxel 技能，涵盖 2D 游戏、Pyxel Cube、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发领域的技能空白，社区长期期待的娱乐/创意类 Skill | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 3 | #2019 | xlsx | 修复 `external_links_at_risk` 对工作表级定义名称与外部链接别名的解析，消除误报 | 企业级 Excel 自动化场景中外部链接风险检测的准确性 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2019) |
| 4 | #1245 | notion-spec-to-implementation / quantitative-resume-auditor | 新增两个技能：将 Notion 产品/技术规范拆解为可执行任务；定量简历审计 | 文档转代码与职场自动化的双重需求，更新持续至 10 月 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 5 | #1742 | mcp-builder | 适配 `mcp>=2.0.0` 的 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 生态版本迭代导致的兼容性断裂，连接器稳定性 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 6 | #1298 | skill-creator | 隔离触发评估（trigger evals），修复 Windows 管道选择失效与运行时失败误判 | 技能创建工具本身的可靠性，影响所有新技能的质量门禁 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 7 | #1980 | webapp-testing | 移除 `with_server.py` 中的 `shell=True`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全加固，供应链安全关注度高 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 8 | #1771 | proofcore-contract-auditor | 新增智能合约公证技能，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | Web3 安全审计与链上可信凭证，垂直领域技能探索 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼出社区对新 Skill 方向的四大期待：

1. **工作流自动化与文档即代码**
   - `notion-spec-to-implementation`（#1245）体现了将产品规范自动转化为可执行任务的需求；
   - `compact-memory`（#1329）提议为长运行 Agent 提供符号化紧凑状态，降低上下文开销。

2. **代码审查与安全治理**
   - `proofcore-contract-auditor`（#1771）和 `agent-governance`（#412）显示社区对智能合约审计、Agent 策略执行与审计追踪的关注；
   - `document-typography`（#514）侧重 AI 生成文档的排版质量控制。

3. **测试生成与质量门禁**
   - `webapp-testing` 系列 PR（#2045、#1980）及 `run_eval.py` 相关 Issues（#556、#1352）表明社区希望技能本身具备更可靠的触发评估与测试基础设施；
   - `skill-creator` 的最佳实践更新（#202）也指向技能编写规范化。

4. **跨平台协作与组织共享**
   - `Enable org-wide skill sharing in Claude.ai`（#228）呼吁组织内直接共享技能，避免手动传递 `.skill` 文件；
   - `document-skills` 与 `example-skills` 重复安装问题（#189）反映插件去重与命名空间管理的需求。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且修复了核心功能缺陷，大概率在近期落地：

- **#2045 webapp-testing: stop orphaning dev servers**  
  更新至 2026-12-27，解决测试服务器残留问题，直接影响 Web 应用测试技能的可用性。  
  [查看 PR](https://github.com/anthropics/skills/pull/2045)

- **#2019 fix(xlsx): resolve worksheet-scoped defined names**  
  更新至 2026-12-26，修复 Excel 外部链接检测的误报，企业自动化场景迫切需要。  
  [查看 PR](https://github.com/anthropics/skills/pull/2019)

- **#525 Add pyxel skill for retro game development**  
  虽然创建较早，但持续到 2026-12-13 更新，社区对复古游戏开发技能的兴趣未减。  
  [查看 PR](https://github.com/anthropics/skills/pull/525)

- **#1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills**  
  更新至 2026-10-15，涵盖两个实用技能，文档转代码与简历审计均有明确落地场景。  
  [查看 PR](https://github.com/anthropics/skills/pull/1245)

- **#1742 fix(mcp-builder): support mcp>=2 streamable_http_client**  
  适配 MCP 2.0 破坏性变更，是 MCP 构建器技能继续可用的前提。  
  [查看 PR](https://github.com/anthropics/skills/pull/1742)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在提升技能编写与触发评估可靠性的同时，加速落地垂直领域（Web3 审计、复古游戏、Notion 规范转实现、企业 Excel/文档自动化）的实用技能，并解决组织内技能共享与命名空间信任边界问题。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-28  
**数据来源**: github.com/anthropics/claude-code

---

## 1. 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，但社区活跃度保持高位，共 50 条 Issue 获得更新。核心关注点集中在 **macOS/Windows 桌面端 Remote Control 会话恢复异常**、**跨平台推送通知缺失** 以及 **计费与计量重置异常** 三个方面，其中 #120099（计费重置消失）以 48 条评论成为今日讨论最热的话题。

---

## 2. 版本发布

过去 24 小时内无新版本发布，该部分暂无内容。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数及问题影响范围）筛选：

| # | 标题 | 状态 | 评论/👍 | 关键标签 | 重要性说明 | 链接 |
|---|------|------|---------|----------|------------|------|
| #120099 | [BUG] Resets disappeared | OPEN | 48 / 15 | `bug`, `platform:macos`, `area:cost` | 计费额度重置记录消失，直接影响用户成本可控性，讨论最为集中。 | [查看](https://github.com/anthropics/claude-code/issues/120099) |
| #100114 | [BUG] Windows desktop: Remote Control not restored after app relaunch | OPEN | 29 / 19 | `bug`, `platform:windows`, `area:desktop` | Windows 桌面端应用重启后 Remote Control 会话未恢复，移动端会话被归档，影响跨设备工作流连续性。 | [查看](https://github.com/anthropics/claude-code/issues/100114) |
| #108742 | [BUG] `[bio]` safeguard stops Opus 5.5 and Fable 5.2 | OPEN | 11 / 5 | `bug`, `platform:linux`, `area:model`, `api:anthropic` | 生物安全防护机制误杀常规分子生成模型研究工作，Sonnet 5.5 未受影响，涉及模型差异化审计。 | [查看](https://github.com/anthropics/claude-code/issues/108742) |
| #110094 | [BUG] Projects: thread replies and coordinator posts never push to iOS app | OPEN | 11 / 10 | `bug`, `platform:ios`, `area:cowork` | iOS 端项目协作消息无推送通知，即使开启 notify 也无效，严重影响移动端协作及时性。 | [查看](https://github.com/anthropics/claude-code/issues/110094) |
| #103071 | [FEATURE] Computer use in the Claude Code CLI on Linux | OPEN | 8 / 10 | `enhancement`, `platform:linux`, `area:tools` | 社区强烈要求在 Linux CLI 上支持 `computer-use` MCP 服务器，目前仅限 macOS 研究预览。 | [查看](https://github.com/anthropics/claude-code/issues/103071) |
| #83062 | [Billing][Bug] $995.67 in two Individual-plan auto-recharges | OPEN | 7 / 0 | `bug`, `area:cost` | 个人计划出现异常高额自动续费，涉及计费逻辑透明度与用户信任，已有后续更正但核心疑虑未消除。 | [查看](https://github.com/anthropics/claude-code/issues/83062) |
| #104361 | [BUG] Desktop Remote Control: sessions stopped after 4 h idle | OPEN | 4 / 2 | `bug`, `platform:macos`, `area:desktop` | macOS 桌面端 Remote Control 4 小时空闲后强制停止且不可调整，重连静默且耗时数分钟。 | [查看](https://github.com/anthropics/claude-code/issues/104361) |
| #111238 | [BUG] VS Code 2.1.328: long pasted "/compact" becomes attachment | OPEN | 4 / 0 | `bug`, `platform:windows`, `api:bedrock`, `platform:vscode`, `area:vscode`, `regression` | VS Code 插件版本回退导致长指令粘贴失效，命令被当作文本附件处理，属于回归问题。 | [查看](https://github.com/anthropics/claude-code/issues/111238) |
| #120322 | [BUG] Built-in browser pane: get_page_text stalled | OPEN | 5 / 0 | `bug`, `platform:windows`, `area:tools`, `area:desktop` | 内置浏览器面板 `get_page_text` 偶发 30 秒超时，影响自动化网页读取场景的稳定性。 | [查看](https://github.com/anthropics/claude-code/issues/120322) |
| #101129 | [BUG] Desktop: decorations on $.prompt.fill are not painted | OPEN | 5 / 0 | `bug`, `platform:windows`, `area:plugins`, `area:desktop` | Windows 桌面端模组 `$.prompt.fill` 的装饰项未渲染，影响插件开发者构建自定义提示界面的体验。 | [查看](https://github.com/anthropics/claude-code/issues/101129) |

---

## 4. 重要 PR 进展

过去 24 小时内仅有 1 条 PR 更新，详情如下：

| # | 标题 | 状态 | 作者 | 评论/👍 | 功能说明 | 链接 |
|---|------|------|------|---------|----------|------|
| #86626 | feat: add shell completions (bash, zsh, fish) that stay in sync with the installed CLI | CLOSED | @5hal1n | 0 / 0 | 为 `claude` CLI 添加 Bash、Zsh、Fish 补全脚本，并提供安装说明，提升命令行交互效率。 | [查看](https://github.com/anthropics/claude-code/pull/86626) |

> **注**：近期 PR 活动较少，社区贡献主要集中在 Issue 讨论与 Bug 反馈层面。

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **跨平台桌面端稳定性**  
   Windows 与 macOS 桌面端的 Remote Control 会话恢复、空闲超时、安装签名验证等问题频繁出现，桌面端体验成为首要短板。

2. **移动端推送与协作**  
   iOS 端项目线程回复与协调员消息缺乏推送通知，移动端作为辅助工作流的定位尚未完全落地。

3. **Linux 平台能力补齐**  
   社区多次请求在 Linux CLI 上开放 `computer-use`、持久化工作目录配置等功能，Linux 用户群体对平等支持的诉求明显。

4. **计费透明度与计量可控**  
   计费重置记录消失、异常自动续费等问题反映用户对成本追踪与预警机制的高度敏感。

5. **插件/模组生态增强**  
   开发者希望在桌面端右侧面板添加模组区块、会话名称显示模型图标、补全提示装饰项渲染等，以构建更丰富的本地化工作流。

---

## 6. 开发者关注点

**高频痛点：**

- **会话状态不同步**：桌面端重启后 Remote Control 会话未恢复，移动端会话被归档，跨设备体验断裂。
- **空闲超时不可配置**：macOS 桌面端 4 小时强制断开，重连过程静默且缓慢，干扰长时间运行的任务。
- **推送通知缺失**：iOS 端项目协作消息无法触达，影响远程协作场景下的响应时效。
- **模型安全防护误杀**：`[bio]` 等安全防护机制对合法科研工作（如分子生成模型）存在误拦截，且不同模型（Opus/Fable vs Sonnet）表现不一致。
- **计费异常**：自动充值金额异常且重置记录不可见，用户难以核对实际消费。

**建议跟进方向：**

- 优先修复 Windows/macOS 桌面端 Remote Control 会话恢复与空闲超时问题；
- 补全 iOS 推送通知机制，确保项目协作消息可达；
- 评估 Linux 平台 `computer-use` 及持久化目录功能的上线路线图；
- 增强计费后台的可审计性，提供重置记录与异常充值的透明查询入口。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-28  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去24小时，OpenAI Codex 仓库发布了 9 个 Rust 客户端 Alpha 版本（0.181.0-alpha.24 至 0.181.0-alpha.32），显示桌面端与 CLI 正处于高频迭代期。社区围绕 **Windows 浏览器终端访问失败**、**云任务同步与存档管理**、**Linux 权限限制** 以及 **模型执行回归** 等问题展开激烈讨论，同时 TypeScript 与 Python SDK 收到大量由自动化机器人提交的增强型 PR，涵盖线程管理、模型切换、MCP 状态查询等功能。

---

## 2. 版本发布

| 版本 | 发布时间 | 备注 |
|------|---------|------|
| rust-v0.181.0-alpha.32 | 2026-12-27 | 最新 Alpha |
| rust-v0.181.0-alpha.31 | 2026-12-27 | — |
| rust-v0.181.0-alpha.30 | 2026-12-27 | — |
| rust-v0.181.0-alpha.29 | 2026-12-27 | — |
| rust-v0.181.0-alpha.28 | 2026-12-27 | — |
| rust-v0.181.0-alpha.27 | 2026-12-27 | — |
| rust-v0.181.0-alpha.26 | 2026-12-27 | — |
| rust-v0.181.0-alpha.25 | 2026-12-27 | — |
| rust-v0.181.0-alpha.24 | 2026-12-27 | — |

**总结**：今日无正式稳定版发布，仅为 Rust 客户端连续发布 9 个 Alpha 版本（0.181.0-alpha.24 ~ .32），版本号连续递增，说明开发团队正在快速推进桌面端/CLI 的 Rust 重构或新特性验证，建议关注后续稳定版升级路径。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数）及代表性筛选：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #57641 | Windows 终端浏览器访问失败 | Windows 11 + Brave 浏览器下，桌面应用更新后 Terminal CLI @Browser 报错 "The browser access host is unavailable" | 92 条评论 / 61 👍，讨论最活跃，涉及跨平台浏览器集成稳定性 | [查看](https://github.com/openai/codex/issues/57641) |
| #46182 | 存档云任务缺少删除操作 | 桌面端“存档聊天”仅提供“取消存档”，无永久删除入口，用户无法清理个别云任务 | 49 条评论 / 30 👍，高频功能需求，涉及数据主权与 UI 交互 | [查看](https://github.com/openai/codex/issues/46182) |
| #51675 | macOS 云任务重启后侧边栏消失 | Codex Desktop 26.1002.52244 下，云任务重启后从侧边栏消失，需通过 Dots 或直接读取恢复 | 35 条评论 / 9 👍，影响 macOS 用户的任务持久性体验 | [查看](https://github.com/openai/codex/issues/51675) |
| #63924 | Linux app-server 进程继承 NoNewPrivs 导致 sudo 失效 | Linux 桌面端 app-server 实用程序进程继承 NoNewPrivs，在 Full access 模式下阻断 sudo 操作 | 20 条评论 / 10 👍，Linux 开发者关注的权限与安全沙箱问题 | [查看](https://github.com/openai/codex/issues/63924) |
| #63552 | macOS OAuth MCP 认证失败 | macOS Desktop Work 下 OAuth MCP 返回 "Auth required"，而 Codex CLI 可正常发现工具（如 Nova Mira WordPress） | 18 条评论 / 7 👍，MCP 生态认证互通性痛点 | [查看](https://github.com/openai/codex/issues/63552) |
| #71248 | Codex Cloud 工作空间无法恢复 | exec-server WebSocket 返回 HTTP 502，导致已有云任务工作空间不可恢复，只读命令也失败 | 17 条评论 / 3 👍，12-27 新建，云基础设施可用性问题 | [查看](https://github.com/openai/codex/issues/71248) |
| #63723 | GPT-6.2 代理执行严重回归 | 切换至 GPT-6.2 后，多步骤工具驱动任务出现过早终止，尽管工具调用成功并获授权 | 14 条评论 / 7 👍，模型行为稳定性受到高度关注 | [查看](https://github.com/openai/codex/issues/63723) |
| #48490 | 跨设备对话同步变 stale | iPhone 端可正常收发消息，但 Windows/Web 端同一对话冻结在旧版本，刷新后才恢复 | 18 条评论，多端同步一致性问题 | [查看](https://github.com/openai/codex/issues/48490) |
| #70378 | 5 小时额度在 4 分 26 秒内耗尽 | Plus / GPT-6 Astra Medium 下，恢复短对话后整个 5 小时使用额度极速耗尽 | 4 条评论，计费/限额计量异常引发用户担忧 | [查看](https://github.com/openai/codex/issues/70378) |
| #71274 | 网络安全误报频发 | 使用 gpt-6.3-astra 进行良性金融软件开发时，反复触发 cybersecurity false positive | 2 条评论，安全策略误报影响正常开发流程 | [查看](https://github.com/openai/codex/issues/71274) |

---

## 4. 重要 PR 进展（精选 10 条）

今日合并的 PR 绝大多数由 `@copyberry[bot]` 提交，集中在 TypeScript SDK 与 Python SDK 的功能补完与稳定性修复：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #71239 | 支持通过 exec-server Noise 连接下载校验二进制文件 | 避免 `fs/readFile` 将整文件 base64 缓冲，支持下载前获取解析路径与本地设置 | [查看](https://github.com/openai/codex/pull/71239) |
| #71230 | 让 TypeScript SDK 调用者可干预运行中的 turn | 新增 `onTurnStarted` 回调，返回 `ActiveTurn` 句柄，支持 `steer()` 在不重启 turn 的情况下发送修正 | [查看](https://github.com/openai/codex/pull/71230) |
| #71229 | TypeScript SDK 支持 per-thread 指令 | `startThread()` 新增 `developerInstructions`，用于在不改变用户提示词的情况下为特定线程添加审查格式指导 | [查看](https://github.com/openai/codex/pull/71229) |
| #71227 | TypeScript SDK 增加本地线程标签与确认删除 | 新增 `codex.threadTags` 按 UUID 打标并按标签查找线程 ID；`deleteThread(id, { confirm: true })` 支持永久删除 | [查看](https://github.com/openai/codex/pull/71227) |
| #71222 | Python SDK `stream_text()` 失败时抛出 `TurnFailedError` | 之前 turn 失败时静默结束，可能被误认为完整回答；现同步/异步客户端均在迭代中抛出异常 | [查看](https://github.com/openai/codex/pull/71222) |
| #71221 | Python SDK 工具增加共享读写锁 | 为并发工具提供 `lock.read(fn)` / `lock.write(fn)`，支持读并发、写互斥 | [查看](https://github.com/openai/codex/pull/71221) |
| #71220 | Python SDK 增加隔离工具作业 | 新增 `isolated_tools.run()` / `run_async()`，限制 Codex 仅使用调用方提供的函数，排除内置工具与 MCP | [查看](https://github.com/openai/codex/pull/71220) |
| #71218 | Python SDK 支持 turn 中途切换模型 | 新增实验性 `set_model(model)`，允许在不重启 turn 的情况下为工具调用响应切换模型 | [查看](https://github.com/openai/codex/pull/71218) |
| #71217 | 修复 TypeScript SDK 重试后的最终响应选择 | `Thread.run()` 可能返回 stale `finalResponse`；现重试后保留先前答案直至替代项到达 | [查看](https://github.com/openai/codex/pull/71217) |
| #71215 | Python 取消存档后首个 turn 恢复未加载线程 | 取消存档可能导致线程未加载，现自动恢复并避免在未设置权限前重启保存目标 | [查看](https://github.com/openai/codex/pull/71215) |

---

## 5. 功能需求趋势

从 Issues 与 PR 中提炼，社区当前最关注的功能方向：

1. **MCP 生态与认证互通**：多个 Issue 指出 OAuth MCP 在桌面端返回 "Auth required"，且 CLI 与桌面端发现工具行为不一致，MCP 认证与状态查询成为集成重点（见 #63552、#71240）。
2. **云任务生命周期管理**：用户强烈要求对“存档云任务”提供永久删除入口，并解决重启后云任务侧边栏丢失、跨设备同步 stale 等持久性问题（见 #46182、#51675、#48490）。
3. **SDK 线程与 turn 控制增强**：TypeScript/Python SDK 密集发布 per-thread 指令、线程标签、turn 中途模型切换、运行中 turn 干预（steer）等能力，表明开发者正在构建更复杂的多代理工作流。
4. **跨平台终端与浏览器集成**：Windows 下 @Browser 终端访问失败、macOS 屏幕共享中输入焦点错误、Linux sudo 权限受限，桌面端与操作系统原生能力的适

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-28)

## 今日速览

Gemini CLI 社区今日无新版本发布，但 Issue 和 PR 活跃度依然较高。社区核心关注点集中在 **Subagent 稳定性**（如 MAX_TURNS 状态误报、Wayland 下浏览器代理失效）、**工具与沙箱安全**（如 `__write` 路径校验、MCP 资源链隔离）以及 **配置与会话管理**（如 settings.json 符号链接、会话压缩截断、删除会话误删）等方面。开发者正在推进多项修复与增强，涵盖核心 Agent 能力、CLI 交互体验及安全边界。

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（精选 10 条）

以下 Issue 按社区讨论热度与优先级筛选，反映了当前维护者与用户关注的核心问题：

| # | 标题 | 优先级/标签 | 评论 | 关注理由 |
|---|------|-------------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURN is reported as GOAL success, hiding interruption | P1, bug, need-retesting | 14 | **严重**：子代理在达到最大轮次后仍上报 `status: "success"`，掩盖了任务中断，可能导致用户误以为分析已完成。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2, enhancement, effort/large | 9 | 架构方向：探索零依赖 OS 沙箱，以更安全地发挥模型原生 Bash 能力，涉及执行后意图路由。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3, feature | 8 | 浏览器代理在持久会话锁定时采用 fail-fast 策略，社区期望自动接管与锁恢复机制。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2, feature | 7 | 评估 AST 感知的文件读取/搜索是否能减少 Token 浪费并提升代码导航精度，属于代码理解增强方向。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2, bug | 7 | 用户反馈模型不会主动调用自定义技能与子代理，仅在显式指令下才使用，影响 Agent 自主性。 |
| [#30624](https://github.com/google-gemini/gemini-cli/issues/30624) | `--delete-session` deletes the wrong session when given a UUID that does not exist | need-triage | 5 | 会话管理 Bug：传入不存在的 UUID 可能误删除其他会话，存在数据丢失风险。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1, bug, agent/browser | 5 | 浏览器子代理在 Wayland 环境下失效，影响 Linux 桌面用户的自动化浏览体验。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2, bug | 4 | 模型在受限 Shell 执行下倾向于在工作区各处生成临时脚本，增加清理与提交成本。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2, customer-issue | 4 | 安全治理：模型可能在复杂 Git 操作或 DB 维护中使用 `git reset --force` 等破坏性命令，需引导更安全的替代方案。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2, bug, need-information | 3 | 工具数量超过阈值时触发 400 错误，反映工具作用域限制与上下文管理存在瓶颈。 |

---

## 重要 PR 进展（精选 10 条）

以下 PR 涵盖了近期合并或审核中的关键修复与功能，按影响范围排序：

| # | 标题 | 类型 | 核心内容 |
|---|------|------|----------|
| [#31089](https://github.com/google-gemini/gemini-cli/pull/31089) | fix(cli): keep settings.json symlink intact on save | Bug Fix | 修复保存设置时替换符号链接的问题，确保 `~/.gemini/settings.json` 若为 dotfiles 仓库中的符号链接，写入会穿透到目标文件而非断开链接。 |
| [#31102](https://github.com/google-gemini/gemini-cli/pull/31102) | fix(cli): preserve existing .env content when updating extension settings | Bug Fix | 扩展设置更新不再从头重写 `.env`，避免截断含引号、反斜杠或 `#` 的值，并保留其他设置、注释与空行。 |
| [#30590](https://github.com/google-gemini/gemini-cli/pull/30590) | feat(core,cli): add configurable per-tool-call timeout (tools.callTimeout) | Feature | 新增 `tools.callTimeout` 配置（秒，默认 0 禁用），为单个工具调用设置截止时间，超时后触发 `AbortSignal` 并返回可恢复的 `TOOL_CALL_TIMEOUT` 错误。 |
| [#31098](https://github.com/google-gemini/gemini-cli/pull/31098) | fix(core): scope compression truncation files to the session | Bug Fix | 修复聊天压缩截断文件缺少会话 ID 且使用进程级计数器导致的文件覆盖问题，确保不同会话或恢复后的会话不会互相覆盖截断输出。 |
| [#31095](https://github.com/google-gemini/gemini-cli/pull/31095) | fix(cli): preserve whitespace inside custom command arguments | Bug Fix | 修复自定义命令参数中的多行 Python 函数被展平为单行的问题，现在保留缩进、换行、制表符与重复空格。 |
| [#30946](https://github.com/google-gemini/gemini-cli/pull/30946) | fix(cli): position cursor at boundary during shell history navigation | Bug Fix | 修复 Shell 模式历史导航需要按两次上箭头的问题，通过显式传递 `'start'`/`'end'` 光标位置与聊天模式保持一致。 |
| [#29546](https://github.com/google-gemini/gemini-cli/pull/29546) | feat(cli): support skill activation via /skill-name in non-interactive mode | Feature | 在非交互斜杠命令路径中注册 `SkillCommandLoader`，支持 `/skill-name` 在非交互 UI 外激活技能，并处理工具动作结果。 |
| [#30819](https://github.com/google-gemini/gemini-cli/pull/30819) | fix(core,cli): persist and restore ACP approvalMode across session/load | Bug Fix | 将 ACP `approvalMode` 持久化到会话元数据，并在 `session/load` 时恢复，防止会话因适配器重启而从 `plan` 模式静默回退到 `yolo`。 |
| [#30956](https://github.com/google-gemini/gemini-cli/pull/30956) | fix(core): wrap MCP resource_link blocks in untrusted_context | Security | 将 MCP 服务器返回的 `resource_link` 内容块用 `wrapUntrusted(...)` 包裹，与现有对 `text` 和嵌入式 `resource` 的非信任边界处理保持一致。 |
| [#31090](https://github.com/google-gemini/gemini-cli/pull/31090) | fix(sandbox): check the __write target path before calling it safe | Security | 修复沙箱中 `__write` 虚拟命令未检查目标路径即被列为安全命令的问题，现在在判定安全前会校验写入目标路径。 |

---

## 功能需求趋势

从近 24 小时的 Issue 与 PR 中可提炼出以下社区关注趋势：

1. **Agent 稳定性与可观测性**  
   子代理（Subagent）的状态报告、恢复机制、并发协作及轨迹可见性（如 `/chat share` 共享子代理轨迹）是高频讨论点。开发者希望子代理能更准确地反映任务终止原因，并支持更透明的调试与评估。

2. **工具作用域与安全沙箱**  
   随着可用工具数量增长（如超过 128 个工具触发 400 错误），社区关注工具限制、超时控制（`tools.callTimeout`）、破坏性操作阻止（如 `git reset --force`）以及沙箱写入路径校验等安全与治理能力。

3. **AST 感知的代码理解**  
   多个 Issue 探索 AST 感知的文件读取、搜索与代码库映射，旨在通过更精确的方法边界读取减少 Token 浪费，提升代码导航与修改效率。

4. **会话与配置管理的鲁棒性**  
   会话删除误删、压缩截断跨会话覆盖、设置文件符号链接丢失、`.env` 被意外重写等问题表明，用户对本地状态管理的数据安全性与一致性要求较高。

5. **跨平台与交互体验**  
   Wayland 下浏览器代理失效、Shell 历史导航光标定位、非交互模式下技能激活、中文/阿拉伯语等双向文本换行显示等，反映社区在多平台兼容性与 CLI 交互细节上的持续打磨。

---

## 开发者关注点

- **P1 级 Bug 待修复**：`#22323`（子代理 MAX_TURNS 状态误报）与 `#21983`（Wayland 浏览器代理失效）均标记为 P1，建议优先跟进，避免影响生产可用性。
- **子代理使用率低**：`#21968` 反映模型不会主动调用技能与子代理，可能需要在 Prompt 工程或工具描述层面做进一步优化。
- **破坏性操作防护**：`#22672` 提

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-28)

## 1. 今日速览

过去24小时 OpenCode 仓库无新版本发布，但社区活跃度较高，共更新 25 个 Issue 和 50 个 PR。核心关注点集中在 **OpenChamber 2.12.1 更新后引发的 `UND_ERR_SOCKET` 网络中断问题**、**Windows 平台下的 Shell/PTY 稳定性缺陷**，以及 **TUI 插件系统的性能与响应性问题**。多个长期存在的跨平台 Bug 在今日获得了 PR 修复并合并。

---

## 2. 版本发布

今日无新版本 Release。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 关注理由 |
|---|------|------|----------|----------|
| [#76652](https://github.com/anomalyco/opencode/issues/76652) | acp-proxy failure upstream-reset UND_ERR_SOCKET after idle via OpenChamber 2.12.1 | CLOSED | 升级 OpenChamber 2.12.1 后，空闲一段时间发送消息频繁失败，重试亦无效，需重启应用恢复。 | 影响 ACP 代理稳定性，与今日多个重复 Issue 形成模式，属高优先级回归缺陷。 |
| [#76735](https://github.com/anomalyco/opencode/issues/76735) | UND_ERR_SOCKET after idle since OpenChamber 2.12.1 update, retry fails | OPEN | Windows 11 上 OpenChamber 2.12.1 + OpenCode 2.6.7 出现相同 `UND_ERR_SOCKET` 错误，其他客户端正常。 | 同一问题的平台变体，提示问题可能与 OpenChamber 2.12.1 的底层网络层有关。 |
| [#66771](https://github.com/anomalyco/opencode/issues/66771) | shell: permission scanner misses nested-shell quote mangling | OPEN | Windows PowerShell 下 `cmd /c "rmdir /s /q \"$p\""` 因引号处理缺陷可能误执行为递归删除盘符根目录。 | 涉及数据安全与文件系统破坏风险，属严重安全类 Bug。 |
| [#64080](https://github.com/anomalyco/opencode/issues/64080) | shell: every tool call stalls ~5s while PTY daemon fails to reconnect | OPEN | macOS 上每次 shell 工具调用固定卡顿约 5 秒，PTY 守护进程握手失败后回退到直接 spawn，且每次重试。 | 直接影响开发者日常命令行体验，性能缺陷持续存在。 |
| [#42670](https://github.com/anomalyco/opencode/issues/42670) | tui: prompt and steer selected subagents | OPEN | V2 TUI 可选中并查看子会话，但无法向选中的子代理发送提示或干预，作曲家仍归父会话所有。 | 获得 9 个社区点赞，是 TUI 多代理协作体验的重要功能缺口。 |
| [#69634](https://github.com/anomalyco/opencode/issues/69634) | compaction: "Nothing to compact yet" hard-aborts the turn | OPEN | 输入限制接近压缩缓冲区时，自动压缩直接中止回合并导致会话死锁，尤其影响小窗口本地 MoE 模型。 | 影响长上下文会话的可用性，属核心交互 Bug。 |
| [#76138](https://github.com/anomalyco/opencode/issues/76138) | service: watchdog silently kills stalled-but-alive local server | OPEN | 本地服务主线程卡死但仍存活时，桌面看门狗仅 3 次 2s 超时后即杀掉并替换，丢失持久 PTY 交接且 Windows 无日志。 | 影响服务端可靠性与调试能力，Windows 无日志增加排查难度。 |
| [#67418](https://github.com/anomalyco/opencode/issues/67418) | tui: plugin focused_editor listener reading a signal hangs TUI at 100% CPU | OPEN | TUI 插件的 `focused_editor` 监听器读写 Solid 信号导致 TUI 100% CPU 且内存无限增长。 | 直接导致界面卡死，影响插件生态稳定性。 |
| [#66790](https://github.com/anomalyco/opencode/issues/66790) | acp: MCP servers passed via session/new connect sequentially under reconcileLock | OPEN | 多个 MCP 服务器在会话创建/加载时串行连接，阻塞 RPC 直到最后一个服务器完成或超时。 | 影响多 MCP 服务器场景下的会话启动速度，属 ACP 集成性能瓶颈。 |
| [#75785](https://github.com/anomalyco/opencode/issues/75785) | Support multi-directory projects with per-session directory scope | OPEN | 微服务开发场景下，单个功能常涉及多个目录，希望 TUI 和桌面端支持按会话设置多目录作用域。 | 反映社区对大型多仓库项目管理需求的强烈关注。 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 |
|---|------|------|---------------|
| [#76740](https://github.com/anomalyco/opencode/pull/76740) | fix(core): reject WAV files with no audio data in read | OPEN | 修复 `read` 工具仅检查文件大小而接受空 WAV 文件（如 44 字节、0 帧），现拒绝无音频数据的文件，避免上游 `audio_too_short` 错误。 |
| [#76736](https://github.com/anomalyco/opencode/pull/76736) | fix(desktop): keep compact session header fit across plugin slot updates | CLOSED | 修复插件更新 `session.header` 插槽时，桌面端会话标题栏会闪回全宽的问题，保持紧凑/折叠状态稳定。 |
| [#76729](https://github.com/anomaly27/opencode/pull/76729) | fix(desktop): allow local file previews when HOME is under /usr | CLOSED | 修复 `$HOME` 位于 `/usr/` 路径（如 `/usr/home/<user>`）时，本地文件预览被误拒的问题。 |
| [#76731](https://github.com/anomalyco/opencode/pull/76731) | feat(release): add floating v2 docker tag | OPEN | 为发布流水线增加浮动 `v2` Docker 标签，便于追踪 v2 系列最新稳定镜像。 |
| [#66802](https://github.com/anomalyco/opencode/pull/66802) | fix(core): windows paths, shell quoting and pty cleanup | CLOSED | 综合修复 Windows 路径、Shell 引号及 PTY 清理问题，关联多个长期 Issue（包括 #64317、#64080、#66771 等）。 |
| [#66842](https://github.com/anomalyco/opencode/pull/66842) | fix(mcp): concurrent server adds, ACP elicitations and tool name hints | CLOSED | 一次性修复三个 MCP 相关问题：并发服务器添加、ACP 引诱（elicitations）转发、工具名称提示，解决 #66790、#66682 等。 |
| [#66836](https://github.com/anomalyco/opencode/pull/66836) | feat(core): save reusable Code Mode tools with tool.define | CLOSED | Code Mode 脚本可通过 `tool.define` 保存可复用工具，后续脚本可直接调用，默认仅在本地/开发构建启用。 |
| [#66829](https://github.com/anomalyco/opencode/pull/66829) | feat(app): add OpenCode Go settings page | CLOSED | 桌面端和 Web 端新增 OpenCode Go 设置页面，列在服务器设置最上方，便于 Go 语言模式配置。 |
| [#66810](https://github.com/anomalyco/opencode/pull/66810) | fix(app): polyfill URL.parse for Safari before 18 | CLOSED | 为 Safari 17 及更早版本补全 `URL.parse` Polyfill，修复配对连接页面在旧版 Safari 上的崩溃。 |
| [#66857](https://github.com/anomalyco/opencode/pull/66857) | docs(tui): sync keybind defaults with keybind.ts | CLOSED | 同步 TUI 快捷键文档与 `keybind.ts` 中的默认值，修复文档漂移问题。 |

---

## 5. 功能需求趋势

从本日全部 Issue 中提炼，社区最关注的功能方向包括：

1. **IDE/编辑器深度集成**：多个 Issue 涉及 ACP 代理、MCP 服务器连接、插件插槽（`session.header`、`focused_editor`），表明开发者希望 OpenCode 更好地嵌入现有 IDE 工作流。
2. **多代理与子会话协作**：#42670（子代理提示与干预）、#75785（多目录会话作用域）显示社区对复杂多代理任务编排的需求在增长。
3. **跨平台稳定性（尤其是 Windows）**：Windows 下的 Shell 引号解析、PTY 守护进程、非 ASCII 编码、私有 Git 插件更新等问题频繁出现，跨平台体验一致性是痛点。
4. **本地模型与长上下文支持**：#69634（小窗口模型压缩失效）、#76738（音频输入本地校验）反映社区在本地模型、多模态输入和长上下文场景下对鲁棒性的要求提高。
5. **TUI 插件系统性能**：#67418（100% CPU 卡死）、#64613（模型变体覆盖）表明插件生态的响应性与配置灵活性需要进一步打磨。

---

## 6. 开发者关注点

**高频痛点：**
- **OpenChamber 2.12.1 回归缺陷**：`UND_ERR_SOCKET` 空闲后网络重置已出现多个重复报告（#76652、#76735、#76741），社区急需根因修复与回滚或热修复方案。
- **Windows 平台 PTY 与 Shell 稳定性**：孤立 PTY 进程锁定工作目录（#64317）、删除年轻 PTY 导致守护进程挂起（#61644）、命令引号解析导致误删风险（#66771），均直接影响 Windows 开发者的

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-28  
**仓库**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-27 发布了 Canary 版本 **v1.1.1+canary.20261227T064431Z**，面向 macOS Apple Silicon 提供桌面端安装包。过去 24 小时社区活跃度较高，11 个 Issue 和 50 个 PR 更新集中在桌面端稳定性、Windows 平台兼容性、模型提供商适配（Kimi/Anthropic/Ollama）以及消息归属与 Cron 权限等核心功能上。

---

## 2. 版本发布

**Hermes Agent v1.1.1+canary.20261227T064431Z**  
- 发布日期：2026-12-27  
- 发布渠道：Canary  
- 下载：Hermes Desktop 提供 macOS Apple Silicon (M-series) DMG 包，详见 [Release 页面](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261227T064431Z-v1.1.1)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 为何重要 | 链接 |
|---|------|---------|---------|------|
| #143370 | Bot 和 App 作者在大多数适配器中被识别为普通用户 | 仅 Discord、Slack、Telegram、Feishu 设置 `SessionSource.is_bot`，其他平台无法区分机器人与真人 | 涉及多平台身份鉴别与安全边界，影响机器人行为管控 | [查看](https://github.com/NousResearch/hermes-agent/issues/143370) |
| #176659 | Fallback 链无记忆：失效节点每轮都会被重试 | 429/5xx/不可达/认证失败的提供商会在每一轮都被重新尝试，导致用户反复看到相同失败级联 | 直接影响多提供商容错体验与延迟，P2 优先级 | [查看](https://github.com/NousResearch/hermes-agent/issues/176659) |
| #176304 | Kimi Coding Plan 模型无法被 Model Picker 发现 | 目录探测使用错误端点，且 gzip 响应头导致 JSON 解析失败 | 影响 Kimi 编码计划用户使用最新模型（k3.1-pro、k3.2-flash 等） | [查看](https://github.com/NousResearch/hermes-agent/issues/176304) |
| #176799 | Windows 预推送超时抛出未捕获的 TimeoutExpired，留下子进程 | `pre-push` 运行器在超时后未正确回收进程树 | Windows 平台 CI/开发流程稳定性问题，P2 | [查看](https://github.com/NousResearch/hermes-agent/issues/176799) |
| #150761 | BlueBubbles 独立发送会注销网关的活跃 Webhook | `adapter.disconnect()` 触发 `_unregister_webhook()`，导致实时消息接收中断 | 跨平台消息同步可靠性缺陷，P2 | [查看](https://github.com/NousResearch/hermes-agent/issues/150761) |
| #177578 | web_search 对认证 Keenable 搜索静默限制 20 条 | Schema 最大支持 100，但实际请求被限制为 20，用户无法判断是否耗尽结果 | 搜索工具功能受限，P2 | [查看](https://github.com/NousResearch/hermes-agent/issues/177578) |
| #175569 | Per-message attribution 端到端：持久化、展示、转发到 Hooks | 消息入口已有归属信息，但持久化、搜索展示和 Hook 转发存在三个断点 | 消息溯源与审计能力提升，P2 | [查看](https://github.com/NousResearch/hermes-agent/issues/175569) |
| #173435 | 功能请求：直接在 Inbox 中管理 Cron 报告 | 目前 Cron 报告卡片只能逐条关闭，无批量操作和自动过期 | 用户 Inbox 被 Cron 报告填满，体验问题，P3 | [查看](https://github.com/NousResearch/hermes-agent/issues/173435) |
| #133503 | Desktop/OpenAI-Codex：content_policy_blocked 需支持诊断 | 非重试的提供商拒绝出现在凭据免费的连接/会话元数据请求中 | 桌面端与 OpenAI Codex 集成的诊断能力缺失，P3 | [查看](https://github.com/NousResearch/hermes-agent/issues/133503) |
| #177581 | 功能请求：补货监控的预审一次性结账 | 允许用户预先批准限时商品的自动购买，设置最高价格上限 | Cron/自动化购物场景的新需求，P3 | [查看](https://github.com/NousResearch/hermes-agent/issues/177581) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #177462 | fix(desktop): 隐藏被网关拒绝的 Token 链接 | CLOSED | 桌面端在网关拒绝 Token 时不再展示 Token 链接，仅保留登录入口 | [查看](https://github.com/NousResearch/hermes-agent/pull/177462) |
| #177564 | fix(models): 减少忽略元数据探测的提供商对首条消息的阻塞 | OPEN | 自定义提供商不再长时间等待元数据响应，最坏情况首条消息延迟从 63s 降至约 39s | [查看](https://github.com/NousResearch/hermes-agent/pull/177564) |
| #173532 | fix(desktop): 更新重启时保留沙箱，修复窗口生命周期/退出守护 | OPEN | 桌面端 Electron 安全修复，解决更新重启后沙箱被禁用的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/173532) |
| #177535 | fix(desktop): 修复 Webapp 中从 Overview/聊天项打开 HTML 文件无限加载 | OPEN | 使用 `normalizeOrLocalPreviewTarget` 替代 `localPreviewTarget`，避免直接指向 `file://` 地址 | [查看](https://github.com/NousResearch/hermes-agent/pull/177535) |
| #177315 | fix(cli): 短工具历史跨越压缩阈值时发出警告 | OPEN | 当短对话包含大量工具结果时，CLI 会在切换模型前提示压缩阈值风险 | [查看](https://github.com/NousResearch/hermes-agent/pull/177315) |
| #177574 | fix(pre-push): 报告超时检查并回收进程树 | OPEN | 修复 Windows 上 `pre_push.py` 中未捕获的 `TimeoutExpired` 及孤儿进程问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/177574) |
| #177580 | perf(hooks): 复用温启动 Python 执行可选 Shell Hooks | OPEN | 对选择加入的 Python Hook 复用解释器进程，Windows 上 8 次小 Hook 耗时从 1309ms 大幅降低 | [查看](https://github.com/NousResearch/hermes-agent/pull/177580) |
| #177579 | fix(titles): 代理知晓话题后为链接打开的聊天命名 | OPEN | 链接聊天在侧边栏不再仅显示线程 ID，而是根据代理识别的话题命名 | [查看](https://github.com/NousResearch/hermes-agent/pull/177579) |
| #177489 | fix(usage): 将 Anthropic 利用率读取为百分比而非分数 | CLOSED | 修复 Anthropic 使用量读取错误，`1.0` 将被正确解读为 1% 而非 100% | [查看](https://github.com/NousResearch/hermes-agent/pull/177489) |
| #175575 | feat(agent): 消息归属端到端 - 持久化 display_metadata，在 session_search 中展示，向 Hooks 转发身份 | OPEN | 实现 Issue #175569 的完整链路，将消息来源、平台、聊天、人员信息贯穿写入、搜索与 Hook 转发 | [查看](https://github.com/NousResearch/hermes-agent/pull/175575) |

---

## 5. 功能需求趋势

从近期 Issues 和 PR 中可以清晰识别出社区关注的四个功能方向：

1. **多平台适配与身份鉴别**  
   社区持续关注跨平台机器人/用户身份识别（如 #143370），以及 Kimi、Anthropic、Ollama 等模型提供商的适配与发现问题（如 #176304、#177564、#177489）。

2. **桌面端稳定性与安全性**  
   大量 PR 集中在 Hermes Desktop 上：Webapp 文件预览（#177535）、Token 链接隐藏（#177462）、沙箱保护（#173532）、i18n 文案路由（#154645）等，表明桌面端是当前重点打磨领域。

3. **自动化与 Cron 权限细化**  
   用户希望在 Inbox 中直接管理 Cron 报告（#173435），并提出补货监控的预审结账（#177581）和可配置的 Cron 预审权限（#177576），自动化任务的可控性成为新需求热点。

4. **消息溯源与元数据贯通**  
   Per-message attribution 端到端（#175569 / #175575）反映社区对消息来源、平台上下文在持久化、搜索和 Hook 中完整传递的需求。

---

## 6. 开发者关注点

**高频痛点：**
- **Windows 平台兼容性**：多个 Issue 和 PR 指出 Windows 上的进程回收（#176799、#177574）、文件锁竞态（#173028）、auth.json 读取冲突（#173031）等问题，Windows 稳定性是开发者关注的重灾区。
- **Fallback 与提供商容错**：失效提供商节点被重复重试（#176659）导致用户体验差，社区期望更智能的

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-28)

## 今日速览

今日 OpenClaw 社区围绕**长对话性能优化**和**会话状态稳定性**展开密集活动，共更新 7 个 Issue 和 50 个 PR。Web UI 长对话加载卡顿、PostgreSQL 会话存储性能瓶颈以及 iOS/Android 端代理访问问题成为核心关注点；暂无新版本发布。

---

## 版本发布

过去 24 小时内无新版本发布。

---

## 社区热点 Issues

以下 10 个 Issue 按社区影响度和紧急程度排序：

| # | 标题 | 核心内容 | 为何重要 | 链接 |
|---|------|---------|---------|------|
| #203582 | chat.inject 笔记未传递给模型 | 自动化通过 `sessions.create` + `chat.inject` 打开对话后，模型回答首条回复时看不到注入的笔记 | 涉及会话状态同步，已有 15 条评论，社区讨论活跃，处于等待维护者审核状态 | [查看](https://github.com/openclaw/openclaw/issues/203582) |
| #218648 | PostgreSQL 代理存储每轮重新投影全量转录 | 18k 事件时 `agent-session` 准备阶段耗时 7 秒，严重影响长会话响应 | P2 级性能瓶颈，直接影响 PostgreSQL 部署环境下的可用性 | [查看](https://github.com/openclaw/openclaw/issues/218648) |
| #234314 | 长对话加载旧消息时页面卡顿 | 滚动查看数千条消息历史时页面停顿，代理工作时输入延迟 | 与 PR #234315 直接关联，属于高频 UX 痛点 | [查看](https://github.com/openclaw/openclaw/issues/234314) |
| #234322 | 打开已保存对话需等待 Gateway 返回历史 | 较慢网络下切换对话感知卡顿，最长达 1 秒 | 影响跨设备/跨会话的用户体验，刚于 12-28 更新 | [查看](https://github.com/openclaw/openclaw/issues/234322) |
| #234317 | 功能：在聊天中切换已保存账户并查看配额 | 支持多 Google 登录账户快速切换，并在 `/status` 显示对应配额 | 新增功能需求，涉及认证提供商与账户管理 | [查看](https://github.com/openclaw/openclaw/issues/234317) |
| #234318 | 主分支单元快速路由检查失败 | 三个测试工具检查在 `main` 上失败，涉及 APNs 工作器和 Vitest 项目配置 | CI 质量回归，可能影响后续合并流程 | [查看](https://github.com/openclaw/openclaw/issues/234318) |
| #234066 | 开启聊天记忆后旧/新对话未建立索引 | 记忆功能开启后，现有笔记索引未覆盖旧对话，重启 Gateway 无效 | 已关闭，但反映会话状态与记忆系统的集成缺陷 | [查看](https://github.com/openclaw/openclaw/issues/234066) |
| #217515 | 单行损坏会话导致整个代理存储不可读 | 一个无效持久化会话行会导致规范读取拒绝整个代理存储 | 会话状态可用性问题，影响聊天启动、工件和模型元数据 | [查看](https://github.com/openclaw/openclaw/issues/217515) |
| #226388 | iOS 新建对话可能打开用户无法访问的代理 | iPhone 上新建对话可能打开默认代理但用户无权发送，首条消息失败 | 移动端权限与可用性缺陷，已关联修复 PR | [查看](https://github.com/openclaw/openclaw/issues/226388) |
| #178762 | iMessage 自身设备审批点击被错误归因 | 来自配对 Apple 设备的审批点击或投票被授权给对方而非操作者 | 涉及安全边界与身份归因，P2 级别 | [查看](https://github.com/openclaw/openclaw/issues/178762) |

---

## 重要 PR 进展

以下 10 个 PR 代表今日代码与文档的主要变更方向：

| # | 标题 | 功能/修复摘要 | 状态与风险 | 链接 |
|---|------|--------------|-----------|------|
| #234315 | 长对话加载旧消息与回复完成优化 | 针对 #234314，优化长对话滚动加载与代理回复完成速度，减少页面停顿 | 等待作者，会话状态合并风险 🚨 | [查看](https://github.com/openclaw/openclaw/pull/234315) |
| #234313 | 运行时选择测试共享原生路由设置 | 合并三组运行时选择测试的重复路由构建，避免测试配置不一致 | 等待维护者审查，P3 | [查看](https://github.com/openclaw/openclaw/pull/234313) |
| #234164 | 明确记忆搜索设置先决条件 | 文档澄清 `openclaw memory status --deep` 在 Gateway 活跃时会被拒绝，以及本地嵌入服务器配置要求 | 等待作者，UX 摩擦 | [查看](https://github.com/openclaw/openclaw/pull/234164) |
| #234323 | 远程访问列表：查找与管理设备、人员和邀请 | 将设备、人员、设备、邀请、恢复套件拆分为可管理的短列表，改善移动端体验 | 文档/Web UI/Gateway 跨域变更 | [查看](https://github.com/openclaw/openclaw/pull/234323) |
| #217082 | Knowledge Scribes 支持从 GBrain 学习 | 允许在知识模块中直接选择 GBrain 连接并管理持续导入，无需单独插件 | 等待作者，兼容性合并风险 🚨 | [查看](https://github.com/openclaw/openclaw/pull/217082) |
| #226388 | iOS：新建对话使用用户可访问的代理 | 修复 iPhone 新建对话可能打开无权访问的默认代理，隐藏不可见切换器 | 等待证明，会话状态/兼容性合并风险 🚨 | [查看](https://github.com/openclaw/openclaw/pull/226388) |
| #233969 | iPhone 控制面板：打开插件面板并在聊天中回答 | 解决 Switchboard 在 iPhone 控制面板询问时无法输入自定义答案的问题 | 等待作者，会话状态与知识插件 | [查看](https://github.com/openclaw/openclaw/pull/233969) |
| #217848 | Plivo 语音呼叫支持实时语音 | 修复配置验证阻止 Plivo 启用实时语音，目前仅支持轮流 `<Speak>`/`<GetInput>` 流 | 需要证明，兼容性/可用性合并风险 🚨 | [查看](https://github.com/openclaw/openclaw/pull/217848) |
| #227515 | 浏览器：HTTP 500 时重试原生页面 CDP WebSocket | 修复 `normalizeCdpWsUrl` 将查询参数错误追加到发现的 WebSocket URL，导致连接失败 | P2，UX 摩擦，浏览器扩展 | [查看](https://github.com/openclaw/openclaw/pull/227515) |
| #234320 | 数据库工作器退出后保持停止消息已取消状态 | 防止已停止的消息在 Gateway 重启后重新进入模型，修复会话状态一致性 | 会话状态影响 | [查看](https://github.com/openclaw/openclaw/pull/234320) |

---

## 功能需求趋势

从本日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **长对话与会话状态性能**  
   PostgreSQL 会话存储的全量转录重投影（#218648）、长对话滚动加载卡顿（#234314）、已保存对话打开等待（#234322）均指向**大规模会话历史下的读取与渲染优化**是当前最高优先级。

2. **多账户与认证管理**  
   #234317 请求在聊天界面直接切换已保存账户并查看配额，反映多身份（如多个 Google 登录）场景下的账户切换需求正在增加。

3. **移动端（iOS/Android）体验完善**  
   iOS 新建对话代理权限（#226388）、iPhone 控制面板插件交互（#233969）表明移动端代理访问控制与 UI 响应性是社区持续关注点。

4. **外部知识库与插件集成**  
   GBrain 导入（#217082）、PixVerse 音频设置透明化（#234321）显示社区希望 OpenClaw 原生支持更多第三方知识源与生成式 AI 插件，减少社区插件依赖。

5. **语音与实时通信渠道**  
   Plivo 实时语音（#217848）、语音回复中断恢复（#234312）体现对语音通道低延迟与中断处理能力的需求。

---

## 开发者关注点

1. **会话状态一致性与可用性**  
   多个 Issue 和 PR（#217515、#234320、#234315）围绕“单行损坏导致整个存储不可读”“重启后已停止消息重新运行”等会话状态损坏与恢复问题展开，开发者对会话层的鲁棒性要求较高。

2. **CI/测试回归**  
   #234318 报告主分支单元快速路由检查失败，涉及测试工具与项目配置，提示自动化测试基础设施需要更多关注以避免主分支不稳定。

3. **文档与上手门槛**  
   #234164、#229951（WSL 打开控

:::
