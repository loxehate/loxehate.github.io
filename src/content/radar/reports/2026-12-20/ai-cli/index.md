---
title: "AI CLI 工具社区动态日报"
published: 2026-12-20
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-20

> 生成时间: 2026-12-20 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-20）

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单轮对话”向“多代理编排与安全沙箱”深水区的转型期。主流工具普遍进入高频迭代阶段，但版本发布与社区代码贡献呈现明显分化：部分工具侧重桌面端稳定性与跨平台适配，另一部分则聚焦子代理可见性、Token 成本控制与执行安全加固。安全漏洞（沙箱绕过、路径注入、授权绕过）已成为各社区共同的最高优先级修复方向，反映出 AI 代理从“助手”向“执行者”角色转变后，信任边界与成本可预测性成为行业瓶颈。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新 | PR 更新 | 24 小时 Release | 核心活跃标签 |
|------|------|-------------|---------|-----------------|--------------|
| Claude Code | anthropics/claude-code | 50 条 | 2 条 | 无 | GitHub Connector、沙箱安全、Token 成本、Linux 桌面支持 |
| OpenAI Codex | openai/codex | 10 条精选（总数未披露） | 10 条精选（总数未披露） | 无 | Windows Computer Use、沙箱权限、侧边栏会话残留 |
| Gemini CLI | google-gemini/gemini-cli | 50 条 | 40 条 | 无 | Subagent 稳定性、Wayland 兼容、MCP 沙箱、AST 感知读取 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| OpenCode | anomalyco/opencode | 10 条精选（总数未披露） | 10 条精选（总数未披露） | v2.6.5 | macOS Intel 崩溃、全屏 UI 卡顿、Linux PTY 阻塞、免费层配额 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |
| Hermes | NousResearch/hermes-agent | 15 条 | 50 条 | Canary v1.0.7+canary.20261219T064340Z | 桌面端重构回归、跨平台兼容、语音/媒体传输、敏感工具审批 |
| OpenClaw | openclaw/openclaw | 5 条 | 50 条 | v2026.12.18-beta.2 | 多模型适配（Gemini Helium）、会话状态恢复、授权一致性 |

> 注：未披露总数的工具，表格中仅展示本日报精选条数，实际活跃度可能更高。

## 3. 共同关注的功能方向

多个工具社区在近 24 小时内出现高度重合的需求，表明行业正进入共性痛点攻坚期：

| 共性方向 | 涉及工具 | 具体诉求 |
|----------|----------|----------|
| **安全沙箱与授权加固** | Claude Code、Gemini CLI、OpenClaw | Claude Code：`settings.json` 缺乏读取限制、Auto-mode 路径未引用导致误删；Gemini CLI：stdio MCP 服务器沙箱、`untrusted_context` 标签转义；OpenClaw：`/tools` 命令绕过授权泄露使用文本 |
| **会话状态与跨重启恢复** | Claude Code、OpenClaw、Hermes | Claude Code：headless session 异常退出导致工作孤儿；OpenClaw：重启后排队自动化后续操作丢失；Hermes：WebSocket 重连后已渲染消息静默消失 |
| **Token 可见性与成本控制** | Claude Code、Gemini CLI | Claude Code：子代理 98% Token 用于重复上下文，缺乏 per-subagent 可见性；Gemini CLI：`estimateTextTokens` 浮点漂移、AST 感知读取以降低上下文噪声 |
| **跨平台桌面支持** | Claude Code、OpenAI Codex、Hermes | Claude Code：Fedora/RHEL 及不可变发行版支持；Codex：Windows 10/11 Computer Use 截图超时与安装失败；Hermes：macOS Matrix 组件被 Linux-only 门限阻断、Windows 守护进程问题 |
| **工具调用限制与上下文管理** | Claude Code、Gemini CLI、OpenClaw | Claude Code：Bash 输出增大导致上下文膨胀 3 倍；Gemini CLI：>128 工具触发 400 错误；OpenClaw：Gemma 4 控制令牌前缀导致 NO_REPLY 失效 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|----------|----------|--------------|
| **Claude Code** | 桌面端集成、GitHub 生态连接、多代理成本管控 | 企业级开发团队、重度 GitHub 用户 | 基于 Anthropic 模型，强调 Claude Desktop 与 CLI 的无缝衔接，侧重订阅成本可见性与企业级安全边界 |
| **OpenAI Codex** | Windows 桌面自动化（Computer Use）、MCP 插件生态 | Windows 开发者、RPA/自动化场景用户 | 依赖 OpenAI 模型与 Windows 原生捕获（Windows.Graphics.Capture），侧重跨平台桌面操作与插件并行下载 |
| **Gemini CLI** | Subagent 编排、AST 感知代码理解、安全评测基础设施 | AI 原生应用开发者、复杂代理编排场景 | 基于 Gemini 模型，强调零依赖 OS 沙箱、ACP 协议与 LLMJudge 评测，侧重代理可靠性与 Token 效率 |
| **OpenCode** | 桌面端 UI 性能、Linux 服务端 PTY 稳定性、多账号/企业身份 | 桌面端重度用户、受限网络环境企业 | 基于 Rune 框架，侧重 GPU 加速渲染（SpatialNode、NEON 解码）、代理账号切换与网络代理设置 |
| **Hermes** | 跨平台即时通讯集成（Matrix、Discord 等）、语音/媒体传输、敏感工具审批 | 社区运营者、多平台机器人开发者 | 基于 NousResearch 模型，侧重网关（Gateway）架构、插件目录与跨平台消息同步，正在推进桌面端重构 |
| **OpenClaw** | 模型无关（model-agnostic）适配、多提供商统一控制 | 多模型切换用户、自托管 Agent 平台 | 强调对 Gemini Helium、NemoChonk、Gemma 等模型的控制令牌兼容，侧重会话状态恢复与授权门禁统一 |
| **DeepSeek Reasonix / Harness** | — | — | 过去 24 小时无社区活动，处于低活跃或维护期 |

## 5. 社区热度与成熟度

- **高活跃、快速迭代**：Gemini CLI（50 Issues / 40 PR）、Hermes（15 Issues / 50 PR + Canary 发布）、OpenClaw（5 Issues / 50 PR + beta 发布）。这三个工具在近 24 小时内保持高频代码提交与版本发布，处于快速迭代阶段，社区对新功能与 Bug 修复的响应速度较快。
- **中等活跃、稳定维护**：Claude Code（50 Issues / 2 PR）、OpenCode（v2.6.5 发布，但 PR 数较少）。Claude Code Issue 讨论密集但代码贡献相对集中，可能处于版本稳定期或核心团队主导开发阶段；OpenCode 虽发布新版本，但随之而来的 macOS Intel 崩溃与全屏卡顿表明发布流程的回归测试仍需加强。
- **低活跃/信息不全**：OpenAI Codex（仅披露精选 10 条 Issues/PR，无总数）、DeepSeek Reasonix 与 Deepseek Harness（无活动）。Codex 社区关注度高（Windows 相关 Issue 评论数多），但公开仓库活跃度数据不完整；DeepSeek 两个仓库处于停滞状态。

## 6. 值得关注的趋势信号

### (1) 安全成为 AI CLI 的“第二个用户体验”
沙箱绕过、路径注入、授权绕过等安全问题已从边缘 Bug 上升为各社区 P1/P2 级最高优先级。开发者在选择 AI CLI 工具时，应将**沙箱读写隔离、命令执行审批、凭证泄露防护**列为核心评估指标，而非仅关注模型能力。

### (2) 多代理（Subagent）编排进入成熟期，Token 成本成为瓶颈
Claude Code 与 Gemini CLI 社区均强烈要求子代理级别的 Token 可见性与上下文限制。这表明 AI CLI 正从“单轮对话”转向“多代理协作”，**成本可预测性与上下文压缩（如 AST 感知读取）**将成为差异化竞争点。

### (3) 桌面端与 CLI 的边界正在模糊
Claude Code、OpenAI Codex、Hermes 均在推进桌面端集成（Linux 支持、Windows Computer Use、桌面端重构）。未来 AI CLI 工具可能不再仅是终端程序，而是**具备 GUI 壳、系统级权限与跨平台同步能力的代理操作系统**。

