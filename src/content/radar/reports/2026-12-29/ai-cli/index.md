---
title: "AI CLI 工具社区动态日报"
published: 2026-12-29
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-29

> 生成时间: 2026-12-29 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-29）

## 1. 生态全景

当前 AI CLI 工具生态正处于“功能扩张与稳定性修复”的双重交织期。主流工具普遍进入成熟期后的打磨阶段，社区高频反映跨平台兼容性、Shell 策略安全、子代理可靠性及成本透明度等核心痛点。安全与隐私透明度（如设备检查、媒体缓存上限、OAuth 状态校验）已成为社区共同关注的新维度。部分工具（如 OpenAI Codex、Hermes）仍在底层架构或 Rust 组件上快速迭代，而另一部分（如 Claude Code、Gemini CLI）则集中修复回归 Bug 与数据丢失等严重问题。整体呈现“稳定性优先于激进功能发布”的特征。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新数 | PR 数 | 24 小时内 Release | 备注 |
|------|------|--------------|-------|------------------|------|
| Claude Code | anthropics/claude-code | 50 | 6 | 无 | 无新版本，但 Issue 讨论集中于严重回归 Bug 与数据丢失 |
| OpenAI Codex | openai/codex | 50 | 10 | rust-v0.181.0-alpha.34 / .33 | 连续两天发布 Rust Alpha，底层工具链快速迭代 |
| Gemini CLI | google-gemini/gemini-cli | 48 | 50 | 无 | PR 数显著高于 Issues，修复型 PR 密集（多个 P1 安全修复） |
| OpenCode | anomalyco/opencode | 14 | 50 | 无 | PR 数远超 Issues，维护者批量关闭长期自动化清理 PR，聚焦 v2 稳定性 |
| Hermes | NousResearch/hermes-agent | 8 | 343（v1.1.2 累计合并） | v1.1.2 稳定版（12-27）+ 2 个 Canary 构建 | 单日 Issue 较少，但 v1.1.2 汇总了 343 个合并 PR，版本发布活跃 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 过去 24 小时无活动 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 过去 24 小时无活动 |

> 数据说明：Issues 与 PR 数基于各日报告中“过去 24 小时获得更新”的条目；Hermes PR 数为 v1.1.2 版本汇总的合并总数，非单日增量。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **跨平台稳定性与资源管理** | Claude Code、OpenAI Codex、Gemini CLI、OpenCode | Windows/macOS/iOS 平台上的进程残留、会话同步失败、推送中断、自动更新卡死等问题；用户要求统一的会话生命周期与子进程清理机制 |
| **Shell 策略安全与命令执行边界** | Claude Code、Gemini CLI、OpenCode | Bash 工具命令注入/转义缺陷、Shell 策略检查绕过（ANSI-C 引用、命令替换）、权限提升漏洞（YOLO 模式意外升级）、敏感文件意外上传（@path、base64 媒体） |
| **子代理/自动化任务可靠性** | Claude Code、Gemini CLI、OpenCode、OpenClaw | 子代理中断后状态误报（MAX_TURNS 仍标记 success）、长聊天恢复、磁盘满场景下子代理与父代理状态不同步、破坏性操作（git reset --force）缺乏拦截 |
| **成本与使用量透明度** | Claude Code、Hermes | 桌面端使用统计面板缺失、成本重置功能消失、节假日限额边界过早、免费模型用户缺乏剩余额度与重置预估可见性 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 桌面端体验、Projects 协作模型、成本/Token 可视化 | 重视桌面端工作流与团队项目管理的开发者 | Electron/桌面端 TUI 为主，强调模型（Fable 5）流式交互与本地会话管理 |
| **OpenAI Codex** | 跨平台客户端（iOS/Windows/macOS）、MCP/OAuth 生态、云端执行器 | 需要移动端远程开发与多端同步的付费用户（ChatGPT Plus/Codex Cloud） | 原生桌面应用 + 云端执行器，Rust 组件 Alpha 迭代暗示底层正在重构 |
| **Gemini CLI** | 子代理编排、AST 感知代码理解、浏览器代理、Shell 沙箱 | 追求复杂自动化流程与代码库深度理解的高级用户 | 命令行原生 CLI，强调零依赖 OS 沙箱与 AST 感知文件读取，减少 Token 浪费 |
| **OpenCode** | TUI 交互细节、插件/侧边栏生态、MCP 多模型兼容性 | 偏好终端交互、可扩展插件体系的开发者 | TypeScript/Node 生态，TUI 为核心，正在推进 v2 稳定性与国际化 |
| **Hermes** | 多平台消息机器人（Matrix/Slack/Telegram）、本地多模态模型、配置安全 | 构建跨平台 AI Agent 与本地模型部署的开发者 | 桌面端 + CLI + Docker + Hermes Cloud，支持 llama.cpp/GGUF 本地模型，强调配置权限隔离 |
| **OpenClaw** | 网关账户隔离、长聊天恢复、设备聊天文件恢复、去 Python 化 | 需要自托管网关与设备端 AI 聊天的团队 | 网关 + 设备端双架构，正在推进 CI/安装器/ONNX 导出的去 Python 依赖 |

## 5. 社区热度与成熟度

- **最高活跃度（Issue+PR 密集）**：Gemini CLI（48 Issues / 50 PR）、OpenCode（14 Issues / 50 PR）。两者 PR 与 Issues 比例接近或超过 1:1，说明维护者响应迅速，正处于密集修复与稳定性打磨期。
- **快速迭代阶段**：OpenAI Codex（连续两天发布 Rust Alpha 版本）、Hermes（刚发布 v1.1.2 稳定版并紧跟两个 Canary 构建）。两者底层架构或版本发布节奏较快，适合追求前沿特性的早期采用者。
- **稳定性危机期**：Claude Code。虽无新版本，但 Issue 集中爆发严重回归 Bug（Projects 升级数据丢失、Plan mode 消失、成本重置失效），社区情绪强烈，处于信任修复期。
- **低活跃/停滞**：DeepSeek Reasonix、Deepseek Harness 过去 24 小时无任何活动，社区关注度低或处于维护停滞状态。

## 6. 值得关注的趋势信号

1. **安全边界成为产品核心竞争力**  
   多个工具同步出现 Shell 策略绕过、敏感文件意外上传、OAuth 状态校验缺失、base64 媒体无大小限制等安全类 P1/P0 问题。这表明 AI CLI 工具从“功能优先”转向“安全可信”，开发者在选型时应重点评估工具的命令执行沙箱、媒体缓存上限及配置权限隔离能力。

2. **子代理从“辅助”转向“可靠执行单元”**  
   Claude Code、Gemini CLI、OpenCode 均出现子代理状态误报、恢复机制缺失、破坏性操作缺乏拦截等问题。未来 AI CLI 的差异化将体现在子代理编排的可观测性、中断恢复与安全拦截能力上，而非单模型对话能力。

3. **跨平台与多端同步是标配，而非加分项**  
   OpenAI Codex 的 iOS Remote 项目列表不全、OpenCode 的 iOS Safari 配对弹窗、Claude Code 的桌面端统计面板缺失，均指向移动端与桌面端体验的不一致。对于需要移动端辅助开发的团队，跨平台稳定性应作为必选评估维度。

4. **成本可见性与额度控制成为刚需**  
   Claude Code 的使用统计面板移除、Hermes 的免费模型额度可见性需求，反映出开发者对 Token/成本实时追踪的强烈诉求。具备内置成本面板与预算预警的工具，在企业采购中将更具优势。

5. **底层依赖精简与去容器化趋势**  
   OpenClaw 正在推进“移除 Python 依赖”，Gemini CLI 探索 Zero-Dependency OS 沙箱，OpenCode 在清理安装器与 CI 中的 Python 调用。这表明轻量化部署、降低环境依赖正成为 CLI 工具的重要技术方向，适合对供应链安全与部署成本敏感的场景。

