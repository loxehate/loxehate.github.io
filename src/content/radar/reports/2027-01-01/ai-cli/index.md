---
title: "AI CLI 工具社区动态日报"
published: 2027-01-01
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2027-01-01

> 生成时间: 2027-01-01 00:01 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2027-01-01）

## 1. 生态全景

2027 年元旦，主流 AI CLI 工具正从“单轮对话助手”向“可编排、可集成、可信赖的工程化 Agent 平台”演进。社区共识已从模型能力本身转向会话生命周期管理、成本可控性、跨平台稳定性及 MCP 生态互操作性。各工具呈现“桌面端原生化 + 自动化编排”双轨并行的特征，但安全边界、成本透明度与状态同步仍是行业共性瓶颈。总体而言，生态处于快速迭代与补齐基础设施的关键窗口期。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新数 | PR 更新数 | 24 小时内 Release | 当前稳定版/夜间版 |
|------|------|--------------|----------|------------------|------------------|
| Claude Code | anthropics/claude-code | 50 | 2 | 无 | — |
| OpenAI Codex | openai/codex | 未披露总数（精选 10 条） | 0 | 无 | — |
| Gemini CLI | google-gemini/gemini-cli | 49 | 37 | 有（夜间版 v0.76.0-nightly.20261230） | v0.76.0-nightly |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | — |
| OpenCode | anomalyco/opencode | 15 | 50 | 无 | v2.7.0 |
| Hermes | NousResearch/hermes-agent | 7 | 10 | 有（Canary v1.1.2+canary.20261231） | Canary |
| OpenClaw | openclaw/openclaw | 6 | 50 | 有（v2026.12.25 / v2026.12.24） | v2026.12.25 |

> 注：DeepSeek Reasonix 过去 24 小时无社区活动，处于停滞或低频维护状态。

## 3. 共同关注的功能方向

多个工具社区在以下四个维度上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **会话生命周期与状态管理** | Claude Code、OpenAI Codex、OpenClaw | 快速标记会话完成、自动重命名、侧边栏线程状态可见、跨设备/跨会话状态同步、可自定义保留期限 |
| **成本控制与速率限制管理** | Claude Code、OpenAI Codex、OpenCode | 成本预警与回滚、配额消耗透明度、速率限制重置时自动暂停/恢复任务、避免重复校验烧掉额度 |
| **MCP 与第三方工具生态** | Claude Code、Gemini CLI、OpenCode、Hermes | MCP 配置去重、远程 MCP mTLS 客户端证书、内联 MCP 连接共享、工具数量超限导致的 API 400 错误 |
| **桌面端稳定性与跨平台兼容** | Claude Code、OpenAI Codex、Gemini CLI、OpenCode、Hermes、OpenClaw | macOS/Windows/Linux 特定 Bug（拖放卡死、IME 问题、配置文件损坏、GPU/dmabuf 崩溃）、长时间运行后 UI 失效 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 会话状态、成本追踪、MCP 桌面集成 | 重度 CLI 用户、企业开发团队 | 强调会话压缩、成本透明度、macOS 桌面端深度集成 |
| **OpenAI Codex** | IDE 插件稳定性、个人技能同步、隐私合规 | VS Code/ChatGPT Desktop 用户、个人开发者 | 以 VS Code 扩展为核心入口，侧重编辑器工作流集成与本地数据控制 |
| **Gemini CLI** | 子代理编排、AST 感知代码理解、浏览器代理 | AI 原生应用开发者、复杂自动化任务执行者 | 夜间版快速迭代，子代理可靠性与 AST 工具集成是核心差异化 |
| **OpenCode** | Automations 自动化体系、Desktop 原生化、MCP 安全 | 自动化流程构建者、企业级私有部署用户 | 自动化 Prompt + Skills 编排，桌面端原生化（v2.6+）后跨平台适配为重点 |
| **Hermes** | 插件 SDK 迁移、群聊跨机房协作、多模态网关 | 插件生态开发者、多模态（图像/语音）场景用户 | hermes_sdk 插件生态、MCP App 视图渲染、Nous Portal 网关代理 |
| **OpenClaw** | 移动端（iOS/Android）体验、网关消息队列可靠性、本地 STT | 移动端 AI 助手用户、分布式会话场景 | 移动端优先，网关层消息暂停/恢复/去重，本地化语音转文本（TinyASR） |
| **DeepSeek Reasonix** | — | — | 过去 24 小时无活动，生态边缘化 |

## 5. 社区热度与成熟度

- **高活跃、快速迭代**：Gemini CLI（49 Issues / 37 PR / 夜间版发布）、OpenCode（50 PR 更新，自动化体系密集迭代）、OpenClaw（50 PR 更新，连续发布两个版本）。这三个工具处于功能补齐与平台稳定化的密集窗口期。
- **中等活跃、问题导向**：Claude Code（50 Issues，但仅 2 个 PR，社区反馈集中于 Bug 与成本问题，功能合并较少）、Hermes（Canary 版本发布，插件生态迁移进行中）。
- **低活跃/停滞**：OpenAI Codex（24 小时内 0 个 PR，仅 Issue 讨论，可能处于版本发布间歇期）、DeepSeek Reasonix（无活动）。

## 6. 值得关注的趋势信号

1. **从“聊天”转向“编排”与“可靠性”**  
   子代理可靠性（Gemini CLI）、自动化会话迁移（OpenCode）、网关消息去重（OpenClaw）等议题集中爆发，表明行业已进入 Agent 工程化下半场：模型能力不再是瓶颈，任务可恢复性、状态一致性与失败回滚才是核心竞争力。

2. **成本可控性成为企业采购门槛**  
   Claude Code 的“短时间烧掉 15% 周额度”、Codex 的“配额数小时耗尽”反映出，缺乏细粒度成本预警与自动暂停机制的工具，将难以进入企业长周期自动化场景。

3. **桌面端原生化带来跨平台债务**  
   OpenCode、Claude Code、Codex 均出现 macOS/Windows/Linux 特定 Bug（IME、GPU、配置文件损坏等），说明 CLI 工具向原生桌面应用迁移的阵痛期正在集中显现，跨平台 QA 成本将显著上升。

4. **MCP 正从“协议尝鲜”进入企业安全合规阶段**  
   OpenCode 的 mTLS 客户端证书需求、Claude Code 的 MCP 配置去重、Gemini CLI 的内联 MCP 连接共享，都指向同一个方向：MCP 生态需要标准化的身份认证、配置管理与沙箱边界，而非单纯的工具注册。

5. **本地优先与隐私合规成为差异化卖点**  
   Codex 的 Git Diff 意外上传、OpenClaw 的 TinyASR 本地 STT 请求、Hermes 的本地模型端点路由问题，均显示开发者对数据本地化、离线优先及遥测透明度的敏感度正在提升，这将成为面向企业级客户的关键差异化维度。

**对开发者的建议**：若正在选型 AI CLI 工具用于生产环境，建议优先考虑近 24 小时有 Release 发布且 PR 密集的工具（Gemini CLI、OpenCode、OpenClaw）；若关注成本可控与会话管理，需重点评估 Claude Code 和 OpenAI Codex 的相关机制是否已成熟；长期来看，MCP 安全合规、子代理可恢复性与本地优先架构将是下一代 AI CLI 工具的基准能力。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2027-01-01）

## 1. 热门 Skills 排行