### (4) 会话状态的跨进程恢复是企业级可用性的分水岭
OpenClaw、Claude Code、Hermes 均出现重启后会话状态丢失或审批过期的问题。对于需要长周期人机协作的企业场景，**会话持久化、断点续传与操作审计**将是决定工具是否可生产使用的关键。

### (5) 模型无关（Model-Agnostic）趋势初现
OpenClaw 正在适配 Gemini Helium、NemoChonk、Gemma 等多模型，并统一控制令牌处理。这暗示开发者开始厌倦单模型绑定，**支持多提供商切换与统一安全策略**的工具可能获得更广泛采纳。

---

**建议**：技术决策者在选型时，建议优先关注近 24 小时内安全类 P1/P2 Issue 的修复进度（尤其是 Claude Code、Gemini CLI、OpenClaw），并重点评估工具在多代理 Token 控制、跨平台桌面稳定性及会话状态恢复方面的成

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-20）

## 1. 热门 Skills 排行

基于 PR 讨论活跃度与更新频率，以下为社区关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 技能对 `mcp>=2.0.0` 的兼容性，适配 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迭代导致技能脚本失效，开发者关注连接稳定性与自定义请求头支持 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| 2 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 skill-creator 的触发评估机制，解决 Windows 下 `select()` 管道失效、并发探测冲突及运行时失败误判问题 | 跨平台兼容性与触发评估准确性是技能创建流程的核心痛点 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| 3 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增两个技能：Notion 规格转实现（将产品/技术规格拆解为 Notion 任务）与定量简历审计师 | 企业级文档转化与简历自动化审计需求明显，社区关注多技能打包 PR | OPEN | https://github.com/anthropics/skills/pull/1245 |
| 4 | #525 Add pyxel skill for retro game development | 为 example-skills 市集插件添加 Pyxel 复古游戏开发技能，涵盖 2D 游戏、像素图、动画精灵、Tilemap、声音与输入时序 | 游戏开发垂直领域技能受关注，更新持续至 12 月，显示社区长期维护意愿 | OPEN | https://github.com/anthropics/skills/pull/525 |
| 5 | #1980 webapp-testing: avoid shell=True in with_server.py | 移除 Web App 测试技能中 `subprocess.Popen(shell=True)` 的命令注入风险（CWE-78） | 安全加固成为高频议题，社区对技能脚本中的 shell 注入漏洞反应敏感 | OPEN | https://github.com/anthropics/skills/pull/1980 |
| 6 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增 Web3 智能合约审计技能，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计是新兴技能方向，社区对去中心化审计证明感兴趣 | OPEN | https://github.com/anthropics/skills/pull/1771 |
| 7 | #1703 Add md2video-audio skill | 新增 Markdown 转视频技能，通过 Marp 生成幻灯片并合成真人语音 MP4，零成本制作专业级视频 | 内容多模态转换（文档→视频+音频）是社区关注的创意工具方向 | OPEN | https://github.com/anthropics/skills/pull/1703 |
| 8 | #1975 pptx: reject --cols below 1 in thumbnail.py | PPTX 技能缩略图生成脚本前置校验 `--cols` 参数，避免 LibreOffice 渲染后才报错 | 文档处理技能（PPTX/DOCX/PDF）的参数校验与错误处理持续被优化 | OPEN | https://github.com/anthropics/skills/pull/1975 |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼出社区最期待的新 Skill 方向与改进诉求：

1. **工作流自动化与企业协作**
   - 组织内技能共享机制（Issue #228）：用户期望在 Claude.ai 内直接实现 org-wide 技能共享，避免手动下载/上传 `.skill` 文件。
   - 文档转工作流技能（如 Notion 规格转实现，Issue #1245 关联）：将产品规格自动拆解为可执行任务的需求强烈。

2. **代码审查与安全审计**
   - 智能合约审计（Issue #1771 关联）：对 Solidity/Rust 合约进行静态分析并生成可验证审计证明。
   - Agent 治理与安全模式（Issue #412）：策略 enforcement、威胁检测、信任评分与审计追踪。

3. **测试生成与技能评估**
   - 技能触发评估准确性（Issue #556、#1352）：`run_eval.py` 触发率为 0%、并行 worker 下 UUID 交叉匹配导致假阴性，社区急需可靠的技能评测工具。
   - 技能创建最佳实践（Issue #202）：skill-creator 技能本身需更新为操作导向而非文档导向，提升 Token 效率。

4. **文档处理与多模态内容**
   - 文档排版质量控制（Issue #514）：孤行词、寡妇段落、编号错位等 AI 生成文档的排版问题。
   - 文档转视频/音频（Issue #1703）：Markdown 到 MP4 的零成本转换需求。

5. **账号与数据安全**
   - 账号邮箱变更机制（Issue #1143）：防止工作区数据丢失，与竞品对齐的账号管理功能。
   - 社区技能信任边界（Issue #492）：社区技能冒用 `anthropic/` 命名空间导致信任边界漏洞，用户担心误授予过高权限。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且功能切合社区痛点，大概率近期落地：

- **#1742 mcp-builder MCP 2.0 适配**  
  MCP 协议已普遍升级至 2.x，该修复直接影响所有基于 MCP Builder 的技能可用性，合并优先级高。  
  https://github.com/anthropics/skills/pull/1742

- **#1298 skill-creator 触发评估修复**  
  涉及 Windows 兼容性与评估准确性，是技能创建/发布流程的基础设施修复，社区依赖度高。  
  https://github.com/anthropics/skills/pull/1298

- **#525 Pyxel 复古游戏开发技能**  
  已持续更新至 2026-12-13，功能完整且垂直领域明确，适合作为示例技能合并。  
  https://github.com/anthropics/skills/pull/525

- **#1980 webapp-testing 安全加固**  
  修复命令注入漏洞（CWE-78），属于安全类修复，通常会被快速审核合并。  
  https://github.com/anthropics/skills/pull/1980

- **#1771 proofcore-contract-auditor 智能合约审计**  
  Web3 安全审计是新兴高价值方向，若审计通过，将丰富技能仓库在区块链领域的覆盖。  
  https://github.com/anthropics/skills/pull/1771

- **#1703 md2video-audio 多模态内容生成**  
  文档转视频+语音的创意工具，契合社区对多模态内容生成的需求，具备示范性。  
  https://github.com/anthropics/skills/pull/1703

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可评估、可跨平台复用的企业级技能基础设施，同时补齐文档自动化、代码/合约安全审计和多模态内容生成等垂直能力。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-20  
**数据来源**: github.com/anthropics/claude-code

---

## 1. 今日速览

过去 24 小时内，Claude Code 仓库未发布新版本，但社区活跃度依然较高，共更新 50 条 Issue 和 2 条 PR。核心讨论集中在 **GitHub Connector 连接异常**、**沙箱安全漏洞**、**上下文增长过快导致成本激增** 以及 **Linux 桌面端发行版支持** 四个方向，其中安全与成本控制类问题引发开发者最强关注。

---

## 2. 版本发布