**决策建议**：若追求稳定生产环境，建议优先关注已发布稳定版且安全修复密集的 Hermes、Gemini CLI；若需要跨平台移动端开发，需密切跟踪 OpenAI Codex 的 Rust 组件稳定化进度；若当前使用 Claude Code，建议暂缓 Projects 升级并评估数据备份策略，直至回归 Bug 修复并发布新版本。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-29）

## 1. 热门 Skills 排行

基于 PR 讨论活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 技能对 MCP 2.0+ 的兼容性，支持 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迭代导致技能脚本失效，社区关注官方技能与底层 SDK 的兼容性维护 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 Skill Creator 的触发评估机制，解决跨 worker 竞争、Windows 管道兼容及运行时失败误报问题 | 技能触发评估的可靠性是社区核心痛点，直接影响自定义技能的质量把控 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增 Notion 规格转实现技能与定量简历审计技能，分别用于产品规格拆解任务生成和简历质量评估 | 企业级文档自动化与人力资源场景的技能需求明显上升 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #525 Add pyxel skill for retro game development | 新增 Pyxel 复古游戏开发技能，涵盖 2D 游戏、Pyxel Cube、像素图、动画精灵、Tilemap 等 | 游戏开发领域的垂直技能受到开发者关注，更新持续至 12 月 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 5 | #2045 webapp-testing: stop orphaning dev servers (kill the process group) | 修复 Web App 测试技能中开发服务器孤儿进程问题，通过杀死进程组确保资源清理 | Web 测试自动化技能的稳定性与资源管理受到持续关注 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2045) |
| 6 | #2019 fix(xlsx): resolve worksheet-scoped defined names and aliases in external_links_at_risk | 修复 XLSX 技能中工作表级定义名称与外部链接别名的误报问题 | 电子表格自动化技能在复杂公式场景下的准确性是社区关注点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2019) |
| 7 | #1980 webapp-testing: avoid shell=True in with_server.py | 移除 Web App 测试技能中 `shell=True` 的使用，消除命令注入风险（CWE-78） | 技能脚本的安全性与供应链安全成为社区高频讨论话题 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 8 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增智能合约审计技能，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | Web3/区块链安全领域的垂直技能开始进入官方技能仓库 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区目前最期待的新 Skill 方向与改进方向如下：

### 新 Skill 方向
- **工作流自动化与企业协作**：如组织内技能共享库（#228）、Notion 规格转实现（#1245）、文档排版质量控制（#514），反映企业级文档流程自动化需求强烈。
- **代码审查与安全治理**：如智能合约审计（#1771）、Agent Governance 安全模式（#412）、PDF 填充字段保护（#2212），安全与合规类技能成为新兴热点。
- **多媒体与创意内容生成**：如 Markdown 转视频音频（#1703）、复古游戏开发（#525）、算法艺术（#1977），社区希望 Claude Code 能覆盖更多创意生产场景。
- **记忆与上下文管理**：如 `compact-memory` 符号化代理状态（#1329），针对长运行 Agent 的上下文压缩需求。

### 核心改进诉求
- **技能触发机制可靠性**：`run_eval.py` 触发率为 0（#556）、并行 worker 跑匹 UUID 导致假阴性（#1352），社区亟需修复技能触发评估系统。
- **技能分发与信任边界**：社区技能冒用 `anthropic/` 命名空间导致信任边界漏洞（#492），官方命名空间管理与技能审计机制成为紧迫问题。
- **跨平台兼容性**：Windows 下子进程管道失败（#1298）、技能文件丢失（#62）等环境适配问题亟待解决。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且尚未合并，可能在近期落地：

