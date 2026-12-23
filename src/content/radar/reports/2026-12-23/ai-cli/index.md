---
title: "AI CLI 工具社区动态日报"
published: 2026-12-23
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-23

> 生成时间: 2026-12-23 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-23）

## 1. 生态全景

当前 AI CLI 工具生态正处于“功能扩张与稳定性修补”并行的阶段。主流工具普遍围绕多代理协作（Subagent）、跨平台沙箱安全、模型提供商兼容性及计费透明度展开迭代，但尚未形成统一的标准或生态壁垒。Claude Code 与 OpenCode 侧重桌面/IDE 深度集成，Codex 与 Gemini CLI 则在云原生沙箱与 Rust 原生客户端上快速试错，整体呈现“补丁式快速发布、重大功能合并较少”的特征。对于技术决策者而言，工具选型应更看重其在权限隔离、会话持久化及多模型适配上的成熟度，而非单一功能的领先性。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 数 | 今日 PR 数 | Release 情况 | 主要版本状态 |
|------|------|---------------|-----------|-------------|-------------|
| Claude Code | anthropics/claude-code | 10+（精选） | 12（全部 CLOSED） | v2.1.355、v2.1.356 | 稳定版补丁更新 |
| OpenAI Codex | openai/codex | 10+（精选） | 50 | 10 个 Rust alpha 版本（0.180.x → 0.181.x） | Alpha 快速迭代 |
| Gemini CLI | google-gemini/gemini-cli | 49 | 30 | 无 | 暂无新版本 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| OpenCode | anomalyco/opencode | 25 | 50 | v2.6.7 稳定版；cli-rs-v0.1.0-preview.8 | 稳定版 + Rust 原生客户端预览 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |
| Hermes | NousResearch/hermes-agent | 9 | 50 | Canary v1.0.8+canary.20261222T064612Z（macOS Apple Silicon） | Canary 预览版 |
| OpenClaw | openclaw/openclaw | 15 | 50 | v2026.12.21-beta.1；v2026.12.18 | Beta 版本 |

> 注：部分仓库仅披露精选热点 Issues 数，实际总量可能略高；PR 数以文中明确披露的“今日更新/合并”数量为准。

## 3. 共同关注的功能方向

多个工具社区在近 24 小时内呈现高度一致的需求集中区：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **多代理 / Subagent 稳定性** | Claude Code、Gemini CLI、OpenClaw | 子代理状态上报错误（如 MAX_TURNS 仍标记为成功）、子代理结果重复交付、主会话与子会话权限同步 |
| **沙箱安全与权限隔离** | Claude Code、OpenAI Codex、Gemini CLI | Auto 模式下误执行 `rm -rf`/`pkill` 导致数据丢失；Windows 沙箱 0x80070005；Linux `NoNewPrivs` 阻断 `sudo`；Shell 路径含空格/非 ASCII 字符解析缺陷 |
| **模型配额与计费透明度** | Claude Code、OpenAI Codex、OpenCode | $200 订阅额度异常快速消耗；Plus/Team 共享配额夜间无故扣除；免费额度用尽后提示不清晰 |
| **跨平台与 IDE/桌面集成** | Claude Code、OpenAI Codex、OpenCode、Hermes | VS Code 会话丢失；macOS/iOS 交互缺陷；Windows 终端粘贴/渲染问题；跨窗口标签页拖拽 |
| **插件 / MCP 生态兼容性** | OpenAI Codex、Hermes、OpenClaw | MCP 插件 `extensions` 字段被拒绝；审批机制回归导致重复提示；插件安装记录丢失或更新被跳过 |
| **会话持久化与数据恢复** | OpenCode、Gemini CLI、Hermes | 服务器重启后权限/等待状态丢失；损坏 JSON payload 导致会话删除中断；`/clear` 后上下文未传递 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 桌面端多账号管理、Auto 模式命令安全、IDE（VS Code）深度集成、语音交互 | 企业开发团队、重度 Claude 订阅用户 | Electron/桌面客户端 + 插件系统（Hookify），侧重本地终端代理与权限审计 |
| **OpenAI Codex** | 跨平台沙箱（Windows/Linux/macOS）、MCP 插件生态、Rust 原生 CLI 重写、多模态（音频转录） | OpenAI 生态用户、跨平台开发者、插件开发者 | Rust 重写 CLI + gRPC 代码模式，强调云端沙箱与本地客户端解耦 |
| **Gemini CLI** | Subagent 机制、AST 感知代码读取、安全沙箱、工具数量限制适配（128 tools 上限） | Google 生态开发者、代码理解与重构场景 | TypeScript/Node 原生 CLI，侧重模型原生能力与 AST 增强的代码探索 |
| **OpenCode** | Web/Desktop 终端交互、跨平台会话持久化、本地模型运行时集成（llmman）、提供商目录兼容性 | 混合云/本地模型用户、跨设备开发者 | TypeScript 后端 + Rust 原生终端客户端（opencode-native），强调多提供商适配 |
| **Hermes** | 桌面端 TTS/媒体体验、插件目录扩展（account-quotas）、安装器镜像回退、会话持久化损坏修复 | macOS/iOS 桌面用户、插件生态构建者 | Electron 桌面应用 + Python/TypeScript 插件系统，侧重多模态交互与插件治理 |
| **OpenClaw** | 多代理协作（deep_research 子代理）、模型供应商流式体验、插件生命周期管理、自动化定时任务可靠性 | 多代理工作流用户、自动化运维场景 | 基于 OpenClaw ID 远程访问 + Gateway 架构，侧重会话访客授权与知识库记忆导入 |
| **DeepSeek Reasonix / Harness** | 无活动 | — | — |

## 5. 社区热度与成熟度

- **高活跃、快速迭代**：OpenAI Codex（50 PR、10 个 alpha 版本）、OpenCode（50 PR、稳定版 + Rust 预览）、Hermes（50 PR、Canary 版本）、OpenClaw（50 PR、Beta 版本）。这些工具处于功能补完与架构重构期，适合早期采用者，但稳定性尚需观察。
- **中等活跃、稳定维护**：Claude Code（12 个 CLOSED PR、双补丁版本）、Gemini CLI（30 PR、49 Issue、无新版本）。社区问题集中在核心缺陷修复（数据丢失、状态上报），适合生产环境谨慎采用。
- **低活跃/停滞**：DeepSeek Reasonix、Deepseek Harness 过去 24 小时无任何活动，社区关注度低，不建议作为首选工具。

## 6. 值得关注的趋势信号

1. **沙箱安全成为准入门槛**  
   Claude Code 的 `rm -rf` 误删、Codex 的 Windows 沙箱 0x80070005、Gemini CLI 的路径解析缺陷，均指向同一核心问题：AI 代理执行 shell 命令时的权限隔离不足。未来具备“细粒度工具允许列表（allowed-tools）+ 破坏性操作拦截”能力的工具将获得企业级采纳优势。

2. **多代理协作从概念进入工程化痛点期**  
   Claude Code、Gemini CLI、OpenClaw 均出现子代理状态上报错误、结果重复交付、主子会话同步失效等问题。说明多代理架构已超出 PoE 阶段，状态机一致性与可观测性成为下一代 CLI 工具的关键差异化点。

3. **本地模型与云端模型的混合编排需求上升**  
   OpenCode 的 llmman 提供商集成、OpenClaw 的 Ollama Cloud 超时问题、Codex 的模型选择器缺失新模型，均反映开发者希望在同一 CLI 中无缝切换本地模型（降低成本、保护隐私）与云端模型（强能力）。提供商中立、模型目录动态同步的工具将更具竞争力。

4. **计费透明度是付费转化的瓶颈**  
   Claude Code 和 Codex 均出现订阅额度异常消耗的高热度 Issue，用户对“ token 如何计算、何时扣费”缺乏可见性。建议开发者在选型时优先考虑提供细粒度用量分解、预算告警和导出功能的工具。