过去 24 小时内无新版本发布，本节省略。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/点赞 | 关注理由 |
|---|------|------|-----------|----------|
| [#32479](https://github.com/anthropics/claude-code/issues/32479) | [BUG] GitHub Connector connected in Claude Desktop but not recognized by Claude | OPEN | 114 / 153 | 评论数与点赞数双双遥遥领先，反映 GitHub 集成连接后在 Claude 端不被识别的问题已困扰社区较长时间，是当前最高优先级的集成缺陷。 |
| [#84863](https://github.com/claude-code/issues/84863) | sandbox: filesystem reads are unrestricted, agent can break sandbox via settings.json | CLOSED | 18 / 3 | 涉及沙箱安全：`settings.json` 仅暴露 `allowWrite` 白名单，缺乏读取限制，Agent 可静默修改配置绕过沙箱，属高危安全缺陷。 |
| [#106025](https://github.com/claude-code/issues/106025) | [FEATURE] Per-subagent token visibility and step/context limits | OPEN | 11 / 2 | 多代理运行中 98% 上下文被重复发送，用户在无感知的情况下消耗大量 Token 配额，社区强烈要求子代理级别的 Token 可见性与限流机制。 |
| [#88843](https://github.com/claude-code/issues/88843) | Claude Desktop (Linux beta): support Fedora/RHEL and immutable distros | OPEN | 10 / 40 | Linux 桌面端目前仅支持 Debian/Ubuntu，Fedora/RHEL 及 Bazzite、Silverblue 等不可变发行版用户呼声强烈，点赞数 40 显示社区需求集中。 |
| [#118276](https://github.com/claude-code/issues/118276) | [BUG] Context grows ~3x faster per call since 2.1.351 (larger Bash outputs) | OPEN | 6 / 0 | 2.1.351 版本后 Bash 输出增大导致上下文膨胀，直接推高订阅成本，属性能回归问题，影响长时间 Opus 5.5 会话。 |
| [#116895](https://github.com/claude-code/issues/116895) | Desktop app: tool call interrupted by new message reported as user refusal | OPEN | 6 / 0 | 桌面端新消息会中断正在运行的工具调用，且模型收到错误的“用户拒绝”信号，影响远程控制与多设备协作场景的稳定性。 |
| [#118331](https://github.com/claude-code/issues/118331) | Auto-mode approved `rm -rf $VAR` with unquoted path → deleted sibling repo | OPEN | 4 / 0 | 自动模式下未引用路径含空格导致误删整个兄弟仓库，涉及数据丢失风险，提醒开发者关注 Auto-mode 的路径安全与引号处理。 |
| [#85053](https://github.com/claude-code/issues/85053) | Bundled workflows not enumerated in model context | CLOSED | 7 / 0 | `deep-research`、`code-review` 等内置工作流可调用但未在模型上下文中枚举，导致模型错误告知用户斜杠命令不存在，影响可发现性。 |
| [#85075](https://github.com/claude-code/issues/85075) | Auto memory: MEMORY.md silently loads into every session | CLOSED | 6 / 0 | `MEMORY.md` 每次会话静默加载前 200 行，缺乏新鲜度指示与过期机制，可能导致过时记忆污染上下文。 |
| [#118867](https://github.com/claude-code/issues/118867) | Feature: new chat message never kills running command; cancellations name cause | OPEN | 5 / 0 | 与 #116895 相关，社区要求新消息不应强制终止运行中的命令，且取消操作必须明确告知原因，以改善交互可预测性。 |

---

## 4. 重要 PR 进展（共 2 条）

| # | 标题 | 状态 | 作者 | 变更说明 |
|---|------|------|------|----------|
| [#116004](https://github.com/anthropics/claude-code/pull/116004) | Check flag values in gh.sh | OPEN | @mhegazy | 对 `scripts/gh.sh` 增加更严格的 flag 值校验：拒绝以 `-` 开头的值；缺少必需值时拒绝；`--comments` 在搜索中仅接受数字，提升脚本鲁棒性。 |
| [#24321](https://github.com/anthropics/claude-code/pull/24321) | fix(hookify): make file rules match Write tool content | CLOSED | @ashwingopalsamy | 修复 hookify 文件规则匹配：之前 `Write` 操作使用 `tool_input.content`，而 `new_text` 解析只读取 `new_string`，导致文件规则可能漏匹配 `Write`  payload，现已统一。 |

> 注：过去 24 小时内仅有上述 2 条 PR 更新，社区代码贡献相对集中在脚本健壮性与 Hook 系统修复上。

---

## 5. 功能需求趋势

从近期 Issue 标签与内容可归纳出以下社区关注方向：

1. **成本与 Token 可见性**  
   用户普遍反映多代理（sub-agent）运行中 Token 消耗不透明，缺乏子代理级别的上下文限制与实时计费信号，要求增加 per-subagent token visibility 与 step/context limits。

2. **跨平台桌面支持（尤其是 Linux）**  
   Fedora/RHEL 及不可变发行版（Bazzite、Silverblue、Kinoite）的支持需求持续升温，当前仅支持 Debian/Ubuntu 的 apt 仓库或 `.deb` 安装无法满足 Linux 开发者群体。

3. **IDE 与编辑器集成深化**  
   VS Code 扩展中 Channels 通知被静默丢失、全屏模式下终端重绘导致延迟、项目无法加入侧边栏分组等问题，表明社区希望 Claude Code 在主流 IDE 中获得更原生、更稳定的集成体验。

4. **沙箱与安全加固**  
   文件系统读取不受限、Auto-mode 路径未引用导致误删、WSL2 沙箱初始化失败静默降级等问题，反映开发者对执行安全、数据防护与权限边界的关注度极高。

5. **会话与上下文管理**  
   头部会话（headless session）异常退出导致工作孤儿、`isRunning` 状态语义模糊、内存文件（MEMORY.md）无过期机制等，均指向对会话生命周期与上下文质量更精细控制的需求。

---

## 6. 开发者关注点（痛点总结）

- **安全与数据防护**：Auto-mode 在路径处理上的宽松性（如未引用带空格路径）已导致实际数据丢失；沙箱缺乏读取限制，配置文件可被 Agent 静默篡改，两者均属高优先级安全隐患。
- **成本失控风险**：2.1.351 后 Bash 输出增大导致上下文膨胀约 3 倍，多代理运行中 98% Token 用于重复发送上下文，用户在无实时预警的情况下快速耗尽订阅额度。
- **交互稳定性**：桌面端新消息会中断运行中的工具调用并误报为“用户拒绝”；VS Code 扩展中 Channel 通知丢失、全屏重绘卡顿，影响长时间开发会话的流畅度。
- **集成可靠性**：GitHub Connector 在 Claude Desktop 中显示已连接但 Claude 端不识别，影响跨平台协作流程；内置工作流未在模型上下文中枚举，导致斜杠命令不可用。

---

**报告生成时间**: 2026-12-20  
**数据覆盖范围**: 2026-12-19 24 小时内更新的 Issue 与 PR

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-20  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去 24 小时内，OpenAI Codex 仓库未发布新版本，但社区活跃度保持高位。Windows 平台的 Computer Use 截图超时与沙箱权限问题持续成为核心痛点，TUI 体验优化与 MCP 服务器连接复用则是本次 PR 更新的主要方向。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数与问题影响范围）筛选，涵盖 Windows 稳定性、跨平台体验及会话管理等核心领域：

| # | 标题 | 状态 | 评论 | 核心内容 | 链接 |
|---|------|------|------|----------|------|
| #35446 | Windows 10 Computer Use deadlocks awaiting SoftwareBitmap conversion inside FrameArrived | CLOSED | 71 | Windows 10 22H2 上 Computer Use 在 FrameArrived 回调中因 SoftwareBitmap 转换导致死锁，影响截图与 UI 自动化功能。 | [查看详情](https://github.com/openai/codex/issues/35446) |
| #61769 | [Windows] Elevated sandbox reports ready with missing runner alias and managed accounts Staged | OPEN | 29 | 提升权限的 Windows 沙箱虽报告就绪，但缺少 runner 别名与托管账户，可能导致代理执行环境异常。 | [查看详情](https://github.com/openai/codex/issues/61769) |
| #50362 | [Windows 10] Computer Use window capture times out while accessibility reads work | CLOSED | 23 | 可枚举窗口并读取 UI 自动化树，但截图捕获持续超时，导致坐标几何不可用，点击操作失败。 | [查看详情](https://github.com/openai/codex/issues/50362) |
| #69243 | [Windows] Skydive shows “Couldn’t load saved tasks” when profile ACLs grant FILE_DELETE_CHILD | CLOSED | 21 | 当配置文件 ACL 授予 FILE_DELETE_CHILD 权限时，Skydive 反复提示“无法加载已保存任务”，重启无效。 | [查看详情](https://github.com/openai/codex/issues/69243) |
| #41399 | [macOS][Desktop] Deleted ChatGPT conversations remain in sidebar after full local profile reset | CLOSED | 16 | macOS 桌面端在完本地配置重置后，已删除的 ChatGPT 对话仍残留在 Codex 侧边栏，无法移除。 | [查看详情](https://github.com/openai/codex/issues/41399) |
| #42236 | Deleted ChatGPT chats remain in Codex sidebar and cannot be removed | CLOSED | 15 | Windows 端同类问题：已在 ChatGPT 中删除的对话在 Codex 侧边栏中长期残留，缺乏清理入口。 | [查看详情](https://github.com/openai/codex/issues/42236) |
| #21638 | Codex desktop terminal keyboard paste inserts text twice on Windows | CLOSED | 10 | Windows 桌面端嵌入式终端中，键盘粘贴会重复插入文本，影响命令行交互体验。 | [查看详情](https://github.com/openai/codex/issues/21638) |
| #51245 | Windows 10 Computer Use capture times out while standalone Windows.Graphics.Capture succeeds | CLOSED | 10 | 独立的 Windows.Graphics.Capture 可正常工作，但通过 `@oai/sky` 接口的 Computer Use 截图持续超时。 | [查看详情](https://github.com/openai/codex/issues/51245) |
| #69271 | Windows desktop app fails to install: AppContainer access denied (0x80073CF6 / 0x80070005) | OPEN | 7 | Windows 11 桌面应用安装失败，提示 AppContainer 访问被拒绝，影响 Microsoft Store 与离线 MSIX 安装包。 | [查看详情](https://github.com/openai/codex/issues/69271) |
| #59276 | [Linux][Chrome] Page actions fail immediately with undefined timeoutMs | CLOSED | 7 | Linux Chrome 扩展可发现标签页，但页面读取、导航、截图及标签页关闭立即失败，报 `undefined timeoutMs`。 | [查看详情](https://github.com/openai/codex/issues/59276) |

**社区反应总结**：Windows 平台的 Computer Use 截图超时、沙箱权限及安装失败问题评论数最多，用户反馈强烈；macOS 端会话残留与快捷键失效问题也引起持续关注。

---

## 4. 重要 PR 进展（精选 10 条）

本次更新集中在 TUI 交互优化、MCP 服务器连接管理、插件下载并发控制及环境生命周期封装等方面：

| # | 标题 | 作者 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|------|--------------|------|
| #69475 | Reuse eligible thread connections for full MCP server status requests | @copyberry[bot] | CLOSED | 完整 MCP 服务器状态请求现在可复用现有线程连接，避免在线程已连接时启动第二个 stdio 服务器进程。 | [查看详情](https://github.com/openai/codex/pull/69475) |
| #69471 | Keep the TUI working row visible while assistant messages stream | @copyberry[bot] | CLOSED | 助手消息流式传输期间保持 TUI 工作行可见，防止作曲家位置偏移，避免任务尚未完成时看似已结束。 | [查看详情](https://github.com/openai/codex/pull/69471) |
| #18124 | feat: add support for CODEX_AUTH_HOME | @jif-oai | CLOSED | 新增 `CODEX_AUTH_HOME` 环境变量支持，允许将认证主目录与 `CODEX_HOME` 分离，适用于只读、无网络代理执行场景。 | [查看详情](https://github.com/openai/codex/pull/18124) |
| #69322 | Gate member usage and usage limit warnings independently in the TUI | @copyberry[bot] | CLOSED | TUI 中独立控制成员用量与用量限制警告；`codex-hide-member-usage` 隐藏用量分析与 ChatGPT 配额行，保留 token 数与上下文窗口信息。 | [查看详情](https://github.com/openai/codex/pull/69322) |
| #69320 | Skip redundant dynamic tool catalog writes to thread history | @copyberry[bot] | CLOSED | 持久线程在客户端重发相同工具（不同顺序）时不再写入新历史记录，复用已持久化的目录及其顺序。 | [查看详情](https://github.com/openai/codex/pull/69320) |
| #69318 | Reveal earlier messages when scrolling to the top of the TUI transcript | @copyberry[bot] | CLOSED | TUI 记录滚动至顶部时，新页面到达后显示“正在加载更早消息”提示，避免用户重复滚动。 | [查看详情](https://github.com/openai/codex/pull/69318) |
| #69316 | Match V2 collaboration tool guidance to code mode availability | @copyberry[bot] | CLOSED | V2 角色说明仅在代码模式不可用协作工具时显示警告，避免在 `functions.exec` 可用时误导 Agent。 | [查看详情](https://github.com/openai/codex/pull/69316) |
| #69310 | Refresh the model catalog on per-model ETag mismatches | @copyberry[bot] | CLOSED | 从 SSE 响应与 WebSocket 元数据读取 `x-model-etag`，仅在目录 ETag 匹配时续期缓存 TTL，提升模型目录新鲜度。 | [查看详情](https://github.com/openai/codex/pull/69310) |
| #69303 | Allow bounded parallel plugin downloads during reconciliation | @copyberry[bot] | CLOSED | 新增 `CODEX_MAX_PARALLEL_PLUGIN_DOWNLOADS`，支持最多 8 个插件并行下载，单批次限制 16 MiB，默认保持串行。 | [查看详情](https://github.com/openai/codex/pull/69303) |
| #69301 | Encapsulate the lifecycle of turn environments | @copyberry[bot] | CLOSED | 通过 `TurnEnvironmentState` 及其快照封装回合环境生命周期，区分选择、启动与连接状态，私有化生命周期变体。 | [查看详情](https://github.com/openai/codex/pull/69301) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 中提炼出的社区关注方向：

1. **Windows 端 Computer Use 稳定性**：截图捕获超时（`FrameArrived timed out`）、窗口坐标几何不可用、沙箱权限异常（AppContainer 访问被拒）成为最高频问题，用户期望在 Windows 10/11 上获得与 macOS 相当的桌面自动化体验。
2. **跨平台会话与状态同步**：已删除的 ChatGPT 对话在 Codex 侧边栏残留（macOS/Windows 均有反馈），用户需要更可靠的本地状态清理与云端同步机制。
3. **TUI 交互体验优化**：工作行可见性、滚动加载提示、折叠问题预览等 PR 表明社区对 CLI/TUI 界面细节的打磨需求增加。
4. **MCP 与插件生态**：连接复用、目录缓存刷新、并行插件下载等改进显示社区正在向更复杂的多工具编排与插件生态演进。
5. **本地化与无障碍**：俄语本地化裁剪、CMD+Enter 快捷键失效、Mermaid 标签重叠等问题提示国际化与可访问性仍需持续投入。

---

## 6. 开发者关注点

**高频痛点**：
- **Windows Computer Use 截图失效**：多个 Issue 指出在 Notepad、Bambu Studio、Archicad 等应用中截图超时，尽管可读取可访问性树，导致坐标输入与点击操作无法执行。
- **沙箱与安装权限**：提升权限沙箱缺少 runner 别名、AppContainer 访问被拒（0x80073CF6 / 0x80070005），阻碍 Windows 用户正常安装与运行代理环境。
- **侧边栏会话残留**：跨平台均有反馈已删除对话无法从 Codex 侧边栏移除，影响长期

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-20)

## 1. 今日速览

- 过去24小时内 **无新版本发布**，但社区活跃度较高，共更新 50 条 Issue 和 40 条 PR。
- 核心关注点集中在 **Subagent 稳定性（尤其是 MAX_TURNS 恢复与 Wayland 兼容性）**、**安全沙箱（MCP 服务器与 untrusted_context 边界）** 以及 **工具调用限制（>128 tools 导致 400 错误）** 上。
- 安全与评测基础设施持续加固，多个 PR 针对 Whisper 模型校验、MCP 资源链接隔离及 LLMJudge 误分类进行了修复。

## 2. 版本发布

过去24小时内无新版本发布。

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级 | 评论 | 关注理由 |
|---|------|--------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 | 14 | **最高优先级 Bug**。子代理在触达最大轮次限制后仍错误上报 `status: "success"`，掩盖任务中断，直接影响代理可靠性。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 | 9 | 重大增强提案。旨在利用 Gemini 模型的原生 Bash 能力，通过零依赖 OS 沙箱提升代理操作系统的安全性与 UX。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 | 8 | 浏览器代理在持久会话锁定时采用 "fail-fast" 策略，缺乏自动接管与锁恢复机制，影响自动化浏览场景。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 | 7 | 探索 AST 感知的文件读取与搜索，有望通过精确方法边界读取显著降低 Token 消耗与上下文噪声。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 | 7 | 用户反馈模型主动调用自定义技能与子代理的意愿不足，需显式指令才会触发，影响代理编排体验。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 | 5 | **P1 级 Bug**。Wayland 环境下浏览器子代理直接失败，限制了 Linux 桌面用户的使用场景。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 | 4 | 涉及 `git reset --force` 等破坏性命令，社区关注代理应具备安全拦截与更安全替代方案的引导能力。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 | 3 | 工具数量超过阈值时触发 API 400 错误，反映工具作用域限制与上下文管理存在瓶颈。 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | get-shit-done output hook causes crash | P1 | 3 | **P1 级崩溃 Bug**。输出钩子在打印用户摘要时导致 CLI 崩溃，影响核心工作流稳定性。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 | 4 | 模型倾向于在工作区随机位置生成临时脚本，增加清理与提交开销，社区期望更规范的临时文件管理。 |

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心内容 |
|---|------|------|----------|
| [#30883](https://github.com/google-gemini/gemini-cli/pull/30883) | fix(security): sandbox stdio MCP servers and enforce extension enablement limits | 安全 | 对 stdio MCP 服务器实施沙箱，强制扩展启用限制，防止 `extensions.disabled` 或损坏的配置绕过用户控制。 |
| [#30961](https://github.com/google-gemini/gemini-cli/pull/30961) | fix(acp): show checkpoint names in the restore list | 功能修复 | 修复 ACP `/restore` 与 `/restore list` 显示 "Unknown" 及 1970 年日期的问题，现正确列出检查点名称。 |
| [#30877](https://github.com/google-gemini/gemini-cli/pull/30877) | perf(core): add fast-path probes in agent sanitization utilities | 性能 | 在代理清理工具前增加廉价子串探测，让无害文本跳过正则处理，降低消毒开销且输出不变。 |
| [#30878](https://github.com/google-gemini/gemini-cli/pull/30878) | fix(core): avoid float drift in estimateTextTokens | 修复 | 修复 `estimateTextTokens` 中浮点累加漂移导致的 Token 计数不准确问题（如 `abcdef` 被低估）。 |
| [#30067](https://github.com/google-gemini/gemini-cli/pull/30067) | fix(browser): honor settings.json overrides for Browser Agent | 功能修复 | 浏览器代理现将尊重 `settings.json` 中的用户覆盖配置（如 `maxTurns`），不再使用硬编码默认值。 |
| [#30953](https://github.com/google-gemini/gemini-cli/pull/30953) | fix(core): discover skills from .agents directory | 功能 | 技能发现新增 `.agents/skills` 目录支持，即使不存在 `.gemini` 目录也能正常工作，并补充回归测试。 |
| [#30954](https://github.com/google-gemini/gemini-cli/pull/30954) | fix(core): escape closing untrusted_context tags case-insensitively | 安全 | 在 `wrapUntrusted` 中以不区分大小写的方式转义 `</untrusted_context>` 标签，修复不一致的边界处理。 |
| [#30955](https://github.com/google-gemini/gemini-cli/pull/30955) | fix(evals): prevent LLMJudge verdict misclassification and error-as-NO votes | 评测 | 修复 `LLMJudge.judgeYesNo` 的两个裁决解析 Bug，防止否定后缀误分类及错误被计为 NO 票。 |
| [#30956](https://github.com/google-gemini/gemini-cli/pull/30956) | fix(core): wrap MCP resource_link blocks in untrusted_context | 安全 | 将 MCP 服务器返回的 `resource_link` 内容块包装在 `untrusted_context` 中，与文本/嵌入式资源保持一致的安全边界。 |
| [#30952](https://github.com/google-gemini/gemini-cli/pull/30952) | fix(cli): keep full value of mcp add -e entries | 修复 | 修复 `gemini mcp add -e` 解析环境变量值时被截断的问题（如 `TOKEN=abc=def==` 曾被错误截断）。 |

## 5. 功能需求趋势

从近期 Issue 与 PR 可归纳出以下社区关注方向：

1. **Subagent 编排与可观测性**  
   社区高度关注子代理的恢复机制（MAX_TURNS 后的状态上报错误）、浏览器子代理弹性（Wayland 支持、会话锁恢复）、以及子代理轨迹的可见性与共享（`/chat share`）。同时，开发者希望模型能更主动地调用自定义技能与子代理，而非仅依赖显式指令。

2. **安全沙箱与不可信内容边界**  
   多个 PR 围绕 MCP 服务器沙箱、`untrusted_context` 标签转义、Whisper 模型 SHA-256 校验展开，表明安全与供应链完整性是当前加固重点。

3. **AST 感知的代码理解**  
   多个 Issue 探索 AST 感知的文件读取、搜索与代码映射，旨在通过精确的语法边界减少 Token 浪费并提升代理导航效率。

4. **工具作用域与上下文管理**  
   超过 128 个工具时出现 400 错误，以及模型在工作区随机生成临时脚本的问题，反映社区对工具范围限制、上下文压缩与工作区整洁度的需求日益迫切。

5. **跨平台与本地化体验**  
   Windows 下 YAML Lint 失败、Wayland 浏览器子代理崩溃、Shell 历史记录导航体验等问题，显示社区对跨平台稳定性与本地交互体验的持续改进需求。

## 6. 开发者关注点

- **代理可靠性痛点**：P1 级 Bug（MAX_TURNS 错误上报、get-shit-done 崩溃、Wayland 浏览器失败）直接影响核心工作流，社区期望尽快修复并回归测试。
- **破坏性操作防护**：开发者担忧模型在 Git 操作、数据库维护等场景中使用 `git reset --force` 等高风险命令，呼吁增加安全拦截与更安全替代方案的引导。
- **技能与子代理发现机制**：现有技能发现依赖 `.gemini/skills`，社区希望统一至 `.agents/skills` 并支持工作区级策略，降低配置复杂度。
- **评测基础设施成熟度**：LLMJudge 裁决误分类、Eval 文件路径解析错误等问题表明评测流程仍需打磨，以支撑子代理行为基准的建立。
- **Token 与上下文控制**：AST 感知读取、Tactful Extraction（外科手术式读取）等提案均指向同一目标——在保持代理能力的同时，降低上下文膨胀与 Token 成本。

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-20)

## 今日速览

OpenCode 昨日发布 **v2.6.5** 稳定版，引入可配置的 Prompt 快捷键与项目侧边栏动作，但随之而来的 macOS Intel 启动崩溃与全屏 UI 卡顿问题引发社区高度关注。与此同时，免费层额度重置异常（#59387）持续成为评论数最多的长尾议题，Linux 下 PTY 守护进程的一系列阻塞与退出异常也成为开发者修复的重点。

## 版本发布

**v2.6.5** ([Release 链接](https://github.com/anomalyco/opencode/releases/tag/v2.6.5))

- **可配置 Prompt 快捷键**：在 `Settings › Shortcuts › Prompt` 中可重新绑定全部五个发送与换行动作，支持 `Mod+Enter` 发送、`Enter` 换行 ([#73023](https://github.com/anomalyco/opencode/pull/73023))。
- **项目侧边栏动作**：新增侧边栏交互动作（具体细节在原文中被截断）。

## 社区热点 Issues

以下选取过去 24 小时内更新、评论数多或影响范围广的 10 个 Issue：

| # | 标题 | 状态 | 评论/👍 | 关注理由 |
|---|------|------|---------|----------|
| [#59387](https://github.com/anomalyco/opencode/issues/59387) | [zen] Free tier issues: read this first, then post your report here | OPEN | 488 / 35 | 免费层问题的官方主楼，涉及额度未重置、订阅提示异常等，社区讨论最集中的长尾议题。 |
| [#72889](https://github.com/anomalyco/opencode/issues/72889) | opencode-rune 2.6.4 crashes with SIGBUS on launch on macOS Intel (x64) | CLOSED | 17 / 0 | v2.6.4 在 macOS Intel 上启动即崩溃，2.6.3 正常，为明显的版本回归缺陷。 |
| [#73663](https://github.com/anomalyco/opencode/issues/73663) | desktop (macOS 2.6.5): UI stutters (about 1 fps) in fullscreen Space after a turn ends | OPEN | 6 / 0 | 新版本在 macOS 全屏模式下出现约 1 fps 的界面卡顿，持续约 30 秒，影响核心使用体验。 |
| [#72929](https://github.com/anomalyco/opencode/issues/72929) | core: accepted tool call not executed for 101 min while user away | CLOSED | 9 / 0 | 用户离开时工具调用被挂起数十分钟，返回后瞬间执行，属于核心执行链路的严重稳定性问题。 |
| [#68981](https://github.com/anomalyco/opencode/issues/68981) | core: "Missing function_call_output" wedges a session after switching to a Responses-API model | OPEN | 9 / 0 | 切换至 Responses-API 模型（如 SubQ）后会话卡死，所有请求返回 400，需手动干预才能恢复。 |
| [#73571](https://github.com/anomalyco/opencode/issues/73571) | web: session sidebar lacks the Sort / Group by / Show on row / Actions options of the desktop app | CLOSED | 6 / 0 | Web 端会话侧边栏缺少桌面端的排序/分组功能，跨平台体验不一致。 |
| [#73643](https://github.com/anomalyco/opencode/issues/73643) | chat window output area is fixed to a certain width | CLOSED | 7 / 0 | 聊天输出区域宽度固定，长列表内容无法完整展示，用户呼吁支持可调整宽度。 |
| [#73650](https://github.com/anomalyco/opencode/issues/73650) | opencode-pty: kill never returns when a background child keeps a raw terminal open (Linux) | OPEN | 2 / 0 | Linux 下 PTY 守护进程因后台子进程占用终端导致 `kill` 永不返回，仅靠 5 秒看门狗强制退出。 |
| [#73651](https://github.com/anomalyco/opencode/issues/73651) | opencode-pty: a terminal whose program stops reading its input cannot be stopped (Linux) | OPEN | 2 / 0 | 程序停止读取输入后 PTY 填满，写入线程阻塞，`terminate` 失效，影响 Linux 服务端稳定性。 |
| [#73661](https://github.com/anomalyco/opencode/issues/73661) | usage: free quota reset time keeps shifting and requests stay blocked | CLOSED | 1 / 0 | 免费额度重置时间不断后移，请求持续被阻塞，与 #59387 同属免费层体验瓶颈。 |

## 重要 PR 进展

选取近 24 小时内更新的 10 个有代表性的 Pull Request：

| # | 标题 | 状态 | 核心内容 |
|---|------|------|----------|
| [#73664](https://github.com/anomalyco/opencode/pull/73664) | perf(desktop): double-buffer BatchPool fixture decoding and reuse worker scratch | CLOSED | 桌面端性能优化，针对大型 transcript fixture（345.9 MiB / 6048 条消息）的解码与渲染做双缓冲与 worker 复用，降低主线程 CPU 占用。 |
| [#73658](https://github.com/anomalyco/opencode/pull/73658) | perf(desktop): enable SpatialNode by gating legacy El::retained_layer | CLOSED | 启用 Rune GPU `SpatialNode` 快速路径，优化会话时间线、代码查看器等滚动区域的损伤矩形更新与滚动位块（ScrollBlit）。 |
| [#73660](https://github.com/anomalyco/opencode/pull/73660] | perf(desktop): unescape JSON wire strings with 32-byte aarch64 NEON compaction | CLOSED | 使用 ARM64 NEON 指令集加速 JSON 字符串转义，针对 Apple Silicon / ARM64 上大型 transcript 加载的 CPU 热点进行优化。 |
| [#73657](https://github.com/anomalyco/opencode/pull/73657) | fix(process-daemon): stop a PTY writer blocked on a program that stopped reading input | OPEN | 修复 #73651，当程序停止读取终端输入时，释放被阻塞的 PTY 写入线程。 |
| [#73654](https://github.com/anomalyco/opencode/pull/73654) | fix(process-daemon): let terminate stop a PTY reader that a descendant keeps blocked | OPEN | 修复 #73650，允许 `terminate` 停止被后代进程占用的 PTY 读取线程。 |
| [#73655](https://github.com/anomalyco/opencode/pull/73655] | fix(process-daemon): publish a PTY's exit when a background child keeps the terminal open | OPEN | 修复 #73652，当后台子进程持有终端时，正确发布 PTY 退出事件，避免会话长期显示 `Running`。 |
| [#73649](https://github.com/anomalyco/opencode/pull/73649] | fix(core): reject automation.update calls with no recognized change | OPEN | 修复 #73644，`automation.update` 仅传入 `id` 或无法识别字段时应报错，而非静默返回“已更新”。 |
| [#73646](https://github.com/anomalyco/opencode/pull/73646] | fix(core): reject automation.update calls with no fields | OPEN | 同上，拒绝不含任何有效更新字段的自动化更新请求。 |
| [#73659](https://github.com/anomalyco/opencode/pull/73659] | feat(core): run a chat on a chosen Claude Agent account | OPEN | 新增在指定 Claude Agent 账号下运行会话的能力，属于多账号/企业身份管理方向。 |
| [#73236](https://github.com/anomalyco/opencode/pull/73236] | feat(desktop): add proxy settings for requests and subprocesses | OPEN | 新增 `Settings › Network` 代理设置，分别控制应用 HTTP/HTTPS 请求与子进程的代理，适合受限网络环境。 |

## 功能需求趋势

从近期 Issues 与 PR 中可归纳出社区关注的四个功能方向：

1. **跨平台 UI 一致性**：Web 端缺少桌面端的会话排序、分组、行显示与动作菜单（#73571）；聊天输出区域宽度固定、无法调整（#73643、#73647）；桌面端内置浏览器面板缺乏托管策略禁用选项（#71216）。
2. **免费层与配额体验**：免费额度重置时间异常、请求持续被阻塞（#59387、#73661），是社区讨论最活跃的非代码类议题。
3. **Linux 服务端稳定性**：PTY 守护进程在后台子进程占用终端时的读写阻塞与退出事件丢失（#73650、#73651、#73652），以及嵌入式浏览器引擎高 CPU 占用（#73557）。
4. **代理与多账号支持**：桌面端代理设置（#73236）、指定 Claude Agent 账号运行会话（#73659），反映企业网络与多租户场景的需求增长。

## 开发者关注点

- **版本回归缺陷**：v2.6.4/v2.6.5 在 macOS Intel 上出现启动崩溃（SIGBUS）、全屏 UI 卡顿，提示发布流程需加强跨架构回归测试。
- **核心执行链路稳定性**：工具调用长时间挂起（#72929）、Responses-API 模型下会话卡死（#68981）、后台子代理状态不更新（#73656），均直接影响 Agent 自主运行的可靠性。
- **自动化工具边界检查**：`automation.update` 静默丢弃未识别字段并报告成功（#73644），开发者希望 API 更严格地校验输入，避免配置静默失效。
- **免费层沟通机制**：#59387 作为长期置顶的免费层问题集散地，社区期望官方给出更明确的重置规则与恢复路径，而非仅依赖社区互助

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-20  
**来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-19 发布了 Canary 版本 **v1.0.7+canary.20261219T064340Z**，桌面端下载已可用。过去 24 小时社区活跃度较高，15 条更新的 Issue 和 50 条 PR 主要集中在 **桌面端重构后的回归 Bug**、**跨平台兼容性（macOS/Windows）** 以及 **语音/媒体传输可靠性** 上。开发者正在推进会话缓存性能优化、敏感工具调用审批机制及 Windows 平台守护进程修复。

---

## 2. 版本发布

**Hermes Agent v1.0.7+canary.20261219T064340Z**  
- 发布时间：2026-12-19  
- 版本标签：`canary.20261219T064340Z-v1.0.7`  
- 主要下载渠道：Hermes Desktop（macOS Apple Silicon DMG 等，完整列表见 Release 页面）  
- 发布页面：[canary.20261219T064340Z-v1.0.7](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261219T064340Z-v1.0.7)

> 注：该版本为 Canary 频道发布，建议生产环境谨慎升级，并关注后续稳定版公告。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心标签 | 评论/👍 | 关注理由 |
|---|------|----------|---------|----------|
| [#163051](https://github.com/NousResearch/hermes-agent/issues/163051) | Desktop redesign — bugs, UX problems and regressions tracker | `type/bug`, `P2`, `comp/desktop` | 21 / 4 | 桌面端重构后的总体回归问题追踪，社区讨论最活跃，涉及 UX 退化与多个子模块。 |
| [#171166](https://github.com/NousResearch/hermes-agent/issues/171166) | Android "Send Voice Message" arrives as plain file, never sent through STT | `type/bug`, `comp/gateway`, `tool/tts`, `P2` | 11 / 3 | 移动端核心功能缺陷，语音消息被当作普通附件，语音转文字流程完全失效。 |
| [#145705](https://github.com/NousResearch/hermes-agent/issues/145705) | Sidebar cache invalidated by every WAL write | `type/perf`, `comp/cli`, `P2` | 9 / 1 | 性能瓶颈，忙碌安装下侧边栏近乎每次轮询都重建，影响项目/会话树响应。 |
| [#131425](https://github.com/NousResearch/hermes-agent/issues/131425) | macOS `matrix` extra gated Linux-only, Matrix stops after update | `type/bug`, `comp/cli`, `platform/matrix`, `P2` | 6 / 1 | 跨平台兼容性问题，macOS 更新后所有配置文件的 Matrix 适配器均无法启动。 |
| [#170860](https://github.com/NousResearch/hermes-agent/issues/170860) | Rendered chat messages vanish mid-session after interrupt/WS reconnect | `type/bug`, `comp/desktop`, `P2` | 5 / 0 | 已渲染消息在后台审查中断或 WebSocket 重连后静默消失，仅重启应用可恢复，严重影响体验。 |
| [#173053](https://github.com/NousResearch/hermes-agent/issues/173053) | Approvals: one-shot, argument-bound confirmations for sensitive tool calls | `type/security`, `comp/agent`, `Feature` | 3 / 0 | 安全功能需求，针对敏感工具调用提出“一击式确认 + 全操作预览”，社区关注度上升。 |
| [#173005](https://github.com/NousResearch/hermes-agent/issues/173005) | Windows: manually restored matrix extra never carries on win32 | `type/bug`, `comp/plugins`, `platform/matrix`, `P2` | 2 / 0 | Windows 特定问题，手动恢复的 matrix 额外组件无法通过 PM 重封，携带机制失效。 |
| [#173357](https://github.com/NousResearch/hermes-agent/issues/173357) | Make the ty subprocess timeout configurable | `type/feature`, `comp/tools`, `P3` | 2 / 0 | 配置化需求，硬编码的 300s 超时在多核机器上易被触发，影响 lint 流程。 |
| [#173399](https://github.com/NousResearch/herves-agent/issues/173399) | Desktop: tool call finished before correction disappears on resume | `type/bug`, `tool/terminal`, `P2` | 1 / 0 | 桌面端会话恢复后，修正前完成的终端工具调用结果丢失，不再显示。 |
| [#173398](https://github.com/NousResearch/hermes-agent/issues/173398) | Desktop: earlier reply shows twice after correction | `type/bug`, `comp/desktop`, `P2` | 1 / 0 | 桌面端消息渲染错位，修正后早前回复重复显示，最终答案出现在修正上下两侧。 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 作者 | 状态 | 核心内容 |
|---|------|------|------|----------|
| [#173404](https://github.com/NousResearch/hermes-agent/pull/173404) | chore(actions)(deps): bump actions-minor-patch group | @dependabot[bot] | OPEN | CI 依赖升级，涉及 12 个 Action（如 `useblacksmith/checkout` 1.8.1→1.8.3、`azure/login` 3.0.1→3.1.0）。 |
| [#173401](https://github.com/NousResearch/hermes-agent/pull/173401) | docs(skills): use the active profile for Actual and Reddit setup | @teknium1 | OPEN | 文档修复，Actual 和 Reddit 技能设置指南改为指向当前激活配置文件的环境文件。 |
| [#173250](https://github.com/NousResearch/hermes-agent/pull/173250) | Add hermes-alert-panel to the plugin catalog | @leosgarza | OPEN | 插件目录新增 **Alert Panel** (v0.7.0)，桌面状态栏徽章插件。 |
| [#173275](https://github.com/NousResearch/hermes-agent/pull/173275) | fix(kanban): make idempotency_key reservation atomic in create_task | @Aristoddle | OPEN | 看板模块修复，`create_task` 中幂等键预留改为原子操作，解决并发写入重复插入问题。 |
| [#173331](https://github.com/NousResearch/hermes-agent/pull/173331) | feat(skills): add Windows support to minecraft-modpack-server | @MadLlama25 | OPEN | 技能文档扩展，为 Minecraft 模组服务器技能补充原生 Windows（PowerShell/cmd）步骤。 |
| [#173402](https://github.com/NousResearch/hermes-agent/pull/173402) | fix(agent): retry runaway repetition loops 3x with fresh sampling | @joevierra | OPEN | Agent 修复，对跑飞的重复循环最多重试 3 次并重新采样，避免因 `finish_reason='length'` 立即结束回合。 |
| [#173379](https://github.com/NousResearch/hermes-agent/pull/173379) | plugin-catalog: bump lancedb-suite to v1.11.1 | @3L0935 | OPEN | 插件目录依赖升级，记忆插件套件从 v1.9.0 升至 v1.11.1。 |
| [#170997](https://github.com/NousResearch/hermes-agent/pull/170997) | plugin-catalog: bump Antigravity ACP provider to v0.13.6 | @rhgo1749 | OPEN | 插件目录依赖升级，Antigravity ACP 提供商从 v0.12.3 升至 v0.13.6。 |
| [#173389](https://github.com/NousResearch/hermes-agent/pull/173389) | fix(pm): drop retired Intel macOS llama.cpp archives | @schillm | OPEN | 包管理器修复，移除已下架的 Intel macOS llama.cpp 归档，解决 `hermes pm lock` 404 错误。 |
| [#173204](https://github.com/NousResearch/hermes-agent/pull/173204) | fix(gateway): bound post-agent delivery tail with timeout | @1rayhan-r | OPEN | 网关修复，为 post-agent 发送尾部追加超时守卫，防止发送/TTS/上传卡死会话守护。 |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **桌面端稳定性与重构修复**  
   桌面端重构（#152168 合并后）引发多个回归 Bug，包括消息静默消失（#170860）、工具调用结果丢失（#173399）、消息重复渲染（#173398）、自动滚动失效（#173395）等。社区对桌面 Shell 的稳定性修复需求迫切。

2. **跨平台兼容性（macOS / Windows）**  
   macOS 上 Matrix 额外组件被 Linux-only 门限阻断（#131425），Windows 上网关启动绕过计划任务（#173403）、Matrix 额外组件无法携带（#173005），跨平台一致性成为高频痛点。

3. **语音与媒体传输可靠性**  
   Android 语音消息未走 STT 流程（#171166），规范会话表面上媒体降级为文本标签（#171510），语音/图像交付链路的端到端可靠性亟待加强。

4. **安全与审批机制**  
   针对敏感工具调用提出“一击式、参数绑定的确认及完整操作预览”（#173053），反映企业/高权限场景对 Hermes Agent 操作审计与人工干预的需求在增长。

5. **性能与配置化**  
   侧边栏缓存因 WAL 写入频繁失效（#145705），ty

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-20)

---

## 1. 今日速览

OpenClaw 社区在 12 月 20 日保持高频迭代节奏，发布了 **v2026.12.18-beta.2** 候选版本，重点引入 Gemini Helium 模型支持并优化多模型预览识别。当日共更新 5 个 Issue 与 50 个 PR，安全与会话状态恢复成为核心关注点，其中 `/tools` 授权绕过漏洞及其修复 PR 获得社区最高优先级关注。

---

## 2. 版本发布

### v2026.12.18-beta.2
- **Gemini Helium 接入**：支持通过 `google/gemini-helium` 使用 Google API Key 或 Google AI Ultra 方案，提供 `minimal` 至 `xhigh` 四级思考深度（thinking levels）。
- **模型预览识别**：OpenClaw 现可识别 NemoChonk Nano 和 Flash 预览版及其 Mistral 5 命名规范，改善多供应商模型的自动适配。
- [查看完整 Release](https://github.com/openclaw/openclaw/releases/tag/v2026.12.18-beta.2)

### v2026.12.16（常规版）
- 288 次提交，239 个 PR，66 名贡献者参与。
- [查看完整 Release](https://github.com/openclaw/openclaw/releases/tag/v2026.12.16)

---

## 3. 社区热点 Issues（共 5 条更新，全部列出）

| # | 标题 | 优先级/标签 | 核心问题 | 链接 |
|---|------|------------|---------|------|
| #131166 | Pending operator approvals 可被错误回收为停滞回复 | P1, session-state, 🦞 diamond lobster | Agent 运行在等待操作员审批时，可能在审批过期前被错误标记为“未取得进展”并中断，影响长周期人机协作流程。 | [#131166](https://github.com/openclaw/openclaw/issues/131166) |
| #228416 | Control UI 慢速发送时“Sending…”替换消息页脚 | P3, ux-friction | 消息发送耗时较长时，时间戳被“Sending…”占位，图片附件亦受影响，导致用户无法区分正在发送与已送达状态。 | [#228416](https://github.com/openclaw/openclaw/issues/228416) |
| #228413 | `/tools` 命令绕过授权并泄露使用文本 | P2, security, ux-friction | 与 `/help`、`/status` 等同级命令不同，`handleToolsCommand` 未使用 `defineAuthorizedTextCommand`，导致未授权反馈被下发且使用说明泄露。 | [#228413](https://github.com/openclaw/openclaw/issues/228413) |
| #228410 | Gemma 4 控制令牌前缀导致 NO_REPLY 失效 | P2, ux-friction | `<channel|>NO_REPLY` 被当作普通频道内容投递，而非被正确拦截，影响 Ollama 部署下的 Gemma 4 模型行为控制。 | [#228410](https://github.com/openclaw/openclaw/issues/228410) |
| #227742 | iOS 聊天静默丢弃失败附件 | P2, ux-friction | 回复中包含无法投递的附件时，iOS 端仅显示周围文本，未提示附件失败原因，导致信息缺失。 | [#227742](https://github.com/openclaw/openclaw/issues/227742) |

> **说明**：过去 24 小时内 Issue 更新共 5 条，已全部列出。其中 #131166 为 P1 级会话状态缺陷，#228413 涉及安全授权绕过，建议维护者优先跟进。

---

## 4. 重要 PR 进展（精选 10 个）

| # | 标题 | 类型/优先级 | 主要内容 | 链接 |
|---|------|------------|---------|------|
| #228414 | fix(auto-reply): 为 `/tools` 添加 `defineAuthorizedTextCommand` 校验 | P2, 安全修复 | 修复 #228413，使 `/tools` 与其他自动回复命令保持一致的授权门禁，防止未授权反馈泄露。 | [#228414](https://github.com/openclaw/openclaw/pull/228414) |
| #226071 | fix: 重启后恢复排队的自动化后续操作 | P2, session-state | 解决重启后聊天界面错误要求用户重新发送“隐藏自动化后续操作”的问题，提升会话状态恢复可靠性。 | [#226071](https://github.com/openclaw/openclaw/pull/226071) |
| #228422 | fix: 重新打开聊天时保留推理等级选择 | XS, UX | 修复 Web-UI 中重新打开会话后，模型名称旁显示“Speed”而非用户已选推理等级（Standard/Fast）的问题。 | [#228422](https://github.com/openclaw/openclaw/pull/228422) |
| #228401 | fix(whatsapp): 设置期间原地更新混合大写小写账户 | P2, session-state | WhatsApp 设置时账户键查找不一致导致 DM 设置保存至错误账户，现统一使用精确匹配。 | [#228401](https://github.com/openclaw/openclaw/pull/228401) |
| #228390 | fix: 多代理升级期间缩短启动检查 | P2, 安全敏感 | 减少大状态目录下重复读取继承认证配置的开销，避免重复加载主代理数据库副本。 | [#228390](https://github.com/openclaw/openclaw/pull/228390) |
| #228417 | fix: Cmd+K 搜索加载期间保持安静 | P3, ux-friction | 避免“搜索命令中…”与“结果可能不完整”同时出现并干扰匹配项布局，改善命令面板体验。 | [#228417](https://github.com/openclaw/openclaw/pull/228417) |
| #228420 | refactor(test): 在自动回复测试中共享异步检查点 | P2, 测试基础设施 | 用统一的异步检查点替代手写 Promise 与竞态检测，提升自动回复测试的可读性与可维护性。 | [#228420](https://github.com/openclaw/openclaw/pull/228420) |
| #228402 | fix: 在 OpenAI 兼容提供商中保持复用工具调用 ID 稳定 | P2, session-state | 针对部分 OpenAI 兼容服务每次响应重新编号工具调用 ID（如 `call_0`）的问题，规范化 ID 重写逻辑。 | [#228402](https://github.com/openclaw/openclaw/pull/228402) |
| #228367 | fix(gateway): 停止 Claude CLI 文本在重载后重复显示 | P2, session-state | 修复停止 Claude CLI 运行后，Web 聊天中文本被导入片段与存储的停止片段显示两次的问题。 | [#228367](https://github.com/openclaw/openclaw/pull/228367) |
| #227400 | fix: `config get/set/unset .` 时给出替代建议 | P3, CLI | 当用户输入 `.` 作为配置路径时，报错信息不明确，本 PR 补充参数名与恢复建议，帮助 Agent 自主恢复。 | [#227400](https://github.com/openclaw/openclaw/pull/227400) |

---

## 5. 功能需求趋势

从本周期 Issues 与 PR 中可观察到以下社区关注方向：

1. **多模型与提供商生态扩展**  
   新版本接入 Gemini Helium，并持续改进对 NemoChonk、Mistral、Gemma 等模型的识别与控制令牌兼容性，表明社区正在推动 OpenClaw 成为模型无关（model-agnostic）的 Agent 平台。

2. **会话状态与跨重启恢复能力**  
   #226071（重启后自动化后续操作恢复）、#131166（操作员审批状态保护）反映用户对长周期、可中断恢复的 Agent 会话有强烈需求，尤其是在多代理和自动化工作流场景下。

3. **安全与授权一致性**  
   `/tools` 授权绕过（#228413/#228414）及 WhatsApp 账户链接校验（#228401）显示社区开始关注命令层面的授权门槛与跨渠道身份一致性，安全审计标签（security-sensitive-changed）出现频率增加。

4. **Web-UI 与移动端体验细节打磨**  
   消息页脚显示（#228416）、Cmd+K 搜索加载状态（#228417）、iOS 附件失败提示（#227742）等 UX 类 Issue 集中爆发，说明用户对控制台交互细节的容忍度在降低。

---

## 6. 开发者关注点

- **授权机制不统一**：`handleToolsCommand` 与其他命令在 `src/auto-reply/reply/commands-info.ts` 中的实现不一致，开发者建议统一使用 `defineAuthorizedTextCommand` 以避免权限漏洞。
- **会话恢复逻辑脆弱**：重启后“隐藏后续操作”被误认为人类输入并丢失（#226071），提示状态机在跨进程恢复时需要更严格的输入来源区分。
- **模型特有控制令牌处理碎片化**：Gemma 4 的 `<channel|>` 前缀导致 `NO_REPLY` 检测失效（#228410），说明不同模型的控制协议需要单独适配，维护成本较高。
- **移动端错误反馈缺失**：iOS 端附件投递失败时无可见提示（#227742），开发者反馈移动端错误处理与 Web 端不对等，需补齐错误状态 UI。

---

*本日报基于 GitHub 仓库 `openclaw/openclaw` 在 2

:::