基于 PR 更新频率、讨论持续时间及社区覆盖面，以下为关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | **#1245** Add notion-spec-to-implementation and quantitative-resume-auditor skills | 将 Notion 产品/技术规格拆解为 Claude Code 可执行的任务计划（含验收标准与进度追踪），并新增简历定量审计 Skill | 企业级文档转代码工作流的自动化需求强烈；社区关注其与 Notion 生态的集成深度 | OPEN | https://github.com/anthropics/skills/pull/1245 |
| 2 | **#525** Add pyxel skill for retro game development | 为 Python 复古游戏开发框架 Pyxel 提供构建、调试与试玩支持，涵盖像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发领域的 Skill 填补空白；更新持续至 2026-12，显示社区长期关注 | OPEN | https://github.com/anthropics/skills/pull/525 |
| 3 | **#1742** fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 在 `mcp>=2.0.0` 下的客户端导入重命名及自定义 HTTP 头配置问题 | MCP 协议版本迭代导致的兼容性断裂是社区高频痛点 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| 4 | **#1298** fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 Skill 触发评估的误报/漏报，解决 Windows 下 `select()` 管道失效及运行时失败被误判为非触发的问题 | 跨平台稳定性与触发评估准确性是 Skill 开发者核心关注点 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| 5 | **#2215** fix(slack-gif-creator): convert ndarray frames to RGB in add_frame | 修复 Slack GIF 创建器中 NumPy 数组帧未转 RGB 导致 `save()` 崩溃的问题 | 多媒体/协作类 Skill 的健壮性修复持续受到关注 | OPEN | https://github.com/anthropics/skills/pull/2215 |
| 6 | **#2045** webapp-testing: stop orphaning dev servers (kill the process group) | 修复 Web 应用测试 Skill 中开发服务器进程未被正确回收，导致僵尸服务器堆积 | 测试自动化中资源泄漏与进程管理是 CI/CD 场景下的关注重点 | OPEN | https://github.com/anthropics/skills/pull/2045 |
| 7 | **#1980** webapp-testing: avoid shell=True in with_server.py | 消除 `with_server.py` 中 `shell=True` 带来的命令注入风险（CWE-78） | 安全加固成为社区对现有 Skill 的重要改进方向 | OPEN | https://github.com/anthropics/skills/pull/1980 |
| 8 | **#1703** Add md2video-audio skill | 基于 Marp 将 Markdown 直接编译为带真人感语音的 MP4 视频，零成本生成演示内容 | 内容生成与多媒体输出类 Skill 的创新方向受到关注 | OPEN | https://github.com/anthropics/skills/pull/1703 |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进诉求如下：

### 新 Skill 方向
1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：期望在 Claude.ai 内直接实现 org-wide Skill 共享，避免手动下载/上传 .skill 文件。
   - Notion 规格转实现（PR #1245）：产品文档到代码任务的自动拆解。
   - 智能合约审计（PR #1771）：面向 Web3 开发者的 Solidity/Rust 静态分析与链上审计证明。

2. **代码质量与安全治理**
   - Agent 治理模式（Issue #412）：策略执行、威胁检测、信任评分与审计追踪。
   - 推理质量门禁流水线（Issue #1385）：前置校准 → 对抗评审 → 交付验证的三门质量管控。

3. **多媒体与内容生成**
   - Markdown 转视频/音频（PR #1703）：零成本生成带语音的演示视频。
   - 复古游戏开发（PR #525）：Pyxel 框架的端到端支持。

4. **记忆与上下文管理**
   - 紧凑记忆（Issue #1329）：面向长运行 Agent 的符号化紧凑状态表示，降低上下文开销。

### 现有 Skill 改进诉求
- **触发机制可靠性**：`run_eval.py` 触发率为 0%（Issue #556），多 worker 下 UUID 交叉匹配导致假阴性（Issue #1352），触发评估需隔离与 Windows 兼容（PR #1298）。
- **安全边界**：社区技能冒用 `anthropic/` 命名空间导致信任边界被滥用（Issue #492，48 条评论，最高关注度 Issue）。
- **插件去重**：`document-skills` 与 `example-skills` 安装内容重复（Issue #189）。
- **账号与数据迁移**：缺乏账号邮箱更改机制，可能导致工作区数据丢失（Issue #1143，22 👍）。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新持续，且功能填补了明显的生态空白，可能在近期落地：

1. **#1245 notion-spec-to-implementation / quantitative-resume-auditor**  
   创建于 2026-06，持续更新至 2026-10，涉及企业级文档转代码与简历审计两个实用场景，社区关注度高。  
   https://github.com/anthropics/skills/pull/1245

2. **#525 pyxel skill for retro game development**  
   创建于 2026-03，更新至 2026-12，跨度长，显示维护者与社区持续打磨，是游戏开发领域少有的 Skill 候选。  
   https://github.com/anthropics/skills/pull/525

3. **#1742 mcp-builder: support mcp>=2 streamable_http_client**  
   MCP 协议 v2 兼容性修复，直接影响所有基于 MCP Builder 的 Skill 能否在新版本下运行，修复紧迫性高。  
   https://github.com/anthropics/skills/pull/1742

4. **#1298 skill-creator: isolate trigger evals and handle Windows/runtime failures**  
   触发评估是 Skill 创建流程的核心环节，修复后将显著提升社区自建 Skill 的质量与跨平台稳定性。  
   https://github.com/anthropics/skills/pull/1298

5. **#1703 md2video-audio**  
   多媒体内容生成方向新颖，若合并将丰富 Claude Code 的非代码输出能力。  
   https://github.com/anthropics/skills/pull/1703

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在构建垂直领域自动化 Skill（如文档转代码、游戏开发、智能合约审计）的同时，亟需修复触发机制、跨平台兼容性及命名空间信任边界等基础设施问题，以确保 Skill 的可靠分发与安全使用。**

---

# Claude Code 社区动态日报
**日期**: 2027-01-01  
**数据来源**: github.com/anthropics/claude-code  
**统计周期**: 2026-12-31 过去 24 小时

---

