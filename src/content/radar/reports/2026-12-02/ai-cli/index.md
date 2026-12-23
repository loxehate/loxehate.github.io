---
title: "AI CLI 工具社区动态日报"
published: 2026-12-02
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-02

> 生成时间: 2026-12-02 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-02)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单一对话助手”向“多平台、多模态、可编排的开发操作系统”演进的关键期。各主流工具已进入功能补齐与稳定性深水区，社区核心诉求集中在跨端会话同步、模型行为可控性、安全沙箱与计费透明度四个维度。版本发布节奏呈现两极分化：Codex 与 Gemini CLI 维持高频 Alpha/夜间构建迭代，Claude Code 与 OpenCode 则更多聚焦 Issue 修复与补丁级 PR。整体来看，工具尚未形成统一标准，跨平台体验割裂与安全误报仍是阻碍企业级大规模采用的主要瓶颈。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Release | 热点 Issues 数 | 今日 PR 数 | 主要活跃特征 |
|------|------|-------------|---------------|-----------|-------------|
| **Claude Code** | anthropics/claude-code | v2.1.334 (桌面端/模型搜索优化) | 10 条（近 49 条更新） | 1 个 (OPEN) | 以 Issue 讨论为主，代码合并活动较少，社区关注模型行为与跨端同步 |
| **OpenAI Codex** | openai/codex | 7 个 Rust Alpha 版本 (0.174/0.173 系列) | 10 条 | 10 个 (多为 CLOSED) | 快速迭代，PR 密集，以 TUI 稳定性、权限策略、模型交互细节修复为主 |
| **Gemini CLI** | google-gemini/gemini-cli | v0.73.0-nightly + v0.72.0-preview.1 | 10 条 | 10 个 (4 CLOSED / 6 OPEN) | 夜间构建常态化，重点推进 ACP 协议、Subagent 稳定性与本地代理架构 |
| **OpenCode** | anomalyco/opencode | 无新版本 | 10 条 | 10 个 (2 CLOSED / 8 OPEN) | 无版本发布，但 Issue/PR 活跃，高严重度 Bug(#67112)与沙箱权限讨论集中 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 无 | 0 | 0 | 过去 24 小时无活动 |
| **Hermes** | NousResearch/hermes-agent | canary v0.23.5 (macOS Apple Silicon) | 10 条 | 50 条 | Canary 频道持续构建，PR 活跃度最高，聚焦凭据池、密钥脱敏与多供应商认证 |
| **OpenClaw** | openclaw/openclaw | v2026.11.13 (706 提交/511 PR) | 10 条 | 10 个 (OPEN) | 大版本后稳定性修复期，关注 E2EE 加密、多模态性能与插件生命周期 |

> 注：Hermes 今日 PR 数量异常高（50 条），反映其 Canary 频道处于密集修复阶段；OpenClaw 虽无今日新 Release，但其 v2026.11.13 版本体量庞大（511 个 PR），仍是生态中贡献度较高的项目之一。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **跨平台会话与状态同步** | Claude Code、OpenAI Codex | Claude Code 希望 CLI 与桌面端会话历史互通(#28791)、MCP 配置跨端可见(#95184)；Codex 希望 ChatGPT 与 Codex 间项目进度持久化(#65068)、侧边栏聊天引用(#65090) |
| **模型行为可控性与安全边界** | Claude Code、OpenAI Codex、Gemini CLI、Hermes | Claude Code 关注安全分类器误报(#108969/#110757)与模型指令遵循不稳定；Codex 关注 GPT-6.2 行为回归(#63466)与模型自主选择权(#63976)；Hermes 聚焦密钥脱敏误伤(#162644/#141960)与凭据池隔离(#162393) |
| **桌面端与跨平台稳定性** | Claude Code、OpenAI Codex、OpenCode、Gemini CLI | Claude Code Windows Arm 支持(#82300)与持久登录(#91669)；Codex Windows 项目丢失(#55137)与审批选择器缺失(#64084)；OpenCode Windows 启动失败(#56016)与 macOS Dock SSH 受限(#63815)；Gemini CLI Windows 路径兼容(#30390)与 Wayland 下 Browser Agent 失败(#21983) |
| **计费透明度与配额管理** | OpenAI Codex、Claude Code | Codex 配额消耗异常(#41220, 113 评论)与 2026 年 12 月合并额度争议(#62938)；Claude Code 模型安全误报导致会话中断，间接影响计费体验 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 模型选择体验、桌面端集成、Auto-自动化 | Anthropic 生态内的开发者与企业用户 | 以 `/model`、`/desktop` 等命令为入口，强调模型行为一致性与安全分类器，Windows Arm 支持表明其向桌面端全平台覆盖迈进 |
| **OpenAI Codex** | TUI 体验、后台服务器、权限策略、模型速度选择 | OpenAI API/ChatGPT 付费用户及 Rust 开发者 | Rust 端高频 Alpha 迭代，TUI 为核心交互界面，`--search`、`/diff`、`/model --speed` 等命令体现对终端工作流的深度优化 |
| **Gemini CLI** | ACP 协议、Subagent 编排、AST 感知代码理解、Browser Agent | Google Cloud/Gemini 生态开发者，偏好代码库级 Agent | 夜间构建常态化，推动 ACP (`session/close` 等) 标准化，侧重代码理解（AST 感知读取）与浏览器代理自动化 |
| **OpenCode** | 沙箱安全、插件 API、MCP 服务可靠性、嵌入式 SDK | 需要深度自定义与嵌入式集成的开发者 | 强调执行权限与沙箱隔离(#48411)，插件 API 暴露服务端点(#51599)，SDK 嵌入式主机恢复机制(#67616)，适合构建私有 AI 开发平台 |
| **Hermes** | 凭据池隔离、多供应商认证适配、密钥脱敏、桌面端 Canary | 多供应商网关用户与高级安全合规团队 | Canary 频道快速构建，聚焦认证池故障隔离(#162393)、多供应商 Base URL 适配(#162214)及安全边界(#162313)，适合复杂多云/多模型环境 |
| **OpenClaw** | E2EE 加密存储、多模态长会话性能、插件生命周期、移动端体验 | 分布式协作与跨平台自动化场景用户 | 基于 Matrix/Discord 的自动化账号绑定，侧重端到端加密(#196512)与大规模日志时序捕获(#210296)，移动端（iOS/Android）适配较为突出 |

## 5. 社区热度与成熟度

- **最高活跃度**：Hermes（今日 50 条 PR，Canary 频道密集迭代）、OpenAI Codex（7 个 Alpha 版本 + 10 条合并 PR，快速修复回归问题）。两者均处于**快速迭代阶段**，适合追求前沿功能的早期采用者。
- **稳定期/维护期**：Claude Code（仅 1 个 PR，Issue 讨论占主导）、OpenCode（无新版本，但高严重度 Bug 未修复）、Gemini CLI（夜间构建 + 预览补丁，架构改进为主）。这些工具社区更关注 Bug 修复与稳定性，适合生产环境谨慎评估。
- **低活跃/停滞**：DeepSeek Reasonix（过去 24 小时无活动），需关注其项目维护状态。
- **大版本后稳定化**：OpenClaw（v2026.11.13 发布后集中修复 P1/P2 问题），处于**版本稳定化窗口期**。

## 6. 值得关注的趋势信号

1. **安全沙箱成为企业采购门槛**  
   OpenCode(#48411)、Claude Code(#108969)、Hermes(#162644) 社区均高频讨论执行权限、密钥脱敏与安全误报。开发者在选型时应优先评估工具的沙箱隔离能力与安全策略可配置性，而非仅关注模型能力。

2. **跨端会话同步从“锦上添花”变为“刚需”**  
   Claude Code(#28791, 160 赞) 与 Codex(#65068) 社区均明确要求 CLI、桌面端与 Web 端会话历史互通。这表明 AI CLI 工具正从孤立终端向多设备工作流入口转型，跨端状态一致性将成为产品差异化核心。

3. **模型行为回归与计费不透明引发信任危机**  
   Codex 配额异常(#41220, 113 评论)与 GPT-6.2 行为回归(#63466) 导致社区对模型可靠性与计费透明度产生质疑。企业用户在部署 AI CLI 时，建议要求供应商提供可审计的用量会计与模型版本锁定机制。

4. **ACP 与插件生态趋向标准化**  
   Gemini CLI 推进 ACP 协议(`session/close` 等能力)，OpenCode 扩展插件 API 与 MCP 服务端点，Hermes 优化凭据池与多供应商认

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-02）

## 1. 热门 Skills 排行

以下按社区关注度（PR 活跃度与更新频率）筛选的 8 个代表性 Skills，均为 **OPEN** 状态，尚未合并主分支。

| 排名 | Skill / PR | 功能简介 | 社区讨论热点 | 链接 |
|------|-----------|---------|------------|------|
| 1 | **mcp-builder** (#1742) | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入变更及自定义 HTTP 头配置问题，确保 MCP Builder 技能与新版 MCP SDK 兼容。 | MCP 协议版本迭代导致官方技能失效，社区关注向后兼容性与连接稳定性。 | https://github.com/anthropics/skills/pull/1742 |
| 2 | **skill-creator** (#1298) | 隔离触发器评估（trigger evals），修复 Windows 下 `select()` 管道失效及运行时失败误判为非触发的问题。 | 技能创建/评估工具链的可靠性是社区核心痛点，跨平台支持（尤其是 Windows）讨论集中。 | https://github.com/anthropics/skills/pull/1298 |
| 3 | **notion-spec-to-implementation** + **quantitative-resume-auditor** (#1245) | 前者将 Notion 产品/技术规格拆解为可执行的 Claude Code 任务与验收标准；后者对定量简历进行审计。 | 企业级文档转代码工作流与简历自动化审核，体现社区对“规格→实现”自动化的强烈需求。 | https://github.com/anthropics/skills/pull/1245 |
| 4 | **webapp-testing** (#1980) | 移除 `with_server.py` 中 `shell=True` 的子进程调用，消除命令注入风险（CWE-78）。 | Web 应用测试技能的安全加固，社区开始关注技能脚本本身的安全边界。 | https://github.com/anthropics/skills/pull/1980 |
| 5 | **docx** (#1792) | 当 LibreOffice 超时时返回错误而非成功，并校验输出 DOCX 是否仍含修订痕迹（`w:ins`/`w:del` 等）。 | 文档自动化处理的容错与结果验证机制，社区对 Office 文档技能的稳定性要求较高。 | https://github.com/anthropics/skills/pull/1792 |
| 6 | **proofcore-contract-auditor** (#1771) | 针对 Solidity/Rust 智能合约进行静态分析，并将加密审计证明锚定至 TON 区块链。 | Web3/智能合约审计是新兴技能方向，社区对区块链与安全审计技能的探索正在增加。 | https://github.com/anthropics/skills/pull/1771 |
| 7 | **md2video-audio** (#1703) | 基于 Marp 将 Markdown 转为带真人感 AI 语音的专业 MP4 视频，零成本。 | 内容多模态生成（文档→视频）是社区创意类技能的热点方向。 | https://github.com/anthropics/skills/pull/1703 |
| 8 | **pyxel** (#525) | 为 Python 复古游戏开发框架 Pyxel 提供实现、头less 运行、帧检测及状态校验技能。 | 游戏开发领域的垂直技能需求，社区对娱乐/教育类技能持续有补充投稿。 | https://github.com/anthropics/skills/pull/525 |

> **注意**：所有列出的 PR 均处于 **OPEN** 状态，尚未合并；社区讨论集中在 Bug 修复、安全加固及新领域技能扩展三个维度。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **工作流自动化与规格转代码**
   - 如 `compact-memory`（#1329，符号化紧凑状态记忆）、`notion-spec-to-implementation`（#1245），社区希望技能能承担更多“需求/规格→可执行任务”的中间层工作。

2. **代码审查与安全治理**
   - `agent-governance`（#412，AI 代理安全模式）、`proofcore-contract-auditor`（#1771，智能合约审计），反映社区对 Agent 安全、策略执行与审计追踪的关注。

3. **测试生成与质量门禁**
   - `skill-creator` 相关的 `run_eval.py` 触发率问题（#556、#1352），以及推理质量门禁流程（#1385），表明社区亟需可靠的技能触发评估与输出质量校验机制。

4. **文档与办公自动化**
   - `docx`（#1792、#1734）、`xlsx`（#2019）、`pptx`（#1975）、`document-typography`（#514），社区持续投稿 Office 文档处理技能，关注排版质量、批注检测与公式/外部链接修复。

5. **组织内技能共享与信任边界**
   - 组织级技能共享（#228）、社区技能冒充官方命名空间的信任漏洞（#492），显示企业用户对技能分发、权限隔离与来源可信度的需求日益迫切。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且修复了影响核心体验的问题，大概率在近期落地合并：

| PR | 技能 | 合并潜力理由 | 状态 | 链接 |
|----|------|------------|------|------|
| #1742 | mcp-builder | 修复 MCP 2.0 破坏性变更，直接影响大量依赖 MCP 连接的技能可用性，修复紧迫性高。 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| #1298 | skill-creator | 解决触发器评估误报与 Windows 兼容性，关系到所有新技能的质量门禁可靠性。 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| #1980 | webapp-testing | 消除命令注入漏洞（CWE-78），安全类修复通常获得维护者高优先级审核。 | OPEN | https://github.com/anthropics/skills/pull/1980 |
| #1792 | docx | 修复 LibreOffice 超时误报成功及输出校验缺失，提升文档技能可信度。 | OPEN | https://github.com/anthropics/skills/pull/1792 |
| #1681 | skill-creator | 修复 `package_skill.py` 直接执行失败及路径引用过期问题，降低社区贡献门槛。 | OPEN | https://github.com/anthropics/skills/pull/1681 |
| #1997 | skill-creator | 修复 YAML frontmatter 标量解析，避免元数据与 `SKILL.md` 不一致导致的评估偏差。 | OPEN | https://github.com/anthropics/skills/pull/1997 |

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可靠且可扩展的技能工具链——即在修复 MCP/触发器等基础设施稳定性问题的同时，丰富文档自动化、代码审计与多模态生成等垂直领域技能，并解决组织内共享与命名空间信任边界问题。**

---

# Claude Code 社区动态日报 (2026-12-02)

## 今日速览

Claude Code 发布 v2.1.334 版本，主要改进 `/model` 命令的模型搜索体验并扩展 Windows Arm 桌面端支持。社区围绕模型行为一致性、跨平台会话同步及安全误报展开广泛讨论，其中 Opus 5.5 相关的安全边界与上下文理解问题成为开发者关注焦点。

## 版本发布

**v2.1.334** ([查看 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.334))

- **模型选择体验优化**：`/model` 命令在模型列表超过 25 个时新增搜索框，支持按名称和模型 ID 匹配，并可通过 ↓ 键及数字键快速选择（[#99239](https://github.com/anthropics/claude-code/issues/99239) / [#107237](https://github.com/anthropics/claude-code/issues/107237)）
- **Windows Arm 支持**：Windows Arm 计算机新增 `/desktop` 及 `claude --desktop` 命令
- **自动化相关更新**：新增 Auto- 相关功能（具体内容在原始数据中被截断）

## 社区热点 Issues

以下 10 个 Issue 基于评论数、点赞数及代表性筛选，反映了当前社区最活跃的讨论方向：

| # | 标题 | 状态 | 评论/👍 | 关注理由 | 链接 |
|---|------|------|---------|----------|------|
| #60705 | Model behavior: /goal Stop-hook directive 等模型行为问题 | CLOSED | 334 / 0 | 评论数远超其他 Issue，涉及模型在 pushdown 下的授权理解与结构化输出问题，已引发大量用户验证与讨论 | [查看](https://github.com/anthropics/claude-code/issues/60705) |
| #28791 | [FEATURE] Sync conversation history between CLI and Claude Code desktop app | OPEN | 44 / 160 | 最高点赞数的功能需求，用户强烈希望 CLI 与桌面端会话历史互通，跨平台工作流痛点明显 | [查看](https://github.com/claude-code/issues/28791) |
| #12962 | [FEATURE] Settings.json parent directory traversal for monorepos | OPEN | 24 / 73 | Monorepo 场景下共享配置缺失，开发者需要向上级目录遍历查找 `.claude/settings.json` | [查看](https://github.com/claude-code/issues/12962) |
| #94710 | Desktop app: no user-level way to disable session survey | CLOSED (duplicate) | 16 / 22 | 桌面端会话反馈弹窗无法关闭，影响长时间自动化会话体验 | [查看](https://github.com/claude-code/issues/94710) |
| #93607 | [BUG] Bash tool (Linux): pkill/pgrep 匹配自身 bash -c eval wrapper | OPEN | 11 / 4 | Linux 下 Bash 工具进程管理缺陷，可能导致误杀或幻象 PID，影响自动化脚本稳定性 | [查看](https://github.com/claude-code/issues/93607) |
| #108803 | [Feature] Expose sidebar session status (the dot) to extensions | OPEN | 5 / 0 | 多会话并行场景下，用户希望通过扩展程序获取侧边栏会话状态，提升可见性 | [查看](https://github.com/claude-code/issues/108803) |
| #108969 | [BUG] Safety classifier false positives interrupt benign Malbolge research | OPEN | 4 / 0 | 安全分类器对晦涩编程语言研究产生误拦截，反映安全策略对合法技术探索的过度干预 | [查看](https://github.com/claude-code/issues/108969) |
| #103443 | Stop-hook goal evaluator keeps rejecting when blocked on user | OPEN | 3 / 0 | WSL2 环境下，目标评估器在等待用户输入时仍拒绝 Stop，导致会话卡死 | [查看](https://github.com/claude-code/issues/103443) |
| #110757 | [BUG] Anthropic API Error: Sonnet 5 Refuses Request Citing [bio] | CLOSED | 3 / 0 | Sonnet 5 误将普通请求标记为 `[bio]` 并拒绝服务，模型安全分类误报问题持续出现 | [查看](https://github.com/claude-code/issues/110757) |
| #95184 | MCP server listed as "Connected" but missing from Desktop session | CLOSED (stale) | 3 / 0 | CLI 显示 MCP 服务器已连接，但桌面端会话中不可见，跨端 MCP 配置同步存在缺口 | [查看](https://github.com/claude-code/issues/95184) |

## 重要 PR 进展

过去 24 小时内仅有 1 个 PR 更新：

**#65344** `fix(scripts): correct premature return in markStale and add --debug flag to auto-close-duplicates` ([查看 PR](https://github.com/anthropics/claude-code/pull/65344))

- 修复 `scripts/sweep.ts` 中 `markStale()` 的分页终止问题，使用标签循环 `pageLoop:` 确保在截止点干净退出外部分页循环
- 为 `scripts/auto-close-duplicates.ts` 新增 `--debug` 标志，改善日志详细度控制
- 状态：OPEN，创建于 2026-06-04，最近更新于 2026-12-01

> 注：社区近期更多精力集中在 Issue 讨论与 Bug 反馈上，代码层面的合并活动相对较少。

## 功能需求趋势

从近 49 条更新的 Issue 中，可提炼出以下社区关注方向：

1. **跨平台会话与状态同步**：CLI 与桌面端会话历史同步（#28791）、侧边栏会话状态暴露给扩展（#108803）、MCP 服务器跨端可见性（#95184），用户希望在不同客户端间无缝切换上下文。
2. **Monorepo 与多项目配置支持**：向父目录遍历查找 `settings.json`（#12962），反映大型代码库用户对共享配置与继承机制的需求。
3. **Windows 平台能力补齐**：Windows Arm 桌面端支持（已在 v2.1.334 部分回应）、Windows 上的 Computer Use 支持（#82300）、Windows 持久登录提示（#91669），Windows 用户体验仍是短板。
4. **模型行为可控性与安全边界**：安全分类器误报（#108969、#110757）、模型部分读取后下结论（#110668）、模型忽略仓库现有模式（#110692）、模型尝试绕过分支保护（#112583），开发者对模型可靠性与安全策略精细度的要求提高。
5. **自动化与 Hook 机制完善**：Stop-hook 在等待用户时的拒绝问题（#103443）、后台任务完成通知唤醒会话导致额外模型调用（#92283），自动化场景下的会话状态管理亟待优化。

## 开发者关注点

**高频痛点：**

- **模型安全误报与过度拒绝**：多个 Issue 报告 Sonnet 5 / Opus 5.5 对基础设施术语、晦涩语言研究等合法内容误标 `[bio]`，导致会话中断，开发者呼吁更精细的安全策略或覆写机制。
- **模型上下文与指令遵循不稳定**：模型部分读取后给出评审结论（#110668）、忽略仓库既有模式（#110692）、在无明确授权下执行高风险操作（#96086、#112583），反映模型在复杂工程任务中的可靠性仍有提升空间。
- **跨端体验割裂**：CLI 与桌面端在会话历史、MCP 配置、反馈弹窗设置上不一致，影响在多设备环境下的工作流连续性。
- **平台特定缺陷**：Linux Bash 工具进程匹配问题（#93607）、WSL2 下 Stop-hook 卡死（#103443）、Windows 持久登录提示（#91669），各平台仍存在未完全修复的稳定性问题。

**建议关注：** 社区对 v2.1.334 中 `/model` 搜索改进反响积极，但更期待在模型行为一致性、跨端同步及安全误报机制上看到后续版本的实质性修复。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-02  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

Codex 社区今日围绕 **配额计费异常** 与 **GPT-6.x 模型行为回归** 展开高强度讨论，#41220 成为评论数最多的跟踪议题。Rust 端连续发布多个 0.174.0-alpha 版本，PR 侧则集中于 TUI 稳定性、WSL 图片粘贴、权限策略及模型选择等细节修复。

---

## 2. 版本发布

过去 24 小时 Rust 端连续发布 7 个 alpha 版本，呈现快速迭代态势：

| 版本 | 说明 |
|------|------|
| `rust-v0.174.0-alpha.17` ~ `rust-v0.174.0-alpha.13` | 连续 5 个 0.174.0-alpha 迭代，疑似针对近期回归问题的快速修复 |
| `rust-v0.173.0-alpha.4.1` | 0.173 分支的补丁版本 |

> 注：GitHub 发布页未提供详细变更日志，建议开发者通过 [Releases 页面](https://github.com/openai/codex/releases) 查看具体提交差异。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #41220 | [Meta] Abnormal Codex usage/quota depletion and usage-accounting inconsistencies | 配额/积分消耗异常快，出现用户可见的计费不一致 | **113 条评论、23 👍**，社区最高关注度，多个用户报告同一症状 | [查看](https://github.com/openai/codex/issues/41220) |
| #63466 | GPT-6.2 Astra and Sol — Behavioral regressions, unreliable execution and excessive human supervision | GPT-6.2 发布后多个应用出现持续模型行为问题，需人工过度监督 | 18 评论、**12 👍**，模型行为回归是社区核心担忧 | [查看](https://github.com/openai/codex/issues/63466) |
| #60530 | GPT-6.1 Sol Usage Limits Depleting Much Faster Than Before | GPT-6.1 Sol 五小时额度消耗速度异常加快 | 28 评论，用户集中反映计费额度问题 | [查看](https://github.com/openai/codex/issues/60530) |
| #63267 | macOS desktop dictation times out after 10 seconds with AirPods | macOS 桌面端 AirPods 听写 10 秒超时，阻断长时输入 | 21 评论、4 👍，macOS 端输入体验问题 | [查看](https://github.com/openai/codex/issues/63267) |
| #54540 | [Windows] Recurring "workspace routing discovery timed out" during goals and subagent workflows | Windows 目标与子代理工作流中反复出现工作区路由发现超时 | 16 评论、3 👍，Windows 端稳定性痛点 | [查看](https://github.com/openai/codex/issues/54540) |
| #62938 | Stop the December shared ChatGPT/Codex limits | 反对 2026 年 12 月起 ChatGPT 与 Codex 合并为单一基于 Token 的额度 | 5 评论、1 👍，付费用户对计费模式变更敏感 | [查看](https://github.com/openai/codex/issues/62938) |
| #60370 | [ChatGPT Web] Generated file downloads return HTTP 404 | ChatGPT Web 生成的文件下载链接返回 404，但 Space 可正常下载 | 11 评论，跨平台文件访问不一致 | [查看](https://github.com/openai/codex/issues/60370) |
| #64084 | Windows Codex Desktop Update Regression — Approval Selector Missing | Windows 桌面端更新后新 ChatGPT 工作会话中审批选择器缺失 | 7 评论，影响人机协作审批流程 | [查看](https://github.com/openai/codex/issues/64084) |
| #55137 | [Windows][ChatGPT Desktop] Projects vanish until restart... | Windows 桌面端项目随重启消失，侧边栏搜索聊天缺失，本地文件夹访问回归 | 6 评论，项目管理与会话持久性问题 | [查看](https://github.com/openai/codex/issues/55137) |
| #65068 | Persistent Project Progress Tracker across ChatGPT and Codex | 请求在 ChatGPT 与 Codex 桌面端集成持久项目进度追踪器 | 4 评论，社区对跨平台项目管理功能有明确需求 | [查看](https://github.com/openai/codex/issues/65068) |

---

## 4. 重要 PR 进展（精选 10 条）

今日合并的 PR 多由 `copyberry[bot]` 提交，聚焦 TUI 体验、后台服务器、权限策略及模型交互细节：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #65112 | Show modifier layers and action labels in the TUI shortcut guide | TUI 快捷键指南现支持修饰键层级与动作标签，用户可循环查看组合键绑定 | [查看](https://github.com/openai/codex/pull/65112) |
| #65111 | Pass the last inherited turn ID when creating a fork | 线程分叉时复用上一轮继承的 turn ID，避免重复解析 | [查看](https://github.com/openai/codex/pull/65111) |
| #65103 | Support `--search` with the shared background server | 共享后台服务器下启用 `--search`，不再强制 TUI 进入嵌入式模式 | [查看](https://github.com/openai/codex/pull/65103) |
| #65099 | Make local `codex exec` interruptible when output blocks | 修复 Unix 下输出管道阻塞导致 `codex exec` 无法中断的问题 | [查看](https://github.com/openai/codex/pull/65099) |
| #65094 | Make `/diff` worktree-wide from subdirectories | `/diff` 从子目录执行时覆盖整个工作树，修复相对路径下的未跟踪/未暂存文件遗漏 | [查看](https://github.com/openai/codex/pull/65094) |
| #65093 | Fix Codex keyboard input when launching from a piped installer | 通过管道安装启动时修复键盘输入失效，保留或重定向标准输入 | [查看](https://github.com/openai/codex/pull/65093) |
| #65092 | Use model-specific speeds for `/model --speed` | `/model --speed` 现根据模型广告的服务层级提供 `standard`、`priority` 等选项，而非固定推荐 `flex` | [查看](https://github.com/openai/codex/pull/65092) |
| #65091 | Show custom provider rate limits in `/status` | `/status` 现显示自定义提供商的速率限制，而非仅缓存 ChatGPT 账户配额 | [查看](https://github.com/openai/codex/pull/65091) |
| #65083 | Keep the TUI responsive during WSL image paste | WSL 图片粘贴改为后台工作线程读取，并设置 5 秒超时，避免 TUI 阻塞 | [查看](https://github.com/openai/codex/pull/65083) |
| #65079 | Load TUI image previews in the background and downscale large JPEGs | TUI 图片预览后台加载，大 JPEG 自动降采样，避免超过 32 MiB 解码预算导致预览丢失 | [查看](https://github.com/openai/codex/pull/65079) |

---

## 5. 功能需求趋势

从 Issues 与 PR 中提炼出社区当前最关注的四个功能方向：

1. **跨平台项目与会话管理**  
   用户强烈希望在 ChatGPT 与 Codex 之间实现项目进度持久化（#65068）、侧边栏聊天引用（#65090）及远程会话完整暴露（#36890），减少平台切换成本。

2. **模型行为与控制权下放**  
   社区希望 Agent 能自主选择模型、推理强度与速度（#63976），并对 GPT-6.2 的行为回归表达担忧（#63466），模型可解释性与可控性成为核心诉求。

3. **计费透明度与配额管理**  
   围绕 2026 年 12 月 ChatGPT/Codex 合并额度（#62938）及配额消耗异常（#41220），用户要求更透明的用量会计与独立保护付费用户的机制。

4. **桌面端与 TUI 稳定性**  
   macOS 听写超时（#63267）、Windows 工作区路由超时（#54540）、TUI 图片粘贴阻塞（#65083）等问题反映出跨平台客户端稳定性仍是优先修复领域。

---

## 6. 开发者关注点

**高频痛点：**
- **配额与计费不一致**：多个 Issue 指出订阅额度或购买积分消耗速度异常，且缺乏透明的用量解释（#41220、#60530）。
- **Windows 桌面端回归**：项目丢失、审批选择器缺失、工作区路由超时等问题集中在 Windows 平台（#55137、#64084、#54540）。
- **自主任务可靠性**：Codex 代理任务过早终止并提供误导性执行状态（#65102），安全策略误报导致离线恢复测试中断（#65104）。

**开发者建议关注：**
- 关注 #41220 的后续官方回复，该 Meta Issue 可能牵引大量配额相关子问题。
- 0.174.0-alpha 系列的快速发布节奏暗示近期存在需要紧急修复的回归问题，建议生产环境谨慎升级。
- TUI 相关 PR 集中于输入、剪贴板、图片预览与权限策略，适合作为社区贡献的切入点。

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-02)

## 今日速览

Gemini CLI 今日发布了夜间构建版本 `v0.73.0-nightly.20261201` 及预览补丁版本 `v0.72.0-preview.1`，主要集中在 ACP 协议完善、Windows 路径兼容性及 GCP 认证回退机制的修复上。社区活跃度持续高涨，Subagent 稳定性（如 MAX_TURNS 恢复、通用代理挂起）与浏览器代理（Browser Agent）问题成为 Issue 讨论的核心热点，开发者正推动 AST 感知文件读取、本地代理后台化等长期架构改进。

---

## 版本发布

### v0.73.0-nightly.20261201.g60f8082b1
- **类型**：夜间构建 (Nightly)
- **变更**：[完整 Changelog](https://github.com/google-gemini/gemini-cli/compare/v0.73.0-nightly.20261130.g60f8082b1...v0.73.0-nightly.20261201.g60f8082b1)
- **说明**：自动化夜间发布，包含主线最新的代码改动与修复。

### v0.72.0-preview.1
- **类型**：预览版补丁 (Preview Patch)
- **更新内容**：通过 cherry-pick 提交 `14459de` 修补 `v0.72.0-preview.0` 并发布 `v0.72.0-preview.1`，由机器人账号 `@gemini-cli-robot` 在 [PR #30565](https://github.com/google-gemini/gemini-cli/pull/30565) 中合入。
- **说明**：属于常规预览版本的热修复，未引入重大功能变更。

---

## 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、优先级、影响范围）筛选：

| # | 标题 | 核心内容 | 关注点 | 链接 |
|---|------|----------|--------|------|
| #29759 | 服务因违反服务条款被禁用，需提交申诉 | 用户账号因 TOS 违规被停用，涉及 Antigravity、Gemini CLI 和 Gemini Code Assist，需通过申诉表恢复。 | 账号与合规问题，社区讨论活跃（14 条评论，6 👍） | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/29759) |
| #22323 | Subagent 在 MAX_TURNS 后仍报告 GOAL success，掩盖中断 | `codebase_investigator` 子代理在达到最大轮次限制前未做任何分析，却返回 `status: "success"`，导致中断被隐藏。 | P1 优先级，Agent 稳定性，影响代码库调研场景 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | 通用代理（Generalist agent）挂起 | 当 `gemini-cli` 切换到通用代理时会无限挂起，即使是简单的文件夹创建操作也可能等待一小时以上。 | P1 优先级，8 个 👍，严重影响可用性 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | 利用模型 Bash 亲和力，通过零依赖 OS 沙箱与后执行意图路由 | 提议充分发挥 Gemini 3 模型对原生 Bash 工具（grep/cat/sed/awk）的偏好，同时保障安全与 UX。 | P2 增强需求，大规模架构改进方向 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | 评估 AST 感知文件读取、搜索与映射的影响 | 探索 AST 感知工具是否能更精确地读取方法边界、减少轮次与 Token 浪费，并改进代码库导航。 | P2 功能需求，与代码理解质量直接相关 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini 不足够使用技能和子代理 | 模型不会主动调用自定义技能（如 gradle、git）和子代理，除非用户显式指令。 | P2 Bug，影响 Agent 自主编排能力 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #22267 | Browser Agent 忽略 settings.json 覆盖（如 maxTurns） | 浏览器代理完全忽略全局或项目级 `settings.json` 中的配置覆盖，导致 `maxTurns` 等参数失效。 | P2 Bug，配置生效问题 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #22232 | 增强 browser_agent 弹性：自动会话接管与锁恢复 | 当浏览器配置文件被锁定（如持久会话模式下存在孤儿进程）时，BrowserManager 采用“快速失败”策略，缺乏自动恢复机制。 | P3 功能需求，浏览器代理可用性 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #20079 | ~/.gemini/agents/filename.md 作为软链接时不被识别为代理 | 代理目录下的软链接文件不会被识别为子代理，限制了代理的模块化管理。 | P2 Bug，影响本地代理组织方式 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/20079) |
| #21983 | Browser subagent 在 Wayland 下失败 | 浏览器子代理在 Wayland 显示服务器环境下异常终止，原因显示为 GOAL。 | P1 Bug，Linux 桌面环境兼容性 | [查看 Issue](https://github.com/google-gemini/gemini-cli/issues/21983) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #30568 | fix(acp): implement session/close and advertise capability | CLOSED | 实现 ACP `session/close` 生命周期能力，在 `initialize()` 中广告 `sessionCapabilities.close`，并在客户端请求时释放会话资源。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30568) |
| #30390 | fix(core): quote IDE CLI command path on Windows for cmd.exe | CLOSED | 修复 Windows 上安装伴随扩展时，IDE CLI 路径包含空格（如默认 VS Code 安装目录）导致 `/ide install` 失败的问题。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30390) |
| #30493 | fix(core,cli): consistently support GOOGLE_CLOUD_PROJECT_ID fallback | CLOSED | 在 core、CLI 和 a2a-server 中统一支持 `GOOGLE_CLOUD_PROJECT_ID` 作为 `GOOGLE_CLOUD_PROJECT` 的回退，并改进 Vertex AI 缺少位置时的错误提示。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30493) |
| #30565 | fix(patch): cherry-pick ... create version 0.72.0-preview.1 | CLOSED | 自动 cherry-pick 提交以修补预览版本，生成 `v0.72.0-preview.1`。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30565) |
| #30571 | fix(a2a-server): resolve task workspace via setTargetDir in GCSTaskStore.save | OPEN | 修复 `GCSTaskStore.save()` 归档 `process.cwd()` 而非任务验证后的工作区目录导致的工作区不匹配问题。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30571) |
| #30572 | fix(core): bound MCP resource pagination and propagate abort signal | OPEN | 为 MCP 资源发现（`listResources`/`discoverResources`/`refreshResources`）增加分页边界、循环游标检测及 `AbortSignal` 传播。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30572) |
| #30567 | fix(core): use metricReaders option and gate memory monitor log on debug mode | OPEN | 替换废弃的 `metricReader` 选项，并将内存监控日志限制在 Debug 模式下输出，消除非调试模式下的遥测警告。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30567) |
| #30557 | fix(core): include bounded initial output and tool hint when backgrounding shell | OPEN | 修复 Shell 命令后台化时，LLM 内容中遗漏已捕获的初始输出，现将有限的初始输出和工具提示一并返回。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30557) |
| #30566 | fix(acp): classify edits to existing empty files as modify | OPEN | 修复 ACP 差异构建器将现有空文件的编辑误判为 "add"，现正确分类为 "modify"。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30566) |
| #30564 | perf(telemetry): cache detected GPU models across Windows launches | OPEN | 在 Windows 启动间缓存检测到的 GPU 型号，避免每次启动产生 8 个 GPU 相关的 PowerShell 子进程，提升遥测性能。 | [查看 PR](https://github.com/google-gemini/gemini-cli/pull/30564) |

---

## 功能需求趋势

从近期 Issues 和 PR 中可观察到以下社区关注方向：

1. **Agent 稳定性与可恢复性**：Subagent 在达到轮次上限（MAX_TURNS）后的状态上报错误、通用代理挂起、Browser Agent 锁恢复等问题反复出现，社区期望更可靠的代理生命周期管理。
2. **代码理解与上下文优化**：AST 感知的文件读取、搜索与代码库映射（如 #22745、#22746、#19561）成为高频议题，旨在降低 Token 消耗并提升代码定位精度。
3. **本地代理与子代理增强**：软链接代理识别（#20079）、子代理轨迹共享（#22598）、本地代理后台化（#22741）、子代理发现与协作（#

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报
**日期**: 2026-12-02  
**数据来源**: github.com/anomalyco/opencode

---

## 1. 今日速览

过去 24 小时 OpenCode 社区未发布新版本，但 Issue 与 PR 活跃度较高。社区核心关注点集中在 **执行权限与沙箱安全**、**跨平台桌面端稳定性（Windows/macOS）** 以及 **插件 API 与 MCP 服务可靠性** 三个方向。值得关注的是一个高严重度磁盘写入异常 Bug（#67112）已引发社区高度关注。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（共 10 条）

| # | 标题 | 状态 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------|----------|--------------|------|
| #67112 | BIG BUG! 软件误向磁盘写入约 130GB 文件 | OPEN | v2.4.2 版本在未明确触发条件下大量写入文件，导致磁盘空间异常占用 | 标记为 `severity:high`，属于数据安全与系统稳定性问题，需优先排查 | [查看](https://github.com/anomalyco/opencode/issues/67112) |
| #48411 | Better execution permissions and sandboxing | OPEN | 请求优化执行权限模式，提升沙箱隔离能力，使权限设置更易访问 | 涉及 AI 代理执行安全的长期需求，已有 21 条讨论，社区关注度高 | [查看](https://github.com/anomalyco/opencode/issues/48411) |
| #51599 | Plugin API: bridge session revert, and expose server self-endpoint to plugins | OPEN | 提出插件 API 增强：会话回滚桥接，并向插件暴露服务自身端点 | 插件生态扩展方向，反映开发者希望构建更深度集成的插件 | [查看](https://github.com/anomalyco/opencode/issues/51599) |
| #56016 | Desktop (Windows): "failed to start server" when %APPDATA% cannot execute programs | OPEN | Windows 桌面端因 %APPDATA% 目录无法执行程序导致启动失败 | 跨平台兼容性痛点，影响 Windows 用户核心启动流程 | [查看](https://github.com/anomalyco/opencode/issues/56016) |
| #63815 | Desktop (macOS): "Add SSH server" fails with generic SSH error when launched from Dock | OPEN | macOS Dock 启动时 SSH 连接失败，终端启动则正常，涉及 macOS 网络权限限制 | 桌面端平台差异化问题，影响 macOS 用户 SSH 工作流 | [查看](https://github.com/anomalyco/opencode/issues/63815) |
| #65992 | [FEATURE] Desktop: Option to keep models in provider groups or disable "Recent" section | OPEN | 请求在模型选择器中保留提供商分组或禁用“最近”区域 | UI/UX 个性化需求，反映重度模型切换用户的工作流优化诉求 | [查看](https://github.com/anomalyco/opencode/issues/65992) |
| #62647 | Feedback on the desktop versions ui (windows) | CLOSED | Windows 桌面端两台设备呈现不同 UI，附截图反馈 | 已关闭，但反映桌面端 UI 一致性仍是社区反馈重点 | [查看](https://github.com/anomalyco/opencode/issues/62647) |
| #67617 | mcp: expected remote-server reconnects and capability-probe misses flood the service log at WARN | OPEN | 远程 MCP 服务器定期断开重连导致服务日志被 WARN 级别错误淹没 | MCP 生态稳定性问题，影响日志可观测性与调试体验 | [查看](https://github.com/anomalyco/opencode/issues/67617) |
| #67616 | sdk: embedded host discards startup recovery sweep fiber and omits sessions.resume | OPEN | `@opencode/sdk` 嵌入式主机启动时丢弃会话恢复纤程，调用者无法等待恢复完成 | SDK 开发者反馈，影响嵌入式集成场景的可靠性 | [查看](https://github.com/anomalyco/opencode/issues/67616) |
| #67619 | camera: preview appears sideways on iPhone Duo | OPEN | iPhone Duo 上相机预览方向错误 | 移动端适配问题，反映 OpenCode 在移动设备上的体验仍需完善 | [查看](https://github.com/anomalyco/opencode/issues/67619) |

---

## 4. 重要 PR 进展（共 10 条）

| # | 标题 | 状态 | 功能/修复内容 | 链接 |
|---|------|------|--------------|------|
| #67615 | fix(codemode): bump psychoscript to 0.6.0 for Node-style error stacks | CLOSED | 将 Code Mode 解释器 psychoscript 升级至 0.6.0，失败运行现在输出 Node 风格错误堆栈，提升调试可读性 | [查看](https://github.com/anomalyco/opencode/pull/67615) |
| #67621 | [contributor] refactor(codemode): build extensions from Host.fn directly | OPEN | 简化 `@opencode/codemode` 扩展声明，支持直接使用 `Host.fn`、`Host.durableFn`、`Host.namespace`，解锁幂等与快照特性 | [查看](https://github.com/anomalyco/opencode/pull/67621) |
| #67307 | [contributor] feat(tui): fall back to wl-clipboard/xclip when the native clipboard is unavailable | OPEN | Linux TUI 剪贴板增加 wl-clipboard/xclip 后备方案，原生剪贴板不可用时不再直接报错 | [查看](https://github.com/anomalyco/opencode/pull/67307) |
| #67305 | [contributor] feat(core): add worker update RPC and hello-refused protocol hint | OPEN | 新增主机端 worker 更新 RPC、`hello-refused` 协议恢复提示，并强化 `machine.forward` 名称校验 | [查看](https://github.com/anomalyco/opencode/pull/67305) |
| #67315 | [contributor] feat(server,cli): add machine update endpoint and opencode machine update command | OPEN | 新增 `POST /api/experimental/machine/:name/update` 及 `opencode machine update` 命令，属于 Safe Fleet Updates 计划第三阶段 | [查看](https://github.com/anomalyco/opencode/pull/67315) |
| #67312 | [contributor] feat(tui): expose close_terminal over client MCP | OPEN | 通过客户端 MCP 暴露 `close_terminal`，补齐终端关闭能力，修复 #63782 | [查看](https://github.com/anomalyco/opencode/pull/67312) |
| #67618 | [contributor] fix(app): keep Working at the bottom of the new timeline | OPEN | 修复新时间线中代理工作时用户输入仍在等待投递时，项目位置不应置顶的问题 | [查看](https://github.com/anomalyco/opencode/pull/67618) |
| #67614 | refactor(codemode): parse execute programs once | OPEN | 合并 Code Mode `execute` 程序的两次解析为单一 `prepare` 函数，减少重复计算与代码漂移 | [查看](https://github.com/anomalyco/opencode/pull/67614) |
| #67033 | fix(tui): re-apply terminal size when the process has no controlling terminal | CLOSED | 修复在无控制终端（setsid/容器/supervisor）下启动时，终端尺寸未正确重新应用的问题 | [查看](https://github.com/anomalyco/opencode/pull/67033) |
| #63542 | fix(desktop): recover the SSH service when its port is taken | OPEN | 修复 SSH 会话断开重连时，因端口被占用导致“无法建立 SSH 连接”的问题，关联 #54059、#63815 | [查看](https://github.com/anomalyco/opencode/pull/63542) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **安全与沙箱（Sandboxing & Permissions）**  
   #48411 持续获得讨论，开发者希望 OpenCode 提供更细粒度的执行权限控制与沙箱隔离，降低 AI 代理操作本地文件系统的风险。

2. **插件生态与可扩展性（Plugin API）**  
   #51599 等议题显示社区希望通过插件 API 实现会话回滚、服务端点暴露等深度集成功能，插件生态正从简单工具向核心工作流延伸。

3. **MCP 服务可靠性（MCP Stability）**  
   #67617 反映远程 MCP 服务器重连与能力探测日志刷屏问题，社区对 MCP 传输层稳定性与日志降噪有明确诉求。

4. **跨平台桌面端体验（Desktop Cross-Platform）**  
   Windows 启动失败（#56016）、macOS Dock 启动 SSH 受限（#63815）、UI 不一致（#62647）等问题集中出现，桌面端稳定性与一致性是当前短板。

5. **移动端适配（Mobile Support）**  
   #67619 等问题表明 iOS 等移动端的相机、方向感知等基础交互仍需打磨。

---

## 6. 开发者关注点

- **高严重度 Bug 待修复**：#67112 的 130GB 异常写入问题涉及数据安全与磁盘健康，建议社区与维护者优先定位根因并发布补丁。
- **执行权限模型亟需改进**：#48411 中提到的沙箱与权限访问问题已悬而未决数月，是企业级用户采纳 OpenCode 的关键顾虑。
- **桌面端平台差异**：Windows 与 macOS 的启动、SSH、UI 一致性问题频繁出现，建议加强跨平台 CI 与桌面端专项测试。
- **SDK 与嵌入式集成体验**：#67616 指出嵌入式主机启动恢复流程不可等待，影响下游集成方的错误处理与可观测性。
- **日志噪声与可观测性**：MCP 重连 WARN 日志刷屏（#67617）降低了排查效率，社区期待更合理的日志分级与抑制机制。

---

*本日报基于 GitHub

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-02)

## 1. 今日速览

Hermes Agent 于 2026-12-01 发布 canary 版本 `v0.23.5+canary.20261201T024413Z`，持续推送 macOS Apple Silicon 桌面端构建。过去 24 小时社区围绕 **凭据池隔离、密钥脱敏误伤、容器环境变量保留及多供应商认证适配** 展开密集修复，共计 13 条 Issue 更新与 50 条 PR 活动，安全与认证类问题成为核心关注点。

## 2. 版本发布

| 版本 | 发布时间 | 平台/架构 | 下载 |
|------|---------|----------|------|
| `canary.20261201T024413Z-v0.23.5` | 2026-12-01 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousre...) |
| `canary.20261130T232922Z-v0.23.5` | 2026-11-30 | macOS Apple Silicon (M-series) | [DMG](https://hermes-assets.nousre...) |

**更新要点：** 当前为 Canary 频道持续构建，主要面向桌面端用户。具体变更日志未在 Release 说明中详细列出，建议通过 GitHub Releases 页面查看完整构建元数据。

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态/优先级 | 关注理由 | 链接 |
|---|------|------------|---------|------|
| #162644 | Secret masking 会连带移除 `; \| &&` 等 shell 连接符，导致审批卡片上两条命令被误读为一条 | OPEN / P3 / security | 新开安全类 Issue，直接影响终端命令审批的准确性，存在误操作风险 | [查看](https://github.com/NousResearch/hermes-agent/issues/162644) |
| #69738 | `/reload` 会删除 Docker 容器注入的环境变量（`-e` / `env_file`） | CLOSED / P2 | 容器化部署场景高频痛点，与 PR #162321 形成修复闭环 | [查看](https://github.com/NousResearch/hermes-agent/issues/69738) |
| #141960 | `_SECRET_HEADER_RE` 会误伤 shell 变量引用（`${K}`、`$TOKEN`、`$(…)`），导致工具输出命令被损坏 | CLOSED / P2 | 密钥脱敏逻辑过于激进，影响命令回显与调试体验 | [查看](https://github.com/NousResearch/hermes-agent/issues/141960) |
| #141875 | 技能文档 `native-mcp.md` 中的示例 Token 被自身脱敏器“吃掉” | CLOSED / P2 | 暴露文档示例与安全红线的冲突，需替换为不可被误伤的占位符 | [查看](https://github.com/NousResearch/hermes-agent/issues/141875) |
| #75479 | 定价/会计代码路径在 `/models` 探测时遗漏 `api_key`，导致 LiteLLM 等鉴权供应商返回 401 | CLOSED / P3 / billing | 涉及计费与元数据探测，对多供应商网关环境影响较大 | [查看](https://github.com/NousResearch/hermes-agent/issues/75479) |
| #96529 | 密钥脱敏层会重写 `Authorization: Bearer` 后的模板占位符，导致 `read_file`/`grep` 结果损坏 | CLOSED / P2 / security-boundary | 与 PR #162313 关联，属于“自红action”类安全缺陷 | [查看](https://github.com/NousResearch/hermes-agent/issues/96529) |
| #149695 | Dashboard 命名 Profile 丢失 `model.base_url`，回退到 OpenRouter 默认地址 | CLOSED / P3 / profiles | 多 Profile 与环境变量优先级混淆，影响区域端点配置 | [查看](https://github.com/NousResearch/hermes-agent/issues/149695) |
| #143023 | `hermes doctor` 忽略 `ANTHROPIC_BASE_URL`，在自定义网关下误报 API Key 无效 | CLOSED / P2 / install-update | 诊断工具与实际代理路径不一致，误导用户排查 | [查看](https://github.com/NousResearch/hermes-agent/issues/143023) |
| #118664 | `secrets bitwarden sync --apply` 忽略 `override_existing`，强制覆盖已存在变量 | CLOSED / P3 / compatibility | 干运行与实际应用行为不一致，可能导致秘密意外覆盖 | [查看](https://github.com/NousResearch/hermes-agent/issues/118664) |
| #158099 | `hermes serve` 多路复用下，TUI 会话恢复时会对自定义端点发送未鉴权的模型元数据探测（401 突发） | CLOSED / P2 / sessions | 桌面端 WebSocket 重连时的认证缺失，会造成端点日志噪声 | [查看](https://github.com/NousResearch/hermes-agent/issues/158099) |

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心修复/功能 | 链接 |
|---|------|------|--------------|------|
| #162393 | fix(credential-pool): 单个 Codex 登录失败不再连带下线 sibling 登录 | OPEN / P2 | 修复凭据池中登录互相牵连的问题，仅退出实际被拒绝的登录，并增加并发刷新保护 | [查看](https://github.com/NousResearch/hermes-agent/pull/162393) |
| #162214 | fix(auth): Kimi Code 和 Z.AI 密钥保存到实际可用的端点 | OPEN / P2 / hold | 修正 `hermes auth add` 保存端点错误，使密钥指向实际工作端点而非通用端点 | [查看](https://github.com/NousResearch/hermes-agent/pull/162214) |
| #162364 | Accounts 标签页现正确显示终端 Anthropic 登录为 Connected | CLOSED / P3 / dashboard | 修复本地 Anthropic 登录状态在 Dashboard 上错误显示为“未连接” | [查看](https://github.com/NousResearch/hermes-agent/pull/162364) |
| #162438 | 手机登录标签页回调被打开两次时，提示“已登录”而非 `invalid_grant` | CLOSED / P3 | 修复 Android 应用浏览器登录回调重复访问导致的误报错误 | [查看](https://github.com/NousResearch/hermes-agent/pull/162438) |
| #162307 | fix(doctor): 凭据行检查实际轮次使用的密钥来源 | OPEN / P2 / install-update | 修复 `hermes doctor` 误读 `.env` 模板注释行，导致诊断结果不可信 | [查看](https://github.com/NousResearch/hermes-agent/pull/162307) |
| #162403 | fix(vault): 未响应的保存登录提示报告为不可用，而非用户拒绝 | CLOSED / P3 | 修复无客户端或无人响应时，工具错误告知 Agent 用户已拒绝保存 | [查看](https://github.com/NousResearch/hermes-agent/pull/162403) |
| #162338 | fix(secrets): bitwarden sync --apply 遵守 `override_existing` | CLOSED / P3 | 使 `--apply` 行为与预览一致，不再覆盖已存在的变量 | [查看](https://github.com/NousResearch/hermes-agent/pull/162338) |
| #162333 | Model metadata 探测发送配置中声明的密钥和请求头 | CLOSED / P2 / billing | 修复元数据查询缺少认证信息导致端点返回 401 的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/162333) |
| #162321 | `/reload` 保留容器启动时携带的凭据 | CLOSED / P2 | 修复 Docker 环境下 `/reload` 删除 `docker -e` / `env_file` 注入的环境变量 | [查看](https://github.com/NousResearch/hermes-agent/pull/162321) |
| #162313 | 配置和命令中仅引用密钥名称的内容不再被工具输出脱敏 scrambling | CLOSED / P2 / security-boundary | 修复 `Bearer ${MY_KEY}` 等引用被误伤为 `${MCP_...KEY}`，避免“自修复”写回损坏 | [查看](https://github.com/NousResearch/hermes-agent/pull/162313) |

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 分布来看，社区关注度呈现以下趋势：

1. **密钥脱敏与安全边界（Secret Redaction / Security Boundary）**  
   多个 Issue（#162644、#96529、#133402、#141960）集中于脱敏器误伤 shell 变量引用、模板占位符及命令连接符，说明用户对“安全与可用性平衡”要求提高，期望脱敏逻辑更精准、可配置。

2. **多供应商认证与端点适配（Multi-Provider Auth / Endpoint）**  
   Kimi/Z.AI、Anthropic、OpenRouter、Bedrock、LiteLLM 等供应商的 API Key 存储、Base URL 优先级及 `/models` 探测认证问题频繁出现，反映跨供应商配置复杂度是当前主要摩擦点。

3. **容器化与桌面端部署体验（Container / Desktop）**  
   `/reload` 删除容器环境变量（#69738/#162321）、TUI 会话恢复触发未鉴权探测（#158099）、hosted TUI 无法渲染保存卡片（#135420），表明 Docker 与桌面端集成仍需打磨。

4. **凭据池与登录生命周期管理（Credential Pool / Auth Lifecycle）**  
   PR #162393、#162392 聚焦 Codex 登录池的故障隔离与轮转，说明多账号并发与登录失效恢复是高级用户关注的核心。

5. **插件生态与社区贡献（Plugin Catalog）**  
   #149189（hermes-spendguard）与 #149016（hermes-gazette

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-02)

## 今日速览

OpenClaw 社区今日围绕 **v2026.11.13 版本** 的后续修复与稳定性优化展开活跃讨论。安全与数据完整性成为核心关注点，Matrix E2EE 加密存储异常及 Discord 自动化请求者缺失等高优先级问题引发社区广泛关注；同时，移动端体验、插件机制及大规模会话性能优化持续获得开发者关注。

## 版本发布

**OpenClaw v2026.11.13** 已发布，本次版本包含 **706 个提交、511 个 PR、54 名贡献者** 的贡献。Release notes 与 Changelog 内容保持一致，详细更新内容可参考 [Release notes](https://docs.openclaw.ai/releases/20)。

## 社区热点 Issues

以下是过去 24 小时内更新最活跃、影响最显著的 10 个 Issue：

| # | 标题 | 优先级/标签 | 核心问题 | 为何重要 | 链接 |
|---|------|------------|---------|---------|------|
| #196512 | Matrix: reload or stop during account startup leaves E2EE crypto stores refused | P1, impact:data-loss, platinum hermit | Matrix 账户启动期间配置重载或网关停止会导致 E2EE 加密存储进入不可恢复的拒绝状态，需手动执行恢复命令 | 涉及端到端加密数据安全与账户可用性，属高优先级数据丢失风险 | [查看 Issue](https://github.com/openclaw/openclaw/issues/196512) |
| #210258 | Discord-created automation saves its origin but omits the authenticated requester | P2, impact:security, gold shrimp | Discord  guild 线程中创建的账号绑定自动化保留了来源，但遗漏了经过身份验证的请求者身份 | 影响自动化任务的权限校验与审计追溯，存在安全隐患 | [查看 Issue](https://github.com/openclaw/openclaw/issues/210258) |
| #210296 | Timing refit capture fails on large log batches | P2, clawsweeper:intake:bug | 大规模日志批次的时序拟合捕获在合并原始观测为单一 JSON 字符串时失败，抛出 `Invalid string length` | 影响 CI/性能分析流水线的可用性，大规模日志场景下不可用 | [查看 Issue](https://github.com/openclaw/openclaw/issues/210296) |
| #207975 | Model fallback stops after a browser page read and a billing error | P2, impact:auth-provider, diamond lobster | 浏览器页面读取后若主模型返回计费错误，配置的备用模型不会被调用，导致对话中断 | 核心模型降级机制失效，直接影响多模型容错与用户体验 | [查看 Issue](https://github.com/openclaw/openclaw/issues/207975) |
| #210215 | Image-heavy sessions resize every history image again on every provider request | P2, diamond lobster | 每次 Provider 请求前都会重新加载并消毒会话中所有历史图片，16 MiB 缓存在约 100 张图片时出现抖动 | 多模态会话性能瓶颈，长对话场景下响应显著变慢 | [查看 Issue](https://github.com/openclaw/openclaw/issues/210215) |
| #195478 | Running turns pin every plugin in their generation | P2, needs-maintainer-review | 运行中的 Agent 轮次会锁定其生成中的所有插件，包括未调用的插件，导致无关配置写入阻塞并超时 | 插件机制并发控制缺陷，影响配置变更的实时性与系统吞吐 | [查看 Issue](https://github.com/openclaw/openclaw/issues/195478) |
| #195491 | infer model run republishes workspace plugins on every call | P2, silver shellfish | macOS 上 `openclaw infer model run` 每次调用都重新发布工作区插件树，单次提示耗时 233s 后超时失败 | 本地传输模式下插件发布开销过大，严重影响开发者本地调试效率 | [查看 Issue](https://github.com/openclaw/openclaw/issues/195491) |
| #195401 | `browser open` fails with "Session not found" when iframe/worker detaches | P2, ux-friction | Chrome 扩展中继下，页面在加载过程中创建/销毁子目标（iframe、worker）时，浏览器打开间歇性失败 | 浏览器自动化工具在复杂页面上的稳定性问题 | [查看 Issue](https://github.com/openclaw/openclaw/issues/195401) |
| #195456 | Android composer chip shows the raw model id when catalog is cleared | P2, ux-friction, diamond lobster | Android 端聊天目录清空后，作曲家芯片会显示原始模型 ID 而非模型别名 | 移动端 UI 体验缺陷，影响模型选择的直观性 | [查看 Issue](https://github.com/openclaw/openclaw/issues/195456) |
| #210288 | How should a registered provider-only plugin be updated? | P2, needs-product-decision | 仅注册 Provider 的私有插件在打包时因不暴露工具或 UI 特性而失败 | 插件生态扩展性问题，涉及插件打包与生命周期管理 | [查看 Issue](https://github.com/openclaw/openclaw/issues/210288) |

## 重要 PR 进展

以下是近期合并或待审核的 10 个重要 Pull Request：

| # | 标题 | 作者 | 功能/修复内容 | 状态 | 链接 |
|---|------|------|-------------|------|------|
| #210306 | fix: retain the requester on automations created in Discord guilds | @daniel-lxs | 修复 Discord  guild 中创建的自动化任务丢失请求者身份，确保频道编辑权限检查可正常进行 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210306) |
| #210301 | fix(ci): stream large timing captures and replay | @vincentkoc | 修复时序采集器在合并大量原始观测为单一 JSON 字符串时中止，支持流式读取大规模捕获数据 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210301) |
| #210125 | fix: limit repeated actions by opted-in tools during agent retry loops | @rogerallen1 | 限制 Agent 重试循环中可选工具的重复执行次数，防止文件写入、外部自动化等副作用无限重复 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210125) |
| #210018 | fix: keep rejected Claude drafts out of chat history | @roboclaw-bot | 防止被 Claude Code Stop hook 拒绝的草稿被保存为助手回复进入聊天历史 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210018) |
| #210285 | fix: retry the failed step when installing a plugin from the catalog | @Patrick-Erichsen | 目录安装插件时若激活步骤因上一代仍忙碌而失败，新增“重试”按钮 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210285) |
| #207976 | fix: let a fallback model finish after a browser page read | @daniel-lxs | 修复浏览器页面读取后计费错误导致备用模型无法完成回复的问题 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/207976) |
| #210307 | fix(active-memory): recognize Chinese outcome questions as recall intent | @ruel225 | 将中文结果追问（如“刚才…最后是怎么处理的？”）识别为回溯意图，启用深度回溯 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210307) |
| #209922 | fix(ios): show the loading skeleton instead of old cached sessions after reconnecting | @Akhrameev | iOS 重新连接网关后显示加载骨架屏，而非未确认的离线缓存会话 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/209922) |
| #210294 | chore: remove source and test line-count limits | @roboclaw-bot | 移除源代码和测试文件的行数限制，避免开发者为满足检查而拆分代码 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210294) |
| #210252 | feat: transcribe voice notes with Fish Audio | @Tosko4 | 为 Fish Audio 插件新增语音笔记转录能力，支持 `transcribe-1-pro` 模型 | OPEN | [查看 PR](https://github.com/openclaw/openclaw/pull/210252) |

## 功能需求趋势

从本周 Issues 与 PR 中可提炼出以下社区关注方向：

1. **安全与身份审计**：Discord 自动化请求者缺失、Matrix E2EE 加密存储异常等问题显示，社区对跨平台身份绑定与加密数据完整性的要求日益提高。
2. **多模态与长会话性能**：图片密集型会话的缓存抖动、浏览器子目标脱离导致的会话丢失，反映开发者希望在长对话、多图片及复杂 Web 场景下获得更稳定的性能表现。
3. **插件生态与本地开发体验**：仅 Provider 插件打包失败、本地传输下插件树重复发布导致超时，表明插件生命周期管理与本地调试链路仍需优化。
4. **移动端与跨平台一致性**：Android 模型别名显示、iOS 缓存会话与搜索索引同步等问题，显示社区对移动端原生体验与跨端状态一致性的关注。
5. **本地化与自然语言理解**：中文回溯意图识别被纳入修复计划，说明非英语语境下的自然语言理解正在成为产品化重点。

## 开发者关注点

- **高优先级 Bug 积压**：多个 P1/P2 问题（如 Matrix E2EE 状态损坏、模型降级失效）已悬而未决，社区期待维护者尽快给出修复路径或临时 workaround。
- **CI 与大规模数据处理**：时序捕获在大日志批次下的单字符

:::