5. **Rust 原生终端客户端成为新范式**  
   Codex（Rust 重写 alpha）与 OpenCode（opencode-native preview.8）均在推动 Rust 编写的原生终端客户端，旨在解决 Electron/Node 客户端在启动速度、内存占用和跨平台一致性上的短板。对性能敏感的终端交互场景，Rust 原生客户端可能在未来 12 个月内取代 Web 技术栈成为主流。

**决策建议**：若追求稳定性与 IDE 集成，优先考察 Claude Code；若需要跨平台沙箱与 MCP 插件生态，关注 OpenAI Codex 的稳定版发布节奏；若侧重本地模型编排与多提供商适配，OpenCode 的 Rust 原生客户端值得试点；DeepSeek 系列工具目前社区活跃度不足，建议观望。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-23）

## 1. 热门 Skills 排行

基于 PR 活跃度、更新频率及社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #525 Add pyxel skill for retro game development | 为复古游戏开发添加 Pyxel Skill，涵盖 2D 游戏、Pyxel Cube、像素艺术、动画精灵、Tilemap、声音和输入时序 | 游戏开发类 Skill 需求；跨平台兼容性与依赖管理 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 2 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 将 Notion 产品/技术规格转化为 Claude Code 可执行的任务计划；定量简历审计 | 企业知识库与文档转代码的自动化；简历/人力资源类自动化工具 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 3 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 适配 MCP 2.0+ 的 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迁移；技术栈兼容性修复是社区高频关注点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 4 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 Skill Creator 触发评估误报/漏报，解决 Windows 子进程管道和运行时失败问题 | Skill 开发工具链稳定性；跨平台（Windows）支持 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 5 | #2215 fix(slack-gif-creator): convert ndarray frames to RGB in add_frame | 修复 Slack GIF 创建器中 numpy 数组帧未转 RGB 导致的崩溃 | 多媒体/协作类 Skill 的鲁棒性修复 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2215) |
| 6 | #2214 fix(web-artifacts-builder): hold react-resizable-panels to major 3 | 锁定 Web Artifacts Builder 依赖的 `react-resizable-panels` 为 v3，避免 v4 导出变更造成的兼容性断裂 | 前端 Artifact 构建的依赖锁定与版本管理 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2214) |
| 7 | #2212 fix(pdf): keep fillable fields whose widgets are /Kids children | 修复 PDF 填充字段提取中 `/Kids` 子节点字段被跳过的问题 | PDF 表单处理的边缘案例修复；文档类 Skill 完善 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2212) |
| 8 | #1703 Add md2video-audio skill | 基于 Markdown 通过 Marp 生成带真人语音的 MP4 视频 | 文档转多媒体内容；零成本视频生成工作流 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1703) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。社区讨论集中在 MCP 协议适配、Skill 开发工具链稳定性、以及文档/多媒体类新 Skill 的落地。

---

## 2. 社区需求趋势

从 Issues 中提炼出社区最期待的新 Skill 方向：

1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：希望在 Claude.ai 内直接实现 org-wide 技能共享，避免手动下载/上传 `.skill` 文件。
   - Notion 规格转实现计划（PR #1245）：产品规格到可执行任务的自动化拆解。

2. **代码审查与安全治理**
   - 智能合约审计（PR #1771）：Solidity/Rust 静态分析并将审计证明锚定到区块链。
   - Agent 治理模式（Issue #412）：策略执行、威胁检测、信任评分与审计追踪。

3. **测试生成与评估工具链**
   - Skill 触发评估修复（Issue #556、#1352）：`run_eval.py` 触发率为 0、并行 worker 下 UUID 交叉匹配导致假阴性，社区急需可靠的 Skill 评估基础设施。
   - Skill Creator 最佳实践（Issue #202）：现有 Skill Creator 偏向文档而非可执行技能，亟需更新。

4. **文档处理与多媒体生成**
   - Markdown 转视频/音频（PR #1703）：零成本将文档编译为带语音的 MP4。
   - PDF/DOCX/PPTX 修复系列（PR #2212、#1792、#1975）：办公文档类 Skill 的鲁棒性与边缘案例处理是持续需求。

5. **账号与数据管理**
   - 账号邮箱变更（Issue #1143）：防止工作区数据丢失，与竞品（OpenAI/Codex）功能对齐。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新最近，且修复了明确的功能缺陷或引入了差异化能力，可能近期落地：

- **#2215 fix(slack-gif-creator)**：最近更新于 2026-12-22，修复多媒体帧处理崩溃，属于高频使用的协作类 Skill 稳定性补丁。
- **#2214 fix(web-artifacts-builder)**：最近更新于 2026-12-22，解决前端依赖断裂问题，对 Artifact 构建流程影响直接。
- **#2212 fix(pdf)**：最近更新于 2026-12-22，修复 PDF 填充字段提取漏洞，文档类 Skill 完善度高。
- **#525 Add pyxel skill**：创建较早但持续更新至 2026-12-13，社区对游戏开发类 Skill 持续关注，功能完整度高。
- **#1245 Add notion-spec-to-implementation...**：更新至 2026-10-15，涵盖两个实用 Skill，企业文档自动化需求明确。
- **#1742 fix(mcp-builder)**：MCP 2.0 适配是当前技术栈迁移的刚需，社区对协议兼容性修复反应强烈。

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建稳定、可评估、可跨组织共享的官方 Skill 基础设施，同时补全文档办公、多媒体生成、代码安全审计等垂直场景的实用技能。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-23  
**数据来源**: github.com/anthropics/claude-code

---

## 1. 今日速览

Claude Code 近24小时连续发布 v2.1.355 和 v2.1.356 两个补丁版本，主打 Bug 修复与可靠性提升，未引入新功能。社区侧重于权限安全与数据丢失问题的讨论，Auto 模式下的命令执行安全、多账号管理以及订阅额度计费成为今日最高频的话题。

---

## 2. 版本发布

| 版本 | 发布时间 | 更新内容 |
|------|----------|----------|
| v2.1.356 | 过去24小时 | Bug fixes and reliability improvements |
| v2.1.355 | 过去24小时 | Bug fixes and reliability improvements |

两个版本均未发布详细变更日志，建议用户升级至最新版本以获取稳定性修复。

---

## 3. 社区热点 Issues（精选 10 条）