## 1. 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，但社区活跃度保持高位。共更新 50 条 Issue 和 2 条 Pull Request，其中 macOS 平台的「重置记录消失」Bug 成为评论最多的热点（70 条评论），而成本失控、自动压缩循环、MCP 配置重复等问题持续引发开发者关注。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 关注理由 | 链接 |
|---|------|------|---------|----------|------|
| #120099 | [BUG] Resets disappeared | OPEN | 70 / 20 | **今日最高热度**。macOS 平台用户反馈会话重置记录消失，涉及成本追踪与会话状态，社区讨论集中，可能影响计费透明度。 | https://github.com/anthropics/claude-code/issues/120099 |
| #121746 | [MODEL] Claude re-checks thousands of already verified items after a fix, burning 15% of weekly limit in 50 minutes | OPEN | 2 / 0 | 严重的成本与模型行为问题：小修复触发大规模重复校验，短时间内耗尽大量额度，直接关乎用户成本可控性。 | https://github.com/anthropics/claude-code/issues/121746 |
| #121619 | Auto-compact brings sessions back at about two-thirds of the trigger size | OPEN | 2 / 0 | 自动压缩机制存在回弹问题，压缩后会话迅速再次触发压缩，形成高频循环，长会话场景下体验较差。 | https://github.com/anthropics/claude-code/issues/121619 |
| #111820 | Feature request: event-driven wake-up for Claude sessions beyond the interactive CLI (Channels) | OPEN | 4 / 1 | 多机协作场景下的事件驱动唤醒需求，当前依赖轮询，浪费算力与 Turn，反映社区对异步 Agent 调度的关注。 | https://github.com/anthropics/claude-code/issues/111820 |
| #116809 | [Feature request] Claude Desktop: list a project's threads with their status in the sidebar | OPEN | 4 / 3 | macOS 桌面端项目线程管理体验优化，侧边栏状态可见性提升可显著降低多线程切换成本。 | https://github.com/anthropics/claude-code/issues/116809 |
| #95294 | [FEATURE] Add Ability to Quickly Mark Chat Sessions as Complete | OPEN | 7 / 3 | 会话生命周期管理功能请求，社区希望能快速标记会话完成，便于后续检索与归档。 | https://github.com/anthropics/claude-code/issues/95294 |
| #113060 | [Bug] Sensitive credentials exposed via suggested `cat /etc/netplan` command output | CLOSED | 2 / 0 | **安全类问题**：Claude 建议执行泄露凭证的命令，用户将输出粘贴回会话导致密码上传服务器，涉及数据隐私与安全审计。 | https://github.com/anthropics/claude-code/issues/113060 |
| #115842 | [BUG] Desktop Code tab loads MCP servers from both ~/.claude.json and claude_desktop_config.json, listing every tool twice | CLOSED | 2 / 0 | MCP 服务器配置重复加载导致工具列表重复，影响桌面端 MCP 生态的可用性与配置清晰度。 | https://github.com/anthropics/claude-code/issues/115842 |
| #111241 | [BUG] Version cleanup's stale-lock sweep runs one synchronous ps per live per-process lock: about N² ps spawns | OPEN | 2 / 0 | Linux 平台性能问题：版本清理的锁扫描呈 N² 复杂度，大量并发 CLI 时会产生大量进程开销，影响多实例场景稳定性。 | https://github.com/anthropics/claude-code/issues/111241 |
| #113073 | [FEATURE] Let Claude retitle the session once the task is clear | CLOSED | 2 / 0 | 会话标题自动更新需求，首条消息往往模糊，任务明确后标题不跟进导致 `/resume` 检索困难，反映会话管理痛点。 | https://github.com/anthropics/claude-code/issues/113073 |

---

## 4. 重要 PR 进展

过去 24 小时内仅有 2 条 Pull Request 更新，均为开源仓库维护相关的修复：

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #55425 | Fix drag-and-drop image hang on macOS (#55420) | OPEN | 修复 macOS 下拖放截图导致会话卡死在「pasting text...」的问题。根因是 macOS 在文件完全写入磁盘前创建浮动缩略图，拖放缩略图触发冻结，需重启会话恢复。 | https://github.com/anthropics/claude-code/pull/55425 |
| #80508 | fix(scripts): paginate comments and reactions in auto-close-duplicates | OPEN | 修复自动关闭重复 Issue 脚本的分页缺陷：评论和反应读取未遵循 GitHub 分页，仅使用默认 30 条大小，可能导致重复检测逻辑不完整。 | https://github.com/anthropics/claude-code/pull/80508 |

> 注：今日无功能类合并 PR，社区代码贡献主要集中在脚本维护与平台特定 Bug 修复。

---

## 5. 功能需求趋势

从近 24 小时 Issue 中提炼出以下社区关注方向：

1. **IDE 与桌面端集成体验**  
   多个 Issue 指向 VS Code 扩展与 Claude Desktop 的功能缺失，如消息动作（复制、固定章节、朗读、时间戳）与 Web 版不一致、登录状态继承、文件夹移除、单标签页切换会话等，表明开发者希望桌面/IDE 端体验与 Web 版对齐。

2. **会话生命周期与管理**  
   「快速标记会话完成」、「侧边栏列出项目线程及状态」、「任务明确后自动重命名会话」等需求集中，反映用户在多项目、多线程场景下对会话组织与检索能力的强烈需求。

3. **MCP 与事件驱动架构**  
   事件驱动唤醒（替代轮询）、MCP 配置去重、桌面端锁屏后 Computer Use 继续运行等，显示社区正在将 Claude Code 用于更复杂的自动化编排与多 Agent 协作场景。

4. **成本控制与模型行为**  
   自动压缩循环、重复校验烧掉额度、Agent 空闲时仍快速消耗限额等问题频繁出现，成本可控性已成为长会话与自动化任务中的核心痛点。

---

## 6. 开发者关注点（痛点与高频需求）

### 高频痛点
- **成本失控**：短时间内大量重复调用导致额度被迅速耗尽（如 #121746、#113071），用户缺乏有效的成本预警与回滚机制。
- **自动压缩循环**：压缩后会话迅速回弹至触发阈值，形成高频压缩-重复循环（#121619），影响长任务稳定性。
- **平台特定 Bug**：macOS 拖放图片卡死（#55425）、Windows 日文 IME 回车误发送（#113046）、Linux 鼠标转义序列插入（#113063）等跨平台体验不一致。
- **安全与隐私**：模型建议泄露凭证的命令，用户误操作后敏感信息进入会话并上传（#113060），对数据处理审计提出更高要求。

### 高频需求
- **更细粒度的会话控制**：快速标记完成、自动重命名、侧边栏状态可见、单标签页切换等会话管理能力。
- **异步与多机协作**：事件驱动唤醒替代轮询，支持跨机器 Session 协调（#111820）。
- **MCP 生态稳定性**：配置去重、锁屏后 Computer Use 继续运行、桌面端工具列表不重复等。
- **性能优化**：Linux 下 N² 进程扫描、Web/桌面端会话列表 stale 等性能与同步问题。

---

