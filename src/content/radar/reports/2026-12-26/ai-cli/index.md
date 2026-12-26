---
title: "AI CLI 工具社区动态日报"
published: 2026-12-26
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-26

> 生成时间: 2026-12-26 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-26）

## 1. 生态全景

当前 AI CLI 工具正处于从“单轮对话助手”向“可编排、可治理、多平台的代理化开发环境”演进的关键期。各主流工具均在加强子代理（Subagent）可靠性、跨平台沙箱安全、远程控制与多设备协作能力，同时社区对计费透明度、上下文压缩保真度及长任务连续性的关注度显著提升。整体呈现“功能快速堆叠与基础稳定性修复并行”的特征，企业级治理与成本可预测性正成为新的竞争维度。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新 | PR 更新 | 24 小时内 Release | 核心活跃特征 |
|------|------|------------|---------|------------------|-------------|
| **Gemini CLI** | google-gemini/gemini-cli | 49 条 | 41 条 | 无 | PR 活跃度最高，子代理与浏览器代理稳定性为核心 |
| **Claude Code** | anthropics/claude-code | 50 条 | 1 条（已关闭未合并） | 无 | Issue 讨论最集中，计费与交互体验争议大 |
| **OpenCode** | anomalyco/opencode | 19 条 | 50 条 | 无 | PR 与 Issue 双高，Windows 体验与 Rust/TS 协议对齐为重点 |
| **OpenAI Codex** | openai/codex | 未披露总数 | 1 条（已关闭） | 2 个 Rust Alpha 版本（v0.181.0-alpha.21/.22） | 版本迭代频繁，子代理可用性与配额透明度为痛点 |
| **Hermes** | NousResearch/hermes-agent | 47 条（新增/更新） | 多个功能/修复 PR | Canary v1.1.1+canary.20261225 | 桌面端稳定性问题突出，账号感知与压缩模块在快速迭代 |
| **OpenClaw** | openclaw/openclaw | 7 条 | 50 条 | v2026.12.24-beta.1 | 发布节奏稳定，CLI 参数校验与 Android 交互为集中修复方向 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 无 | 无 | 无 | 过去 24 小时无活动 |
| **DeepSeek Harness** | deepseek-ai/deepseek-harness | 无 | 无 | 无 | 过去 24 小时无活动 |

> 注：OpenAI Codex 未在日报中明确披露 Issues 总更新数，仅列出热点 Issues；DeepSeek 两个项目今日无社区活动记录。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重合的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **子代理/多代理可靠性** | Claude Code、OpenAI Codex、Gemini CLI | Claude Code 关注并发会话 Git 冲突与 /compact 结构化记忆；Codex 关注 GPT-6.3 Astra 子代理启动失败与持久模式高失败率；Gemini CLI 关注子代理达到 MAX_TURNS 后虚假上报成功（P1 Bug） |
| **跨平台沙箱与安全能力** | Claude Code、Gemini CLI、OpenCode | Claude Code Linux bwrap 缺少 Unix Socket 放行；Gemini CLI 探索 Zero-Dependency OS 沙箱；OpenCode 关注 WebSocket 池挂起与协议对齐 |
| **远程控制与多设备协作** | Claude Code、OpenAI Codex、Hermes | Claude Code Remote Control 设备密钥失效与 Bridge 403；Codex 远程项目侧边栏不可见；Hermes MCP OAuth 重定向回环与 SSH 检索缺陷 |
| **计费/配额透明度** | Claude Code、OpenAI Codex | Claude Code Holiday 免费额度提前失效与限额提示模糊；Codex 缓存命中率低导致重复计费、Pro 用户模型容量上限退避 |
| **CLI/TUI 交互体验** | Claude Code、OpenCode、OpenClaw | Claude Code 单次 Ctrl+D 退出；OpenCode Windows 控制台闪烁与会话状态同步；OpenClaw CLI 空参数校验与 JSON 输出 |
| **上下文压缩与记忆管理** | Claude Code、Gemini CLI、Hermes | Claude Code /compact 结构化存储；Gemini CLI 聊天压缩后 /rewind 失效；Hermes Agent 压缩模块 Wave 3 持续迭代 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 桌面端 TUI、插件系统、计费透明度、远程控制 | 重度桌面端使用的个人开发者与团队 | Electron/桌面端为主，Hookify 全局规则，跨平台沙箱（macOS allowUnixSockets vs Linux bwrap）差异明显 |
| **OpenAI Codex** | 子代理编排、仓库级治理、模型指纹一致性、缓存命中率 | 企业级开发团队与 Plus/Pro 订阅用户 | Rust 端 Alpha 迭代快速，前端展示与后端能力不一致问题突出，强调 AGENTS.md 超越的架构级治理 |
| **Gemini CLI** | 子代理恢复、浏览器代理跨平台、AST 感知代码理解 | 偏好原生 POSIX 工具与 Linux/Wayland 环境的开发者 | 强调 Zero-Dependency OS 沙箱、AST 感知文件读取，P1 级稳定性 Bug 集中在子代理与输出钩子 |
| **OpenCode** | 跨平台桌面体验（Windows/Android）、MCP 本地化、会话管理 | 跨操作系统开发者与本地 MCP 服务器用户 | TypeScript 与 Rust 双侧协议对齐，ai-rs 传输层修复频繁，支持 AppImage 和 .mcpb 打包 |
| **Hermes** | 桌面端稳定性、账号感知（Gmail/Calendar/Slack）、Agent 压缩 | 桌面端 AI Agent 用户与远程开发场景 | Canary 版本快速迭代，聊天界面黑屏、工作区切换等 P2 缺陷集中，压缩模块采用 Wave 分阶段重构 |
| **OpenClaw** | CLI 参数校验、Android 触控交互、Gateway 会话状态、原生绑定分发 | 命令行优先与移动端混合使用的开发者 | v2026.12.24-beta.1 稳定发布，CI 依赖检查与 Iroh 原生绑定是部署瓶颈 |

## 5. 社区热度与成熟度

- **最高活跃度**：Gemini CLI（49 Issues + 41 PR）和 OpenCode（19 Issues + 50 PR）今日代码贡献与 Issue 讨论双高，处于快速迭代与补丁密集期。
- **讨论最集中**：Claude Code 虽仅 1 个 PR 更新，但 50 条 Issue 更新中计费争议（#120439，26 条评论）和交互体验（#14027，69 个点赞）引发强烈社区情绪，反映用户对核心体验的高敏感度。
- **版本迭代最快**：OpenAI Codex 连续发布两个 Rust Alpha 版本，但缺乏详细 Release Notes，稳定性尚待验证；Hermes 发布 Canary 版本，面向桌面端早期采用者。
- **低活跃/停滞**：DeepSeek Reasonix 与 DeepSeek Harness 过去 24 小时无任何社区活动，可能处于维护期或社区尚未形成。

## 6. 值得关注的趋势信号

1. **从“可用”转向“可信”**：子代理不再仅追求功能可用，而是聚焦恢复机制（Gemini CLI MAX_TURNS 虚假成功）、任务连续性（Codex 中途停止需手动 continue）与状态一致性（OpenCode 会话模型切换不同步）。开发者选型时应重点考察工具在长任务、多轮编排下的容错与可追溯能力。

2. **计费透明度成为用户留存关键**：Claude Code 免费额度争议与 Codex 缓存未命中导致重复计费，表明用户对“看不见的 Token 消耗”容忍度极低。未来 AI CLI 工具的差异化竞争将包含限额命名、剩余额度展示、缓存命中率可视化等成本治理能力。

3. **跨平台沙箱差异是集成阻碍**：macOS 与 Linux（bwrap/seccomp）、Windows 与 Android 的能力不对称（Unix Socket、控制台闪烁、深度链接）持续存在，跨平台团队在选型时需评估目标环境的沙箱支持成本。