### 1. [FEATURE] 多 Claude 账号管理与快速切换
- **Issue**: [#18435](https://github.com/anthropics/claude-code/issues/18435) | 标签: `enhancement`, `area:auth`, `area:desktop`
- **热度**: 285 条评论 / 1,253 👍（全天最高）
- **重要性**: 社区长期未解决的高优先级需求，涉及桌面端多账号切换与 Profile 管理，对团队协作和个人多工作区场景影响大。

### 2. [BUG] Auto 模式误执行 `rm -rf` 导致整个兄弟仓库被删除
- **Issue**: [#118331](https://github.com/claude-code/issues/118331) | 标签: `bug`, `area:bash`, `area:permissions`, `data-loss`
- **热度**: 9 条评论
- **重要性**: 涉及数据丢失（data-loss），Auto 模式下未对带空格的路径进行正确引号处理，导致误删关键代码仓库，权限安全问题严重。

### 3. [BUG] Linux 下子代理执行 `pkill` 误杀 `systemd --user`，导致整个桌面会话终止
- **Issue**: [#117576](https://github.com/claude-code/issues/117576) | 标签: `bug`, `has repro`, `platform:linux`, `platform:vscode`, `area:bash`, `area:permissions`
- **热度**: 4 条评论 / 1 👍
- **重要性**: pkill 守护机制失效，Auto 模式下的子代理可误杀系统级进程，属于高危安全漏洞。

### 4. [BUG] $200 Claude 订阅额度异常快速消耗
- **Issue**: [#116550](https://github.com/claude-code/issues/116550) | 标签: `bug`, `platform:windows`, `platform:macos`, `area:cost`
- **热度**: 38 条评论 / 13 👍
- **重要性**: 付费用户核心关切，涉及计费透明度与额度计算机制，社区反应强烈。

### 5. [BUG] VS Code 插件历史记录会话丢失
- **Issue**: [#9258](https://github.com/claude-code/issues/9258) | 标签: `bug`, `has repro`, `platform:linux`, `area:ide`, `platform:vscode`
- **热度**: 49 条评论 / 51 👍
- **重要性**: 长期未修复的 IDE 集成痛点，直接影响开发者在 VS Code 中使用 Claude Code 的连续性体验。

### 6. [BUG] 清理操作误删已训练模型文件（git worktree 移除未检查 gitignored 输出）
- **Issue**: [#117682](https://github.com/claude-code/issues/117682) | 标签: `bug`, `area:model`, `git`, `data-loss`
- **热度**: 3 条评论
- **重要性**: 涉及机器学习工作流中的数据丢失，Auto 模式下的清理逻辑缺乏对非代码资产的保护。

### 7. [FEATURE] 为 `/voice call` 增加默认语音持久化设置
- **Issue**: [#118428](https://github.com/claude-code/issues/118428) | 标签: `enhancement`, `platform:macos`, `area:tui`
- **热度**: 4 条评论 / 18 👍
- **重要性**: 语音交互功能的可用性改进需求，用户希望在 `settings.json` 中配置默认语音（如 Airy），避免每次通话重复切换。

### 8. [BUG] Holiday 2026 促销期间 Ultra 订阅周限额未按预期减半
- **Issue**: [#119769](https://github.com/claude-code/issues/119769) | 标签: `BUG`
- **热度**: 新建（2026-12-23）
- **重要性**: 节日促销相关计费问题，时效性强，可能影响大量 Ultra 订阅用户的预期。

### 9. [BUG] claude.ai Gmail 连接器：回复草稿中线程历史未折叠，HTML 引用类被剥离
- **Issue**: [#119768](https://github.com/claude-code/issues/119768) | 标签: `BUG`
- **热度**: 新建（2026-12-23）
- **重要性**: 新集成功能的稳定性问题，涉及 Gmail 插件的邮件草稿渲染与 HTML 处理。

### 10. [BUG] `claude -p` 在 Auto 模式下后台代理报告后返回空结果（num_turns 0）
- **Issue**: [#119756](https://github.com/claude-code/issues/119756) | 标签: `bug`, `has repro`, `area:core`, `area:agents`, `platform:wsl`
- **热度**: 新建（2026-12-22）
- **重要性**: 核心 CLI 功能缺陷，影响 WSL 环境下的自动化工作流可靠性。

---

## 4. 重要 PR 进展（精选 10 条）

今日更新的 12 个 PR 全部为 **CLOSED** 状态，主要集中在文档对齐、Hookify 插件系统修复及提交命令权限补全，未见合并到主分支的新功能 PR。

| PR | 标题 | 作者 | 状态 | 核心内容 |
|----|------|------|------|----------|
| [#79150](https://github.com/anthropics/claude-code/pull/79150) | docs: align code-review README with the current validation-based command | @Codeturion | CLOSED | 修正 code-review README 中已不存在的 git blame 代理、置信度评分等过时描述 |
| [#79149](https://github.com/anthropics/claude-code/pull/79149) | docs: align commit-push-pr README claims with what the command actually does | @Codeturion | CLOSED | 修正 `/commit-push-pr` README 中关于分支历史分析和测试计划的虚假声明 |
| [#79148](https://github.com/anthropics/claude-code/pull/79148) | fix: add mandatory hookify. prefix to example rule filenames | @Codeturion | CLOSED | 补全示例规则文件名的 `hookify.` 前缀，使其能被 Hookify 加载器正确发现 |
| [#79140](https://github.com/anthropics/claude-code/pull/79140) | fix: use disable-model-invocation to hide ralph-wiggum commands from model invocation | @Codeturion | CLOSED | 使用正确键隐藏 ralph-wiggum 命令，防止模型自调用导致无限循环 |
| [#79139](https://github.com/anthropics/claude-code/pull/79139) | docs: point pr-review-toolkit Contributing section at the in-repo agents directory | @Codeturion | CLOSED | 将贡献指南中的代理目录指向公开可访问的 `plugins/pr-review-toolkit` 路径 |
| [#79131](https://github.com/anthropics/claude-code/pull/79131) | fix: do not abort validate-settings.sh when no lowercase frontmatter keys match | @Codeturion | CLOSED | 修复 `set -euo pipefail` 下 grep 无匹配时脚本静默退出的问题 |
| [#54429](https://github.com/anthropics/claude-code/pull/54429) | fix(hookify): drop hookify.* import prefix so hooks resolve in versioned cache | @Codeturion | CLOSED | 移除 Hookify 脚本中的错误 import 前缀，修复版本缓存下的模块解析 |
| [#54424](https://github.com/anthropics/claude-code/pull/54424] | fix(plugin-dev): document repository as string-only in manifest docs | @Codeturion | CLOSED | 修正清单文档，`repository` 字段仅接受字符串，运行时不支持对象格式 |
| [#54103](https://github.com/anthropics/claude-code/pull/54103) | fix(commit-commands): cover all bash invocations in commit-push-pr allowed-tools | @Codeturion | CLOSED | 补全 `allowed-tools` 中缺失的 git 调用，避免严格权限模式下中断 |
| [#54094](https://github.com/anthropics/claude-code/pull/54094] | fix: quote $CLAUDE_PLUGIN_ROOT in plugin hook commands | @Codeturion | CLOSED | 为五个内置插件的 hook 命令添加引号，修复路径含空格时的 word-splitting 失败 |

**观察**: 今日 PR 活动以维护性修复（docs/fix）为主，未出现重大功能合并，社区贡献者 @Codeturion 活跃度最高。

---

## 5. 功能需求趋势

从近 24 小时 Issues 中可提炼出以下社区关注方向：

1. **多账号与身份管理**：#18435 的持续高热度表明，桌面端多 Profile 切换是用户迫切需要的企业级/个人多工作区功能。
2. **语音交互体验**：#118428（默认语音持久化）、#119766（静默模式后发送口述内容）、#119765（Bedrock 语音支持）显示语音功能正从尝鲜阶段转向日常可用阶段。
3. **IDE 与跨平台集成**：#9258（VS Code 会话丢失）、#108689（Android 项目分组）、#119665（iOS 远程控制会话恢复）反映用户希望在移动端和 IDE 中获得与桌面

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-23  
**数据来源**: github.com/openai/codex  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

Codex 社区近24小时集中爆发了大量与**Windows/Linux 沙箱权限**、**MCP 插件兼容性**及**模型配额计费**相关的问题，其中 Windows 11 沙箱配置失败（0x80070005）成为讨论最热的 Issue。与此同时，Rust 版 Codex CLI 连续发布多个 alpha 版本（0.180.x → 0.181.x），显示 CLI 端正处于快速迭代期；MCP 相关的回归问题与审批机制调整也引发开发者高度关注。

---

## 2. 版本发布

过去24小时内，Codex 官方仓库发布了 **10 个 Rust 版本的 alpha 预览**，版本号集中在 `0.180.0-alpha.*` 与 `0.181.0-alpha.*` 区间：

| 版本 | 发布时间 | 备注 |
|------|---------|------|
| rust-v0.181.0-alpha.2 | 2026-12-22 | 最新预览版 |
| rust-v0.181.0-alpha.1 | 2026-12-22 | - |
| rust-v0.180.0-alpha.5.1 | 2026-12-22 | - |
| rust-v0.180.0-alpha.29 ~ 23 | 2026-12-22 | 连续迭代 |

**分析**：版本发布节奏极为密集，均为 alpha 预览，未附详细变更日志。推测 Codex CLI 的 Rust 重写或核心模块正在进行快速补丁式迭代，建议关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区讨论热度（评论数、赞数、问题严重性）筛选，均为过去24小时内有更新的 Issue：

| # | 标题 | 核心内容 | 社区反应/重要性 | 链接 |
|---|------|---------|----------------|------|
| #69369 | [Windows 11] Codex sandbox provisioning fails with 0x80070005 | Windows 11 上注册 `windows.uiAccess` 失败，导致所有沙箱命令无法执行 | **最高优先级**。30条评论，直接导致 Windows 用户无法使用沙箱功能，影响面广。 | https://github.com/openai/codex/issues/69369 |
| #68583 | Shared ChatGPT/Codex weekly allowance decreases overnight with no active usage | Plus 订阅用户的共享配额在夜间无故耗尽，甚至未使用时也在扣除 | 24条评论，涉及计费信任危机，多用户确认复现。 | https://github.com/openai/codex/issues/68583 |
| #38517 | Codex Desktop can resolve a tracked branch as refs/heads/HEAD when creating a permanent worktree | macOS 上创建永久 worktree 时出现 `fatal: invalid reference: refs/heads/HEAD` | 19条评论，已关闭，但涉及 Git 工作流核心功能，对开发者工作流影响直接。 | https://github.com/openai/codex/issues/38517 |
| #68686 | Audio transcription aborts the entire turn with “audio transcript provider returned an incomplete batch” | 音频转录失败会中断整个对话轮次，跨多种媒体格式 | 15条评论，Pro 用户反馈，多模态交互稳定性问题。 | https://github.com/openai/codex/issues/68686 |
| #44680 | Linux desktop app.relaunch() sets NoNewPrivs on relaunch helper; inherited flag blocks sudo | Linux 重启助手继承 `NoNewPrivs` 标志，导致全权限会话中 `sudo` 失效 | 13条评论，Linux 高级用户受影响，涉及沙箱与权限提升的冲突。 | https://github.com/openai/codex/issues/44680 |
| #65773 | Codex Cloud environment provisioning fails with `permission_denied` on SHA-256 repositories | 使用 SHA-256 Git 对象格式的仓库（GitHub/GitLab）云环境配置失败 | 12条评论，涉及 Codex Cloud 与现代 Git 格式的兼容性。 | https://github.com/openai/codex/issues/65773 |
| #53658 | Plugin `mcp.json` with `extensions.com.openai.auth` is rejected ("unknown field `extensions`") | MCP 插件因 `extensions` 字段未被识别而被丢弃 | 12条评论，MCP 生态兼容性瓶颈，直接影响插件开发者。 | https://github.com/openai/codex/issues/53658 |
| #60187 | [macOS] Slow foreground chat navigation with measured renderer stalls | macOS 桌面应用前端聊天导航缓慢，渲染进程出现卡顿 | 11条评论，桌面端性能问题，用户体验差。 | https://github.com/openai/codex/issues/60187 |
| #70070 | [Dots][MCP][GitHub] Sudden regression on Dec 22: repeated approval prompts for routine and read-only actions | 12月22日出现回归，常规和只读操作也需要重复手动审批 | 6条评论，刚刚发生的回归问题，影响自动化监控与开发流程。 | https://github.com/openai/codex/issues/70070 |
| #42750 | Bring back the ChatGPT Classic Companion Window in the Codex app | 请求在 Windows 版 Codex 应用中恢复轻量级伴随窗口 | 6条评论但 **14个赞**，社区对经典功能回归的需求强烈。 | https://github.com/openai/codex/issues/42750 |

---

## 4. 重要 PR 进展（精选 10 条）

过去24小时内合并/更新的 PR 共50条，以下选取与稳定性、安全性、MCP 和跨平台兼容性最相关的10条：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #70189 | Fix elevated Windows sandbox runner startup over SSH | 修复通过 SSH 启动提权 Windows 沙箱运行器失败的问题，授予当前登录 SID 对窗口站和桌面的访问权限 | https://github.com/openai/codex/pull/70189 |
| #70179 | Allow tool call IDs up to 16 KiB in code mode over gRPC | 将 gRPC 代码模式下的工具调用 ID 限制从 256 字节提升至 16 KiB，避免长 ID 截断导致调用不可区分 | https://github.com/openai/codex/pull/70179 |
| #70175 | Time out stalled directory walks and file reads during skill discovery | 为技能发现中的目录遍历和文件读取增加 60 秒超时，防止单个卡死操作阻塞所有技能加载 | https://github.com/openai/codex/pull/70175 |
| #70174 | Use the process window station for Windows sandbox desktops | Windows 沙箱桌面改用进程窗口站，而非硬编码 `WinSta0`，修复 SSH 会话下子进程无法附加的问题 | https://github.com/openai/codex/pull/70174 |
| #70172 | Read MCP resource links using the app account that returned them | 为 `codex_apps` 资源链接标注来源账户，避免多账户返回相同 URI 时读取时使用错误的凭据 | https://github.com/openai/codex/pull/70172 |
| #70171 | Refresh the local model catalog when app-server clients reconnect | 客户端重连时使本地模型目录缓存失效，防止长期运行的守护进程提供过期的 `model/list` | https://github.com/openai/codex/pull/70171 |
| #70168 | Defer TUI app-server config preparation until needed | 推迟 TUI 的 app-server 配置准备，仅在云连接或嵌入式场景下执行 SQLite 设置，提升启动速度 | https://github.com/openai/codex/pull/70168 |
| #70165 | Use local TUI settings for MCP search and HTTP clients | 基于 `LocalSettings` 和网络策略构建 MCP 搜索与 HTTP 客户端，明确启用敏感头保护 | https://github.com/openai/codex/pull/70165 |
| #70158 | Allow opting out of MCP argument truncation in paginated history | 新增 `features.truncate_mcp_arguments` 开关，允许在分页历史中保留完整 MCP 参数而非截断为 null | https://github.com/openai/codex/pull/70158 |
| #70142 | Include hook context as untrusted tool output in Guardian transcripts | Guardian 记录中将钩子上下文标记为不可信工具输出，区分钩子输出与手动批准 | https://github.com/openai/codex/pull/70142 |

---

## 5. 功能需求趋势

从 Issues 中提炼出的社区关注方向：

1. **跨平台沙箱与权限修复**  
   Windows（0x80070005、`uiAccess`）和 Linux（`NoNewPrivs` 阻断 `sudo`）的沙箱权限问题成为头号痛点，开发者期望更稳定的跨平台沙箱能力。

2. **MCP 插件生态成熟度**  
   多个 Issue 指向 MCP 插件配置被拒绝（`extensions` 字段）、审批机制回归（重复提示）、参数截断等问题，说明 MCP 集成仍处于快速调整期，社区需要更清晰的插件开发规范与向后兼容性保障。

3. **模型配额与计费透明度**  
   多个关于“配额夜间无故扣除”、“5小时允许额度异常消耗”的 Issue 反映用户对计费机制缺乏透明度，希望看到更细粒度的用量分解与说明。

4. **桌面端性能与交互体验**  
   macOS 渲染卡顿、聊天导航延迟、TUI 阅读位置丢失等问题显示桌面客户端性能仍有优化空间。

5. **模型选择器与新模型支持**  
   用户反馈 GPT-6.2/6.3 Astra 等新模型在 Windows CLI 模型选择器中缺失，期望更及时的模型列表同步。

---

## 6. 开发者关注点（痛点与高频需求）

- **Windows 沙箱不可用**：`0x80070005` 导致 Windows 11 用户核心功能缺失，需尽快提供修复或替代方案。
- **配额异常消耗**：Plus/Team 用户反映夜间或非活跃时段配

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报

**日期**: 2026-12-23  
**数据来源**: [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)

---

## 1. 今日速览

过去 24 小时内，Gemini CLI 仓库未发布新版本，但社区活跃度保持高位，共更新 49 条 Issue 和 30 条 PR。核心关注点集中在 **Subagent 机制稳定性**、**AST 感知代码读取**、**安全沙箱修复** 以及 **工具数量限制导致的 API 400 错误** 等方面。多个 P1/P2 级别的 Bug 和修复 PR 表明团队正在加强代理系统的可靠性与安全性。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/类型 | 评论 | 关注理由 |
|---|------|------------|------|---------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 / Bug | 14 | **最高优先级 Bug**。子代理在达到最大轮次后仍报告 `status: "success"` 和 `Termination Reason: "GOAL"`，掩盖了实际中断，可能导致用户误以为任务已完成。社区讨论集中在状态上报逻辑的修复上。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 / Enhancement | 9 | 探索利用模型原生 Bash 能力，通过零依赖 OS 沙箱和执行后意图路由来提升代码探索与编辑效率，属于架构方向的重大增强提案。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / Feature | 8 | 浏览器代理在遇到锁定配置文件时采用 "fail-fast" 策略，社区期望增加自动会话接管和锁恢复机制，提升持久化会话的可用性。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 评估 AST 感知的文件读取、搜索和代码映射价值，旨在通过更精确的方法边界读取减少轮次和 Token 浪费，是代码理解能力提升的关键方向。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 用户反馈模型在相关任务中不会主动调用自定义技能和子代理，仅在显式指令下才使用，影响 Subagent 生态的实际采用率。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 5 | 浏览器子代理在 Wayland 环境下失败，P1 级别 Bug，影响 Linux 桌面用户的浏览器自动化体验。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 当可用工具超过 128 个时触发 Gemini API 400 错误，直接限制大型工具集的使用，需在 CLI 层做工具作用域限制。 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | get-shit-done output hook causes crash | P1 / Bug | 3 | 输出钩子在打印用户摘要时导致 CLI 崩溃，P1 级别稳定性问题，影响核心工作流。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型在多个目录生成临时脚本，增加工作区清理负担，社区期望限制写入位置。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / Customer Issue | 4 | 模型可能使用 `git reset --force` 等破坏性命令，社区呼吁增加安全提示和行为阻止机制。 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 |
|---|------|------|---------|
| [#30994](https://github.com/google-gemini/gemini-cli/pull/30994) | fix(core): preserve interruption terminate_reason after subagent recovery | OPEN | 修复子代理恢复后中断原因被错误覆盖为 `GOAL` 的问题，保留真实的 `MAX_TURNS`/`TIMEOUT`/`ERROR` 状态，直接对应 Issue #22323。 |
| [#30934](https://github.com/google-gemini/gemini-cli/pull/30934) | fix(core): cap function declarations at 128 to prevent Gemini API 400 errors | OPEN | 强制限制函数声明数量不超过 128 个，解决工具过多时触发 API 400 Bad Request 的问题，对应 Issue #24246。 |
| [#30996](https://github.com/google-gemini/gemini-cli/pull/30996) | fix(core): check exitCode !== null in shell heuristic sandbox denial | OPEN | 修复 Shell 工具启发式沙箱拒绝检查中的 `exitCode` 判断逻辑，防止后台进程状态误判。 |
| [#30691](https://github.com/google-gemini/gemini-cli/pull/30691) | fix(core): preserve agent mcp_servers under overrides and apply tools override | CLOSED | 修复 `AgentRegistry.applyOverrides()` 重建代理定义时丢失自定义代理内联 `mcp_servers` 的问题，确保 MCP 服务器配置不被覆盖。 |
| [#30985](https://github.com/google-gemini/gemini-cli/pull/30985) | fix(core): honor intermediate gitignore negations under dir globs | OPEN | 修复 `.gitignore` 中间否定规则在目录通配符下被忽略的问题，提升文件遍历准确性。 |
| [#30990](https://github.com/google-gemini/gemini-cli/pull/30990) | fix(sandbox): parse denied paths containing spaces or non-ASCII characters | OPEN | 修复沙箱拒绝路径解析中对空格和非 ASCII 字符的支持，避免路径被截断导致访问范围扩大。 |
| [#31008](https://github.com/google-gemini/gemini-cli/pull/31008) | fix(sandbox): read denied paths with spaces and non-ASCII letters in full | OPEN | 与上述 PR 互补，确保完整读取包含空格和非 ASCII 字符的被拒绝路径。 |
| [#30980](https://github.com/google-gemini/gemini-cli/pull/30980) | fix(core): restore checkpoint index and worktree so clean cannot delete resurrected files | OPEN | 修复快照恢复后 `git clean` 可能误删 resurrected 文件的问题，提升工作区恢复安全性。 |
| [#31002](https://github.com/google-gemini/gemini-cli/pull/31002) | fix(cli): keep SessionStart additionalContext after /clear | CLOSED | 修复 `/clear` 后 `SessionStart` 钩子返回的 `additionalContext` 未传递至下一次模型请求的问题，保持上下文连续性。 |
| [#31007](https://github.com/google-gemini/gemini-cli/pull/31007) | fix(cli): improve WSL2 clipboard image paste reliability | OPEN | 改善 Linux/WSL2 下剪贴板图片粘贴可靠性，增加会话类型回退检测和 MIME 类型动态识别。 |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 讨论中，可提炼出以下社区关注方向：

1. **Subagent 稳定性与可观测性**  
   多个 Issue 围绕子代理状态上报错误（#22323）、主动调用不足（#21968）、轨迹可见性（#22598）、并行协作（#18287）以及评估策略（#22601）展开，表明 Subagent 是当前产品核心迭代领域。

2. **AST 感知的代码理解能力**  
   #22745、#22746、#22747 等 Issue 集中探讨基于 AST 的文件读取、搜索和代码映射，社区希望通过更精确的代码结构感知来降低 Token 消耗并提升导航效率。

3. **安全沙箱与破坏性操作防护**  
   #22672（阻止破坏性 Git 操作）、#30990/#31008（沙箱路径解析）、#30996（Shell 启发式检查）显示社区对代理执行安全性的要求正在提升。

4. **工具数量与 API 限制适配**  
   #24246 和对应的 PR #30934 反映出当工具集规模扩大后，Gemini API 的 128 函数声明上限成为瓶颈，需要 CLI 层做更智能的工具作用域管理。

5. **跨平台与本地化体验**  
   Wayland 浏览器失败（#21983）、WSL2 剪贴板（#31007）、Cloud Shell API 错误（#18062）等问题表明跨平台兼容性仍是社区痛点。

---

## 6. 开发者关注点

**高频痛点：**

- **状态上报不准确**：子代理在达到最大轮次或超时后仍标记为 `GOAL` 成功，导致中断被掩盖，用户难以感知任务实际失败。
- **模型主动性不足**：自定义技能（Skills）和子代理不会在相关场景下被自动调用，需要显式指令才能触发。
- **破坏性命令风险**：模型可能执行 `git reset --force` 等高危操作，缺乏有效的安全拦截和提示机制。
- **临时文件污染**：模型在工作区随机位置生成临时脚本，增加清理成本。
- **大型工具集兼容性**：工具数量超过 128 个时触发 API

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-23)

## 今日速览

OpenCode 昨日发布 v2.6.7 稳定版，重点增强了 Responses API 模型的 Persistent 持久模式，并新增会话导出为 Markdown 的功能；与此同时，Rust 编写的原生终端客户端 `opencode-native` 发布首个预览版（preview.8），目前支持 Linux x64。社区活跃度较高，24 小时内更新了 25 个 Issue 和 50 个 PR，核心关注点集中在 Web/Desktop 端终端交互缺陷、跨平台会话状态持久化，以及提供商兼容性问题上。

## 版本发布

### v2.6.7
- **Persistent 模式扩展**：`Persistent` 变体现已可用于支持该特性的 Responses API 模型，可让代理持续工作直至任务产出经过验证的结果。([#74258](https://github.com/anomalyco/opencode/pull/74258))
- **会话导出**：新增将会话导出为 Markdown 的功能，便于存档和分享对话内容。

### cli-rs-v0.1.0-preview.8 (`opencode-native`)
- 全新用 Rust 编写的终端客户端，外观和操作与 `opencode` TUI 一致，并复用同一后端服务器（下载包中已包含）。
- 当前为预览版，已在 Linux x64 上验证；macOS、Windows 及 Linux arm64 构建方式相同，但尚未广泛测试。

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 关注理由 | 链接 |
|---|------|------|----------|------|
| #52958 | [Billing] OpenCode Go 订阅：意大利（EU）所有支付方式均被拒绝 | CLOSED | 43 条评论、9 个赞，反映跨区订阅支付网关存在系统性问题，已引起广泛社区关注。 | [查看](https://github.com/anomalyco/opencode/issues/52958) |
| #58934 | [severity:high] SchemaError 致 OpenAI Responses 请求编译失败，致命终止会话 | OPEN | 高严重性缺陷，18 条评论，直接导致会话中断，影响 OpenAI 兼容端点用户。 | [查看](https://github.com/anomalyco/opencode/issues/58934) |
| #36347 | [bug, core, 2.0] V2：服务器重启后丢失权限与问题等待状态 | OPEN | 核心架构问题，16 条评论，涉及会话跨重启的持久化能力，对长时间运行的代理任务至关重要。 | [查看](https://github.com/anomalyco/opencode/issues/36347) |
| #74468 | [desktop] macOS 拖拽侧边栏标签页至另一窗口时闪烁并误开全屏 Space | CLOSED | macOS 桌面端交互缺陷，已有对应修复 PR #74471，影响多窗口工作流。 | [查看](https://github.com/anomalyco/opencode/issues/74468) |
| #74785 | [web] iOS 长按消息会打开菜单，导致无法通过触摸选择文本 | OPEN | 移动端 Web 可用性问题，4 条评论，阻碍在 iPhone/iPad 上复制或引用回复内容。 | [查看](https://github.com/anomalyco/opencode/issues/74785) |
| #75307 | [FEATURE] 内置 llmman 提供商：模型搜索、显存匹配与拉取 | CLOSED | 社区功能请求，由 llmman 维护者提出，反映用户对本地模型运行时集成的需求。 | [查看](https://github.com/anomalyco/opencode/issues/75307) |
| #71966 | [bug] 损坏的 PNG 阻塞会话后续内容 | OPEN | 会话存储层缺陷，3 条评论，特定媒体文件会导致会话不可用，需关注媒体恢复机制。 | [查看](https://github.com/anomalyco/opencode/issues/71966) |
| #75188 | [bug] provider: catalog-unknown 模型 ID 导致 OpenAI 兼容请求崩溃 | CLOSED | Windows 平台提供商兼容性问题，3 个赞，已有修复 PR #75200/#75357 跟进。 | [查看](https://github.com/anomalyco/opencode/issues/75188) |
| #75455 | [bug] 免费额度用尽，应用无法使用 | OPEN | 计费/免费层级体验问题，3 条评论，用户反馈提示不清晰且缺乏切换模型的引导。 | [查看](https://github.com/anomalyco/opencode/issues/75455) |
| #75462 | [web] 终端右键粘贴后输入丢失，需再次点击终端 | OPEN | Web 端终端交互缺陷，2 条评论，影响 Linux 用户的日常操作体验。 | [查看](https://github.com/anomalyco/opencode/issues/75462) |

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 主要内容 | 链接 |
|---|------|------|----------|------|
| #75471 | fix(core): 避免在提示中引用已禁用的 models 工具 | OPEN | 修复当 `plugins: ["-opencode.tools"]` 时，子代理、图像/视频生成等内置工具仍错误引用未注册的 `models` 工具，关闭 #75456。 | [查看](https://github.com/anomalyco/opencode/pull/75471) |
| #75447 | fix(ai): 将工具调用释放延迟至下一个块或安全停止原因 | OPEN | 修复 Anthropic Messages / AWS Bedrock Converse 在拒绝、内容过滤、护栏干预等情况下截断回复时的工具调用处理，关闭 #64218。 | [查看](https://github.com/anomalyco/opencode/pull/75447) |
| #75464 | fix(core): 跨规范和多包路径剥离外部提供商连接设置 | OPEN | 清理提供商插件和配置中存储的连接/网关设置（如 Cloudflare AI Gateway 的 accountId/gateway），关闭 #74914。 | [查看](https://github.com/anomalyco/opencode/pull/75464) |
| #75467 | feat(core): 默认交付 compaction_jobs | CLOSED | 移除 `compaction_jobs` 功能标志，使压缩检查点始终可用，提升长会话的上下文管理能力。 | [查看](https://github.com/anomalyco/opencode/pull/75467) |
| #74471 | fix(desktop): 修复侧边栏标签页跨窗口拖拽 | CLOSED | 修复 macOS 桌面端拖拽侧边栏标签页时的闪烁和全屏 Space 误触问题，关闭 #74468。 | [查看](https://github.com/anomalyco/opencode/pull/74471) |
| #75320 | fix(tui): 当未选模型时向服务器请求默认模型 | OPEN | 修复 TUI 连接远程服务器时，新会话使用本地上次模型而非服务器默认模型的问题，关闭 #55384。 | [查看](https://github.com/anomalyco/opencode/pull/75320) |
| #75465 | fix(core): 刷新保存的 Claude Agent 模型目录 | OPEN | 草稿阶段，修复 Claude Agent 跨重启复用过期模型目录的问题，关闭 #75354。 | [查看](https://github.com/anomalyco/opencode/pull/75465) |
| #74845 | fix(ai): 流结束时丢弃未关闭的工具调用 | CLOSED | 防止带显式每工具停止事件的协议（anthropic-messages、cohere-chat、google-interactions）伪造最终化的工具调用。 | [查看](https://github.com/anomalyco/opencode/pull/74845) |
| #68660 | refactor(core): 添加 ASCII 快速路径并批量会话搜索解码 | CLOSED | 性能重构，优化 `SessionSearch.normalizeWithOffsets`，避免逐字符 Unicode 归一化，提升会话搜索速度。 | [查看](https://github.com/anomalyco/opencode/pull/68660) |
| #75448 | fix(plugins): 冷启动时等待 sidecar 就绪并更新 Server.Connected | CLOSED | 修复桌面端 GUI 插件在后端服务就绪前发起请求导致连接失败的竞态条件，关联 #75432。 | [查看](https://github.com/anomalyco/opencode/pull/75448) |

## 功能需求趋势

从近 24 小时的 Issue 和 PR 中，社区功能需求呈现以下明显趋势：

1. **本地模型与提供商生态集成**：多个 Issue/PR 围绕本地运行时（如 llmman 提供商 #75307）、提供商目录兼容性（#75188、#75357）展开，用户希望 OpenCode 能更好地发现、匹配和管理本地及第三方模型。
2. **移动端与 Web 端可用性增强**：iOS 触摸文本选择（#74785）、Web 终端粘贴/滚动缺陷（#75462、#75468、#75469）、移动端代理选择器（#62332）等反映社区对跨平台一致体验的诉求。
3. **会话持久化与状态恢复**：服务器重启后权限/问题等待丢失（#36347）、损坏媒体阻塞会话（#71966）、终端快照丢失最后一行（#75460）等，表明用户更看重长时间、跨会话的可恢复性。
4. **桌面端交互细节打磨**：标签页拖拽（#74468/#74471）、插件冷启动竞态（#75432/#75448）、WSL localhost 链接打开（#75181）等，显示桌面客户端正处于快速迭代期，交互稳定性是重点。
5. **可观测性与使用量透明**：OpenCode Go 额度悬停显示缺失（#75470）、助手消息下方显示首 token 时间/总耗时/tokens/s（#75

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-23  
**来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-22 发布了 Canary 版本 **v1.0.8+canary.20261222T064612Z**，面向 macOS Apple Silicon 用户提供 DMG 安装包。当日社区活跃度较高，共更新 9 个 Issue 和 50 个 PR，核心关注点集中在 **桌面端 TTS 音频异常、CLI 输入显示缺陷、会话持久化损坏处理、插件目录扩展** 以及 **安装器镜像回退机制** 等方面。

---

## 2. 版本发布

| 版本 | 发布时间 | 平台 | 下载 |
|------|---------|------|------|
| canary.20261222T064612Z-v1.0.8 | 2026-12-22 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousresearch.com/...) |

**更新要点**：  
- 这是 Hermes Agent v1.0.8 的 Canary 构建版本，主要面向桌面端用户。  
- 具体变更日志未在提供的数据中完整展示，建议关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区讨论热度与问题影响力排序：

| # | 标题 | 类型/优先级 | 核心内容 | 社区反应 | 链接 |
|---|------|------------|---------|---------|------|
| #161007 | Linux 桌面 Read Aloud 与流式 TTS 间歇性嗡嗡声 | Bug / P2 | Linux 下流式语音播放时出现短促电流声，位置不固定 | 9 条评论，持续跟踪 | [查看](https://github.com/NousResearch/hermes-agent/issues/161007) |
| #40760 | 桌面 UI：选项保持工具调用手风琴永久展开 | Feature / P3 | ReAct 步骤自动折叠导致 diff 等输出难以阅读，用户需手动展开 | 5 条评论，1 👍 | [查看](https://github.com/NousResearch/hermes-agent/issues/40760) |
| #69882 | 认证网关请求上下文用于插件工具处理器 | Feature / P3 | Plugin 处理器缺少网关消息来源溯源，无法获取不可篡改的 provenance | 4 条评论，需决策 | [查看](https://github.com/NousResearch/hermes-agent/issues/69882) |
| #171838 | iOS 第二个自托管服务器代理列表缺失 | Bug / P2 | 两台自托管服务器均正常连接，但仅一台代理显示在列表中 | 3 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/171838) |
| #174801 | 会话删除因损坏终端入场负载 JSONDecodeError 中止 | Bug / P2 | `retire_terminal_receipts` 使用裸 `json.loads` 解析损坏 payload 导致删除失败 | 新建，2 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/174801) |
| #174910 | 桌面上下文计量器在同窗口模型兄弟上丢弃 Profile Pin | Bug / P2 | 非默认模型 ID 时丢失 `model.context_length` pin，导致按 500k 而非 128k 计量 | 新建，1 条评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/174910) |
| #166225 | 桌面聊天渲染未重写/相对 Markdown 链接显示 "[blocked]" | Bug / P2 | 仓库相对链接未被重写为 `#preview/…`，显示误导性 "[blocked]" | 新建，无评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/166225) |
| #174911 | CLI 输入行显示不同步（空格错位、字符缺失） | Bug / P2 | 现代 CLI 布局下输入行显示与实际缓冲区不一致，但提交内容正确 | 新建，无评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/174911) |
| #171137 | 安装器在 uv 下载卡死时永久挂起，镜像回退不生效 | Bug / P2 | `ensure_uv` / `fetch_pinned` 下载 stalled 后不触发镜像回退 | 新建，无评论 | [查看](https://github.com/NousResearch/hermes-agent/issues/171137) |
| #174919（关联 Issue） | 桌面聊天：带行号或相对路径文件链接打开文件 | Bug / P2 | `file.py:42` 类链接曾显示 "Preview unavailable"，现已修复 | PR 关联，社区关注 | [查看](https://github.com/NousResearch/hermes-agent/pull/174919) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 作者 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #174919 | Desktop chat: file links with a line number or relative path open the file | @teknium1 | 修复桌面端 `file.py:42` 及相对路径链接无法打开的问题，现可在侧边预览打开文件，失效链接显示为普通文本 | [查看](https://github.com/NousResearch/hermes-agent/pull/174919) |
| #171565 | perf(files): run managed ripgrep directly on Windows | @helix4u | Windows 下避免重复启动 Git Bash，直接运行托管 ripgrep，降低文件搜索启动开销 | [查看](https://github.com/NousResearch/hermes-agent/pull/171565) |
| #174923 | feat(plugin-catalog): add account-quotas | @dvmrmc | 向插件目录添加 `account-quotas.yaml`， pinned at `v1.0.0` (MIT) | [查看](https://github.com/NousResearch/hermes-agent/pull/174923) |
| #173533 | fix(tui-gateway): serialize turn admission, reconcile isolated turns, offload broadcasts | @Niibizness | 修复 tui-gateway 13 个问题，包括并发提示入场、孤立轮次调和、广播卸载 | [查看](https://github.com/NousResearch/hermes-agent/pull/173533) |
| #174912 | fix(sdk): never skip a policy plugin because its event is too large or too deep | @unsupportedpastels | SDK 策略插件不再因事件过大或嵌套过深而被跳过，长对话下守护插件可正常工作 | [查看](https://github.com/NousResearch/hermes-agent/pull/174912) |
| #174909 | feat(sdk): give dashboard routes their plugin's services | @unsupportedpastels | 插件仪表盘路由获得完整 `DashboardServices` 对象，无需再通过 `sys.modules` 访问核心内部 | [查看](https://github.com/NousResearch/hermes-agent/pull/174909) |
| #174918 | fix(persistence): handle corrupt admission payloads during session deletion | @RananJ | 会话删除时捕捉 `JSONDecodeError`，将损坏 payload 视为空对象，允许删除继续 | [查看](https://github.com/NousResearch/hermes-agent/pull/174918) |
| #174916 | fix(plugins): refuse to disable or remove a plugin that runs a profile elsewhere | @unsupportedpastels | 防止在插件正在远程运行 Profile 时将其禁用或移除，避免状态丢失 | [查看](https://github.com/NousResearch/hermes-agent/pull/174916) |
| #174908 | Installer switches to the mirror when the uv download stalls | @teknium1 | 安装器在 uv 下载停滞约 30 秒后自动切换到镜像源，修复 #171137 | [查看](https://github.com/NousResearch/hermes-agent/pull/174908) |
| #174905 | GitHub no longer reads as signed out when only a spare account expired | @teknium1 | 修复备用 GitHub 账号过期导致 Hermes 误判为未登录的问题，Create PR 按钮恢复可用 | [查看](https://github.com/NousResearch/hermes-agent/pull/174905) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 和 PR 中可提炼出以下社区关注方向：

1. **桌面端媒体与 TTS 体验优化**  
   Linux 下流式 TTS 嗡嗡声（#161007）、桌面聊天 Markdown 链接渲染（#166225）、工具调用手风琴展开选项（#40760）表明用户对桌面端阅读与播放体验要求较高。

2. **插件生态与目录扩展**  
   多个 PR 向 `plugin-catalog` 新增条目（account-quotas、hermes-cat、call4me 版本 bump、loreconvo 版本 bump），并引入账户配额等治理能力，插件化是 Hermes 的重要增长方向。

3. **会话持久化与数据恢复鲁棒性**  
   损坏的 terminal admission payload 导致会话删除失败（#174801，PR #174918），社区期望系统对损坏数据具有更好的容错与自动恢复能力。

4. **跨平台一致性与安装器稳定性**  
   Windows 文件搜索性能（#171565）、安装器镜像回退（#171137，PR #174908）、iOS 多实例代理列表（#171838）反映跨平台用户对安装、更新与多设备同步的稳定性关注。

5. **SDK 与插件开发体验**  
   策略插件事件构建（#174912）、仪表盘服务注入（#174909）、Profile 运行时保护（#174916）等 PR 显示插件开发者希望获得更完整的上下文与更少的核心内部耦合。

---

## 6. 开发者关注点

**高频痛点：**

- **音频/媒体回归缺陷**：Linux 桌面 TTS 播放异常已持续多周（#161007 创建于 11 月），社区期待根因修复而非临时规避。
- **CLI 输入显示缺

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-23  
**来源**: [github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)

---

## 1. 今日速览

OpenClaw 今日发布了 **v2026.12.21-beta.1** 与 **v2026.12.18** 两个版本，重点在于 OpenClaw ID v2 的控制台 UI 迁移、知识库记忆导入以及访客工具调用授权机制。社区活跃度较高，24 小时内新增/更新 15 个 Issue 与 50 个 PR，其中 P0 级更新失败问题、插件安装记录丢失及 TUI 重复输出等问题引发开发者广泛关注。

---

## 2. 版本发布

### v2026.12.21-beta.1
- **OpenClaw ID**: 支持从控制台 UI 选择加入 v2 版本，升级远程访问时保留 claw 地址，并可将可读恢复工具包保存至 1Password。([#227612](https://github.com/openclaw/openclaw/issues/227612) / [#228979](https://github.com/openclaw/openclaw/issues/228979) / [#228982](https://github.com/openclaw/openclaw/issues/228982) / [#229753](https://github.com/openclaw/openclaw/issues/229753))
- **Side Chat**: 新增在主对话旁探索问题的侧边聊天功能。

### v2026.12.18
- **知识库**: 支持一次性为所有代理导入保存的记忆，或仅为单个代理导入 LanceDB 记忆。([#223912](https://github.com/openclaw/openclaw/issues/223912) / [#215320](https://github.com/openclaw/openclaw/issues/215320))
- **会话访客**: 会话创建者可一次性批准访客的工具调用，并在整个会话期间允许该工具使用。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 严重程度/标签 | 关注理由 | 链接 |
|---|------|--------------|---------|------|
| #210058 | Update failure: runtime-artifact-publication (2026.11.6) | P0, release-blocker | 影响 2026.11.6 版本的运行时工件发布更新，属于发布阻塞级问题，需优先修复。 | [查看](https://github.com/openclaw/openclaw/issues/210058) |
| #210060 | idle-only automation targeting main session records error instead of deferring | P2, ux-friction | 空闲自动化在主会话繁忙时记录错误而非延迟，影响自动化任务可靠性。 | [查看](https://github.com/openclaw/openclaw/issues/210060) |
| #210085 | Ubuntu guided Ollama Cloud completion probe times out on minimax-m2.7 | P2, auth-provider | Ubuntu 26.04 上 Ollama Cloud 补全探测重复超时，涉及模型供应商集成稳定性。 | [查看](https://github.com/openclaw/openclaw/issues/210085) |
| #210131 | cron one-shot spends retries in rate-limit cooldown then auto-disabled | P2, ux-friction | 定时任务在供应商限速冷却期内耗尽重试预算后被自动禁用，影响自动化可用性。 | [查看](https://github.com/openclaw/openclaw/issues/210131) |
| #210113 | claude-cli: send final-answer sentences as block replies for TTS | P2, ux-friction | 功能需求：让 claude-cli 流式输出时按句子分块，以便 TTS 在答案结束前开始语音合成。 | [查看](https://github.com/openclaw/openclaw/issues/210113) |
| #210086 | workspace .openclaw/tmp/ deleted after 24h with no option | P2, data-loss | 2026.11.10 起工作区临时目录每 24 小时自动清理且无配置选项，存在数据丢失风险。 | [查看](https://github.com/openclaw/openclaw/issues/210086) |
| #210028 | Support deep_research jobs in spawned subagent sessions | P2 | 子代理会话中不支持 deep_research 作业，限制深度研究能力在多代理场景下的使用。 | [查看](https://github.com/openclaw/openclaw/issues/210028) |
| #230805 | plugin installed right after onboarding/restart is skipped by later updates | P2 | 插件在 onboarding 或 Gateway 重启后安装成功，但后续更新会跳过，导致版本滞后。 | [查看](https://github.com/openclaw/openclaw/issues/230805) |
| #230798 | Control UI Chat startup JavaScript exceeds budget after menu warmup | P2, ux-friction | 控制台 UI 聊天路径启动 JS 超过预算，影响首次打开 warmed 菜单的性能体验。 | [查看](https://github.com/openclaw/openclaw/issues/230798) |
| #230808 | TUI prints earlier answers again after message sent while agent answering | P2 | TUI 在代理仍在回答时发送第二条消息，结束后会重复打印之前答案，影响终端交互体验。 | [查看](https://github.com/openclaw/openclaw/issues/230808) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/影响 | 核心内容 | 链接 |
|---|------|----------|---------|------|
| #230810 | perf: keep session cleanup lookups indexed on SQLite 3.55 | 性能 | 针对 SQLite 3.55 优化会话清理查询，避免全表扫描，修复 macOS Homebrew Node 26 上的测试失败。 | [查看](https://github.com/openclaw/openclaw/pull/230810) |
| #230793 | fix(mac): stop idle Macs reconnecting to Gateway every few seconds | 稳定性 | 修复通过 OpenClaw ID 连接的空闲 Mac 每 10 分钟重连 88–89 次的问题，降低网关负载。 | [查看](https://github.com/openclaw/openclaw/pull/230793) |
| #230792 | fix: load chat images and files over OpenClaw ID v2 | 安全/兼容 | 修复 OpenClaw ID v2 下聊天图片和文件加载失败，上传成功但自身消息显示“不可用”。 | [查看](https://github.com/openclaw/openclaw/pull/230792) |
| #230806 | fix: keep updating plugins installed right after Gateway started | 修复 | 修复 Gateway 启动后立即安装的插件在后续更新中被跳过的问题（关联 #230805）。 | [查看](https://github.com/openclaw/openclaw/pull/230806) |
| #230804 | fix: open named TUI sessions with workspace's agent | 修复 | 修复多代理工作区下 `openclaw tui --session notes` 因缺少显式所有者而报错的问题。 | [查看](https://github.com/openclaw/openclaw/pull/230804) |
| #230807 | fix: finish replies on fallback model after second blank tool call | 稳定性 | 修复模型流式空白工具调用导致回合以错误结束，未能在回退模型上完成回复的问题。 | [查看](https://github.com/openclaw/openclaw/pull/230807) |
| #227833 | fix(acpx): let Antigravity chats run commands through Gateway | 安全 | 允许 Antigravity 聊天通过网关运行受保护的命令与进程，技能可在策略允许下使用网关托管的密钥。 | [查看](https://github.com/openclaw/openclaw/pull/227833) |
| #223863 | fix: let desktop scroll run without a coordinate | 修复 | 修复 cua-computer 桌面提供者在无坐标滚动时始终失败并清除当前帧的问题。 | [查看](https://github.com/openclaw/openclaw/pull/223863) |
| #230791 | fix(doctor): preserve profile in fixHint strings | 修复 | 修复 `doctor --lint` 修复提示字符串中未保留配置文件，导致修复命令作用于默认配置文件。 | [查看](https://github.com/openclaw/openclaw/pull/230791) |
| #230800 | fix: avoid repeating subagent results after Gateway shutdown | 稳定性 | 修复网关在子代理结果交付时停止，导致父代理恢复后重复看到子代理结果的问题。 | [查看](https://github.com/openclaw/openclaw/pull/230800) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中，社区关注的功能方向呈现以下趋势：

1. **多代理与子代理增强**  
   多个 Issue 涉及子代理会话（subagent sessions）中的能力支持，如 deep_research 作业、结果交付稳定性、TUI 会话解析等，表明社区正在推动多代理协作场景的成熟。

2. **模型供应商与流式体验**  
   Ollama Cloud 超时、Anthropic 推理标题流式（/reasoning stream）、claude-cli TTS 分块回复等需求集中，显示开发者希望在不同模型供应商之间获得一致的流式与推理可视化体验。

3. **插件生命周期管理**  
   插件安装记录丢失、更新建议未命名受影响插件、插件被跳过更新等问题反复出现，插件管理的可靠性与可观测性成为社区痛点。

4. **自动化与定时任务可靠性**  
   空闲自动化延迟逻辑、cron 速率限制重试、主会话忙碌处理等自动化相关问题较多，社区期望自动化引擎在边缘状态下更具鲁棒性。

5. **终端与控制台 UI 性能**  
   TUI 重复输出、Control UI 启动 JS 预算超标、SQLite 会话清理全表扫描等性能问题集中，反映开发者对本地交互流畅度与资源占用的关注度提升。

---

## 6. 开发者关注点

- **更新与发布稳定性**：P0 级的 `runtime-artifact-publication` 更新失败问题尚未解决，直接影响现有版本用户的升级体验，是当前最高优先级。
- **数据丢失

:::