**日报生成说明**：数据截止至 2026-12-31 24 小时内 GitHub 更新；Issue 按评论数与社区影响力筛选；PR 因样本量较少（2 条），全部列出并说明维护性质。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2027-01-01  
**数据来源**: [github.com/openai/codex](https://github.com/openai/codex)

---

## 1. 今日速览

过去 24 小时内，OpenAI Codex 仓库未发布新版本，也无 Pull Request 更新。社区活动集中在 Issue 讨论，其中 VS Code 扩展长时间运行后界面失效（#8197）和付费用户周配额异常快速耗尽（#67784）成为评论量最高的两个议题。此外，关于桌面端在分析功能已关闭时仍上传原始 Git Diff 的隐私安全问题（#71902）引发开发者高度关注。

---

## 2. 版本发布

过去 24 小时内无新版本发布，本节省略。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 核心关注点 | 链接 |
|---|------|------|---------|-----------|------|
| #8197 | VS Code 扩展面板长时间运行后变灰 | CLOSED | 94 / 35 | 扩展稳定性；长时间会话后 UI 失效，影响日常开发体验 | [查看](https://github.com/openai/codex/issues/8197) |
| #67784 | 周度 Codex 配额在数小时内耗尽，而非 5–6 天 | OPEN | 55 / 7 | 速率限制与计费；付费用户报告配额消耗异常，疑似计费或计数逻辑变更 | [查看](https://github.com/openai/codex/issues/67784) |
| #65305 | RFC：将仓库级治理作为一等 Agent 原语（超越 AGENTS.md） | OPEN | 38 / 0 | Agent 架构与治理；社区探索更结构化的仓库级 Agent 配置与生命周期管理 | [查看](https://github.com/openai/codex/issues/65305) |
| #39897 | [ChatGPT Desktop][macOS] 已删除对话仍留在侧边栏且无法移除 | OPEN | 28 / 5 | 桌面端会话管理；UI 状态不同步，影响长期使用的整洁度 | [查看](https://github.com/openai/codex/issues/39897) |
| #71902 | 分析功能已关闭时，Codex Desktop 仍发送原始 Git Diff 至分析端点，含凭证形状内容 | OPEN | 21 / 0 | 隐私与安全；数据外泄风险，涉及本地代码和潜在凭证信息 | [查看](https://github.com/openai/codex/issues/71902) |
| #26421 | Windows：非正常关机后 config.toml 被填充为 NUL 字节，配置文件内容丢失 | OPEN | 19 / 0 | 跨平台稳定性；Windows 非原子写入导致配置损坏，需改进文件持久化机制 | [查看](https://github.com/openai/codex/issues/26421) |
| #70642 | [Composer Predictions] 迭代反馈可维持第三方对话角色，探索性行为报告 | OPEN | 16 / 0 | 模型行为；Composer 预测功能中的角色一致性与对话漂移问题 | [查看](https://github.com/openai/codex/issues/70642) |
| #60161 | Windows：其他应用音量被降至 -18 dB，滑块显示 100% 无效 | OPEN | 15 / 0 | 桌面端集成；音频路由与系统交互异常，影响多媒体工作流 | [查看](https://github.com/openai/codex/issues/60161) |
| #6015 | 可自定义会话保留期限 | OPEN | 12 / 26 | 功能需求；用户希望 CLI 能按用户定义窗口定期清理历史对话文件 | [查看](https://github.com/openai/codex/issues/6015) |
| #50599 | [CLI/TUI] 当 Shift+Left 绑定终端标签切换时，排队问题不可访问 | CLOSED | 10 / 0 | CLI 可用性；快捷键冲突导致核心交互流程阻塞 | [查看](https://github.com/openai/codex/issues/50599) |

**社区反应总结**：  
高评论数的 Issues 主要集中在 **扩展/桌面端稳定性**、**配额与计费透明度**、**隐私数据处理** 三个维度。#8197 虽已关闭，但 94 条评论表明该问题在社区内反复出现；#67784 和 #71902 涉及付费权益与数据安全，讨论情绪较为集中。

---

## 4. 重要 PR 进展

过去 24 小时内 **无 Pull Request 更新**（共 0 条），本节暂无内容。

---

## 5. 功能需求趋势

从近期 Issue 中提炼出社区最关注的功能方向：

1. **会话与上下文管理**  
   用户普遍希望获得更细粒度的会话生命周期控制，包括可自定义的历史保留期限（#6015）、固定上下文使用率后的自动切换（#71610），以及跨设备/跨产品的 Personal Skills 同步（#35430）。

2. **IDE 与终端集成稳定性**  
   VS Code 扩展的长时间运行表现（#8197）、CLI/TUI 快捷键冲突（#50599）、Custom Model Provider 回归（#63101）表明开发者对日常编辑器工作流的可靠性要求极高。

3. **Agent 治理与技能系统**  
   #65305 提出的“仓库级治理原语”以及 #67374 中关于技能描述隐藏导致隐式激活失败的问题，显示社区正在探索更结构化、可配置的 Agent 行为约束机制。

4. **跨平台与桌面端体验**  
   Windows 配置文件损坏（#26421）、macOS 音频/WindowServer 资源泄漏（#48739）、Linux 桌面端白屏（#65397）等问题反映出跨操作系统的一致性仍是短板。

5. **隐私、安全与本地数据控制**  
   #71902 指出分析功能关闭后仍上传原始 Git Diff，#69435 涉及 Agent 将未提交工作放入临时目录且缺乏恢复检查点，开发者对本地数据泄露和工作丢失的敏感度显著提升。

---

## 6. 开发者关注点（痛点与高频需求）

**核心痛点：**

- **配额与计费不透明**：付费用户报告周度配额在数小时内耗尽（#67784），缺乏清晰的消耗明细与异常说明机制。
- **隐私数据意外外发**：在分析/遥测已关闭的情况下，原始 Git Diff 仍被上传，且可能包含凭证形状内容（#71902），引发企业用户合规担忧。
- **本地状态易损**：Windows 下非原子写入导致 config.toml 零填充（#26421）；macOS 桌面端会话与工作区状态不同步（#39897、#70475），增加数据丢失风险。
- **资源泄漏与性能**：长时间运行后扩展面板失效（#8197）、macOS Computer Use 下 WindowServer 资源未释放（#48739）、app-server 退出后残留 bootstrap 端口（#60090）。

**高频需求：**

- 增加 **会话保留策略配置** 和 **上下文自动切换/ handoff** 机制；
- 提供 **账号绑定的 Personal Skills 同步**；
- 改进 **CLI/TUI 快捷键适配性**，避免与终端模拟器绑定冲突；
- 开发 **离线优先的多设备项目同步**（Codex Anywhere，#63012）；
- 在桌面端支持 **本地机器作为远程执行主机**（类似 Claude Code Remote Control，#67599）。

---

*本日报基于 GitHub 仓库 openai/codex 过去 24 小时的 Issue 与 PR 更新自动生成，仅供社区参考。*

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报
**日期**: 2027-01-01  
**仓库**: google-gemini/gemini-cli  

---

## 1. 今日速览

Gemini CLI 今日发布夜间版本 `v0.76.0-nightly.20261230`，主要修复了 IDE 信任同步与本地子代理执行稳定性问题。社区活跃度保持高位，49 个 Issue 与 37 个 PR 在过去 24 小时内更新，核心讨论集中在子代理可靠性、AST 感知代码读取、浏览器代理弹性以及安全边界加固等方向。

---

## 2. 版本发布

**v0.76.0-nightly.20261230.g4b0312ccb**  
[Release 链接](https://github.com/google-gemini/gemini-cli/releases/tag/v0.76.0-nightly.20261230.g4b0312ccb)

本次夜间版本包含两个关键修复：

- **fix(cli)**: 在评估工作区信任前同步初始 IDE 信任（@tadipavan，PR #30890），解决 IDE 与工作区信任状态不一致导致的权限或交互问题。
- **fix(core)**: 加固本地子代理执行并改进失败反馈（@diegogodinezr），提升子代理在异常情况下的可观测性与恢复能力。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级 | 评论/👍 | 核心内容与重要性 | 链接 |
|---|------|--------|---------|------------------|------|
| #22323 | Subagent recovery after MAX_TURNS 报告为 GOAL 成功，掩盖中断 | P1 | 14 / 2 | 子代理在达到最大轮次后仍返回 `status: "success"`，导致中断被掩盖，影响任务可靠性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #19873 | 利用模型 Bash 亲和性：零依赖 OS 沙箱与后执行意图路由 | P2 | 9 / 1 | 探索让模型更原生地使用 POSIX 工具（grep/cat/sed/awk），同时保持安全边界，属于架构方向增强。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22232 | 增强 browser_agent 弹性：自动会话接管与锁恢复 | P3 | 8 / 0 | 浏览器代理在遇到锁定的浏览器配置文件时采用“快速失败”策略，需支持会话接管与孤儿进程恢复。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22745 | 评估 AST 感知文件读取、搜索与映射的影响 | P2 | 7 / 1 | 追踪 AST 感知工具是否能通过更精确的方法边界读取减少轮次与 Token 浪费，属于代码理解优化。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini 不足够使用技能和子代理 | P2 | 7 / 0 | 用户反馈模型不会主动调用自定义技能与子代理，仅在显式指令下才使用，影响自动化体验。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #21983 | browser 子代理在 Wayland 下失败 | P1 | 5 / 1 | 浏览器子代理在 Wayland 显示服务器下无法正常工作，属于平台兼容性 P1 缺陷。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #23571 | 模型频繁在随机位置创建 tmp 脚本 | P2 | 4 / 0 | 模型生成的编辑脚本分散在多个目录，增加工作区清理与提交成本，亟需统一临时文件管理。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22672 | 代理应阻止/劝阻破坏性行为 | P2 | 4 / 1 | 模型可能在复杂 Git 操作或 DB 维护中使用 `git reset --force` 等危险命令，需安全引导与拦截。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #24246 | 工具数量超过 128 个时遇到 400 错误 | P2 | 3 / 0 | 工具过多导致 API 返回 400，提示需要更智能的工具作用域限制与分页/过滤机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |
| #22186 | get-shit-done 输出钩子导致崩溃 | P1 | 3 / 0 | 输出钩子在打印用户摘要时导致 CLI 崩溃，影响核心工作流稳定性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22186) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心修复/功能 | 链接 |
|---|------|------|--------------|------|
| #31211 | 防止子代理 fallback 重试循环并展示重试进度 | fix(core,cli) | 解决在速率限制/容量耗尽（HTTP 429）下子代理出现的严重卡死与“无限重试”问题，并暴露重试进度。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31211) |
| #31194 | 使内存提取锁获取与释放原子化 | fix(core) | 修复 `memoryService.ts` 中并发双重获取与外部锁删除问题，避免多会话同时启动后锁竞争。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31194) |
| #31035 | 保留沙箱流分片中的 UTF-8 字符 | fix(core) | 修复 `SandboxedFileSystemService` 中多字节字符跨缓冲区边界时的 UTF-8 损坏问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31035) |
| #31219 | `list_directory` 尊重仅目录忽略模式 | fix(core) | 修复 `.gitignore`/`.geminiignore` 中 `dist/`、`node_modules/` 等尾斜杠模式未对目录生效的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31219) |
| #30977 | 从 oauth2MetadataUrl 发现 OAuth2 端点（RFC 8414） | feat(core) | 当远程代理卡片仅设置 `oauth2MetadataUrl` 而无显式流 URL 时，自动获取元数据完成登录。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30977) |
| #31214 | 验证 AllowedPathChecker 中的数组路径参数与点点文件名 | fix(core) | 修复数组类型工具参数（如 `paths: string[]`）中字符串元素被跳过，以及 `..` 文件名检查缺失的安全问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31214) |
| #31215 | 在沙箱启动器中严格解析 DEBUG 环境变量 | fix(cli) | 修复 `DEBUG=false`/`DEBUG=0` 等非布尔值被错误部分启用沙箱调试的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31215) |
| #31203 | 回退 grep 策略中遵循 ripgrep glob 语义 | fix(core) | 修复 ripgrep 不可用时，`include_pattern` 在 `git grep` 回退路径中无法正确处理 `*.{ts,tsx}` 等 glob 形状的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31203) |
| #31180 | 子代理初始化期间共享内联 MCP 连接 | fix(core) | 修复多个子代理并发使用同一内联 MCP 服务器时的竞态条件，避免重复进程或工具缺失。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31180) |
| #31202 | 遵守 security.blocked/allowedEnvironmentVariables 设置 | fix(cli) | 修复安全设置中环境变量阻止/允许列表未生效的问题，补全配置映射缺失。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31202) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中，可以清晰识别出社区与维护者关注的五大功能方向：

1. **子代理（Subagent）可靠性与编排**  
   重试循环防止、MAX_TURNS 状态误报、本地子代理执行加固、子代理轨迹可见性（`/chat share`）、并发子代理协作与共享内存，均是高频讨论点。

2. **AST 感知的代码理解**  
   多个 Issue（#22745、#22746、#22747、#19561）围绕使用 AST 感知工具进行精确文件读取、搜索与代码库映射展开，旨在减少 Token 浪费与提升导航精度。

3. **浏览器代理与跨平台兼容性**  
   Wayland 下的浏览器子代理失败（#21983）、浏览器会话锁恢复（#22232）表明社区希望在非传统桌面环境下获得稳定的浏览器自动化体验。

4. **安全边界与破坏性行为防护**  
   环境变量白名单/黑名单（#31202）、路径遍历检查（#31214）、阻止 `git reset --force` 等破坏性命令（#22672）显示安全与防护机制正在成为优先级。

5. **工具生态与 MCP 集成**  
   内联 MCP 连接共享（#31180、#31187）、OAuth2 元数据发现（#30977）、工具数量超限导致的 400 错误（#24246）反映出对

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报
**日期**: 2027-01-01  
**数据来源**: github.com/anomalyco/opencode  

---

## 1. 今日速览

2027 年元旦，OpenCode 社区保持高度活跃，24 小时内产生 15 条 Issue 更新与 50 条 PR 更新。核心围绕 **Automations（自动化）体系的完善**、**Desktop 端稳定性修复** 以及 **跨平台兼容性问题** 展开。值得注意的是，多个与 2027-01-01 生效的模型定价变更相关的文档 PR 已准备就绪，等待在新年第一秒合并。

---

## 2. 版本发布

过去 24 小时内 **无新版本 Release**。当前稳定版为 v2.7.0，社区正围绕该版本的桌面端问题（Linux GPU 崩溃、macOS 浏览器快捷键、Windows 会话丢失等）进行紧急修复。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 关注点 | 链接 |
|---|------|------|--------|------|
| #48456 | [2.0] permissions: V2 “Always allow” 静默覆盖配置的 “ask” 规则 | OPEN | 权限系统逻辑缺陷，持久化项目权限覆盖显式配置，影响子 Agent 会话，社区讨论度高（10 条评论，18 👍） | [查看](https://github.com/anomalyco/opencode/issues/48456) |
| #43126 | [FEATURE] 当速率限制有已知重置时间时，自动暂停/恢复任务 | OPEN | 功能需求，建议在 provider 报告 reset time 时持久化会话并自动暂停，25 👍 显示社区强烈需求 | [查看](https://github.com/anomalyco/opencode/issues/43126) |
| #75820 | [FEATURE] mcp: 支持远程服务器的 mTLS 客户端证书 | OPEN | MCP 安全增强，远程 MCP 服务器无法呈现 TLS 客户端证书，影响企业级私有部署 | [查看](https://github.com/anomalyco/opencode/issues/75820) |
| #72949 | Linux 桌面可执行文件与标准 CLI 命令在 `/usr/bin/opencode` 冲突 | OPEN | v2.6.0+ 原生桌面转换后，RPM 安装的 GUI 可执行文件占据 CLI 路径，导致命令行工具不可用 | [查看](https://github.com/anomalyco/opencode/issues/72949) |
| #72296 | 升级到 2.6.1 后，项目目录成为 git repo 时自动化会话丢失 | OPEN | 桌面端数据迁移 Bug，`project_id` 变更导致现有 cron 自动化失效，已有对应修复 PR #77857 | [查看](https://github.com/anomalyco/opencode/issues/72296) |
| #77843 | macOS: 内置浏览器中标准文本编辑快捷键无效 | OPEN | macOS 特定 UI Bug，⌘⌫、⌘←/→ 等快捷键在内置浏览器文本编辑区无响应，已有修复 PR #77844/#77847 | [查看](https://github.com/anomalyco/opencode/issues/77843) |
| #76993 | [FEATURE] 允许桌面插件在侧边栏显示会话（如 /btw） | OPEN | 插件生态扩展，期望插件能像 /btw 侧线程一样在侧边栏打开真实会话聊天 | [查看](https://github.com/anomalyco/opencode/issues/76993) |
| #77830 | Linux 桌面：127.0.0.2 本地服务器在侧边栏显示 IP:Port 而非主机名 | OPEN | 界面显示缺陷，影响本地服务器标签和固定会话的可读性 | [查看](https://github.com/anomalyco/opencode/issues/77830) |
| #77851 | v2.7.0: DRI_PRIME 选择 iGPU 但应用在 dmabuf 导入时崩溃 | OPEN | Linux 图形栈 Bug，跨 GPU dmabuf 导入失败导致无窗口启动，是 #75960 的后续问题 | [查看](https://github.com/anomalyco/opencode/issues/77851) |
| #77845 | [FEATURE] 允许自动化 prompt 动作附加 skills | OPEN | 自动化能力增强，建议在 `Automation.PromptActionInput` 中增加可选 `skills` 字段 | [查看](https://github.com/anomalyco/opencode/issues/77845) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #77857 | fix(core): 将被困在旧项目下的自动化重新归位 | OPEN | 修复 #72296，通过最小数据迁移 SQLite 迁移脚本，将自动化重新关联到正确项目 | [查看](https://github.com/anomalyco/opencode/pull/77857) |
| #77854 | docs: 添加自动化文档 | OPEN | 补充 `automations.mdx` 用户文档并注册到站点侧边栏，填补自动化功能的文档空白 | [查看](https://github.com/anomalyco/opencode/pull/77854) |
| #77853 | [contributor] feat(desktop): 将自动化重新设计为 60/40 分割并带运行条 | OPEN | 桌面端自动化界面重构，优化列表与详情面板比例，增加运行条与延迟揭示 | [查看](https://github.com/anomalyco/opencode/pull/77853) |
| #77844 | fix(desktop): 恢复 macOS 浏览器文本编辑快捷键 | OPEN | 修复 #77843，为 macOS 浏览器原生按键事件附加 AppKit 编辑命令 | [查看](https://github.com/anomalyco/opencode/pull/77844) |
| #77847 | [contributor] fix(desktop): 在 macOS 内置浏览器中运行文本编辑快捷键 | OPEN | 同上问题的另一修复方案，由机器人账户提交 | [查看](https://github.com/anomalyco/opencode/pull/77847) |
| #77849 | fix(desktop): 默认 agent browse 使用内置浏览器并映射过期 CDP 错误 | CLOSED | 桌面端 agent 浏览默认改为 in-app，修复页面重载后 CDP 句柄失效导致 snapshot/eval 卡死 | [查看](https://github.com/anomalyco/opencode/pull/77849) |
| #77855 | fix(desktop): 扩展激活时转发非扩展 Page CDP 事件 | CLOSED | 修复安装浏览器扩展后 `Page.*` CDP 事件被静默丢弃，导致 `browse` 超时的问题 | [查看](https://github.com/anomalyco/opencode/pull/77855) |
| #77840 | feat(desktop): 添加每服务器 Settings > Devices 页面 | OPEN | 新增原生 `Page::Devices`，与现有 Pairing 插件页面并行，增强设备管理 | [查看](https://github.com/anomalyco/opencode/pull/77840) |
| #77846 | fix(core): 在 wire 上标记已完成工具错误结果 | OPEN | 修复 #77370，确保携带 `metadata.error: true` 的已完成工具结果在传输给 provider 时不被错误降级为纯文本 | [查看](https://github.com/anomalyco/opencode/pull/77846) |
| #77061 | docs(site): gemini flash 列表价格从 2027-01-01 生效 | CLOSED | 更新 Gemini 3.6/3.7/3.8 Flash 及 TTS 定价表，移除 50% 折扣标签，配合 2027 年新定价生效 | [查看](https://github.com/anomalyco/opencode/pull/77061) |

---

## 5. 功能需求趋势

从本日全部 Issues 与 PR 中提炼，社区关注度最高的四个功能方向：

1. **Automations（自动化）体系深化**  
   集中出现自动化会话迁移（#72296/#77857）、自动化 Prompt 附加 Skills（#77845）、自动化 UI 重构（#77853）及文档补全（#77854），表明自动化已成为用户核心工作流，社区期望其更稳定、更可扩展。

2. **Desktop 端稳定性与跨平台兼容**  
   Linux 桌面冲突（#72949）、GPU/dmabuf 崩溃（#77851）、macOS 浏览器快捷键（#77843/#77844）、Windows 会话丢失（#72296）等问题集中爆发，桌面端原生化（v2.6+）后的平台适配成为最高优先级。

3. **MCP 与远程连接安全**  
   mTLS 客户端证书支持（#75820）反映企业用户对远程 MCP 服务器的安全接入需求日益增长。

4. **实时可见性与速率限制管理**  
   实时 Agent 推理状态展示（#77839）、速率限制重置时自动暂停/恢复（#43126），显示用户希望在长时间、多模型调用场景下获得更好的控制与透明度。

---

## 6. 开发者关注点

**高频痛点：**
- **权限系统逻辑混乱**：V2 中 “Always allow” 的持久化项目权限静默覆盖显式 `ask` 配置（#48456），导致跨会话权限行为不可预期，亟需明确优先级规则。
- **桌面端升级迁移问题**：从 2.5.x 到 2.6.x 的桌面端升级伴随数据库 `project_id` 变更，导致自动化、会话等关联数据丢失或错位（#72296）。
- **原生桌面端平台适配不足**：Linux 下 CLI/GUI 可执行文件路径冲突、多 GPU 环境下 dmabuf 导入崩溃、macOS 原生快捷键缺失，表明桌面端原生化

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2027-01-01  
**仓库**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-31 发布了 Canary 版本 **v1.1.2+canary.20261231T064742Z**，桌面端提供 macOS Apple Silicon DMG 下载。社区今日活跃度集中在桌面端稳定性与 SDK 迁移两个方向：SSH 会话工作区丢失、Windows 语音输入权限、群聊跨机房等 Bug 获得修复 PR 跟进，同时多个开发者正推进 `hermes_sdk` 插件生态迁移，为 2027-01-31 目录切换做准备。

---

## 2. 版本发布

**Hermes Agent v1.1.2+canary.20261231T064742Z**  
- 发布时间：2026-12-31  
- 发布渠道：Canary  
- 下载：Hermes Desktop 提供 macOS Apple Silicon (M-series) DMG 等安装包  
- 链接：[Release 页面](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261231T064742Z-v1.1.2)

> 注：发布说明中未列出详细变更日志，建议关注后续 Stable 通道的完整 Release Notes。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度与问题影响力排序，涵盖过去 24 小时内更新的 Issue 及代表性未解决问题：

| # | 标题 | 状态 | 核心内容 | 为何重要 | 链接 |
|---|------|------|----------|----------|------|
| #170876 | [Bug][Desktop] 托管 SSH 连接每次启动都会忘记工作区文件夹 | CLOSED | macOS 桌面端通过托管 SSH 连接远程网关时，每次重启应用后“记住的工作区文件夹”重置为空，根因在于轮转隧道端口上的 workspace-cwd 作用域键 | 直接影响远程开发工作流的可用性，已关闭但值得关注是否彻底修复 | [查看](https://github.com/NousResearch/hermes-agent/issues/170876) |
| #142248 | [Bug] 桌面群聊丢失跨机房、回复线程和 @ 选择器 | OPEN | 自 #106742 以来，桌面端群聊失去跨机房房间、回复线程和 @ 选择器功能，文档仍承诺支持 | 影响多人协作场景，已有 6 条评论和 2 个赞，社区关注度较高 | [查看](https://github.com/NousResearch/hermes-agent/issues/142248) |
| #181193 | [Feature] hermes_sdk 斜杠命令分发终端工具并携带 task_id | OPEN | 为 safe-swap 目录插件迁移到 hermes_sdk 提供斜杠命令与终端工具调度能力，涉及 2027-01-31 目录切换截止 | 关系到插件生态迁移进度，开发者 @itsolaph 正在推进 | [查看](https://github.com/NousResearch/hermes-agent/issues/181193) |
| #181188 | [Bug] Windows 桌面端听写失败：“麦克风权限被拒绝” | OPEN | Windows 11 + MSIX 2026.8665.2170.0 构建，蓝牙耳机（AirPods Hands-Free）触发麦克风权限拒绝 | 影响 Windows 端语音交互功能，新提交的桌面端兼容性问题 | [查看](https://github.com/NousResearch/hermes-agent/issues/181188) |
| #87621 | [Bug] Nous Portal FAL 代理拒绝 fal-ai/flux-2/klein/9b/edit，返回 HTTP 409 | OPEN | 文生图正常，但图生图/编辑请求通过 Nous Portal 托管的 FAL 网关失败，订阅用户未设置个人 FAL_KEY | 涉及多模态工具链与网关代理，已有 3 个赞 | [查看](https://github.com/NousResearch/hermes-agent/issues/87621) |
| #92082 | [Bug] 模型配置块中的未知键被静默忽略 | OPEN | 顶级 `model:` 块缺少对未知配置键的校验，拼写错误或不支持的键不会报错 | 配置易错且难以调试，影响本地模型与自定义端点用户 | [查看](https://github.com/NousResearch/hermes-agent/issues/92082) |
| #33658 | [Docs] CONTRIBUTING.md 缺少 PR 提交工作流 | OPEN | 贡献指南仅涵盖开发环境搭建，缺少 fork → branch → PR 的完整流程 | 社区贡献门槛问题，已有 3 条评论，属于维护性文档缺口 | [查看](https://github.com/NousResearch/hermes-agent/issues/33658) |

> 由于过去 24 小时内仅更新 7 条 Issue，以上列表已包含全部相关 Issue，并按社区影响力与紧急程度排序。

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 作者 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|------|--------------|------|
| #181196 | fix(bot-desktop): 使用清单 MCP 参数启动沙箱 cua-driver | @jamincollins-ciq | OPEN | 修复 Bot Desktop 在终端后端沙箱中启动 cua-driver 时使用硬编码参数的问题，适配 cua-driver 0.77+ 的 MCP 工具列表变化 | [查看](https://github.com/NousResearch/hermes-agent/pull/181196) |
| #180112 | fix(desktop): 显示剪贴板挂起写入并忽略重复点击 | @helix4u | OPEN | 代码块复制时显示忙碌指示器，防止重复点击导致多次写入，提升桌面端交互反馈 | [查看](https://github.com/NousResearch/hermes-agent/pull/180112) |
| #180100 | fix(providers): 选择本地模型不再将聊天发送到其他端点 | @teknium1 | OPEN | 修复本地模型与自定义端点共存时，聊天可能被错误路由到外部端点的问题；本地服务不可用时会明确提示 | [查看](https://github.com/NousResearch/hermes-agent/pull/180100) |
| #181090 | fix(browser): 从配置端点附加 CDP 主管 | @ghgoodreau | OPEN | 修复 `browser.cdp_url` 设置且禁用 `browser-use` 时，`browser_exec` 不会运行，导致 CDP 主管未附加及 `browser_vault` 失败 | [查看](https://github.com/NousResearch/hermes-agent/pull/181090) |
| #163847 | feat(agent): 添加委托循环运行时注册表、能力钩子和身份安全的提供商注销 | @alexderz | OPEN | 提取通用线程安全的委托循环运行时注册表，使内置 `codex_app_server` 和插件提供商共享生命周期钩子 | [查看](https://github.com/NousResearch/hermes-agent/pull/163847) |
| #172057 | feat: 在桌面聊天中渲染 MCP App 视图（沙箱化、每视图令牌） | @teknium1 | OPEN | 桌面端在聊天中直接渲染 MCP 服务器的交互式页面（如检查清单），操作结果回传至 MCP 服务器 | [查看](https://github.com/NousResearch/hermes-agent/pull/172057) |
| #151483 | [Bug] 慢思考模型在代理后不被及时切断 | @teknium1 | OPEN | 代理发送 keepalive 时，Hermes 之前会在 3 分钟后判定提供商死亡；现默认延长至 12 分钟，避免重复请求 | [查看](https://github.com/NousResearch/hermes-agent/pull/151483) |
| #181141 | fix(desktop): 群聊询问目标机器而非猜测 | @teknium1 | OPEN | 修复旧群聊中消息可能发送到错误机器的问题，避免聊天记录分散存储 | [查看](https://github.com/NousResearch/hermes-agent/pull/181141) |
| #180931 | fix(docker): 容器启动不再等待完整的已安装包所有权检查 | @helix4u | OPEN | Docker 容器启动速度大幅提升，同时仍会修复错误所有权的文件 | [查看](https://github.com/NousResearch/hermes-agent/pull/180931) |
| #181114 | fix(gateway): 恢复等待超时且无查看器的泊车 /goal | @ghgoodreau | OPEN | 修复网关拥有的 `/goal` 在等待屏障上因无查看器而永久处于 active 状态的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/181114) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **插件生态与 SDK 迁移**  
   多个开发者正将目录插件（如 safe-swap、apple-doc-plugin）迁移至 `hermes_sdk`，并为 2027-01-31 的目录切换截止做准备。斜杠命令与终端工具调度（task_id）成为新需求焦点。

2. **桌面端稳定性与跨平台体验**  
   SSH 会话状态丢失、Windows 麦克风权限、群聊跨机房功能缺失等问题集中在桌面端，表明社区对跨机协作、本地/远程会话持久化的期待较高。

3. **多模态与网关代理**  
   Nous Portal 托管的 FAL 网关在图生图场景下返回 HTTP 409，反映用户对图像编辑模型（如 Flux.2 Klein 9B）的使用需求，以及对网关代理兼容性的关注。

4. **配置校验与错误可见性**  
   模型配置块未知键被静默忽略、终端输出截断隐藏中间诊断信息等问题，显示开发者希望获得更严格的配置校验和更透明的错误上报。

5. **本地模型与端点路由**  
   本地模型与自定

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2027-01-01  
**数据来源**: github.com/openclaw/openclaw  

---

## 1. 今日速览

OpenClaw 社区在 2026 年最后一天保持高强度迭代节奏，连续发布了 v2026.12.25 与 v2026.12.24 两个版本，重点修复了网关重启期间消息丢失、升级回滚及 iOS/Android 端多个界面与性能问题。当日新增/更新 Issue 共 6 条，PR 更新 50 条，开发者集中在 Web/iOS/Android 端的会话状态同步、本地语音转文本（STT）后端扩展以及网关消息队列稳定性三个方向。

---

## 2. 版本发布

### v2026.12.25
- **消息可靠性增强**：已完成的回答现在能够在网关重启期间或 CLI 回复后摘要失败时幸存（#235422、#235367，关联 #235316）。
- **Codex 行为优化**：Codex 现在会等待已进行中的摘要，不再重复发送已处理的消息。
- **贡献者**: @daniel-lxs, @stealthybear, @obviyus

### v2026.11.36（extended-stable / LTS 等效）
- 网关专用长期支持版本，包含 2026 年 11 月底的 OpenClaw 基线，并追加关键安全更新、可靠性与性能修复，以及新模型支持。

### v2026.12.24
- **升级回滚安全**：升级失败时回滚可保留聊天记录并恢复 `HEARTBEAT.md`（#230670、#214099，关联 #230341）。
- **知识页面版本管理**：页面所有者可比较已保存版本，并恢复早期标题与文本。
- **贡献者**: @RomneyDa, @daniel-lxs, @BObereder, @obviyus

---

## 3. 社区热点 Issues（过去 24 小时更新，共 6 条）

以下为过去 24 小时内更新的全部 Issue，按社区关注度与影响范围排序：

| # | 标题 | 核心内容 | 为何值得关注 | 链接 |
|---|------|----------|--------------|------|
| #238026 | iOS: 确认发送照片专辑会重新下载已渲染缩略图 | 5+ 张照片专辑确认后，`ChatMessagePhotoGrid` 会对已在内存渲染的缩略图重复调用 `displayImage`，造成不必要的图片获取与解码开销。 | 标记为 **P2 / diamond lobster**，直接影响 iOS 用户的流量与体验，已有对应修复 PR #238027。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/238026) |
| #238036 | Web Chat: 暂停队列恢复时聊天跳动 | 长对话中点击 Stop 再 Resume 时，暂停控件消失导致会话区域下移，消息到达后再回弹。 | Web 端核心交互缺陷，已有配套修复 PR #238039。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/238036) |
| #236367 | Feature: 添加 TinyASR 作为本地 CPU 友好语音转文本后端 | 请求内置本地语音转文本支持，并自动检测 [TinyASR](https://github.com/dkaraush/tinyasr)，与现有 `sherpa-onnx-offline`、`whisper-cli` 等后端并列。 | 社区对本地化、低资源占用 AI 能力的需求明显，属于功能扩展方向。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/236367) |
| #238028 | iOS: 后台会话活动使已发送消息行失效并重新编码工具负载 | 其他会话的 `sessions.changed` 补丁会导致 `addressedChatName(for:)` 失效，触发已发送消息行与气泡重新评估，且 `ChatToolActivityItem.plain(_:)` 会重复编码。 | 涉及 iOS 多会话并发状态同步，可能引发消息显示异常。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/238028) |
| #238034 | iOS: stale liveWake 持续存在并禁用委托活动快速路径 | 会话唤醒后 `liveWake` 状态未在运行结束或切换会话时清除，导致 `ChatDelegatedActivity.inserting` 无法走快速路径，影响转录投影性能。 | iOS 端性能隐患，已有对应性能优化 PR #238035。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/238034) |
| #238031 | Android: Usage 行使用了填充图标 | 账户“计划与限制”页面中 Usage 行使用了填充柱状图图标，与页面其他 outline 图标风格不一致。 | 视觉一致性问题，已有修复 PR #238032，修复难度低。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/238031) |

> **说明**：过去 24 小时内更新的 Issue 共 6 条，已全部列出。社区反应方面，绝大多数 Issue 均由 @vyctorbrzezowski 提交并已有对应 PR 跟进，显示维护团队对移动端（iOS/Android）与 Web 端体验问题的响应较为及时。

---

## 4. 重要 PR 进展（过去 24 小时更新，精选 10 条）

| # | 标题 | 类型 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #238039 | fix: keep chat in place while a paused queue resumes | Bug Fix | 修复 Web Chat 在暂停队列恢复时会话区域跳动的问题，关闭 #238036。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238039) |
| #238038 | feat: set up a running llmman server from the local model list | Feature | 让 OpenClaw 在本地模型列表中发现已运行的 llmman 服务器，无需用户手动输入 `llmman-local`。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238038) |
| #238037 | Don't rerun stopped or timed-out agent messages | Bug Fix | 网关不再在重启后重新运行已停止或已超时的 `openclaw agent` 消息，解决生产环境消息重复执行风险。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238037) |
| #238035 | perf(ios): clear settled liveWake state to keep transcript projection fast | Performance | iOS 端在唤醒运行结束或切换会话后清除 `liveWake` 状态，恢复转录投影快速路径，关闭 #238034。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238035) |
| #238032 | fix(android): use the outlined Usage icon in provider accounts | Bug Fix | Android 账户页面 Usage 行改用 outline 图标，统一视觉风格，关闭 #238031。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238032) |
| #238027 | perf(ios): keep rendered previews when confirming sent photo albums | Performance | iOS 确认发送照片专辑时复用已渲染缩略图，避免重复获取与解码，关闭 #238026。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238027) |
| #238025 | fix(doctor): say when a QQBot account's groups are off | Bug Fix | QQBot 2 更新后，Doctor 会在机器人因 `commandLevel` 限制停止群聊响应时提示用户，并说明如何重新开启群组。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238025) |
| #238024 | perf(sessions): reuse the chat file list after a finished turn | Performance | 网关会话在轮次结束后复用聊天文件列表，避免长对话下重复读取整个聊天记录，提升 Details 打开速度。 | [查看 PR](https://github.com/openclaw/openclaw/pull/238024) |
| #237988 | fix: keep paused messages held in ACP chats and after a failed "Send now" | Bug Fix | 修复 ACP 聊天中暂停消息在轮次结束后仍被运行，以及“立即发送”失败后暂停状态丢失的问题。 | [查看 PR](https://github.com/openclaw/openclaw/pull/237988) |
| #237772 | feat: see and stop the device a chat runs on from Android | Feature | Android 新增查看聊天运行设备及远程停止功能，解决跨设备会话状态不可见的问题（依赖 #237769）。 | [查看 PR](https://github.com/openclaw/openclaw/pull/237772) |

---

## 5. 功能需求趋势

从当日 Issues 与 PR 中可提炼出以下社区关注方向：

1. **本地化 AI 与轻量后端支持**  
   Issue #236367 请求接入 TinyASR 作为本地 CPU 友好 STT 后端，反映社区希望在不依赖云端 API 的情况下获得语音转文本能力，降低硬件门槛。

2. **移动端（iOS/Android）体验与性能优化**  
   当日 6 个 Issue 中有 4 条涉及 iOS/Android，集中在图标一致性、缩略图复用、后台会话状态同步、liveWake 状态清理等细节，显示移动端稳定性是当前优先级。

3. **网关消息队列与会话状态可靠性**  
   多个 PR（#238037、#237988、#238024）聚焦于网关层面的消息暂停、恢复、去重及文件列表复用，体现社区对分布式会话状态一致性的高度关注。

4. **第三方服务与模型提供商集成**  
   PR #238038（llmman 服务器发现）与 #238001（第三方托管/模型提供商列表默认关闭）表明社区正在规范如何接入外部模型服务，避免未经审核的列表被视为官方背书。

---

## 6. 开发者关注点

- **

:::