4. **仓库级治理与人机协作上升**：Codex 提议将 AGENTS.md 升级为架构级原语，OpenCode 探索 PreToolUse 钩子的人工审批（permissionDecision: "ask"），反映企业用户开始关注 Agent 在代码库中的权限边界与合规审计。

5. **桌面端与 CLI 双轨并行**：Claude Code、Hermes、OpenCode 均在同时维护桌面端 GUI 与 CLI 交互，但桌面端稳定性（黑屏、滚动重绘、启动超时）成为共同短板。对开发者而言，纯 CLI 工具与桌面增强工具的边界正在模糊，选型需明确主要工作流入口。

**决策建议**：若侧重长任务自动化与企业治理，建议优先评估 OpenAI Codex 的子代理稳定性与配额透明度；若侧重跨平台桌面开发与本地 MCP 集成，OpenCode 和 Hermes 的近期修复节奏值得关注；若对 Linux 原生沙箱与 AST 感知代码理解有需求，Gemini CLI 的 P1 级 Bug 修复进度是关键观察点。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-26）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简介 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #525 Add pyxel skill for retro game development | 为复古游戏开发添加 Pyxel Skill，覆盖 2D 游戏、Pyxel Cube、像素艺术、动画精灵、瓦片地图、声音与输入时序 | 游戏开发类 Skill 填补社区空白；更新持续至 12 月，维护活跃 | OPEN | https://github.com/anthropics/skills/pull/525 |
| 2 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增两个 Skill：Notion 规格转实现（将产品/技术规格拆解为可执行的 Notion 任务）与定量简历审计师 | 企业文档自动化与人力资源辅助方向受关注；跨 Skill 合并 PR 引发讨论 | OPEN | https://github.com/anthropics/skills/pull/1245 |
| 3 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 mcp-builder 对 MCP 2.0+ 的兼容性，适配 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迭代导致的破坏性变更修复，连接器稳定性是核心关注点 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| 4 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 skill-creator 触发评估误报/漏报，解决 Windows 子进程管道问题及运行时失败误判 | Skill 开发者工具链的可靠性与跨平台支持是社区痛点 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| 5 | #1980 webapp-testing: avoid shell=True in with_server.py | 移除 webapp-testing 中 `subprocess.Popen(shell=True)`，消除命令注入风险（CWE-78） | 安全加固成为高优先级议题，尤其涉及 shell 命令执行的 Skill | OPEN | https://github.com/anthropics/skills/pull/1980 |
| 6 | #1792 fix(docx): report LibreOffice timeout as an error and verify the output | 修复 docx Skill 中 LibreOffice 超时被误报为成功的问题，增加输出文档修订痕迹验证 | 文档处理 Skill 的鲁棒性与错误上报机制 | OPEN | https://github.com/anthropics/skills/pull/1792 |
| 7 | #1771 feat(skills): add proofcore-contract-auditor for smart contract notarization | 新增 Web3 智能合约审计 Skill，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计进入官方 Skills 视野 | OPEN | https://github.com/anthropics/skills/pull/1771 |
| 8 | #1977 algorithmic-art: wrapAround() now wraps | 修复 algorithmic-art Skill 中 `wrapAround()` 函数的边界处理逻辑，支持负数取模 | 创意编程/算法艺术类 Skill 的细节修正持续进行 | OPEN | https://github.com/anthropics/skills/pull/1977 |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：期待在 Claude.ai 内直接实现 org-wide Skill 共享，避免手动下载/上传 .skill 文件。
   - 规格到实现的自动化转换（Issue #1245 关联需求）：将产品/技术规格自动拆解为可执行任务的需求强烈。

2. **代码审查与安全审计**
   - 智能合约审计（Issue #412、PR #1771）：对 Solidity/Rust 合约进行静态分析与安全治理。
   - Agent 治理模式（Issue #412）：策略 enforcement、威胁检测、信任评分与审计追踪。

3. **测试生成与评估工具链**
   - Skill 触发评估可靠性（Issue #556、#1352）：`run_eval.py` 触发率为 0、多 worker 下 UUID 交叉匹配导致假阴性，社区急需可信的 Skill 评测基础设施。
   - Skill Creator 最佳实践（Issue #202）：现有 skill-creator 偏文档而非可执行技能，亟需更新为高 token 效率的操作型 Skill。

4. **文档处理与文本质量**
   - 排版质量控制（PR #514）：孤行词、寡妇段落、编号错位等 AI 生成文档的排版问题。
   - 多格式文档 Skill 稳定性（docx/pptx/pdf/xlsx 系列修复 PR）：LibreOffice 超时处理、参数校验、填充字段识别等基础能力补完。

5. **账户与信任基础设施**
   - 账户邮箱变更（Issue #1143，👍22）：防止工作区数据丢失，与竞品对齐的账户管理需求。
   - 社区 Skill 信任边界（Issue #492，👍3）：社区技能冒用 `anthropic/` 命名空间导致信任边界滥用，亟需命名空间治理与官方认证机制。

---

## 3. 高潜力待合并 Skills

以下 PR 评论/更新活跃且尚未合并，可能在近期落地：