1. **#1742 mcp-builder MCP 2.0 兼容性修复**  
   涉及官方核心技能与底层 MCP SDK 的兼容，优先级高，合并可能性大。  
   [查看 PR](https://github.com/anthropics/skills/pull/1742)

2. **#1298 skill-creator 触发评估修复**  
   直接影响所有自定义技能的质量验证流程，社区讨论持续至 9 月，修复窗口期明显。  
   [查看 PR](https://github.com/anthropics/skills/pull/1298)

3. **#1245 Notion 规格转实现 + 简历审计技能**  
   两个企业级技能打包提交，更新持续至 10 月，功能完整且场景明确。  
   [查看 PR](https://github.com/anthropics/skills/pull/1245)

4. **#2045 / #1980 webapp-testing 服务器管理与安全修复**  
   两个 PR 针对同一技能的不同痛点（孤儿进程与命令注入），体现社区对 Web 测试技能稳定性的高度关注。  
   [查看 PR #2045](https://github.com/anthropics/skills/pull/2045) | [查看 PR #1980](https://github.com/anthropics/skills/pull/1980)

5. **#525 Pyxel 复古游戏开发技能**  
   虽创建较早，但持续更新至 12 月，社区对游戏开发垂直技能的需求稳定。  
   [查看 PR](https://github.com/anthropics/skills/pull/525)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可靠、可跨平台运行的企业级技能体系，并修复技能触发与评估机制的基础可用性问题。**

---

# Claude Code 社区动态日报 (2026-12-29)

## 今日速览

过去24小时内，Claude Code 仓库未发布新版本，但社区活跃度依然较高，共50条Issue和6条PR获得更新。核心关注点集中在**Projects升级导致数据丢失的严重回归Bug**、**桌面端使用统计面板缺失的高赞功能请求**、以及**Fable 5模型中途文本块异常**等稳定性问题。安全与成本控制相关的讨论（如"Umber Finch"设备检查、节假日限额重置）也引发开发者关注。

---

## 版本发布

过去24小时内无新版本发布。

---

## 社区热点 Issues（精选10条）

| # | 标题 | 核心指标 | 为什么重要 | 社区反应 |
|---|------|---------|-----------|---------|
| [#101369](https://github.com/anthropics/claude-code/issues/101369) | [BUG][REGRESSION] Broken Projects upgrade wiped out classic projects with no opt-out | 61评论 / 30👍 | 严重回归Bug：经典Claude项目被强制转换为协调器式Projects，无备份、无警告、无退出路径，直接导致用户数据丢失。 | 用户强烈不满，认为这是"非 cosmetic redesign"的破坏性变更，要求提供回滚或opt-out机制。 |
| [#120099](https://github.com/claude-code/issues/120099) | [BUG] Resets disappeared | 56评论 / 16👍 | macOS平台上成本重置功能消失，影响用户对Token/额度使用的追踪与控制。 | 讨论集中在重置时间点与计费周期的对齐问题。 |
| [#74558](https://github.com/claude-code/issues/74558) | [BUG] Fable 5: mid-turn assistant text blocks intermittently delivered as summarized thinking blocks | 36评论 / 35👍 | Linux/WSL2环境下，Fable 5模型在对话中途将助手文本块错误投递为思考块，导致会话出现"静默"并影响上下文连贯性。 | 高关注度，涉及模型流式传输与转录文件一致性问题。 |
| [#102264](https://github.com/claude-code/issues/102264) | [FEATURE] Bring back the usage stats panel on the Desktop new session screen | 6评论 / 123👍 | 桌面端新会话屏幕移除了使用统计面板，用户无法直观查看当前会话的Token消耗与成本。 | 点赞数远超其他Issue，社区强烈要求恢复该面板。 |
| [#100284](https://github.com/claude-code/issues/100284) | [FEATURE] Desktop Remote Control: allow more than 6 folders for starting sessions from mobile | 16评论 / 39👍 | 桌面远程控制功能限制移动端启动会话的文件夹数量不超过6个，阻碍多项目工作流。 | 用户希望提升或取消该上限，以支持更大规模的远程开发场景。 |
| [#117134](https://github.com/claude-code/issues/117134) | [Bug] Plan mode missing from Shift+Tab cycle after 2.1.346 update | 8评论 / 17👍 | macOS TUI端，2.1.346更新后Plan mode从Shift+Tab切换循环中消失，影响规划模式的快速访问。 | 明确的回归Bug，用户期望在后续版本中恢复。 |
| [#121066](https://github.com/claude-code/issues/121066) | [Desktop] Umber Finch device check: please publish what was collected, how many accounts, retention, and user controls | 3评论 / 10👍 | 涉及隐私与安全：Claude Desktop曾运行隐藏设备检查模块"Umber Finch"用于打击账号农场，用户要求公开收集内容、保留期限及控制选项。 | 社区对隐私透明度和用户控制权有高度关注。 |
| [#120831](https://github.com/claude-code/issues/120831) | [BUG] Bash tool: Markdown backticks inside double-quoted argument cause unintended command substitution | 5评论 / 0👍 | Windows平台安全风险：Bash工具中双引号参数内的Markdown反引号会触发非预期命令替换，甚至误启动VS Code。 | 涉及工具调用安全与shell转义处理，需修复以防止意外命令执行。 |
| [#120531](https://github.com/claude-code/issues/120531) | [BUG] Holiday limit reset expired at 11:58:59pm PT Dec 24, before 11:59:59pm deadline | 4评论 / 0👍 | 节假日额度重置提前约1分钟过期，导致用户在截止时间前失去重置机会。 | 计费边界条件处理不严谨，用户要求修复重置时间逻辑。 |
| [#94695](https://github.com/claude-code/issues/94695) | [FEATURE] Czech (cs) localization for Claude Code desktop UI | 4评论 / 6👍 | 桌面端UI仅提供英文，缺乏社区本地化支持，非英语用户使用门槛较高。 | 代表非英语社区对多语言支持的需求。 |

---

## 重要 PR 进展（共6条，全部列出）

| # | 标题 | 状态 | 功能/修复内容 | 链接 |
|---|------|------|--------------|------|
| [#116004](https://github.com/anthropics/claude-code/pull/116004) | Check flag values in gh.sh | CLOSED | 使 `scripts/gh.sh` 对标志值更严格：拒绝以 `-` 开头的值；拒绝需要值但未提供的标志；`--comments` 在搜索中接受数字。 | [查看PR](https://github.com/anthropics/claude-code/pull/116004) |
| [#82059](https://github.com/anthropics/claude-code/pull/82059) | Fix: provision poppler-utils for PDF support in devcontainers/scripts | CLOSED | 修复 `Read` 工具PDF渲染因缺少 `poppler-utils` 而静默失败的问题，将其加入开发容器默认配置。 | [查看PR](https://github.com/anthropics/claude-code/pull/82059) |
| [#89404](https://github.com/anthropics/claude-code/pull/89404) | validate-agent.sh: don't abort at the first warning | OPEN | 修复 `validate-agent.sh` 因 `set -euo pipefail` 交互导致的问题：不再在首个警告时中止，停止误报有效agent文件。 | [查看PR](https://github.com/anthropics/claude-code/pull/89404) |
| [#95698](https://github.com/anthropics/claude-code/pull/95698) | fix(plugins): run ralph-wiggum and output-style .sh hooks through bash with a quoted path | OPEN | 修复三个捆绑插件的hook注册为未引用的裸脚本路径问题，统一通过bash与引用路径执行。 | [查看PR](https://github.com/anthropics/claude-code/pull/95698) |
| [#85243](https://github.com/anthropics/claude-code/pull/85243) | fix(skills): use spec-conformant names in the plugin-dev and hookify skills | OPEN | 修复八个捆绑技能中包含空格的标题式 `name` 字段，使其符合规范命名。 | [查看PR](https://github.com/anthropics/claude-code/pull/85243) |
| [#85323](https://github.com/anthropics/claude-code/pull/85323) | fix(plugin-dev): parse block scalar agent descriptions | OPEN | 修复YAML块标量解析缺陷，使 `validate-agent.sh` 能正确测量多行 `description: \|` / `description: >` 的缩进内容。 | [查看PR](https://github.com/anthropics/claude-code/pull/85323) |

---

## 功能需求趋势

从近期Issue中可提炼出以下社区关注方向：

1. **桌面端体验与信息透明度**  
   用户高度关注桌面端新会话屏幕的使用统计面板缺失（#102264，123👍），以及远程控制文件夹数量限制（#100284，39👍）。这表明开发者希望在桌面端获得更清晰的成本/Token可见性和更灵活的远程会话管理。

2. **IDE与编辑器集成深化**  
   VS Code相关需求持续出现，如保持Bash命令及其输出打开（#118893）、插件hook路径规范化（#95698、#85243、#85323）。社区希望Claude Code在主流IDE中的集成更稳定、更符合规范。

3. **模型与Agent权限控制**  
   多个Issue涉及子代理（subagent）权限细化（#120590、#115117）、模型输出误判（#114981）、以及Fable 5流式传输异常（#74558）。开发者希望在多代理工作流中获得更精细的工具权限和更可靠的模型行为。

4. **本地化与国际化**  
   捷克语本地化请求（#94695）反映出非英语用户群体对桌面端多语言支持的需求。

5. **安全与隐私透明度**  
   "Umber Finch"设备检查事件（#121066）和Bash命令替换漏洞（#120831）显示社区对数据收集、隐私边界及工具调用安全性的敏感度在提升。

---

## 开发者关注点（痛点与高频需求）

**核心痛点：**

- **数据丢失与回归Bug**：Projects升级无退出选项导致经典项目数据被覆盖（#101369）；Plan mode在2.1.346后消失（#117134）；节假日重置提前过期（#120531）。开发者对缺乏回滚机制的破坏性更新反应强烈。
- **成本与额度追踪不透明**：重置功能消失（#120099）、使用统计面板移除（#102264）、节假日限额边界问题（#120531），均指向用户对Token/成本可视化与可控性的强烈需求。
- **模型流式传输与上下文可靠性**：Fable 5中途文本块被误判为思

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-29  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

Codex 社区近24小时保持高强度活跃，共更新 50 个 Issue 与 10 个 PR。核心矛盾集中在 **跨平台稳定性（iOS/Windows/macOS）**、**MCP/OAuth 认证体系** 以及 **云端执行器（Cloud Executor）可用性** 三个方向。Rust 组件连续发布两个 Alpha 版本（0.181.0-alpha.33/34），暗示底层工具链仍在快速迭代中。

---

## 2. 版本发布

| 版本 | 发布时间 | 备注 |
|------|---------|------|
| `rust-v0.181.0-alpha.34` | 2026-12-28 | Rust 组件 Alpha 迭代，未发布详细变更日志 |
| `rust-v0.181.0-alpha.33` | 2026-12-28 | Rust 组件 Alpha 迭代，与上述版本间隔极短 |

**简评**: 连续两天发布 Rust Alpha 版本，可能与 CLI 底层或跨平台核心模块的重构有关，建议关注后续稳定版合并情况。

---

## 3. 社区热点 Issues（Top 10）

以下按社区关注度（评论数、点赞数、严重程度）筛选：

### #36040 [bug, iOS, remote] iOS Remote 仅列出有最近对话的项目
- **链接**: https://github.com/openai/codex/issues/36040
- **数据**: 166 条评论 | 8 👍 | 状态: Open
- **为何重要**: 评论数遥遥领先，是社区讨论最热烈的回归性 Bug。iOS 远程控制配合 macOS 桌面主机时，项目列表不完整，直接影响移动端开发者的日常工作流。
- **社区反应**: 用户集中反馈在 iPhone 17 Pro + macOS 26.5.2 环境下可复现，期待尽快修复远程项目同步逻辑。

### #70173 [bug, windows-os, app, session] Windows 桌面自动线程标题失败（“无法读取私有成员 #J”）
- **链接**: https://github.com/openai/codex/issues/70173
- **数据**: 26 条评论 | 14 👍 | 状态: Open
- **为何重要**: Windows 桌面应用新建对话后标题不更新，长消息会被截断，且重启无效。涉及私有字段访问错误，疑似前端/客户端代码缺陷。
- **社区反应**: 点赞数较高，Windows 用户普遍关注，影响对话管理体验。

### #63552 [bug, auth, mcp, app] macOS 桌面 OAuth MCP 返回“Auth required”，而 Codex CLI 可正常发现工具
- **链接**: https://github.com/openai/codex/issues/63552
- **数据**: 19 条评论 | 7 👍 | 状态: Open
- **为何重要**: MCP（Model Context Protocol）是当前 AI 工具生态核心，桌面端与 CLI 端在 OAuth 认证上的表现不一致，涉及 Nova Mira WordPress 等远程 Streamable HTTP MCP 服务器。
- **社区反应**: 开发者指出桌面端认证流程存在缺口，影响 MCP 工具的实际落地。

### #50254 [bug, windows-os, app, app-server] 桌面应用自动更新至 26.930.2377.0 后卡在“组织设置无法加载”
- **链接**: https://github.com/openai/codex/issues/50254
- **数据**: 13 条评论 | 状态: Open
- **为何重要**: 自动更新导致应用 UI 完全无法加载，用户甚至无法打开“关于”对话框确认版本，属于严重的更新回归问题。
- **社区反应**: 受影响用户集中在 Microsoft Store/MSIX 安装渠道，亟需回滚或热修复。

### #40226 [bug, auth, app, computer-use] 锁定的使用授权插件会导致登录钥匙链在整个会话期间永久锁定
- **链接**: https://github.com/openai/codex/issues/40226
- **数据**: 13 条评论 | 5 👍 | 状态: Open
- **为何重要**: macOS FileVault 环境下，Keychain 被永久锁定会阻断后续所有认证操作，涉及数据安全与账号访问。
- **社区反应**: Pro 5x 订阅用户反馈，强调对 macOS 钥匙链集成的稳定性要求更高。

### #68973 [Critical][ChatGPT Plus] 用量耗尽会锁定现有对话并禁用无限 Instant 模式
- **链接**: https://github.com/openai/codex/issues/68973
- **数据**: 12 条评论 | 4 👍 | 状态: Open | 标签: Critical
- **为何重要**: 标记为 Critical，Plus 订阅用户在用量耗尽后既有对话被锁定，且失去 Instant 模式，严重影响付费用户的核心体验。
- **社区反应**: 用户强烈不满当前用量限制实现方式，认为“几乎不可用”。

### #70190 [bug, iOS, dots] iOS/iPadOS 推送通知自 2026-12-19 起突然中断
- **链接**: https://github.com/openai/codex/issues/70190
- **数据**: 10 条评论 | 5 👍 | 状态: Open
- **为何重要**: Dots 功能的推送通知在特定日期后集中失效，macOS 端正常，移动端异常，疑似服务端推送配置或证书问题。
- **社区反应**: iPhone/iPad 用户集中反馈，影响实时消息感知。

### #21292 [bug, sandbox, tool-calls, app] macOS 沙盒中 Playwright Chromium 因 MachPortRendezvousServer 权限被拒
- **链接**: https://github.com/openai/codex/issues/21292
- **数据**: 10 条评论 | 10 👍 | 状态: Open
- **为何重要**: 影响 macOS 桌面端的浏览器自动化能力，涉及沙盒权限模型与 Playwright 集成，点赞数较高。
- **社区反应**: 开发者期望在 macOS 沙盒内获得更完整的计算机使用（Computer Use）支持。

### #69653 [bug, model-behavior] 选中文本跟进后，ChatGPT 响应被原始 `:codex-annotation` 标记完全替换
- **链接**: https://github.com/openai/codex/issues/69653
- **数据**: 9 条评论 | 10 👍 | 状态: Open
- **为何重要**: 模型输出中出现未渲染的原始标记，直接污染对话内容，影响 Codex Web 的可用性。
- **社区反应**: 点赞数高，属于模型行为/前端渲染边界问题，需修复标记清理逻辑。

### #71273 [bug, codex-web, app, connectivity] Cloud Executor 显示运行中但实际离线，无法查询执行器配置能力
- **链接**: https://github.com/openai/codex/issues/71273
- **数据**: 7 条评论 | 状态: Open
- **为何重要**: Cloud Executor 状态不一致导致云端任务无法执行，问题始于 2026-12-27，属于近期新出现的云服务可用性故障。
- **社区反应**: ChatGPT Plus + Codex Cloud 用户受影响，关注云端基础设施稳定性。

---

## 4. 重要 PR 进展（Top 10）

| PR | 标题 | 核心内容 | 状态 | 链接 |
|----|------|---------|------|------|
| #71421 | 支持基础布局的 `Command+C` TUI 选择复制 | 修复非拉丁文键盘布局下 TUI 复制快捷键失效问题，使用基础布局快捷键判断 | Open | https://github.com/openai/codex/pull/71421 |
| #31254 | 触及速率限制后提及替代安装选项 | 在 GitHub 发布元数据失败时，指引用户至 Codex CLI 安装选项；完善 shell/PowerShell 诊断与回归测试 | Open | https://github.com/openai/codex/pull/31254 |
| #31911 | 将轮次元数据传播至独立 Web 搜索 | 为扩展工具调用附加 per-turn Responses API 元数据，并通过 `x-codex-turn-metadata` 头转发至独立 Web 搜索 | Open | https://github.com/openai/codex/pull/31911 |
| #31069 | 为补丁操作绑定 Git 配置环境 | 统一子进程中 `GIT_CONFIG_GLOBAL`、`GIT_CONFIG_SYSTEM` 等环境变量的读取，避免校验与执行不一致 | Open | https://github.com/openai/codex/pull/31069 |
| #31305 | [thread-store] 让 store 拥有派生元数据 | 将 `LiveThread` 聚焦于历史转发与显式元数据操作，将追加派生的元数据状态下沉至 `LocalThreadStore` | Open | https://github.com/openai/codex/pull/31305 |
| #31516 | 将独立 Web 搜索预览返回给客户端 | 从 `/alpha/search` 解析 URL、标题、摘要，去重并限额后附加到客户端面向的 Web 搜索条目 | Open | https://github.com/openai/codex/pull/31516 |
| #71323 | 保留迟到的 `/rename` 建议到达时的光标位置 | 仅在线程名未被用户编辑时才应用迟到的重命名建议，避免光标跳转 | Closed | https://github.com/openai/codex/pull/71323 |
| #25026 | 通过选定环境路由 MCP OAuth | 将 Streamable HTTP MCP OAuth 的发现、登录引导、令牌交换与刷新通过所选环境的 HTTP 客户端路由 | Open | https://github.com/openai/codex/pull/25026 |
| #12780 | feat(tui): 快速模型切换 Ctrl+O | 在 TUI 中实现“最近使用模型”快速切换，减少在模型选择器或 `/model` 命令间的导航成本 | Open | https://github.com/openai/codex/pull/12780 |
| #22531 | 支持 MCP 登录的 OAuth 客户端元数据 URL | 增加可选 `clientMetadataUrlBase` 参数，重新生

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-29)

## 今日速览

过去24小时，Gemini CLI 仓库未发布新版本，但社区活跃度保持高位：48 个 Issue 和 50 个 PR 获得更新，核心围绕 **子代理（Subagent）稳定性、Shell 策略安全性、以及 AST 感知代码理解** 展开。值得关注的是，多个 P1 级安全与 Bug 修复 PR 集中在当日合并，显示团队正在加速修复权限提升、敏感文件泄露及 API 工具数量限制等关键问题。

---

## 版本发布

过去24小时内无新版本发布。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/类型 | 评论 | 核心内容与社区关注点 | 链接 |
|---|------|------------|------|---------------------|------|
| #22323 | Subagent recovery after MAX_TURNS is reported as GOAL success | P1 / Bug | 14 | 子代理在达到最大轮次后仍上报 `status: "success"`，掩盖了实际中断，导致上层任务误判为完成。这是影响自动化流程可靠性的严重 Bug。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | P2 / Enhancement | 9 | 提出利用模型原生 Bash 能力，通过零依赖 OS 沙箱与意图路由提升安全性与 UX，是社区讨论最活跃的架构增强提案之一。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22232 | Enhance browser_agent resilience: Automatic session takeover | P3 / Feature | 8 | 浏览器代理在遇到锁定配置文件时采用 "fail-fast" 策略，社区期望增加自动会话接管与锁恢复机制，提升持久化会话体验。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 探索 AST 感知的文件读取与搜索，旨在通过精确方法边界减少 Token 浪费与上下文噪声，是提升代码理解效率的关键方向。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 用户反馈模型在未明确指令时很少主动调用自定义技能与子代理，影响复杂任务的自动化程度。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #21983 | browser subagent fails in wayland | P1 / Bug | 5 | 浏览器子代理在 Wayland 环境下失败，影响 Linux 桌面用户的自动化浏览能力，属平台兼容性高优先级问题。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #23571 | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型受限于 Shell 执行时倾向于在工作区随机目录生成临时脚本，增加清理与提交成本，社区呼吁规范临时文件存放位置。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22672 | Agent should stop/discourage destructive behavior | P2 / Feature | 4 | 模型在复杂 Git 操作或数据库维护时可能使用 `git reset --force` 等破坏性命令，社区希望增加行为拦截与安全提示。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #21000 | Experiment with using native file tools for task tracker | P3 / Bug | 4 | 提出用原生文件工具替代上下文内任务追踪，解决会话间记忆丢失与 Token 膨胀问题。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21000) |
| #24246 | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过 128 时触发 Gemini API 400 错误，已有对应修复 PR（#30934），但工具作用域限制仍需进一步优化。 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心修复/功能 | 链接 |
|---|------|------|--------------|------|
| #31127 | fix(core): preserve shell command prefixes and boundaries for session approvals | 安全/修复 | 修复会话审批中路径、引号、内联变量赋值、制表符及重定向等 Shell 命令前缀与边界不匹配问题，提升权限控制准确性。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31127) |
| #31126 | fix(core): handle ANSI-C quoting and parsed substitutions in shell policy checks | 安全/修复 | Shell 策略检查现支持 ANSI-C 引用字符串（`$'...'`）及 Bash 命令替换，避免策略绕过。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31126) |
| #31118 | fix(cli): prevent unintended @path file upload from pasted text | 安全/P1 | 防止粘贴终端输出或 Shell 提示符触发 `@path` 文件展开，避免敏感文件（如 SSH 密钥）被意外上传。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31118) |
| #31123 | fix(core): prevent headless exit_plan_mode from escalating to YOLO | 安全/P1 | 防止无头（headless）会话通过 `enter_plan_mode` / `exit_plan_mode` 将审批模式意外升级为 YOLO，修复权限提升漏洞。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31123) |
| #30934 | fix(core): cap function declarations at 128 to prevent Gemini API 400 errors | 修复/P1 | 强制限制每次请求函数声明数量不超过 128，解决工具过多时触发 API 400 Bad Request 的崩溃问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30934) |
| #30994 | fix(core): preserve interruption terminate_reason after subagent recovery | 修复/P1 | 子代理恢复时保留真实中断原因（MAX_TURNS/TIMEOUT/ERROR），不再被错误覆盖为 GOAL，与 Issue #22323 直接相关。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30994) |
| #31119 | fix(core): ignore inline dividers in loop detection, reset content state | 修复 | 修复由视觉分隔符触发的误报内容循环检测，恢复时清除 stale 状态，并防止 SSE 流拆卸时的 AbortError。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31119) |
| #31116 | fix(core): preserve explicit ASK_USER rule on shell parse failure | 修复 | YOLO 模式下 Shell 命令解析失败时，不再将显式 `ASK_USER` 决策静默升级为 `ALLOW`。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31116) |
| #31111 | fix(core): suppress ENOENT warnings when subdirectories disappear | 修复 | 文件夹扫描过程中子目录瞬间消失时不再产生虚假 ENOENT 警告，提升扫描稳定性。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31111) |
| #31087 | fix(cli): keep Urdu and Arabic responses in reading order | 国际化/修复 | 修复 Windows Terminal 中 Urdu/Arabic 文本换行时字符断开及单词位置错误的问题，改善 RTL 语言支持。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31087) |

---

## 功能需求趋势

从 Issue 与 PR 的分布可以看出，社区与开发团队当前关注的功能方向集中在以下四个领域：

1. **子代理（Subagent）编排与可观测性**  
   大量 Issue 围绕子代理恢复、主动调用意愿、轨迹可见性（`/chat share`）、并行协作与共享内存展开，表明用户希望子代理从“辅助工具”进化为可靠的自动化执行单元。

2. **Shell 策略安全与权限控制**  
   今日多个 P1 PR 均涉及 Shell 命令解析、会话审批边界、YOLO 模式权限提升及敏感文件上传防护，说明安全审计与防止意外破坏性操作是最高优先级。

3. **AST 感知的代码理解**  
   多个 Issue 探索 AST 感知的文件读取、搜索与代码库映射，旨在减少 Token 浪费并提升代码定位精度，是提升大上下文窗口下代理效率的关键方向。

4. **浏览器代理与跨平台兼容性**  
   浏览器子代理在 Wayland 下的失败、持久化会话锁恢复等问题反映出用户期望 Gemini CLI 在图形化交互与远程浏览器自动化方面有更强的鲁棒性。

---

## 开发者关注点（痛点与高频需求）

- **中断原因丢失**：子代理在 `MAX_TURNS` 中断后被错误标记为 `GOAL` 成功，导致自动化流程无法感知任务失败（Issue #22323，PR #30994）。
- **工具数量限制**：超过 128 个工具时触发 Gemini API 400 错误，虽然已有上限截断修复，但工具作用域精细化控制仍需完善（Issue #24246，PR #30934）。
- **破坏性操作缺乏拦截**：模型可能执行 `git reset --force` 等高风险命令，社区呼吁增加安全拦截与确认机制（Issue #22672）。
- **临时文件污染工作区**：模型在随机目录生成临时脚本，增加清理负担，用户期望统一的临

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-29)

## 今日速览

今日 OpenCode 社区活跃度较高，共更新 14 个 Issue 与 50 个 PR，未发布新版本。社区核心关注点集中在 **TUI @skill 提及机制的边界修复**、**Windows/macOS 进程与资源泄漏问题**、以及 **CLI 配对与权限交互体验** 上。多个长期存在的自动化清理 PR 被批量关闭，维护者正在聚焦 v2 版本的稳定性与核心体验打磨。

---

## 版本发布

过去 24 小时内无新版本发布。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容与重要性 | 链接 |
|---|------|------------------|------|
| #66771 | Windows shell 权限扫描器遗漏嵌套 shell 引号篡改 | 安全等级高。`cmd /c "rmdir /s /q \"$p\""` 经过 PowerShell 与 cmd 双重解析后，可能导致 `rmdir.exe` 误删驱动器根目录，属于典型的命令注入/路径转义缺陷。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/66771) |
| #76989 | codemode 后台脚本无限运行，中断后仍残留 | 资源管理问题。后台作业在 `opencode serve` 进程替换后未被清理，取消请求返回 204 但未清除任务，可能导致服务器资源逐渐耗尽。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/76989) |
| #76090 | macOS shell 会话生成的进程会话结束后仍存活 | 资源泄漏。无论是 `background: true` 还是超时转后台的前台调用，会话结束后均无清理机制，缺乏对过去会话残留进程的可见性与主动退出能力。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/76090) |
| #70399 | ChatGPT OAuth 下 generate_image 无可用 OpenAI 模型 | 功能缺陷。`gpt-image-2` 弃用后回退至 `opencode/seedream-5.5`，因缺少 OpenCode Zen 凭据而报 "Invalid credential"，影响 OAuth 用户的图像生成体验。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/70399) |
| #63250 | iOS Safari 原生 Basic-auth 对话每 3 秒重复出现 | 移动端体验严重问题。配对页面的认证弹窗频繁弹出并遮挡输入框，用户无法在 5 分钟码过期前粘贴链接，直接阻断设备绑定流程。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/63250) |
| #54871 | `opencode pair` 二维码编码自定义 JSON 而非普通连接 URL | UX 缺陷。通用手机扫描器（Google Lens、iOS 相机）将其识别为纯文本，无法直接打开配对页面，增加了配对摩擦成本。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/54871) |
| #59259 | v2 恢复 todowrite 后模型忽略该工具 | 功能缺陷。`experimental.todo: true` 仅注册了工具，但系统提示词未建立模型调用 `todowrite` 的指导，导致该功能形同虚设。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/59259) |
| #76995 | Desktop Windows 自动接受权限回复超时 | 客户端稳定性问题。权限回复 POST 未完成，15 秒超时后显示 "Request failed" 吐司，请求保持挂起且审批面板隐藏，导致操作卡死。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/76995) |
| #76997 | TUI typedSkillMentions 在围栏代码块中匹配 @ 技能 | TUI 交互 Bug。正则扫描未排除代码块，粘贴日志或 Markdown 示例时会误触发技能提及，污染上下文。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/76997) |
| #76996 | 过期 @skill 芯片抑制更长的 @skill-id 并附加错误技能 | TUI 交互 Bug。输入更长技能 ID 时，存储文本与实际附加的技能不一致，导致用户意图与系统行为偏离。 | [查看 Issue](https://github.com/anomalyco/opencode/issues/76996) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 功能或修复说明 | 状态 | 链接 |
|---|------|----------------|------|------|
| #76999 | fix(tui): 忽略围栏代码块内的技能提及 | 修复 #76997，`typedSkillMentions` 现将围栏代码块排除在 `@` 技能扫描之外，避免误触发。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/76999) |
| #76998 | fix(tui): 附加扩展 @skill 芯片现在命名的技能 | 修复 #76996，解决输入更长技能 ID 时仍附加旧芯片技能的问题，确保提及与显示文本一致。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/76998) |
| #76994 | fix(cli-rs): 隐藏侧线程，修剪复制历史，格式化移交权限 | `opencode-native` 端口跟进，修复 `/btw` 侧线程泄漏至会话选择器、固定项和标签页的问题，并优化历史复制与权限格式。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/76994) |
| #66581 | feat(i18n): 为 V2 添加加利西亚语翻译 | 补充完整的 Galician (`gl`) 本地化，扩展 OpenCode 的国际化语言支持。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/66581) |
| #69875 | fix(ai): OpenAI 兼容 Chat 工具激活时发送 tool_choice auto | 修复 #60202，在工具激活时向仅在 `tool_choice` 设置时解析工具调用的网关（如 vLLM 网关）发送正确参数。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/69875) |
| #76992 | fix(ai): 处理旧媒体部分和缺失媒体数据 | 修复 #66522，插件返回的旧媒体部分若 payload 在 `data` 而非 `media` 中，现可正确回退，避免后续请求抛出 TypeError。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/76992) |
| #76988 | fix(core): 压缩最近文本中截断工具调用输入 | 会话摘要压缩后，保留的最近消息中工具调用输入将被截断，避免大型 `write`/`patch`/子代理提示在每次请求中重复发送。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/76988) |
| #76980 | fix(core): 等待权限时暂停 Code Mode 自动后台计时器 | 权限提示待处理期间暂停 `execute` 自动后台倒计时，所有匹配提示 settled 后恢复剩余预算，避免权限交互与后台执行冲突。 | OPEN | [查看 PR](https://github.com/anomalyco/opencode/pull/76980) |
| #76987 | refactor(ai): 为流事件类型添加 Event 后缀 | `@opencode/ai` 中 15 个裸流事件 Schema/Type 统一添加 `Event` 后缀，与 `MediaEvent`、`RawEvent` 命名保持一致。 | CLOSED | [查看 PR](https://github.com/anomalyco/opencode/pull/76987) |
| #76985 | refactor(ai): 重命名 JobStatus 和 HttpMiddleware 并精简根导出 | 与 `opencode-ai` 对齐类型命名，移除仅供 Effect 内部使用的类型，清理 Promise 根导出。 | CLOSED | [查看 PR](https://github.com/anomalyco/opencode/pull/76985) |

---

## 功能需求趋势

从本日全部 Issues 与 PR 中可观察到以下社区关注方向：

1. **桌面端与插件生态扩展**：用户希望桌面插件能像 `/btw` 侧线程一样在侧边栏展示任意会话（#76993），并支持自定义提供商图标（#67027），表明社区正在将 OpenCode 向可扩展的 IDE/桌面工作台方向推进。
2. **MCP 与多模型提供商兼容性**：围绕 MCP 服务器启动宽限期（#76990）、OpenAI 兼容网关的 `tool_choice` 行为（#69875）、图像生成模型回退（#70399）等议题，反映用户对跨提供商、跨协议互操作性的需求日益增长。
3. **国际化与本地化**：加利西亚语翻译 PR（#66581）的持续推进，显示非英语社区对 OpenCode V2 的本地化支持有明确需求。
4. **TUI 交互细节打磨**：@skill 提及的代码块排除（#76999）、芯片状态同步（#76998）等微交互修复频繁出现，说明 TUI 已进入细节打磨阶段。

---

## 开发者关注点

1. **跨平台进程与资源泄漏**：Windows 头less Chrome 进程残留（#76986）、macOS shell 会话进程不退出（#76090）、codemode 后台脚本无限运行（#76989）形成了“资源未清理”的高频模式，开发者亟需统一的会话生命周期与子进程 despawn 机制。
2. **Windows 平台特有体验问题**：从 shell 引号解析（#66771）到 Desktop 权限自动接受超时（#76995），再到 iOS Safari 配对认证弹窗（#63250），平台边界的交互缺陷是当前阻碍用户采

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-29  
**仓库**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 近期连续发布 v1.1.2 正式版及多个 Canary 构建，累计合并了 343 个 PR，覆盖桌面端、CLI、Docker 和 Hermes Cloud 全渠道。社区安全与配置问题集中爆发，今日多个与 `config.yaml` 工具集配置、Matrix 读取回执、base64 媒体缓存大小限制相关的 Issue 与修复 PR 同步更新，体现出开发者对权限隔离与多平台兼容性的高度关注。

---

## 2. 版本发布

### Hermes Agent v1.1.2（稳定版）
- **发布时间**: 2026-12-27  
- **类型**: Patch 版本，汇总自 v1.1.1 以来的 343 个合并 PR  
- **覆盖渠道**: macOS (.dmg/.zip)、Windows 安装程序、Linux AppImage、Microsoft Store、CLI、Docker、Hermes Cloud  
- **链接**: [v1.1.2 Release](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2)

### Canary 构建
- `canary.20261228T065539Z-v1.1.2`（2026-12-28）  
- `canary.20261228T024322Z-v1.1.2`（2026-12-28）  
- 两者均为桌面端每日构建，包含 macOS Apple Silicon DMG 等安装包。

---

## 3. 社区热点 Issues（共 8 条更新，精选 8 条）

| # | 标题 | 状态 | 标签 | 重要性说明 | 链接 |
|---|------|------|------|-----------|------|
| #161340 | Python 库 `AIAgent` 未应用 `config.yaml` 的禁用工具集、审批或 shell 钩子；`agent.disabled_toolsets` 作为单字符串不生效 | OPEN | security, agent, tools, terminal, config, P3 | 涉及安全配置失效，直接影响本地代理的权限隔离，已有对应修复 PR #178550 跟进 | [查看](https://github.com/NousResearch/hermes-agent/issues/161340) |
| #175795 | `save_b64()` 解码并缓存 base64 媒体载荷，无大小上限 | OPEN | security, agent, vision, P3 | 与 `save_url()` 有 `max_bytes` 限制形成对比，可能导致缓存目录被大文件填满，已有修复 PR #178549 | [查看](https://github.com/NousResearch/hermes-agent/issues/175795) |
| #159149 | Matrix 在未授权发送者被网关准入前就发送已读回执 | OPEN | security, plugins, matrix, P3 | 暴露未授权 DM 发送者的活动状态，违反网关保持的发送者静默原则，已有修复 PR #159148 / #178551 | [查看](https://github.com/NousResearch/hermes-agent/issues/159149) |
| #178544 | `x_search` 工具发现会在 xAI OAuth 刷新时阻塞无关轮次 | OPEN | bug | 本地文本轮次不应触发远程 OAuth 凭证解析，影响多模型环境下的响应延迟 | [查看](https://github.com/NousResearch/hermes-agent/issues/178544) |
| #178519 | Muse Glimmer 1.5 附带 mmproj 无法加载， pinned llama.cpp b12969 版本过旧 | OPEN | vision, local-models, upstream, P2 | 本地多模态模型支持瓶颈，上游依赖版本滞后于模型发布 | [查看](https://github.com/NousResearch/hermes-agent/issues/178519) |
| #178518 | 桌面应用应向免费模型用户显示剩余额度或重置预估 | OPEN | feature, desktop, billing, chat, P3 | 用户侧成本可见性需求，区别于聊天上下文量表，属于产品体验增强方向 | [查看](https://github.com/NousResearch/hermes-agent/issues/178518) |
| #134964 | MCP OAuth 粘贴回退错误接受来自不同 PKCE 流的回调 | CLOSED | security, mcp, auth, P2 | 认证流状态校验缺失，可能导致跨流授权码被错误采用，已修复 | [查看](https://github.com/NousResearch/hermes-agent/issues/134964) |
| #124762 | Slack 清单生成器限制为 50 个命令，实际 Slack 上限为 25 | CLOSED | bug, cli, slack, P2 | 平台 API 限制不匹配会导致应用清单被 Slack 直接拒绝，已修复 | [查看](https://github.com/NousResearch/hermes-agent/issues/124762) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #178550 | fix(config): 将逗号分隔的 `agent.disabled_toolsets` 字符串解析为多个名称 | OPEN | 修复 #161340，使 `"file,terminal"` 被识别为两个工具集而非一个整体名称，覆盖所有读取该键的表面 | [查看](https://github.com/NousResearch/hermes-agent/pull/178550) |
| #178549 | fix(media): 在缓存前对内联 base64 和原始媒体设置边界 | OPEN | 修复 #175795，对内联 base64/原始字节媒体增加大小检查，防止无限制写入 `cache/generated/` | [查看](https://github.com/NousResearch/hermes-agent/pull/178549) |
| #178551 | fix(matrix): 仅向网关准入的发送者发送已读回执 | OPEN | 修复 #159149，将已读回执调度移至发送者准入校验之后，避免未授权用户探测机器人状态 | [查看](https://github.com/NousResearch/hermes-agent/pull/178551) |
| #178500 | fix(setup): 仅凭 API Key 即可完成新安装 | OPEN | 解决安装器启动配置硬编码 OpenRouter Claude 模型导致 OpenAI/xAI/DeepSeek 等 Key 无法使用的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/178500) |
| #168467 | Codex: 在答案、直播流和保存历史中隐藏 ChatGPT 引用代码 | OPEN | 清理 `turn0search1` 等引用代码框，防止其回写至模型导致持续生成 | [查看](https://github.com/NousResearch/hermes-agent/pull/168467) |
| #178509 | fix(gateway): 语音消息在回复保存后仍保留播放器 | OPEN | 修复 #178215，语音播放器不再因缺少文件行而随消息消失，重新打开聊天后仍可用 | [查看](https://github.com/NousResearch/hermes-agent/pull/178509) |
| #176043 | fix(web): 会话列表仅显示对话，不再混入一次性、看板和工具运行 | OPEN | 修复 #172287，内部运行仅在请求时显示，已固定/标题/继续的运行保留 | [查看](https://github.com/NousResearch/hermes-agent/pull/176043) |
| #178552 | fix(agent): 将 `x_search` 结果和重新读取的网页作为外部内容加框 | OPEN | 将 `x_search` 结果纳入 `<untrusted_tool_result>` 块，标记为数据而非指令，防止提示注入 | [查看](https://github.com/NousResearch/hermes-agent/pull/178552) |
| #178489 | fix(dashboard): 使已签出的架构模式不包含 config.yaml 中的提供商名称 | OPEN | 防止未登录调用者通过 `GET /api/config/schema` 读取自定义语音提供商名称或推断存在的配置文件 | [查看](https://github.com/NousResearch/hermes-agent/pull/178489) |
| #178504 | feat(config): 一页列出所有设置，环境变量按正确类型读取 | OPEN | 新增设置汇总页，修复 `checkpoints.enabled: ${MY_CHECKPOINTS}` 与 `MY_CHECKPOINTS=false` 仍开启的类型问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/178504) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **安全与权限隔离**：配置项未生效（`disabled_toolsets`）、MCP OAuth 状态校验、Matrix 未授权发送者信息泄露、base64 媒体无大小限制等安全类问题集中爆发，社区对“最小权限”和“输入边界校验”要求提高。
2. **本地模型与多模态支持**：Muse Glimmer 1.5 与 llama.cpp 版本不匹配，反映用户期望 Hermes 对新 GGUF 投影器和本地视觉模型提供更快的适配。
3. **跨平台消息平台兼容**：Slash 命令数量限制（Slack）、Telegram 主频道提示、Matrix 已读回执等平台特定问题频繁出现，说明 Hermes 正在扩展多通道机器人集成。
4. **计费与用户侧可见性**：免费模型用户希望在桌面端看到剩余额度与重置预估，表明计费透明度成为产品体验的新痛点。
5. **工具结果安全框架**：`x_search`、网页提取等工具结果被纳入 `<untrusted_tool_result>` 加框，体现社区对工具输出提示注入攻击的防范意识增强。

---

## 6. 开发者关注点

- **配置解析与类型安全**：`agent.disabled_toolsets` 字符串未按逗号拆分、环境变量布尔值类型解析错误（如 `false` 被当作 `true`），导致安全策略形同虚设，开发者亟需配置层的统一修复。
- **媒体与缓存安全**：`save_b64()` 缺少大小上限，可能被恶意或超大 base64 载荷耗尽磁盘；溢出工具结果文件继承进程 umask，可能导致非预期的文件权限泄露。
- **

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-29)

## 今日速览

OpenClaw 近期连续发布两个 Beta 版本（v2026.12.24-beta.2 / beta.3），重点修复共享网关账户隔离、长聊天恢复及设备聊天文件恢复等问题。社区今日活跃度较高，10 个更新的 Issue 中多为 P2 优先级，涉及 CLI 健康检查、MCP 会话状态、Android 端表情异常及磁盘满场景下子代理失效等核心稳定性问题。与此同时，开发者正推进“移除 Python 依赖”专项，多个 CI、安装器及 ONNX 导出相关 PR 已提交。

## 版本发布

### v2026.12.24-beta.3
- **共享网关账户隔离修复**：在共享 Gateway 上重新连接时，会清除前一账户的保存聊天记录；“新会话”仅显示当前用户的最近会话。修复 #233714。
- 贡献者：@vyctorbrzezowski、@Marvinthebored、@jjjhenriksen

### v2026.12.24-beta.2
- **设备聊天文件恢复**：若 Gateway 停止或更新中断命令，设备聊天会保留未保存文件以供恢复。
- **长聊天摘要恢复**：长聊天可从失败摘要中恢复，而无需在每条消息后重复摘要；OpenClaw 会建议使用 `/compact`。
- 贡献者：@daniel-lxs

### v2026.12.22（常规版本）
- 包含 292 个提交、259 个 PR、82 名贡献者的常规迭代。

### v2026.11.35（Gateway-only extended-stable / LTS 等效）
- 关键安全更新、可靠性与性能修复，以及新模型支持。

> 链接：https://github.com/openclaw/openclaw/releases

---

## 社区热点 Issues（10 条）

| # | 标题 | 状态/优先级 | 核心问题 | 为何值得关注 | 链接 |
|---|------|-------------|----------|--------------|------|
| #235067 | CLI: `openclaw health` 接受缺少 `sessions.recent` 数组的畸形 Gateway 回复 | OPEN / P2 | `health` 命令在 `--json` 和文本模式下未校验 `sessions.recent` 是否为数组，可能导致解析异常 | 直接影响 CLI 健康检查的可靠性，已有对应修复 PR #235068 | https://github.com/openclaw/openclaw/issues/235067 |
| #235062 | Android 重新打开聊天后，工具预览可能显示不相关 emoji | OPEN / P2 | 离线重新打开聊天时，长命令/工具结果预览可能以错误符号而非省略号结尾 | 影响移动端用户体验，属会话状态展示缺陷 | https://github.com/openclaw/openclaw/issues/235062 |
| #235063 | 服务器重启后首个 MCP 工具调用可能因 stale session ID 失败 | OPEN / P2 | Stateful Streamable HTTP MCP 服务器重启后，首次新调用可能携带旧 session ID 导致 HTTP 404 | 涉及 MCP 协议会话恢复，对自动化工作流稳定性影响大 | https://github.com/openclaw/openclaw/issues/235063 |
| #235077 | ONNX GLiClass 导出器在 main 分支未通过类型检查 | OPEN / 类型检查失败 | CI 在 `extensions/onnx/scripts/export-gliclass-instruct.mjs` 的输出目录检查处报 `typescript(use-unknown-in-catch-callback-variable)` | 阻塞主分支 CI，影响 ONNX 相关模型导出流程 | https://github.com/openclaw/openclaw/issues/235077 |
| #230710 | `doctor` shell-completion 修复提示遗漏所选 profile/container | CLOSED / P2 | 建议命令可能写入默认 profile 而非用户实际所选的 work profile | 已关闭，对应修复 PR #230711，属 UX 摩擦点 | https://github.com/openclaw/openclaw/issues/230710 |
| #235076 | 磁盘满时子代理保持运行，父代理错过回复 | OPEN / intake:bug | 共享状态磁盘满时，子代理历史显示已完成但 `subagents list` 仍显示运行中，父代理未收到结果 | 涉及磁盘压力下的任务状态一致性，可能导致自动化任务挂起 | https://github.com/openclaw/openclaw/issues/235076 |
| #233810 | Mac App 访问其他页面后，聊天重新打开时回到顶部 | CLOSED / P2 | 侧边栏切换后返回聊天，滚动位置丢失，回到对话顶部而非断点 | 已关闭，影响 macOS 桌面端用户体验 | https://github.com/openclaw/openclaw/issues/233810 |
| #234711 | 安装器因缺少 curl/wget 直接退出，无后续提示 | CLOSED / P2 | `install-cli.sh --node-only` 在无 curl/wget 环境下直接 exit 1，未给出下一步操作 | 安装器可用性问题，已有相关讨论 | https://github.com/openclaw/openclaw/issues/234711 |
| #235035 | 只读代理每条消息重复打印约 11 次工具策略迁移警告 | OPEN / P2 | `profile: "minimal"` + 只读配置下，每条消息重复输出建议添加写权限的警告 | 日志噪声大，影响只读代理场景的可用性 | https://github.com/openclaw/openclaw/issues/235035 |
| #234905 | 从首方工具和镜像中移除 Python 要求 | OPEN / 增强 | 追踪在首方 OpenClaw 技能、贡献者命令和受支持镜像中移除 Python 解释器依赖的剩余工作 | 社区长期关注的依赖精简方向，多个 PR 已围绕此展开 | https://github.com/openclaw/openclaw/issues/234905 |

---

## 重要 PR 进展（10 条）

| # | 标题 | 类型/优先级 | 主要变更 | 状态 | 链接 |
|---|------|-------------|----------|------|------|
| #235068 | fix(cli): 拒绝缺少 `sessions.recent` 数组的 health 回复 | commands / P2 | 在 `src/commands/health.ts` 中校验 `summary?.sessions?.recent` 是否为数组，拒绝畸形 Gateway 回复 | OPEN | https://github.com/openclaw/openclaw/pull/235068 |
| #235064 | fix: 允许收集器和分叉会话在配对节点上运行审核批准的命令 | agents / P1 / 安全 | 在 `auto` 模式下，收集器子代理或分叉会话无法请求人工批准，现允许在配对节点上运行审核批准的命令 | OPEN | https://github.com/openclaw/openclaw/pull/235064 |
| #235061 | fix: 长聊天在重置或压缩后更快响应 | agents / P2 / UX | 避免在每条回复前加载多达 16 MiB / 10,000 条旧条目，提升长聊天响应速度 | OPEN | https://github.com/openclaw/openclaw/pull/235061 |
| #235065 | fix: 长时间等待后仅显示一次排队的 Claude CLI 消息 | gateway / S / 会话状态 | 修复等待超 5 分钟的消息在聊天历史中重复显示的问题 | OPEN | https://github.com/openclaw/openclaw/pull/235065 |
| #235078 | fix(onnx): 通过 GLiClass 导出器的类型检查 | onnx / XS / P3 | 修复输出目录检查中未类型化的 Promise 拒绝，解决 CI lint 失败 | OPEN | https://github.com/openclaw/openclaw/pull/235078 |
| #235079 | refactor: 移除重复的数据库 worker 检查和清理 | size: XS | 简化数据库 worker 中已由共享助手处理的后端选择、读取器选择和快照清理逻辑 | OPEN | https://github.com/openclaw/openclaw/pull/235079 |
| #235060 | refactor(install): 在安装器候选项中封装无 Python 流程 | scripts/docker / P3 | 安装器 CI 密封 npm tarball 和安装器时不再启动 Python，并处理清单重复条目 | OPEN | https://github.com/openclaw/openclaw/pull/235060 |
| #235021 | chore(ci): 从 macOS Swift 缓存时钟中移除 Python | size: S / P3 | 移除 macOS Swift 作业中启动截止时间和缓存保存决策中的 Python 依赖 | OPEN | https://github.com/openclaw/openclaw/pull/235021 |
| #234987 | chore(release): 记录仅 Docker 恢复而无需 Python | size: S / P3 | 仅 Docker 恢复不再查询注册表，移除发布发布工作流中唯一的 Python 步骤 | OPEN | https://github.com/openclaw/openclaw/pull/234987 |
| #234921 | feat: 允许自动化在达到 token 预算时自行停止 | docs/web-ui/gateway/agents / L | 增加可选的每自动化 token 预算，防止循环运行耗尽模型 token | OPEN | https://github.com/openclaw/openclaw/pull/234921 |

---

## 功能需求趋势

从近期 Issues 和 PR 可观察到以下社区关注方向：

1. **依赖精简与去 Python 化**：多个 Issue（如 #234905）和 PR（#235021、#234987、#235060、#235056）集中于从 CI、安装器、首方工具及镜像中移除 Python 解释器，降低部署门槛。
2. **会话状态与 MCP 可靠性**：#235063（stale session ID）、#235065（重复消息）、#235061（长聊天响应慢）表明社区高度关注跨服务器重启、长上下文及自动化任务的会话一致性。
3. **移动端与桌面端体验**：Android 工具预

:::