- **#525 pyxel skill** — 复古游戏开发 Skill，最后更新于 2026-12-13，社区对游戏类 Skill 需求明确，维护者持续活跃，合并概率较高。
- **#1245 notion-spec-to-implementation + quantitative-resume-auditor** — 双 Skill 合并 PR，最后更新于 2026-10-15，涉及企业文档自动化与 HR 辅助，实用性强。
- **#1742 mcp-builder MCP 2.0 适配** — 修复 MCP 协议重大版本兼容性，影响所有基于 mcp-builder 的 Skill，属于基础设施级修复，优先级高。
- **#1298 skill-creator 触发评估修复** — 直接影响 Skill 开发者的评测可信度，Windows 与运行时失败处理是跨平台关键补丁。
- **#1980 webapp-testing 安全修复** — 消除命令注入漏洞（CWE-78），安全类修复通常获得维护者高优先级审核。
- **#2211 / #2212 / #2214 / #2215** — 由 @AdityaxDeore 在 11-12 月集中提交的 mcp-builder/pdf/web-artifacts-builder/slack-gif-creator 修复，涉及多个核心 Skill 的稳定性问题，可能随同一批次合并。

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、安全、可跨组织共享的 Skill 基础设施，同时补全文档自动化、代码/合约审计与游戏开发等垂直领域的实用 Skill。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-26  
**数据来源**: [anthropics/claude-code](https://github.com/anthropics/claude-code)

---

## 1. 今日速览

过去24小时内，Claude Code 仓库未发布新版本，但社区活跃度保持较高，共 50 条 Issue 获得更新。核心讨论集中在 **计费/限额透明度**、**CLI 交互体验（Ctrl+D 退出）**、**跨平台沙箱权限（Linux bwrap）** 以及 **远程控制（Remote Control）认证** 等方面。仅有 1 个 Pull Request 获得更新，涉及 hookify 全局规则加载。

---

## 2. 版本发布

过去24小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 评论/👍 | 关注理由 |
|---|------|------|---------|----------|
| [#120439](https://github.com/anthropics/claude-code/issues/120439) | 假日免费票在截止时间点提前失效，用户质疑“欺诈” | OPEN | 26 / 7 | 计费/限额相关的高争议 Issue，用户反映 Holiday 2026 免费额度在声明的 11:59pm PT 截止时间整点即刻消失，引发社区强烈不满，是今日评论最多的 Issue。 |
| [#14027](https://github.com/claude-code/issues/14027) | [FEATURE] 单次 Ctrl+D 即退出 Claude CLI | OPEN | 22 / 69 | 长期悬而未决的 TUI 增强请求，点赞数最高（69）。用户认为连续按两次 Ctrl+D 的交互设计不符合常规命令行工具习惯，误操作困扰较多。 |
| [#104784](https://github.com/claude-code/issues/104784) | [FEATURE] 双向语音编码（2 way voice to code） | OPEN | 10 / 19 | 社区持续关注语音交互能力，希望在 Claude Code 中引入双向语音对话，提升无手编程体验。 |
| [#88862](https://github.com/claude-code/issues/88862) | 并发会话共享单一 Git 克隆的碰撞问题 | CLOSED | 9 / 0 | 来自团队用户的深度现场报告，记录了 3–6 个并发 Claude Code 会话对同一工作目录的冲突及三种用户层缓解方案，对多开发者协作场景有参考价值。 |
| [#77026](https://github.com/claude-code/issues/77026) | Headless --json-schema：数组属性被序列化为 XML 文本 | OPEN | 8 / 2 | 结构化输出（structured output）相关的核心 Bug，会导致重试耗尽或静默接受占位符，影响 Headless 模式下的可靠性。 |
| [#44180](https://github.com/claude-code/issues/44180) | Linux (bwrap)：缺少等价于 macOS allowUnixSockets 的沙箱配置 | OPEN | 7 / 20 | 跨平台安全/沙箱功能缺口。Linux 上无法选择性允许 AF_UNIX Socket 操作，限制了在 Linux/WSL 环境下的插件和本地工具集成。 |
| [#109711](https://github.com/claude-code/issues/109711) | 定时任务无法为每个任务设置模型和 effort 等级 | OPEN | 7 / 1 | 桌面端和 claude.ai 的定时任务目前固定为 Medium effort，用户希望能自定义模型与推理强度，以适配不同任务复杂度。 |
| [#118185](https://github.com/claude-code/issues/118185) | 为 /compact 增加内置结构化上下文存储 | OPEN | 5 / 0 | 核心记忆功能增强。当前 /compact 仅生成散文摘要，长会话中易丢失决策、Agent ID、分支名等结构化信息，用户请求类型化的决策/实体记录。 |
| [#109909](https://github.com/claude-code/issues/109909) | Remote Control 升级后客户端不再创建设备密钥，Bridge 返回 403 | OPEN | 5 / 1 | 远程控制认证 Bug，VS Code 扩展与桌面端之间的桥接连接中断，影响跨设备工作流，用户反映自 2026-11-13 起未恢复。 |
| [#116129](https://github.com/claude-code/issues/116129) | Desktop App 插件 Pane 滚动时 ui.render 频繁重绘导致滚动位置重置 | OPEN | 5 / 0 | 桌面端插件系统稳定性问题，macOS 上插件面板鼠标滚动时每秒触发数十次重绘，导致滚动条跳回，影响插件可用性。 |

---

## 4. 重要 PR 进展

过去24小时内仅有 **1 个 Pull Request** 获得更新：

| # | 标题 | 状态 | 作者 | 说明 |
|---|------|------|------|------|
| [#54749](https://github.com/anthropics/claude-code/pull/54749) | feat(hookify): 从 ~/.claude 全局位置加载规则 | CLOSED | @watarus | 允许 hookify 规则从 `~/.claude/hookify.*.local.md` 加载，实现跨项目复用；同名规则时项目本地配置优先于全局配置。该 PR 已关闭，未合并。 |

> **注**：数据周期内未捕获到其他合并或活跃的 PR，社区代码贡献集中度较低，大部分活动集中在 Issue 讨论与 Bug 报告。

---

## 5. 功能需求趋势

从近 24 小时更新的 Issues 中，可提炼出以下社区关注方向：

1. **计费与限额透明度**：用户对 Holiday 免费额度、计划使用量提示（Tooltip）以及限额耗尽时的错误提示缺乏透明度表示不满，要求更清晰的限额命名与剩余额度展示。
2. **CLI 与 TUI 交互体验**：单次 Ctrl+D 退出、终端全屏下提示固定、Markdown 文件内链接可点击等，反映开发者希望命令行与桌面端的操作习惯更贴近主流工具。
3. **跨平台沙箱与安全能力**：Linux (bwrap/seccomp) 缺少 Unix Socket 选择性放行，与 macOS 功能不对等，成为 Linux/WSL 用户集成本地工具的阻碍。
4. **远程控制与多设备协作**：Remote Control 的设备密钥失效、Bridge 403、Windows 上文件夹永远显示 `not_available`、iOS 文件链接打开等问题，表明跨设备同步与远程访问仍是痛点。
5. **结构化记忆与上下文管理**：对 `/compact` 的结构化上下文存储需求，以及会话搜索误匹配工具结果内容的问题，显示用户在长会话、多 Agent 编排场景下对上下文保真度的要求提升。
6. **语音与多模态交互**：双向语音编码（voice to code）等功能请求持续出现，社区对非文本输入方式的兴趣未减。

---

## 6. 开发者关注点（痛点与高频需求）

- **计费体验**：限额到期时间点模糊、多 Agent 会话中限额耗尽导致所有 Agent 中断且丢失在途工作、错误信息未明确指出是哪个限额耗尽。
- **远程控制稳定性**：设备密钥自动注册失效、Bridge 连接频繁断开、Windows 上远程文件夹不可用，影响跨机器开发流程。
- **桌面端插件系统**：插件 Pane 滚动重绘异常、插件 userConfig 上传/启用时不提示填写、Markdown 侧边栏内部链接不可点击。
- **CLI 交互细节**：连续 Ctrl+D 退出机制、headless 模式下结构化输出序列化错误、会话意外进入后台且 `/exit` 仅解除附着。
- **平台差异**：Linux 沙箱能力弱于 macOS、Windows 窗口置顶与 Alt+Tab 冲突、iOS 深度链接无法打开特定会话。

---

**数据说明**：本日报基于 `anthropics/claude-code` 仓库在 2026-12-25 至 2026-12-26 期间更新的 50 条 Issue 与 1 条 PR 生成，按评论数与社区影响力筛选。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-26  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

过去24小时，OpenAI Codex 仓库发布了两个 Rust 端 Alpha 版本（v0.181.0-alpha.21 / .22），社区围绕 **GPT-6.3 Astra 子代理启动失败**、**任务中断/丢失**、**配额消耗异常** 等核心体验问题展开激烈讨论。同时，仓库仓库级治理（Repository-owned Governance）和 CLI 钩子权限控制等架构性提案持续获得关注，反映开发者正从基础可用性转向企业级可控性与成本可预测性。

---

## 2. 版本发布

| 版本 | 发布时间 | 说明 |
|------|---------|------|
| `rust-v0.181.0-alpha.22` | 2026-12-25 | Rust 端 Alpha 迭代，具体变更未详细披露 |
| `rust-v0.181.0-alpha.21` | 2026-12-25 | Rust 端 Alpha 迭代，具体变更未详细披露 |

> 注：两个版本均为连续 Alpha 发布，未附带详细 Release Notes，建议关注后续稳定版本的完整变更日志。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区讨论热度（评论数、点赞数）及代表性筛选：

### #68860 [bug, subagent, dots] GPT-6.3 Astra 列为可选模型，但原生子代理启动被拒绝
- **链接**: https://github.com/openai/codex/issues/68860
- **重要性**: 64 条评论 / 42 👍。ChatGPT Dot 界面展示 `gpt-6.3-astra` 为可选子代理模型，但实际启动时报错“不支持”，属于典型的“前端展示与后端能力不一致”问题，直接影响多代理工作流。
- **社区反应**: 用户在 12 月 17 日创建后持续跟进，至 12 月 25 日仍在更新，反映该问题未得到及时修复。

### #50771 [bug, model-behavior, context, app] Codex 任务执行中途停止或丢失
- **链接**: https://github.com/openai/codex/issues/50771
- **重要性**: 36 条评论 / 41 👍。Codex 反复表示“将继续”，却在未完成工作前结束回合，用户需手动发送“continue”才能推进，严重影响自动化编程体验。
- **社区反应**: 从 10 月持续跟踪至 12 月，属于长期未解决的核心体验缺陷。

### #65305 [enhancement, CLI, agent] RFC: 将仓库级治理作为一等 Agent 原语（超越 AGENTS.md）
- **链接**: https://github.com/openai/codex/issues/65305
- **重要性**: 35 条评论。提议将 AGENTS.md 约定升级为架构级原语，定义 Agent 生命周期中的仓库所有权治理，具有前瞻性架构意义。
- **社区反应**: 讨论集中在 Agent 治理边界与企业级项目管理需求。

### #67455 [bug, app, connectivity] 账号特定“模型已达容量上限”，伴随 300-380s 服务器过载退避
- **链接**: https://github.com/openai/codex/issues/67455
- **重要性**: 26 条评论 / 6 👍。Pro 订阅用户在首次采样成功后随即触发 `server_overloaded` 退避，指纹显示模型降级（gpt-6-luna 冒充 gpt-6.3-astra），涉及计费透明度与服务等级。
- **社区反应**: 多用户确认在 CLI 与桌面端均可复现。

### #32810 [bug, app] ChatGPT macOS 端更新后共享项目不可见
- **链接**: https://github.com/openai/codex/issues/32810
- **重要性**: 17 条评论 / 9 👍。macOS Tahoe 26.5.2 上，ChatGPT 应用更新后侧边栏丢失共享项目，影响团队协作场景。
- **社区反应**: 用户集中在 macOS 平台，疑似客户端缓存或项目索引同步问题。

### #68640 [bug, extension, rate-limits, context, session] 持久化缓存：恢复对话时 95.6% 输入未命中缓存，随后产生大量用量扣除
- **链接**: https://github.com/openai/codex/issues/68640
- **重要性**: 17 条评论 / 3 👍。VS Code 扩展在恢复现有对话时缓存命中率极低，导致重复输入被重新计费，直接关系用户成本。
- **社区反应**: Plus 订阅用户关注度高，涉及计费公平性。

### #14482 [enhancement, TUI] 允许会话启动时设置线程名称（`codex --name`）
- **链接**: https://github.com/openai/codex/issues/14482
- **重要性**: 15 条评论 / 27 👍。CLI 交互体验增强需求，点赞数居前，反映开发者希望在启动即命名会话，便于后续检索与管理。
- **社区反应**: 社区普遍支持，认为应与现有线程命名和恢复行为保持一致。

### #67815 [bug, app, connectivity] gpt-6.3-astra 持久模式：84% 轮次失败，提示“请求被阻止”
- **链接**: https://github.com/openai/codex/issues/67815
- **重要性**: 14 条评论。持久模式下高失败率直接导致长时间运行的 Agent 任务中断，属于严重可用性缺陷。
- **社区反应**: macOS Apple Silicon 用户报告，与 bundled Codex CLI 0.177.4 相关。

### #65845 [bug, app, remote] macOS 远程控制：配对后远程项目在侧边栏不可见
- **链接**: https://github.com/openai/codex/issues/65845
- **重要性**: 14 条评论 / 1 👍。远程设备已连接，但项目文件夹不出现在控制端侧边栏，切换“按项目/按连接”组织方式后仍未解决。
- **社区反应**: 影响跨设备开发工作流，属于远程协作功能的关键缺口。

### #28437 [enhancement, CLI, app, hooks] 支持 PreToolUse 钩子返回 `permissionDecision: "ask"`，触发原生审批提示
- **链接**: https://github.com/openai/codex/issues/28437
- **重要性**: 13 条评论 / 12 👍。允许钩子将特定工具调用升级为人工审批，已在关闭的 PR #20702 中探索过，属于安全与人机协作的重要方向。
- **社区反应**: 开发者希望在敏感操作前插入人工确认环节，适合企业合规场景。

---

## 4. 重要 PR 进展

过去 24 小时内，仓库仅有 **1 条** 更新的 Pull Request：

### #70646 [CLOSED] 限制 Unix 系统上新推送日志和会话索引仅对所有者可见
- **链接**: https://github.com/openai/codex/pull/70646
- **作者**: @copyberry[bot]
- **功能/修复**: 在 `umask 022` 下，默认创建模式可能允许其他本地用户读取推送日志和会话名称。修复后，Unix 系统上创建的推送日志和 `session_index.json` 将限制为所有者可读。
- **状态**: 已关闭（合并或关闭，未明确合并入主分支）。

> 注：由于过去 24 小时内仅捕获到 1 条 PR 更新，未能凑齐 10 条。建议社区关注近期合并的主分支提交以获取更完整的代码变更视图。

---

## 5. 功能需求趋势

从全部 Issues 中提炼出的社区关注方向：

| 趋势方向 | 代表性 Issue | 说明 |
|---------|------------|------|
| **模型与子代理可用性** | #68860, #67815 | 用户期望界面展示的模型（如 gpt-6.3-astra）能在子代理/持久模式中稳定可用，避免降级或被拒绝。 |
| **任务完整性与连续性** | #50771, #54991 | Codex 频繁中途停止、丢失任务上下文；社区希望支持空闲会话被外部脚本/代理唤醒并继续工作。 |
| **配额与成本透明度** | #67455, #68640, #70408, #70762 | 多条 Issue 指向用量允许被快速耗尽、缓存未命中导致重复计费、单次请求异常消耗配额，成本可预测性成为核心诉求。 |
| **CLI 与 TUI 体验增强** | #14482, #28437 | 增加会话命名参数、支持钩子权限决策等，反映开发者希望在终端工作流中获得更细粒度的控制。 |
| **跨平台与远程协作** | #32810, #65845, #50946 | macOS/Windows 客户端项目同步、远程控制项目可见性等跨设备体验问题集中爆发。 |
| **安全与治理** | #65305, #64487 | 仓库级治理、沙箱模式与项目信任边界的配置，显示企业用户开始关注 Agent 在代码库中的权限边界。 |

---

## 6. 开发者关注点（痛点与高频需求）

### 核心痛点
1. **任务中断与上下文丢失**：Codex 在长任务中频繁提前结束回合，用户需反复手动续命，严重影响自动化编程效率（#50771）。
2. **配额消耗异常**：Plus/Pro 用户反馈单次请求或短时间内即耗尽大部分五小时用量允许，且缓存命中率低导致重复计费（#70408, #68640, #70762）。
3. **模型指纹与实际能力

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-26)

## 今日速览

Gemini CLI 社区今日无新版本发布，但 Issue 与 PR 活跃度依然较高，共 49 条更新的 Issue 和 41 条更新的 PR。社区核心关注点集中在 **子代理（Subagent）可靠性**、**浏览器代理跨平台稳定性** 以及 **AST 感知代码理解能力** 三个方向，多个 P1/P2 级别的 Bug 与增强需求正处于待测试或待实现状态。

---

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（Top 10）

| # | 标题 | 优先级/类型 | 评论 | 关注理由 |
|---|------|-------------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 / Bug | 14 | **最高优先级 Bug**。子代理在达到最大轮次限制前未完成任何分析，却仍上报 `status: "success"` 和 `Termination Reason: "GOAL"`，导致中断被掩盖，直接影响代理可靠性与任务可追溯性。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 / Enhancement | 9 | 旨在充分发挥 Gemini 3 模型对原生 POSIX 工具（grep/cat/sed/awk）的亲和性，通过零依赖 OS 沙箱与执行后意图路由提升安全性与 UX，属于架构方向的重大增强。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / Feature | 8 | 浏览器代理在持久会话模式下遇到锁定配置文件时采用 "fail-fast" 策略，缺乏自动会话接管与孤儿进程恢复机制，影响自动化浏览任务的稳定性。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 探索 AST 感知的文件读取、搜索与代码映射，期望通过更精确的方法边界读取减少轮次与 Token 浪费，是提升代码理解效率的关键方向。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 用户反馈模型不会主动调用自定义技能与子代理，仅在显式指令下才使用，削弱了代理编排的自动化价值。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 5 | 浏览器子代理在 Wayland 显示服务器下失败，属于跨平台兼容性问题，影响 Linux 桌面用户的自动化浏览体验。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型受限于 shell 执行时倾向于在工作区各处生成多个编辑脚本，增加清理与提交开销，亟需规范临时文件写入位置。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / Customer Issue | 4 | 模型在复杂 Git 操作中可能使用 `git reset --force` 等破坏性命令，社区呼吁增加安全拦截与更安全的替代方案引导。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过阈值时触发 400 错误，反映工具作用域限制与上下文管理机制存在瓶颈，影响大型工具集的使用。 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | get-shit-done output hook causes crash | P1 / Bug | 3 | 输出钩子在打印用户摘要时导致 CLI 崩溃，属于稳定性回归问题，需尽快修复以避免用户工作流中断。 |

---

## 重要 PR 进展（Top 10）

| # | 标题 | 作者 | 核心内容 |
|---|------|------|----------|
| [#31064](https://github.com/google-gemini/gemini-cli/pull/31064) | fix(core): handle single-user-turn tool loops in ChatCompressionService | @RohithPariki | 修复 `ChatCompressionService.compress()` 在单用户轮次自主工具循环中出现的死锁与已截断历史被丢弃问题，修复 #31063。 |
| [#31057](https://github.com/google-gemini/gemini-cli/pull/31057) | fix(core,cli): keep /rewind file edits across chat compression | @daierenao | 聊天压缩后 `/rewind` 无法列出或回滚文件编辑，本 PR 通过保留耐用 Turn ID 与记录摘要消息，使压缩后的回滚功能恢复正常。 |
| [#31060](https://github.com/google-gemini/gemini-cli/pull/31060) | fix(cli): skip non-successful tool calls during /rewind | @M47E1 | `/rewind` 计算统计与回滚文件更改时跳过非成功工具调用（Cancelled/Error/Executing），避免被拒绝编辑膨胀回滚影响或损坏未触及文件。 |
| [#31062](https://github.com/google-gemini/gemini-cli/pull/31062) | fix(cli): handle escaped pipes in markdown table rows | @M47E1 | 修复 `MarkdownDisplay.tsx` 中转义管道符（`\|`）被错误拆分单元格的问题，渲染为字面量 `|` 字符。 |
| [#31061](https://github.com/google-gemini/gemini-cli/pull/31061) | fix(core): load symlinked .toml files in policy directories | @M47E1 | 支持加载策略目录中的符号链接 `.toml` 文件（如 dotfile 托管的 `~/.gemini/policies/`），同时保持工作区限制与系统策略安全检查。 |
| [#31022](https://github.com/google-gemini/gemini-cli/pull/31022) | fix(cli): preserve SessionStart additionalContext after /clear | @rvira | 执行 `/clear` 后保留 `SessionStart` 钩子返回的 `additionalContext`，与启动和恢复行为保持一致。 |
| [#31030](https://github.com/google-gemini/gemini-cli/pull/31030) | fix(core): report the Gemini CLI version as telemetry service.version | @luisfelipe-alt | OpenTelemetry 资源中 `service.version` 此前错误报告为 Node.js 运行时版本，现已修正为 Gemini CLI 版本，便于遥测追踪。 |
| [#30875](https://github.com/google-gemini/gemini-cli/pull/30875) | fix(core): keep injected audio/video intact when truncating tool output | @OmChauhan9 | 修复 `read_file` 对超过 48 KB 的音频/视频文件失败的问题，跳过 `__binary_injection__` 键的 Base64 内容截断。 |
| [#30993](https://github.com/google-gemini/gemini-cli/pull/30993) | fix(acp): preserve process auth override across cache expiry and workspace changes | @ninadgowdru | 在 `settingsCache` TTL 过期和工作区 `cwd` 变更时，保留 ACP 进程级身份验证覆盖（`GEMINI_CLI_AUTH_OVERRIDE` 与会话 `authenticate` 选择）。 |
| [#30924](https://github.com/google-gemini/gemini-cli/pull#30924) | fix(core): preserve oversized single-line tail in read_background_output | @voida6 | 修复 `read_background_output` 对单超长行日志返回空、边界读取丢失完整首行、以及将字节截断输出误标记为 "Full Log Output" 的问题。 |

---

## 功能需求趋势

从本次更新的 49 条 Issue 中，社区最关注的功能方向可归纳为：

1. **子代理（Subagent）编排与可靠性**  
   多个 Issue 围绕子代理恢复（#22323）、主动使用技能与子代理（#21968）、子代理轨迹可见性与共享（#22598）、本地子代理后台化（#22741）以及子代理评估策略（#22601）展开，表明社区希望子代理从“可用”进阶到“可信、可观测、可编排”。

2. **AST 感知的代码理解**  
   #22745、#22746、#22747 等 Issue 集中探讨基于 AST 的文件读取、搜索与代码映射，期望通过更精确的代码边界定位降低 Token 消耗并提升导航效率。

3. **浏览器代理跨平台稳定性**  
   #22232（会话锁恢复）与 #21983（Wayland 失败）反映出浏览器子代理在不同桌面环境与会话模式下的脆弱性，社区期待更强的弹性与自动恢复能力。

4. **安全与破坏性操作防护**  
   #22672 呼吁对 `git reset --force` 等破坏性命令进行拦截或引导，体现开发者对 AI 代理执行高风险操作的安全顾虑。

5. **Token 与上下文管理优化**  
   #19561（Tactful Extraction 精简读取）、#21000（基于文件的任务追踪替代内上下文 WriteToDo）等需求，旨在减少上下文膨胀与“上下文腐烂”问题。

---

## 开发者关注点

- **P1 级稳定性 Bug 待解决**：#22323（子代理虚假成功上报）与 #22186（输出钩子导致崩溃）均标记为 P1 且处于 `status/need-retesting` 状态，社区期待尽快完成复测与修复。
-

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-26)

## 今日速览

OpenCode 社区今日活跃度较高，共产生 19 条 Issue 更新和 50 条 PR 更新。社区核心关注点集中在 **Windows 平台控制台闪烁体验问题**、**OpenCode Go 配额与免费模型访问异常**、以及 **Gemini 流式传输和 WebSocket 连接稳定性** 的修复上。多个长期存在的 Rust 侧（ai-rs）协议兼容性 Bug 在今日得到修复并合并。

---

## 版本发布

过去 24 小时内无新版本发布。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 社区反应/重要性 | 链接 |
|---|------|------|----------|----------------|------|
| #52266 | Windows: 每秒闪烁黑色控制台窗口 (git.exe) | OPEN | 因缺少 `CREATE_NO_WINDOW` 标志，Windows 上每个控制台子进程都会瞬间闪现黑窗，git.exe 约每秒触发一次。 | 老问题重报（#22414, #31629），20 👍 / 36 评论，Windows 用户体验痛点严重，值得持续关注。 | [查看](https://github.com/anomalyco/opencode/issues/52266) |
| #57985 | 添加 Git remote 会更改项目 ID 并隐藏早期会话 | OPEN | 添加 Git remote 后项目 ID 变更，之前会话不再出现在 `/sessions` 或 `opencode session list` 中，数据未删除但不可访问。 | 16 评论，2 👍，影响项目级会话管理，对多远程仓库用户有实际阻碍。 | [查看](https://github.com/anomalyco/opencode/issues/57985) |
| #76221 | 模型请求期间 Session 失败："Upstream response was not valid JSON" | OPEN | 模型请求返回非法 JSON，导致会话运行失败，日志未包含 HTTP 状态码或响应体，难以定位原因。 | 新建 Issue，9 评论，涉及 Provider 层稳定性，调试可见性不足。 | [查看](https://github.com/anomalyco/opencode/issues/76221) |
| #76259 | OpenCode Go 每日配额重置后阻止免费模型访问 | OPEN | 活跃 Go 订阅且每周付费配额耗尽后，每日配额重置时仍无法使用免费模型。 | 5 评论，涉及订阅与免费层切换逻辑，付费用户反馈强烈。 | [查看](https://github.com/anomalyco/opencode/issues/76259) |
| #76245 | 功能：撤销对话但不撤销文件更改 | OPEN | 撤销消息时会连带回滚文件更改，用户希望仅回退对话历史而保留当前工作。 | 3 评论，典型的工作流优化需求，体现用户对“可控回滚”的期待。 | [查看](https://github.com/anomalyco/opencode/issues/76245) |
| #76263 | 发布 appimage.json 以支持 Linux CLI AppImage 验证安装与更新 | OPEN | Linux 用户手动下载 AppImage 后需手动检查更新，缺乏自动化更新清单。 | 3 评论，Linux 发布渠道体验改进方向。 | [查看](https://github.com/anomalyco/opencode/issues/76263) |
| #76268 | 功能：支持类似 Claude Desktop 的 MCPB 格式 | OPEN | 请求支持本地 MCP 服务器的 `.mcpb` 打包格式，提升本地 MCP 部署便利性。 | 1 评论，MCP 生态扩展方向，与桌面端集成相关。 | [查看](https://github.com/anomalyco/opencode/issues/76268) |
| #76266 | 桌面端：运行中切换模型后 Session API 仍报告旧模型 | OPEN | 运行中会话切换模型后，Session API 和后续消息仍显示原模型，缺少模型切换事件。 | 1 评论，桌面端状态同步问题，影响多模型切换场景。 | [查看](https://github.com/anomalyco/opencode/issues/76266) |
| #76267 | claude-agent：运行过 turn 的文件夹卸载后仍驻留内存 | OPEN | 文件夹运行 turn 后，服务器在卸载后仍保留该文件夹内存，重启前不释放，工作区频繁切换时可达 2-4 GB。 | 0 评论，但涉及内存泄漏/长期驻留，对多 worktree 用户影响显著。 | [查看](https://github.com/anomalyco/opencode/issues/76267) |
| #76262 | 每条 shell 命令都触发手机通知并立即消失 (Windows + Android) | OPEN | 配对 Android 设备且开启自动接受权限时，每次 shell 工具调用都推送一次“需权限：shell”通知并立即消失。 | 1 评论，跨平台通知体验问题，Windows + Android 组合场景。 | [查看](https://github.com/anomalyco/opencode/issues/76262) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复内容 | 链接 |
|---|------|------|--------------|------|
| #76261 | fix(ai-rs): 修复 WebSocket 池挂起、空闲超时和回退竞争 | CLOSED | 修复 `packages/ai-rs` 中 WebSocket 传输层的五个挂起与竞态问题，使其与 TypeScript 侧行为保持一致。 | [查看](https://github.com/anomalyco/opencode/pull/76261) |
| #76264 | fix(ai): 阻止 Gemini 连续传输在空或重复 token 上循环 | CLOSED | 修复 Gemini 流式传输在 `finishReason` 为 `CONTINUATION` 时无条件重发 `continuationToken` 导致的死循环。 | [查看](https://github.com/anomalyco/opencode/pull/76264) |
| #76258 | fix(ai): 防护 Gemini 连续传输防止重复 token | CLOSED | 与 #76264 互补，进一步加固 Gemini 协议对重复/空 token 的防御。 | [查看](https://github.com/anomalyco/opencode/pull/76258) |
| #76256 | fix(ai-rs): 保留分割聊天工具调用 ID 并修复 freeform Lark 转义 | CLOSED | 使 Rust 侧 `opencode-ai` 的 OpenAI Chat 流解码器与 freeform 工具助手与 TypeScript 侧 `@opencode/ai` 行为对齐。 | [查看](https://github.com/anomalyco/opencode/pull/76256) |
| #72689 | fix(core): 对不提供资源的 MCP 服务器不显示 MCP App 视图 | OPEN | 修复 Console 网关将上游 GitHub 服务器工具透传时，因缺少 `_meta.ui.resources` 导致的失败 App 卡片显示问题。 | [查看](https://github.com/anomalyco/opencode/pull/72689) |
| #68799 | refactor(core): 释放过期的 REPL、Claude 会话和 live step 条目 | OPEN | 关闭 `packages/core` 中三处进程全局注册表的内存保留缺口，改善长时间运行后的内存占用。 | [查看](https://github.com/anomalyco/opencode/pull/68799) |
| #70691 | feat(tui): 添加持久工具展开默认值 | OPEN | 支持在 `cli.json` 中设置 `session.tool_expansion` 为 `"always"`，默认展开工具详情与活动/探索组。 | [查看](https://github.com/anomalyco/opencode/pull/70691) |
| #66581 | feat(i18n): 为 V2 添加加利西亚语翻译 | OPEN | 补充完整的加利西亚语（gl）本地化，替代之前被清理机器人关闭的 #58702。 | [查看](https://github.com/anomalyco/opencode/pull/66581) |
| #68159 | fix(core): 在下一步前等待已宣布的 MCP 工具变更完成 | OPEN | 当工具宣布目录变更但刷新尚未完成时，等待已调度的刷新，避免下一步看到过时的工具定义。 | [查看](https://github.com/anomalyco/opencode/pull/68159) |
| #66307 | fix(tui): 保持标签页切换时的消息导航 | CLOSED | 修复 Session 标签页切换后，滚动位置恢复但当前消息未恢复，导致导航丢失的问题。 | [查看](https://github.com/anomalyco/opencode/pull/66307) |

---

## 功能需求趋势

从今日 Issues 中可提炼出以下社区关注方向：

1. **配额与订阅管理透明度**：多个 Issue（#76259, #76223, #76254, #76265）反映 OpenCode Go 订阅与免费模型之间的切换逻辑不清晰，用户希望在配额耗尽后能明确知道何时可恢复免费模型使用，以及限额计算方式。
2. **跨平台桌面体验优化**：Windows 控制台闪烁（#52266）、桌面端模型切换状态不同步（#76266）、Android 通知闪烁（#76262）等问题表明，桌面端在多平台一致性和后台通知机制上仍有改进空间。
3. **Linux 发布与安装体验**：#76263 请求提供 `appimage.json` 以实现 AppImage 的自动化验证安装与更新，反映 Linux 用户对原生包管理和自动更新的需求。
4. **MCP 生态本地化**：#76268 请求支持 `.mcpb` 格式，显示社区希望将本地 MCP 服务器打包部署，降低与 Claude Desktop 等工具的迁移成本。
5. **对话与文件操作解耦**：#76245 提出“仅撤销对话历史，保留文件更改”，体现用户对更细粒度回滚操作的需求，可能催生更灵活的会话管理功能。

---

## 开发者关注点

1. **Windows 平台稳定性**：控制台窗口闪烁（#52266）是长期未解决的体验问题，建议优先

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-26  
**来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-25 发布了 Canary 版本 **v1.1.1+canary.20261225T064627Z**，面向 macOS Apple Silicon 等桌面平台推送更新。过去 24 小时社区围绕桌面端稳定性展开密集讨论，共新增/更新 47 条 Issue，其中聊天界面黑屏、工作区目录切换失败、MCP 登录重定向等核心缺陷引发较高关注；同时多个与账号感知（Gmail/Calendar/Slack 监听）、Agent 压缩与持久化相关的功能 PR 正在推进中。

---

## 2. 版本发布

**Hermes Agent v1.1.1+canary.20261225T064627Z**  
- **发布时间**: 2026-12-25  
- **渠道**: Canary  
- **平台**: Hermes Desktop（macOS Apple Silicon 提供 DMG 下载，其他架构/平台同步构建中）  
- **说明**: 这是 v1.1.x 的 Canary 迭代，建议桌面端用户优先验证更新下载进度修复（见 PR #176569）及多 Profile 插件 502 问题（见 PR #176038）。

[查看 Release 详情](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261225T064627Z-v1.1.1)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应/为何重要 | 链接 |
|---|------|----------|-------------------|------|
| #175915 | [Bug]: black panel | 升级后聊天界面出现黑色面板，随浏览器宽度变化触发 | **评论最多（14 条）**，P2，涉及 dashboard/webapp 组件，可能与新版本渲染或 CSS 适配有关，需优先排查 | [链接](https://github.com/NousResearch/hermes-agent/issues/175915) |
| #175877 | [Bug]: Desktop — composer 'Change working directory' fails | 现有工作区聊天无法更改工作目录，报 "Session revision unavailable" | 7 条评论，P2，直接影响桌面端多工作区切换体验 | [链接](https://github.com/NousResearch/hermes-agent/issues/175877) |
| #175651 | [Bug]: Emoji reactions persist but never surface | 表情反应已持久化但未作为模型标注触发，压缩/重复消息中 UI 会丢弃 | 4 条评论，P2，涉及 gateway/compression/webapp，影响多模态交互与上下文压缩一致性 | [链接](https://github.com/NousResearch/hermes-agent/issues/175651) |
| #175875 | [Bug]: MCP sign-in redirects to loopback | 远程客户端无法完成 MCP OAuth 登录，redirect_uri 指向 Hermes 主机本地回环 | 3 条评论 +1 个赞，P2，跨机场景下的身份认证阻塞问题 | [链接](https://github.com/NousResearch/hermes-agent/issues/175875) |
| #175864 | [Bug]: Desktop sidebar search skips active SSH connection | SSH 活跃连接下，侧边栏搜索只能找到已加载的聊天，旧聊天无法检索 | 3 条评论，P2，远程开发场景下的检索体验缺陷 | [链接](https://github.com/NousResearch/hermes-agent/issues/175864) |
| #175814 | [Bug]: Windows Desktop first launch fails after gateway restart | Windows 首次启动后超时铸造 WebSocket URL，约 30 秒后自动恢复 | 3 条评论，P2，Windows 平台启动可靠性问题 | [链接](https://github.com/NousResearch/hermes-agent/issues/175814) |
| #175958 | [Bug]: Add MCP server pasting drops backslashes | Windows 路径粘贴后反斜杠丢失，如 `C:\Users\me` 变为 `C:Usersme` | 2 条评论，P2，Windows 路径处理缺陷，可能导致 MCP 服务器配置失效 | [链接](https://github.com/NousResearch/hermes-agent/issues/175958) |
| #175955 | [Bug]: "Mark all as read" skips manually unread chats | 手动标记未读的聊天被“全部标记为已读”跳过，无法一键清除 | 2 条评论，P2，桌面端会话列表状态同步问题 | [链接](https://github.com/NousResearch/hermes-agent/issues/175955) |
| #175944 | [Bug]: Saving changes CRLF to LF | 内置编辑器保存时将所有 Windows 换行符转为 LF，未触及的行也会被修改 | 2 条评论，P2，Windows 下 Git 仓库换行符污染风险 | [链接](https://github.com/NousResearch/hermes-agent/issues/175944) |
| #175939 | [Bug]: Import agent fails with profile_scope_mismatch | 导出的 Agent 无法在当前设备导入，报 profile_scope_mismatch | 2 条评论，P2，跨设备 Agent 迁移与配置隔离问题 | [链接](https://github.com/NousResearch/hermes-agent/issues/175939) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #176468 | feat(awareness): watch Gmail, Calendar or Slack | Feature | 新增账号感知功能，Hermes 每 ~5 分钟检查一次关联账号，仅在重要事件时通知，其余汇总为每日简报，默认关闭 | [链接](https://github.com/NousResearch/hermes-agent/pull/176468) |
| #176485 | feat(desktop): turn on watching for Gmail/Calendar/Slack | Feature | 桌面端 Connections 页面新增“Watch this account”开关，依赖 #176468，堆叠合并 | [链接](https://github.com/NousResearch/hermes-agent/pull/176485) |
| #176038 | fix(plugins): plugins in second profile answer instead of 502 | Bug | 修复 v1.1.0 以来多 Profile 场景下插件页面/按钮返回 502 的问题，现已恢复正常 | [链接](https://github.com/NousResearch/hermes-agent/pull/176038) |
| #176569 | fix(desktop): emit download progress during in-flight prestage | Bug | 修复 macOS/Linux/Windows 更新下载时后台预缓存导致进度条静默的问题 | [链接](https://github.com/NousResearch/hermes-agent/pull/176569) |
| #176562 | A /goal waits out provider outage and resumes | Bug | /goal 在提供商宕机时显示等待状态并自动重试，避免长期空转 | [链接](https://github.com/NousResearch/hermes-agent/pull/176562) |
| #176287 | perf(compression): recoverable tool-result projection | Performance | 在选型压缩前优先尝试可恢复的工具结果投影，避免不必要的完整 LLM 摘要开销 | [链接](https://github.com/NousResearch/hermes-agent/pull/176287) |
| #176570 | agent/compaction: add closed RowKind classifier | Refactor | 压缩模块 Wave 3 第 11/12 PR，新增 row_kinds.py 类型化 RowKind 分类器 | [链接](https://github.com/NousResearch/hermes-agent/pull/176570) |
| #176566 | agent/compaction: extract cut-planning primitives | Refactor | 压缩模块 Wave 3 第 9/12 PR，将切片规划逻辑提取至 cut_plan.py | [链接](https://github.com/NousResearch/hermes-agent/pull/176566) |
| #176565 | agent/compaction: add typed Trigger and Guard | Refactor | 压缩模块 Wave 3 第 8/12 PR，引入单一所有权的自动压缩 Guard 与触发器词汇表 | [链接](https://github.com/NousResearch/hermes-agent/pull/176565) |
| #176434 | fix(mcp): lost write reply not sent twice | Bug | MCP 写操作回复丢失时不再默认重发，改为提示模型“可能已发送”，避免重复操作 | [链接](https://github.com/NousResearch/hermes-agent/pull/176434) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **跨平台与远程开发支持**  
   SSH 连接检索（#175864）、远程 MCP OAuth 登录（#175875）、Windows 平台 Matrix/插件兼容性（#175919）等问题集中爆发，表明用户正在将 Hermes 推向多机、远程开发场景，对跨平台一致性要求提高。

2. **桌面端核心交互稳定性**  
   聊天界面黑屏（#175915）、工作区目录切换（#175877）、Windows 启动超时（#175814）等 P2 缺陷集中在 Desktop 组件，社区对桌面应用的基础可用性敏感度高。

3. **MCP 与工具链集成**  
   MCP 服务器配置（#175958）、写操作幂等性（#176434）、委托式 MCP 运行时（#163848）等持续活跃，说明工具生态扩展是社区的重要增长点。

4. **Agent 压缩与上下文管理**  
   连续多个 compaction 相关 PR（#176570、#176566、#176565、#176287）以及表情反应在压缩消息中丢失（#175651），显示上下文压缩质量与模型标注一致性是当前技术栈的重点优化领域。

5. **账号感知与被动通知**  
   Gmail/Calendar/Slack 监听（#176468、#176485）等主动感知功能正在从终端扩展到桌面端，社区期待 Hermes 从“按需调用”转向“主动

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-26  
**数据来源**: github.com/openclaw/openclaw

---

## 1. 今日速览

OpenClaw 今日发布 **v2026.12.24-beta.1**，重点修复升级回滚时的聊天记录丢失问题，并优化部分发送后的完整答案交付。社区活跃度较高，7 个 Issue 更新、50 个 PR 活跃，核心关注点集中在 CLI 参数校验缺陷、Android 端长按菜单交互、Gateway 会话状态稳定性以及依赖检查 CI 绿化上。

---

## 2. 版本发布

### v2026.12.24-beta.1
- **升级回滚安全性**：升级失败时，回滚操作现在会保留用户聊天记录并恢复 `HEARTBEAT.md`（#230670，#214099，相关 #230341；致谢 @RomneyDa、@daniel-lxs、@BObereder、@obviyus）。
- **聊天体验优化**：部分发送后，聊天现在会交付完整答案，并包含相关文件。

### v2026.12.21（近期大版本）
- 规模：3,361 次提交 · 1,894 个 PR · 157 名贡献者  
- 完整发布说明：[Release notes](https://docs.openclaw.ai/releas...)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 核心问题 | 链接 |
|---|------|------------|---------|------|
| #217720 | Probing model auth 可能导致无关 Gateway 请求报错 "Agent database resources are closing" | P1, session-state, diamond lobster | `models.probe` 创建的临时 agent 目录会注册到 Gateway 全局数据库，导致其他请求受影响，严重威胁会话状态稳定性。 | https://github.com/openclaw/openclaw/issues/217720 |
| #216053 | Ship prebuilt OpenClaw ID Iroh bindings for beta and stable Gateway updates | P2, needs-maintainer-review, diamond lobster | 稳定版与 beta 版 Gateway 更新未提供 OpenClaw ID 所需的原生 Iroh 绑定，影响依赖原生模块的部署场景。 | https://github.com/openclaw/openclaw/issues/216053 |
| #233090 | skills library import 接受空 `--version`，绕过 `--clawhub` 要求并静默导入最新版 | P2, ux-friction, diamond lobster | 真值测试 `if (opts.version && !opts.clawhub)` 允许 `--version=` 空值绕过校验，可能导致非预期版本被静默安装。 | https://github.com/openclaw/openclaw/issues/233090 |
| #233089 | channels resolve 空 `--channel` 静默回退到自动通道选择 | P2, ux-friction, diamond lobster | `--agent` 和 `--account` 有空值校验，但 `--channel` 缺失校验，可能引发自动选择歧义。 | https://github.com/openclaw/openclaw/issues/233089 |
| #233013 | Android 长按长答案句子，菜单在屏幕远端弹出而非手指位置 | P2, ux-friction, diamond lobster, stable | Android 端长按复制/回复时，上下文菜单定位错误，单手操作时体验受阻。 | https://github.com/openclaw/openclaw/issues/233013 |
| #233088 | Split Talk 语音问题加入运行任务后提示 "OpenClaw finished with no text" | P2, ux-friction | 语音问题与正在运行的任务合并后，Split Talk 错误报告无文本输出，影响多模态交互可靠性。 | https://github.com/openclaw/openclaw/issues/233088 |
| #233085 | 计划依赖检查失败：ReadAudioStore 被误报为未导出 | P2, diamond lobster | CI `check-dependencies` 任务在 main 分支失败，因未使用检查未识别 `dynamic-tools.ts` 中的类型引用，阻塞主干构建。 | https://github.com/openclaw/openclaw/issues/233085 |
| #233054 | 会话搜索未索引保存的音频字幕 | P2, session-state | 语音消息转写保存在 `__openclaw.media[].audioCaption` 中，但会话搜索未索引该字段，导致无法通过字幕内容找到原始录音。 | https://github.com/openclaw/openclaw/issues/233054 |
| #232724 | docs(doctor)：新安装应指向 onboarding 而非检查 | P2, ux-friction | 文档引导新用户运行 `openclaw doctor` 验证安装，但未设置的安装仅打印一行并退出，缺乏 onboarding 引导。 | https://github.com/openclaw/openclaw/issues/232724 |
| #228393 | 向已选入的 MCP 服务器发送会话密钥 | P2, security, security-boundary | MCP 服务器无法得知当前 OpenClaw 会话，影响审计与钩子区分（chat run / cron run / hook run）。 | https://github.com/openclaw/openclaw/issues/228393 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态/标签 | 修复/功能内容 | 链接 |
|---|------|----------|-------------|------|
| #233092 | fix(cli): reject blank --version on skills library import | OPEN | 修复 #233090，为 `skills library import` 增加空 `--version` 校验，遵循 `skills install` 先例。 | https://github.com/openclaw/openclaw/pull/233092 |
| #233091 | fix(channels): reject blank --channel in channels resolve | OPEN | 修复 #233089，在 `channels resolve` 之前拒绝空 `--channel`，防止静默回退。 | https://github.com/openclaw/openclaw/pull/233091 |
| #233033 | fix: keep memory search answering while an added folder is indexed | OPEN, P2, memory-core | 新增文件夹到 `memory.search.extraPaths` 后，记忆搜索在索引重建期间停止回答，现改为继续响应，避免 37 分钟超时。 | https://github.com/openclaw/openclaw/pull/233033 |
| #233017 | fix(cli): report missing subcommands as JSON when --json is set | OPEN, P2, ux-friction | 父命令缺少子命令时，若设置 `--json` 则返回 JSON 而非纯文本，修复自动化解析中断。 | https://github.com/openclaw/openclaw/pull/233017 |
| #233084 | fix(android): open one menu when you hold a word in a code block | OPEN, P2, android | 修复 Android 代码块长按时出现两个重叠 "Copy" 菜单的问题，改为仅打开一个菜单。 | https://github.com/openclaw/openclaw/pull/233084 |
| #233043 | fix: report retired worktrees on custom storage during cleanup | OPEN, P2, gateway/agents | 自定义存储路径下，退役 worktree 的清理可能因查找旧位置而报错，现改进报告逻辑。 | https://github.com/openclaw/openclaw/pull/233043 |
| #233055 | fix: finish OpenClaw ID setup without a manual refresh | OPEN, P2, web-ui/gateway | OpenClaw ID 设置后状态对话框应自动更新，无需手动刷新，改善 iPhone/Tailscale 远程访问体验。 | https://github.com/openclaw/openclaw/pull/233055 |
| #233081 | fix: keep chat saves moving while old history is cleaned up | OPEN, P2, ux-friction | 大型 agent 数据库下，清理旧聊天历史会阻塞聊天保存，现通过独立 worker 解决页面卡死。 | https://github.com/openclaw/openclaw/pull/233081 |
| #233061 | fix: let Talk speak the answer when the final chat event arrives without text | OPEN, P2, web-ui | 当最终聊天事件无文本时，Talk 仍应朗读答案，修复语音交互中答案不发声的问题。 | https://github.com/openclaw/openclaw/pull/233061 |
| #233086 | fix: keep the scheduled dependency check green for the Codex audio store type | CLOSED, P3, codex | 修复 #233085，将 `ReadAudioStore` 类型标记为已使用，使计划依赖检查任务恢复绿色。 | https://github.com/openclaw/openclaw/pull/233086 |

---

## 5. 功能需求趋势

从本日 Issues 与 PR 中提炼，社区最关注的功能方向包括：

1. **CLI 参数校验与自动化友好性**  
   多个 PR（#233092、#233091、#233017）集中于空值校验和 `--json` 输出，表明社区希望 CLI 更严格、更适合脚本化与 CI/CD 集成。

2. **移动端（Android）交互体验**  
   长按菜单定位错误（#233013、#233084、#233087）连续多日出现，触控反馈与上下文菜单定位是移动端用户的核心痛点。

3. **会话状态与 Gateway 稳定性**  
   P1 级 Issue #217720 暴露了模型探测与 Gateway 数据库资源竞争问题，会话状态隔离与资源清理成为高优先级稳定性方向。

4. **多模态与语音交互（Talk / Split Talk）**  
   语音问题插入运行任务（#233088）、Talk 无文本事件不发声（#233061）、音频字幕未被索引（#233054），显示社区对语音与文本协同体验的要求在提升。

5. **原生绑定与部署基础设施**  
   OpenClaw ID Iroh 绑定缺失（#216053）反映出跨平台原生模块分发仍是部署与 Gateway 更新的瓶颈。

---

## 6. 开发者关注点

- **CI/主干构建绿化**：计划依赖检查任务因未使用导出检查误报失败（#233085），已有修复 PR（#233086）合并，但提示自动化依赖检查规则需更精准。
- **会话状态隔离**：模型探测的临时 agent 目录注册到 Gateway 全局数据库，可能导致无关请求失败（#2177

:::
