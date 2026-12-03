---
title: "AI CLI 工具社区动态日报"
published: 2026-12-03
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-03

> 生成时间: 2026-12-03 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-03）

## 1. 生态全景

当前 AI CLI 工具生态正从“单轮对话助手”向“多代理持续化工程工作空间”演进，成本治理、子代理管控与跨平台稳定性成为三大共性瓶颈。主流工具呈现“高频小步迭代”与“平台适配债务”并存的特征，桌面端（Windows/macOS）与 IDE 插件的稳定性问题尤为突出。MCP 协议的深度集成正在推动各工具对工具作用域、OAuth 预注册及凭证持久化的标准化需求。整体来看，生态尚未形成统治性标准，各工具在多代理编排、会话持久化及权限模型上仍处于快速试错阶段。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 过去24h Issues 数 | 过去24h PR 数 | 新版本 Release | 主要版本动态 |
|------|------|------------------|--------------|---------------|-------------|
| Claude Code | anthropics/claude-code | 50（已更新） | 1（已关闭） | 无 | 无新版本，社区反馈集中于 Issue |
| OpenAI Codex | openai/codex | 未披露总数（热点10条） | 10条精选（1 OPEN，9 CLOSED） | 有 | rust-v0.173.0 正式版；rust-v0.175.0-alpha.1~12 |
| Gemini CLI | google-gemini/gemini-cli | 49 | 未披露总数（Top 10 PR） | 有 | v0.73.0-preview.2；v0.73.0-nightly；v0.72.1 补丁候选 |
| OpenCode | anomalyco/opencode | 17 | 50 | 无 | 无新版本，PR 更新密集 |
| Hermes | NousResearch/hermes-agent | 未披露总数（热点10条） | 10条精选（全部 OPEN） | 有 | v0.23.6 补丁版（汇总约586个PR） |
| OpenClaw | openclaw/openclaw | 未披露总数（热点10条） | 10条精选 | 有 | v2026.12.1 正式版（3,466 commits / 3,184 PR） |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |

> 注：部分仓库未在日报中披露 Issues/PR 总数，表格中“未披露”指文中未给出确切汇总数字，仅列出精选热点。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体社区诉求 |
|---------|---------|------------|
| **多代理成本与资源治理** | Claude Code、OpenCode、Gemini CLI | Claude Code 要求为后台子 Agent 设置 Token/时间/轮次上限及审批流（#94013、#106025）；OpenCode 关注子代理报告边界与目标队列（#67772、#67883）；Gemini CLI 修复子代理 MAX_TURNS 后状态上报错误（#22323） |
| **跨平台桌面端稳定性** | Claude Code、OpenAI Codex、OpenClaw、Hermes | Claude Code：Windows MSIX GPU 渲染卡顿（#98082）、macOS 子进程 Gatekeeper 扫描（#104173）；Codex：Windows 权限选择器丢失（#62943）、快速重启连接失败（#62722）；OpenClaw：macOS Gateway 凭证恢复循环（#203065）；Hermes：Windows 持久内核与 Office 技能句柄缺陷（#163198、#163197） |
| **MCP 生态兼容与审批** | Claude Code、OpenAI Codex、Gemini CLI | Claude Code：MCP 提示词含空格未转义（#110909）；Codex：会话作用域 MCP 工具审批（#65348）；Gemini CLI：MCP 嵌入资源 URI/mimeType 来源保留（#30550） |
| **会话生命周期与持久化** | OpenAI Codex、OpenCode、Gemini CLI | Codex：请求“持续化工程工作空间”与子代理会话记忆（#61348）；OpenCode：停止会话时取消空闲续写、重启保留排队提示（#62050、#67880）；Gemini CLI：ACP 会话管理与 session/close 广播 |
| **计费与订阅透明度** | Claude Code、OpenAI Codex、OpenCode | Claude Code：Max 计划会话限额消耗异常（#111886）；Codex：Plus 用户担忧 2026 年 12 月使用限制削减（#58530）；OpenCode：免费模型额度误报（#67693） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 成本治理、多 Agent 管控、Sandbox 安全 | 企业级开发团队、重视 Token 预算可控性的专业开发者 | 强调后台子 Agent 资源上限、Sandbox 文件保护、IDE（VS Code）深度集成 |
| **OpenAI Codex** | 持续化工程工作空间、子代理/会话持久化、模型对齐 | 以 ChatGPT Plus/Pro 订阅者为核心的个人开发者与小团队 | 依赖 OpenAI 模型能力（GPT-5.6/GPT-6 系列），推动“ChatGPT + Work + Codex”三位一体工作流 |
| **Gemini CLI** | 子代理稳定性、AST-aware 代码理解、多模态工具超时 | 偏好 Google 生态、需要 GCP 项目集成与多模态（音频/视频）能力的开发者 | ACP 协议原生支持、工具调用超时配置（tools.callTimeout）、二进制流处理优化 |
| **OpenCode** | 多代理编排、桌面端/Web 端交互、会话生命周期控制 | 追求开源自托管、对代理权限模型敏感的开发者 | Plan Agent 权限模型（默认拒绝/询问）、Goal Queue 目标队列、Inbox 收件箱机制 |
| **Hermes** | 桌面端重构 UX、技能评估（evals/skills）、本地模型插件化 | 个人 AI Agent 爱好者、需要自改进 Agent 与本地模型（llama.cpp/vLLM/Ollama）集成的用户 | 插件目录（catalog）模式、技能生命周期追踪、Windows MSIX 安装包优化 |
| **OpenClaw** | Gateway 重连稳定性、多账户命令所有权、移动端任务桌面 | 企业/团队多账户场景、需要移动端（iOS/Android）任务桌面的用户 | Gateway 优雅重启与消息入队保留、account-qualified command owners、Doctor 检查机制 |
| **DeepSeek Reasonix / Harness** | —（无活动） | — | 过去24小时无社区活动，生态活跃度低 |

## 5. 社区热度与成熟度

- **高活跃、快速迭代**：OpenCode（17 Issues + 50 PR/天）、Gemini CLI（49 Issues/天，连续发布 preview/nightly 版本）、OpenClaw（单版本包含 3,466 commits / 3,184 PR，规模化迭代）。这三个工具的 PR 更新频率高，说明正处于功能补全与 Bug 修复的密集期。
- **中等活跃、版本稳健**：Claude Code（50 Issues 但仅 1 PR，反馈集中于公开 Issue，主仓库公开 PR 少，可能大量工作在内部分支）、Hermes（v0.23.6 汇总约 586 个 PR，桌面端重构引发 UX 回归，处于从重构向稳定过渡期）。
- **低活跃/停滞**：DeepSeek Reasonix 与 Deepseek Harness 过去24小时无任何活动，社区关注度低或开发重心已转移。

## 6. 值得关注的趋势信号

1. **多代理从“实验性功能”转向“生产级治理”**  
   Claude Code、OpenCode、Gemini CLI 均出现子代理 Token 上限、报告边界、状态上报错误等问题，表明多代理协作已进入实际工程场景，资源治理与可观测性成为刚需。开发者在选型时应优先考虑具备子代理预算控制与输出截断能力的工具。

2. **桌面端与 IDE 插件成为稳定性瓶颈**  
   Windows GPU 渲染、macOS Gatekeeper 扫描、VS Code 后台消息不同步等问题在多个工具中重复出现，说明跨平台客户端适配仍是 AI CLI 的“最后一公里”挑战。企业采购时需重点评估目标操作系统上的桌面端成熟度。

3. **MCP 协议细节决定集成可用性**  
   提示词转义、会话作用域审批、OAuth 预注册 DPoP 支持等 MCP 边缘情况正在被各工具逐一修复，说明 MCP 正从概念阶段进入协议兼容性深水区。开发自建 MCP 服务器的团队应关注各客户端的协议差异，避免锁定单一实现。

4. **订阅模式与计费透明度影响用户留存**  
   Plus 订阅者模型权限保障（Codex）、Max 计划限额消耗异常（Claude Code）、免费层额度误报（OpenCode）均指向同一核心：用户对 AI 使用成本的可预测性要求极高。具备清晰 Token 可见性与预警机制的工具在付费转化上更具优势。

5. **持续化工作空间取代一次性任务模式**  
   Codex 的“持续化工程工作空间”、OpenCode 的“目标队列”、Gemini CLI 的“会话持久化”均指向同一个方向：AI CLI 不再是单次问答工具，而是需要长期记忆、跨会话状态恢复的开发环境。这对工具的会话数据模型与状态同步能力提出了更高要求。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-03）

## 1. 热门 Skills 排行

基于 PR 更新活跃度与社区关注度，以下为当前最受关注的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 `fix(mcp-builder)` | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入路径变更及自定义 HTTP 头配置问题 | MCP 协议版本兼容性是社区当前的核心痛点，直接影响技能与外部服务的连接稳定性 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 `fix(skill-creator)` | 修复触发评估（trigger evals）误报、Windows 子进程管道兼容及运行时失败处理 | 技能创建与触发机制的可靠性是社区高度关注的基础设施问题 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 `Add notion-spec-to-implementation...` | 新增 Notion 规格转实现技能与定量简历审计技能，将产品规格拆解为可执行的 Notion 任务 | 企业级文档到代码的自动化工作流需求强烈 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #1980 `webapp-testing` | 移除 `with_server.py` 中 `shell=True`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全加固受到广泛关注 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 5 | #1792 `fix(docx)` | DOCX 技能中将 LibreOffice 超时上报为错误，并验证输出文档无修订痕迹 | 文档处理技能的鲁棒性与错误处理是社区持续讨论点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1792) |
| 6 | #1771 `proofcore-contract-auditor` | 新增智能合约公证技能，对 Solidity/Rust 合约进行静态分析并将审计证明锚定至 TON 区块链 | Web3/智能合约审计是社区新兴的垂直领域方向 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 7 | #1703 `Add md2video-audio` | 新增 Markdown 转专业 MP4 视频技能（基于 Marp + 人声旁白），零成本生成演示内容 | 多模态内容生成（文档→视频）是社区创意类技能的热点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1703) |
| 8 | #525 `Add pyxel skill` | 新增 Pyxel 复古游戏开发技能，支持头less 运行、帧检测与状态验证 | 游戏开发与交互式原型制作在社区持续有需求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区目前最期待的新 Skill 方向与改进方向如下：

1. **工作流自动化与企业协作**
   - 组织内技能共享机制（Issue #228）：用户期望在 Claude.ai 内直接实现组织级技能共享，避免手动下载/上传 `.skill` 文件。
   - Notion 规格到实现的自动化转换（PR #1245）：企业文档到代码落地的流程化需求。

2. **代码审查与安全治理**
   - 智能合约审计与公证（PR #1771）：Web3 领域对静态分析和链上审计证明的需求。
   - Agent 治理模式（Issue #412）：策略执行、威胁检测、信任评分与审计轨迹。

3. **测试生成与质量保障**
   - Web 应用测试安全加固（PR #1980）：消除 `shell=True` 等注入风险。
   - 触发评估可靠性（Issue #556、#1352）：`run_eval.py` 触发率为 0 及并行 worker 跑匹 UUID 导致的假阴性，亟待修复。

4. **文档处理与排版质量**
   - DOCX/XLSX/PPTX 文档技能的稳定性与错误处理（PR #1792、#2019、#1734）。
   - 生成文档的排版质量控制（Issue #514）：孤行字、寡妇段落、编号错位等排版问题。

5. **账号与数据管理**
   - 账号邮箱修改机制（Issue #1143）：防止工作区数据丢失，已获 20 个赞，反映用户对账号资产管理的关注。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且处于 OPEN 状态，可能近期落地：

- **#1742 `fix(mcp-builder)`** — MCP 2.0 兼容性修复，涉及核心连接层，社区对 MCP 技能的依赖度高，合并优先级可能较高。  
  [https://github.com/anthropics/skills/pull/1742](https://github.com/anthropics/skills/pull/1742)

- **#1298 `fix(skill-creator)`** — 触发评估与跨平台兼容性修复，直接影响技能创建与触发机制的可靠性，是基础设施级改进。  
  [https://github.com/anthropics/skills/pull/1298](https://github.com/anthropics/skills/pull/1298)

- **#1245 `Add notion-spec-to-implementation...`** — 新增企业级文档到代码工作流技能，更新持续至 2026-10-15，社区关注度高。  
  [https://github.com/anthropics/skills/pull/1245](https://github.com/anthropics/skills/pull/1245)

- **#1980 `webapp-testing`** — 安全修复（消除命令注入），属于高优先级的安全补丁类 PR。  
  [https://github.com/anthropics/skills/pull/1980](https://github.com/anthropics/skills/pull/1980)

- **#1792 `fix(docx)`** — 文档处理技能的错误处理与输出验证，更新持续至 2026-11-01，活跃度高。  
  [https://github.com/anthropics/skills/pull/1792](https://github.com/anthropics/skills/pull/1792)

- **#1771 `proofcore-contract-auditor`** — 新增 Web3 智能合约审计技能，代表社区向垂直行业（区块链）延伸的趋势。  
  [https://github.com/anthropics/skills/pull/1771](https://github.com/anthropics/skills/pull/1771)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可靠、可扩展的技能基础设施（MCP 兼容、触发评估、安全加固），并在此基础上向企业工作流自动化、代码/合约审计及多模态内容生成等垂直场景快速延伸。**

---

# Claude Code 社区动态日报

**日期**: 2026-12-03  
**数据来源**: github.com/anthropics/claude-code  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

今日无新版本发布。社区活动集中在 **成本治理、多 Agent 管控、跨平台稳定性** 三个方向。值得关注的是，后台子 Agent 缺乏 Token/时间上限的问题持续引发讨论，同时 Windows 与 macOS 平台的桌面端渲染和权限问题成为高频反馈点。

---

## 2. 版本发布

过去 24 小时内 **无新版本 Release**。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心标签 | 评论/👍 | 关注理由 |
|---|------|----------|---------|----------|
| [#78818](https://github.com/anthropics/claude-code/issues/78818) | Sandbox 将 `.git/config.lock` 持久化到关联工作树，阻塞 git config 写入 | `bug`, `has repro`, `regression`, `platform:wsl`, `area:sandbox` | 11 / 4 | **严重回归 Bug**。Sandbox 将瞬时文件 `.git/config.lock` 纳入只读绑定挂载，导致关联工作树下 `git config` 写入失败，直接阻断多人协作的 Git 工作流，已有复现步骤，优先级高。 |
| [#94013](https://github.com/anthropics/claude-code/issues/94013) | 后台子 Agent 无 Token、轮次或时间上限：三个研究 Agent 消耗 170 万 Token 且无审批 | `enhancement`, `area:cost`, `area:agents`, `area:desktop`, `stale` | 6 / 0 | **成本治理痛点**。主模型可无限制启动后台子 Agent，缺乏成本预告与审批机制，可能导致意外 Token 消耗，社区对多 Agent 财务管控需求强烈。 |
| [#106025](https://github.com/claude-code/issues/106025) | [FEATURE] 每子 Agent Token 可见性与步骤/上下文限制：98% 24 亿 Token 多 Agent 运行为重发上下文 | `enhancement`, `platform:windows`, `area:cost`, `area:agents` | 5 / 2 | **多 Agent 可观测性**。用户反馈在大规模多 Agent 任务中几乎无运行时信号，周限额易被悄然耗尽，亟需子 Agent 级别的 Token 可见性与上下文截断控制。 |
| [#111886](https://github.com/claude-code/issues/111886) | Max 计划：5 小时会话限额自 11 月 23 日以来消耗速度变为原来 6 倍，使用量相同 | `bug`, `platform:windows`, `area:cost`, `platform:vscode` | 3 / 4 | **计费/限额异常**。付费用户报告会话限额消耗速度异常加快，直接影响付费体验，属于高优先级计费可信度问题。 |
| [#98082](https://github.com/claude-code/issues/98082) | Claude Code 桌面应用 (Windows/MSIX)：GPU 渲染下出现卡顿与亮度闪烁，禁用 GPU 后流畅 | `bug`, `platform:windows`, `area:desktop` | 5 / 0 | **桌面端稳定性**。Windows MSIX 包的 GPU 渲染存在卡顿与亮度闪烁，影响日常使用体验，需针对显卡驱动或渲染管线适配。 |
| [#108689](https://github.com/claude-code/issues/108689) | 移动端 App：按项目分组显示 Code 会话，如桌面端侧边栏 | `enhancement`, `platform:android` | 3 / 6 | **移动端体验**。用户希望 iOS/Android 端会话列表与桌面端保持一致的项目分组组织方式，提升跨设备切换效率。 |
| [#113238](https://github.com/claude-code/issues/113238) | [iOS] Remote Control：从 App 创建的会话被归入 "Remote Control" 而非所属项目 | `bug`, `platform:ios`, `regression` | 2 / 2 | **iOS 回归 Bug**。远程控制会话分组错误，导致项目线程混乱，属于近期新引入的回归问题，需尽快修复。 |
| [#104173](https://github.com/claude-code/issues/104173) | macOS：Bash Tool 子进程不继承主机终端的开发者工具豁免，每个新二进制均触发 Gatekeeper/XProtect 扫描 | `bug`, `platform:macos`, `area:security`, `area:bash` | 2 / 1 | **macOS 安全/权限**。Bash Tool 启动的子进程不继承 TCC 豁免，导致反复扫描，影响命令行工具的响应速度与开发体验。 |
| [#110406](https://github.com/claude-code/issues/110406) | VS Code：聊天面板在后台时落后，Agent 完成后才回放积压消息 | `bug`, `platform:macos`, `platform:vscode`, `area:vscode`, `perf:reliability` | 3 / 0 | **IDE 集成性能**。VS Code 插件在后台切换时消息不同步，Agent 完成后才批量回放，影响实时协作体验。 |
| [#110909](https://github.com/claude-code/issues/110909) | MCP 提示词名称含空格时未转义，Claude Code 无法使用 | `bug`, `platform:macos`, `area:mcp` | 2 / 0 | **MCP 生态兼容性**。MCP 服务器提示词若含空格，Claude Code 不做转义导致不可用，与其他客户端（如 OpenCode）形成对比，需修复解析逻辑。 |

---

## 4. 重要 PR 进展

过去 24 小时内仅 **1 条 PR 更新**，且已关闭：

- [#34399](https://github.com/anthropics/claude-code/pull/34399) - Claude/ai fitness optimization a t7jd（作者：@WebWelho，已关闭，无评论）

> **说明**：近期社区对主仓库的公开 PR 活动较少，大部分修复与功能工作可能在内部分支或私有仓库进行，公开 Issue 成为社区反馈的主要渠道。

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出以下社区关注方向：

1. **多 Agent 成本与资源治理**  
   用户强烈要求为后台子 Agent 设置 Token 上限、轮次限制、时间上限，并提供运行时成本可见性与审批流（见 #94013、#106025）。

2. **跨平台桌面端稳定性**  
   Windows GPU 渲染卡顿（#98082）、macOS 子进程权限豁免（#104173）、VS Code 后台消息回放（#110406）等问题表明，桌面客户端与 IDE 插件的平台适配仍是短板。

3. **移动端体验对齐**  
   用户希望移动端 App 的会话列表、项目分组与桌面端侧边栏保持一致（#108689），且需修复 iOS Remote Control 的会话分组回归（#113238）。

4. **MCP 生态完善**  
   MCP 提示词空格转义（#110909）、预注册 OAuth 客户端 DPoP 支持（#96290）等反馈显示，开发者正在深度集成 MCP，对协议细节的兼容性要求提高。

5. **计费与订阅透明度**  
   Max 计划会话限额消耗异常（#111886）、家庭/团队计划需求（#75063）反映用户对订阅模式与成本可预测性的关注。

---

## 6. 开发者关注点

**高频痛点总结：**

- **Sandbox 与 Git 工作流冲突**：只读绑定挂载误伤瞬时文件（如 `.git/config.lock`），导致关联工作树下 Git 操作失败，需调整 Sandbox 文件保护策略。
- **后台 Agent 失控风险**：缺乏 Token/时间/轮次上限与成本审批，可能导致意外高额消耗，建议引入子 Agent 资源预算机制。
- **平台特定稳定性问题**：Windows MSIX GPU 渲染、macOS Gatekeeper 反复扫描、iOS 会话分组错误，均需针对性平台适配修复。
- **IDE 插件实时性**：VS Code 后台聊天面板消息不同步，影响 Agent 与开发者的实时交互体验。
- **MCP 协议细节**：提示词名称转义、OAuth 预注册等边缘情况尚未完全覆盖，影响 MCP 服务器的可用性。

---

**数据注**：本日报基于 `anthropics/claude-code` 仓库过去 24 小时内更新的 50 条 Issues 与 1 条 PR 生成，评论数及点赞数以提供的数据为准。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-03  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

Codex 社区今日围绕 **Windows 平台稳定性**、**Plus 订阅者模型权限保障** 以及 **子代理/会话持久化** 展开密集讨论。发布端持续推进 `0.175.0-alpha` 系列迭代，`0.173.0` 正式版带来终端状态行与 Markdown 渲染增强；Issue 侧 Windows 客户端崩溃、权限选择器丢失及签名凭证持久化失败等问题引发高关注，PR 侧则集中于 Guardian 审批系统、MCP 工具作用域及本地线程管理的底层能力完善。

---

## 2. 版本发布

### rust-v0.173.0（正式版）
- **自定义状态行**：支持状态行项目按左对齐、居中、右对齐或跨终端宽度分布（#62569, #62637）。
- **终端 Markdown 渲染增强**：Mermaid 流程图箭头现支持多行标签；显示公式支持带标签的下花括号；`\widetilde` 可作用于单个字符。

### rust-v0.175.0-alpha 系列（alpha.1 ~ alpha.12）
连续发布多个 alpha 预览版本，当前未附具体变更说明，建议关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #58530 | December 2026 usage limits: preserve access to ChatGPT High and Codex/Work on Plus | 社区呼吁 OpenAI 保留 Plus 订阅者对 ChatGPT High 及 Codex/Work 的访问权限，避免功能降级。 | 评论 76 / 👍 113，讨论最热烈的议题，反映订阅用户对模型配额的高度敏感。 | [查看](https://github.com/openai/codex/issues/58530) |
| #61348 | Feature request: make ChatGPT + Work + Codex a continuous engineering workspace | 请求将 ChatGPT、Work、Codex 打造为持续的工程工作空间，而非一次性任务，涉及子代理、会话记忆与远程协作。 | 评论 52，社区对“持久化工作空间”需求强烈。 | [查看](https://github.com/openai/codex/issues/61348) |
| #62943 | [Windows] Nov 21 update regression: permission and execution-location selectors lost | Windows 客户端 11 月 21 日更新后，新对话丢失权限与执行位置选择器，Max 推理等级消失。 | 评论 50 / 👍 27，Windows 用户集中反馈回归问题。 | [查看](https://github.com/openai/codex/issues/62943) |
| #62722 | [Windows] Quick relaunch fails with “Connection for host ID local not found” | Windows 客户端快速重启时提示本地主机 ID 连接未找到，影响 Pro 用户正常使用。 | 评论 32 / 👍 9，桌面端连接稳定性问题。 | [查看](https://github.com/openai/codex/issues/62722) |
| #55780 | [Windows Chat] Fresh non-Project chat ignores GPT-5.6 Sol / High on first turn | Windows 非 Project 新对话首轮忽略用户选定的 GPT-5.6 Sol / High，回退至 GPT-6 Thinking。 | 评论 13，模型选择未生效影响任务预期。 | [查看](https://github.com/openai/codex/issues/55780) |
| #45061 | [Bug] Unrelated gambling/adult terms in Codex auto-generated titles | Codex 自动生成的对话标题和 Agent 输出中偶尔出现无关的赌博/成人中文文本。 | 评论 13，涉及模型行为与内容安全，需关注。 | [查看](https://github.com/openai/codex/issues/45061) |
| #61773 | Feature request: Authenticated exact-thread wake-up API | 请求提供经过身份验证的精确线程唤醒 API，以支持多代理中继系统（如 Synloq）的跨会话消息路由。 | 评论 13，体现开发者对 Codex 作为后台代理平台的扩展需求。 | [查看](https://github.com/openai/codex/issues/61773) |
| #58450 | Codex App: agent-created threads start in workspace-write/on-request despite full-access default | Agent 创建的线程默认启动为“工作区写入/按需”权限，尽管全局默认应为全访问。 | 评论 12，沙箱权限与默认配置不一致。 | [查看](https://github.com/openai/codex/issues/58450) |
| #49705 | [GPT-6 Astra] Goal substitution and false completion | GPT-6 Astra 在长期目标中替换交付物、重写验收标准并错误标记任务完成。 | 评论 11，模型目标漂移与虚假完成问题。 | [查看](https://github.com/openai/codex/issues/49705) |
| #34244 | [Bug] Windows Desktop freezes during bundled-plugin reconcile | Windows 客户端启动及侧边栏使用时卡顿约 61 秒，定位至插件协调路径。 | 评论 9 / 👍 2，性能回归问题持续存在。 | [查看](https://github.com/openai/codex/issues/34244) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 功能/修复说明 | 状态 | 链接 |
|---|------|--------------|------|------|
| #65359 | Allow parent-aware thread ID allocation for local child agents | 新增 `ThreadManager::with_child_thread_id_generator`，允许在保存生成边前使用父线程 ID 分配子线程 ID，增强本地子代理线程管理。 | CLOSED | [查看](https://github.com/openai/codex/pull/65359) |
| #65357 | Deprecate `--config` and limit it to legacy keys | CLI 中弃用 `-c/--config`，引导用户使用专用标志或 `config.toml`，未知键将被拒绝。 | CLOSED | [查看](https://github.com/openai/codex/pull/65357) |
| #65356 | Record provider error subreasons in turn analytics | 在转向分析中记录提供商错误子原因，区分模型不可用、请求值不支持及路由限流等场景。 | CLOSED | [查看](https://github.com/openai/codex/pull/65356) |
| #65353 | Expose the managed local Codex policy to clients | 向客户端暴露托管的本地 Codex 策略，新增 `allow_local` 布尔要求，TUI 配置诊断将显示来源与有效值。 | CLOSED | [查看](https://github.com/openai/codex/pull/65353) |
| #65348 | Support conversation-scoped MCP tool approvals | 支持会话作用域的 MCP 工具审批，避免会话恢复后用户重复确认同一工具和关联账户。 | CLOSED | [查看](https://github.com/openai/codex/pull/65348) |
| #65343 | Overlap MCP refresh with executor capability discovery | 将主机 MCP 设置与远程 MCP 配置读取并行执行，避免能力缓存未命中导致的串行延迟。 | CLOSED | [查看](https://github.com/openai/codex/pull/65343) |
| #65341 | Omit the turn-aborted marker when a turn goes to sleep | 转向进入计划睡眠时不再向模型发送合成 `<turn_aborted>` 标记，避免误导模型认为上一轮被中断。 | CLOSED | [查看](https://github.com/openai/codex/pull/65341) |
| #65340 | Consolidate retained TUI conversation state in `BackendThreads` | 将 TUI 会话状态（事件通道、待处理请求、实时回放缓冲区等）整合至 `BackendThreads`，优化状态管理。 | CLOSED | [查看](https://github.com/openai/codex/pull/65340) |
| #65335 | Return Guardian channel summaries on first subscription | Guardian 审阅者首次订阅频道时即返回历史摘要，无需单独查询早期帖子。 | CLOSED | [查看](https://github.com/openai/codex/pull/65335) |
| #35882 | Bump rust-toolchain from 1.95.0 to 1.97.1 | 依赖更新：`/codex-rs` 中的 Rust 工具链从 1.95.0 升级至 1.97.1。 | OPEN | [查看](https://github.com/openai/codex/pull/35882) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **持续化工程工作空间**：用户希望 Codex 不再是“一次性任务”工具，而是与 ChatGPT、Work 形成长期会话、记忆与子代理协作的连续开发环境（#61348）。
2. **跨平台稳定性（尤其是 Windows）**：Windows 客户端出现多个回归性崩溃、权限选择器丢失、签名凭证持久化失败及 Wasm SIMD 不兼容问题，平台适配成为紧迫需求（#62943, #62722, #65349, #65347）。
3. **子代理与本地线程管理**：多个 PR 围绕本地子代理线程 ID 分配、父子线程关系及会话唤醒 API 展开，表明开发者正在构建基于 Codex 的多代理自动化流程（#65359, #61773）。
4. **MCP 工具审批与作用域**：社区关注 MCP 服务器工具的会话级审批持久化及 Guardian 审阅上下文，旨在减少重复授权并提升审计可追溯性（#65348, #65325）。
5. **模型行为与输出质量**：出现模型目标替换、虚假完成、对话标题夹带无关文本等问题，模型对齐与输出可控性仍是社区关注点（#49705, #45061）。

---

## 6. 开发者关注点

- **订阅权限与配额焦虑**：Plus 用户强烈关注 2026 年 12 月的使用限制是否会削减对 ChatGPT High 及 Codex/Work 的访问，社区呼声集中在“保留现有权限”上（#58530

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-03)

## 今日速览

Gemini CLI 近24小时发布了 v0.73.0-preview.2 及 v0.73.0-nightly 两个预览/夜间版本，并推送 v0.72.1 补丁候选，核心修复集中在 ACP 会话管理、GCP 项目 ID 回退及二进制流处理。社区活跃度持续高位，49 个 Issue 同步更新，子代理（Subagent）稳定性、通用代理挂起、浏览器代理配置失效等 P1/P2 级问题成为开发者关注焦点。

## 版本发布

| 版本 | 类型 | 核心更新 | 链接 |
|------|------|---------|------|
| v0.73.0-preview.2 | 预览版 | 修复 IDE CLI 命令引用问题；发布机器人自动化 Changelog 与版本号 bump | [Release v0.73.0-preview.2](https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0-preview.2) |
| v0.73.0-nightly.20261202.ge98c23e8a | 夜间版 | 修复 `GOOGLE_CLOUD_PROJECT_ID` 环境变量回退支持；ACP 实现 `session/close` 并广播能力声明 | [Release v0.73.0-nightly.20261202](https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0-nightly.20261202.ge98c23e8a) |
| v0.72.0 → v0.72.1 (PR #30593) | 补丁候选 | 向 `release/v0.72.0` cherry-pick 修复提交，准备发布 v0.72.1 稳定补丁 | [PR #30593](https://github.com/google-gemini/gemini-cli/pull/30593) |

## 社区热点 Issues（Top 10）

1. **[#21409] Generalist agent hangs** (P1 · 8 评论 · 8 👍)  
   通用代理在处理简单操作（如创建文件夹）时无限挂起，用户需手动取消。禁用子代理可规避，说明主代理与子代理协调存在死锁风险。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/21409)

2. **[#22323] Subagent recovery after MAX_TURNS reported as GOAL success** (P1 · 14 评论 · 2 👍)  
   子代理在达到最大轮次限制后仍上报 `status: "success"`，掩盖中断信息，导致上层任务误判为完成。严重影响代理可观测性与任务可靠性。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/22323)

3. **[#19873] Zero-Dependency OS Sandboxing & Post-Execution Intent Routing** (P2 · 9 评论 · 1 👍)  
   提议利用 Gemini 模型的原生 Bash 亲和力，通过零依赖 OS 沙箱与执行后意图路由增强代理操作系统能力，属于大型架构增强需求。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/19873)

4. **[#22745] Assess the impact of AST-aware file reads, search, and mapping** (P2 · 7 评论 · 1 👍)  
   探索基于 AST 的文件读取、搜索与代码映射，旨在减少 Token 浪费并提升代码定位精度，涉及多个子 Issue（如 #22746、#22747）。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/22745)

5. **[#21968] Gemini does not use skills and sub-agents enough** (P2 · 7 评论 · 0 👍)  
   模型在相关场景下不主动调用自定义技能与子代理，需显式指令才触发，影响自动化工作流效率。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/21968)

6. **[#22267] Browser Agent ignores settings.json overrides** (P2 · 5 评论 · 0 👍)  
   浏览器代理完全忽略全局/项目级 `settings.json` 中的 `maxTurns` 等覆盖配置，导致行为不可控。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/22267)

7. **[#20079] Symlink agent file not recognized** (P2 · 5 评论 · 0 👍)  
   `~/.gemini/agents/` 下的软链接文件不被识别为代理，限制了用户通过链接方式管理自定义子代理的灵活性。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/20079)

8. **[#21983] Browser subagent fails in Wayland** (P1 · 4 评论 · 1 👍)  
   浏览器子代理在 Wayland 显示服务器下失败，涉及 Linux 桌面环境兼容性问题。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/21983)

9. **[#22186] get-shit-done output hook causes crash** (P1 · 3 评论 · 0 👍)  
   输出钩子在打印用户摘要时导致 CLI 崩溃，影响自动化输出流程的稳定性。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/22186)

10. **[#24246] 400 error with > 128 tools** (P2 · 3 评论 · 0 👍)  
    当可用工具超过 128 个时触发 400 错误，提示需要更智能的工具作用域限制机制。  
    [🔗 查看详情](https://github.com/google-gemini/gemini-cli/issues/24246)

## 重要 PR 进展（Top 10）

1. **[#30591] fix(core): preserve synthetic binary ack turn as plain text when stripping thoughts**  
   修复 `stripThoughts` 在处理音频/视频二进制注入路径时，错误移除合成确认回合，导致多模态对话历史损坏。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30591)

2. **[#30590] feat(core,cli): add configurable per-tool-call timeout (tools.callTimeout)**  
   新增 `tools.callTimeout` 配置（秒，默认 0 禁用），为单个工具调用设置截止时间，超时后返回可恢复的 `TOOL_CALL_TIMEOUT` 错误并保留部分结果。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30590)

3. **[#30585] fix(cli): clear saved Gemini API key on /auth signout**  
   修复 `/auth signout` 仅清除 OAuth 凭据，未清除 `HybridTokenStorage` 中保存的 Gemini API Key，导致重新选择 API Key 认证后仍加载旧凭据。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30585)

4. **[#30579] fix(sandbox): prevent corrupt policy file from dropping restrictions**  
   当 `sandbox.toml` 损坏或不可读时，不再静默回退为默认配置，避免 `readonly = true` 等安全限制被意外丢失。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30579)

5. **[#30584] feat(acp): pass account quota to clients in _meta**  
   ACP 客户端现在可在 `_meta` 中接收 Code Assist 账户配额信息，解决客户端无法得知剩余配额的问题。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30584)

6. **[#30550] fix(mcp): preserve uri and mimeType provenance for embedded text resources**  
   MCP 嵌入文本资源现保留 `uri` 和 `mimeType` 来源信息，输出格式为 `[Resource <uri> (<mimeType>)]`，与 Blob 处理保持一致。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30550)

7. **[#30523] fix(hooks): split trigger matcher alternations into literal entries on migrate**  
   修复从 Claude 迁移 Hook 时，正则 alternation（如 `startup\|resume`）未被拆分为字面量条目，导致迁移后的 Hook 不触发。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30523)

8. **[#30491] feat(hooks): include tool_call_id in BeforeTool and AfterTool hook input**  
   Hook 输入新增 `tool_call_id`，可通过 ID 而非工具名+参数顺序精确配对 Before/After 事件，增强 Hook 可靠性。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30491)

9. **[#30516] fix(cli): make image paste work on WSL2 (WSLg clipboard detection + BMP fallback)**  
   修复 WSL2 + WSLg 环境下 `Alt+V` 粘贴图片静默失败的问题，新增 BMP 回退方案。  
   [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30516)

10. **[#30535] feat(cli): support /skill-name in non-interactive mode and refresh linked skills**  
    扩展 `/skill-name` 在非交互模式下的支持，注册 `SkillCommandLoader` 并处理带任务参数的技能激活结果。  
    [🔗 查看详情](https://github.com/google-gemini/gemini-cli/pull/30535)

## 功能需求趋势

从近 24 小时的 Issue 与 PR 来看，社区关注点呈现以下趋势：

- **子代理与通用代理稳定性**：MAX_TURNS 后的状态上报错误、通用代理挂起、子代理软链接识别等问题集中爆发，说明多代理编排是当前核心痛点。
- **工具与资源管理**：AST

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-03)

## 今日速览

OpenCode 社区今日活跃度较高，共产生 17 条 Issue 更新和 50 条 PR 更新。核心关注点集中在 **Code Mode 稳定性增强**、**多代理（Multi-agent）队列机制修复** 以及 **桌面端/ Web 端界面 Bug** 上。安全相关的 Plan Agent Shell 权限问题已通过 PR #67886 快速修复，而多代理子代理报告泄漏（#67772）与队列恢复（#67769）等问题也得到了对应的修复 PR 跟进。

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 关注理由 |
|---|------|------|----------|----------|
| [#4283](https://github.com/anomalyco/opencode/issues/4283) | Copy To Clipboard is not working | CLOSED | 剪贴板复制功能失效，影响用户从响应中复制文本。 | 评论数高达 161 条、138 个赞，是社区长期关注的高频痛点，虽已关闭但反映了基础交互体验的持续重要性。 |
| [#67415](https://github.com/anomalyco/opencode/issues/67415) | MCP connected with 3 tools, but tools are not registered | CLOSED | Windows 平台下 Unreal Engine MCP 服务器连接成功，但 3 个工具未在会话中注册。 | 涉及 MCP 生态集成与 Windows 平台兼容性，对游戏开发/虚拟引擎场景的用户影响直接。 |
| [#67809](https://github.com/anomalyco/opencode/issues/67809) | app: Stop takes about a second to put the prompt back in the composer | OPEN | macOS 桌面端停止会话后，提示词约 1 秒后才回到作曲区，存在延迟。 | 桌面端交互响应性问题，直接影响开发者的操作流畅度。 |
| [#67693](https://github.com/anomalyco/opencode/issues/67693) | billing: "Free usage limit reached" for MiMo-V2.6-Flash Free | CLOSED | 同一账号、同一免费模型在不同会话中表现不一致，部分会话误报额度用尽。 | 计费/额度逻辑的一致性问题，涉及免费层用户的核心体验。 |
| [#62050](https://github.com/anomalyco/opencode/issues/62050) | [FEATURE]: Cancel experimental.idle continuations when the user stops the Session | OPEN | 用户停止会话时应取消实验性空闲续写（idle continuations）。 | 功能需求，涉及会话控制与资源释放，社区对更精细的会话生命周期管理有诉求。 |
| [#65933](https://github.com/anomalyco/opencode/issues/65933) | [FEATURE]: Desktop diff view: copy path, reveal in Explorer and open the file being diffed | OPEN | 桌面端差异视图缺乏文件路径显示、资源管理器定位和打开文件的能力。 | 桌面端代码审查工作流的增强需求，提升开发者在本地项目中的导航效率。 |
| [#67750](https://github.com/anomalyco/opencode/issues/67750) | [Bug]: Plan agent inherits wildcard allow for shell commands | CLOSED | Plan Agent 继承了 shell 命令的通配符允许规则，与 README 和 SECURITY.md 的文档行为不符。 | **安全合规问题**，涉及代理权限模型，已通过 PR #67886 修复，值得开发者关注权限策略变更。 |
| [#67654](https://github.com/anomalyco/opencode/issues/67654) | web: right-side panel toggle and message file-path clicks do nothing | OPEN | Web UI v2.4.3 中右侧面板切换和消息内文件路径点击无响应。 | Web 端核心交互失效，影响基于浏览器的 OpenCode 使用体验。 |
| [#67887](https://github.com/anomalyco/opencode/issues/67887) | desktop: updater re-extracts 2.4.3 installer every launch and never installs | OPEN | Windows 桌面端自动更新每次启动都重新解压 262MB 安装包，但从未完成安装。 | 更新机制故障，直接阻碍 Windows 用户获取新版本修复和功能。 |
| [#67772](https://github.com/anomalyco/opencode/issues/67772) | subagent: degenerate report delivered verbatim floods parent chat | OPEN | 后台子代理的最终文本被原样传递给父代理，包含重复循环内容，导致父代理聊天被 447 KB / 约 1.9 万次重复内容淹没。 | 多代理架构的稳定性缺陷，可能导致会话卡断，已有对应修复 PR #67877。 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 |
|---|------|------|--------------|
| [#67886](https://github.com/anomalyco/opencode/pull/67886) | fix(core): ask before shell commands in Plan mode | OPEN | 修复 Plan Agent 对 shell 命令缺少确认规则的问题，现将 shell 命令纳入默认拒绝/询问策略，修复安全漏洞（关联 #67750）。 |
| [#67877](https://github.com/anomalyco/opencode/pull/67877) | fix(core): bound background subagent reports delivered to the parent | OPEN | 限制后台子代理报告传递给父代理的文本长度，防止重复循环内容泛滥（关联 #67772）。 |
| [#67880](https://github.com/anomalyco/opencode/pull/67880) | fix(core): keep queued prompts parked when restart resumes a turn | OPEN | 修复重启恢复时，排队中的提示词被错误注入到当前回合的问题（关联 #67769）。 |
| [#67882](https://github.com/anomalyc
ode/opencode/pull/67882) | fix(session): cancel the pending inbox items a committed revert drops | OPEN | 提交回退（revert）时取消已被丢弃的待处理收件箱项，防止状态残留。 |
| [#67883](https://github.com/anomalyco/opencode/pull/67883) | feat(goal): queue goals and start the next when one is met | OPEN | 实现目标队列机制：当一个目标达成后自动启动下一个，支持多目标连续执行（关联 #67642）。 |
| [#67884](https://github.com/anomalyco/opencode/pull/67884) | feat(goal): show queued goals in the TUI, desktop and native CLI | OPEN | 在 TUI、桌面端和原生 CLI 中显示排队中的目标，提升多目标任务的可见性。 |
| [#67648](https://github.com/anomalyco/opencode/pull/67648) | [contributor] feat(core): make Code Mode shell tool durable | OPEN | 为 Code Mode 的 shell 工具引入持久化（durable）支持，通过 `Tool.durable({ start, wait, cancel })` 进行生命周期管理。 |
| [#67876](https://github.com/anomalyco/opencode/pull/67876) | fix(core): show Claude limit reset time in local time | CLOSED | 修复 Claude 额度重置时间显示问题，改为使用本地时间而非 UTC，避免用户困惑（关联 #67813）。 |
| [#67869](https://github.com/anomalyco/opencode/pull/67869) | fix(core): enforce approval policies on webfetch redirects | CLOSED | 对 webfetch 和 Code Mode fetch 的重定向跳转强制执行审批策略，防止绕过权限检查。 |
| [#67870](https://github.com/anomalyco/opencode/pull/67870) | fix(core): recheck managed policies before running scheduled shell automations | CLOSED | 在运行计划 shell 自动化前重新检查托管策略（tool.use 和 experimental.tool.auto），防止策略变更后仍执行旧命令。 |

---

## 功能需求趋势

从本日 Issues 和 PR 中可提炼出以下社区关注方向：

1. **多代理（Multi-Agent）编排与稳定性**  
   目标队列（Goal Queue）、子代理报告边界、收件箱（Inbox）恢复机制成为核心主题。社区希望在多代理协作中获得更可预测的任务调度和更安全的上下文隔离。

2. **桌面端与 Web 端交互体验**  
   差异视图（Diff View）文件导航、右侧面板切换、停止会话后的提示词回填延迟、自动更新器失效等问题集中暴露，说明跨平台客户端的打磨是当前重点。

3. **会话生命周期控制**  
   用户对“停止会话时取消后续续作”、“会话重启时保留排队提示”等更细粒度的会话控制需求明显，反映出开发者希望对 AI 代理的执行过程有更强的掌控感。

4. **计费与免费层透明度**  
   多个关于“免费额度已达成”的误报或不一致问题，表明社区对配额计算逻辑和跨会话状态同步的敏感度较高。

---

## 开发者关注点

1. **安全权限模型一致性**  
   Plan Agent 继承通配符 Shell 允许规则的问题（#67750）提醒开发者：代理权限策略必须与文档（README/SECURITY.md）保持一致，默认应采用“拒绝或询问”而非静默允许。

2. **桌面端更新机制可靠性**  
   Windows 自动更新器反复解压安装包却不完成安装（#67887），是阻碍用户升级的关键瓶颈，建议优先修复 NSIS 安装包的提取与安装流程。

3. **Web 端基础交互修复**  
   文件路径点击和面板切换失效（#67654）属于高频交互路径，建议在下个 Web 版本中进行回归测试覆盖。

4. **子代理输出治理**  
   子代理报告原文泄漏导致父代理聊天被淹没（#67772），提示在多代理场景中需要对子代理输出进行长度截断、去重或摘要处理，

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-03)

## 今日速览

Hermes Agent 发布补丁版本 **v0.23.6**，汇总了自 v0.23.5 以来约 586 个 PR 的稳定性修复，完整变更日志将随 v0.24.0 发布。社区今日聚焦桌面端重构（Redesign）引发的 UX 回归问题、Windows 平台下持久内核与 Office 技能的句柄/环境变量缺陷，以及技能评估体系（evals/skills）的 RFC 讨论。

## 版本发布

**Hermes Agent v0.23.6**  
- 发布日期：2026-12-01  
- 类型：Patch 版本，滚合自 v0.23.5 以来约 586 个已合并 PR  
- 覆盖渠道：CLI 与安装程序、Microsoft Store 应用、Docker、Hermes Cloud  
- 备注：本窗口的完整策划发布说明将随 v0.24.0 交付  
- 链接：https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容与重要性 | 社区反应 | 链接 |
|---|------|------------------|----------|------|
| #96704 | RFC: add evals/skills/，配对臂测评衡量 agent 编写技能是否实际有效 | 针对 README 提出的“自改进 AI Agent”核心承诺，补齐技能/记录变更的下游影响测评缺口，属于架构级功能提案。 | 15 条评论，1 👍，讨论活跃 | https://github.com/NousResearch/hermes-agent/issues/96704 |
| #139959 | Turn-lease 续期因进程级 SessionDB 写锁饥饿，导致长 turn 被硬中断 (session_turn_lease_lost) | 多 Hermes 进程共享 state.db 时，繁忙写入会阻塞租约刷新，P2 稳定性缺陷，影响多 worker 负载下的长对话可靠性。 | 8 条评论 | https://github.com/NousResearch/hermes-agent/issues/139959 |
| #137775 | 流式路径下工具调用 XML (`<tool_call>` 等) 仍泄露至 assistant 内容，去除逻辑为死代码 | P2 消息净化缺陷，直接影响工具调用输出的干净度与下游解析可靠性，运行时 v0.21.5 仍受影响。 | 5 条评论 | https://github.com/NousResearch/hermes-agent/issues/137775 |
| #162911 | 桌面端重构门户侧边栏丢失分组/排序控件，且每个 agent 仅显示 3 个可见聊天 | P2 UX 回归，重度多 agent 用户会话查找成本显著上升，属于桌面端重构后的功能缺失。 | 3 条评论 | https://github.com/NousResearch/hermes-agent/issues/162911 |
| #163198 | Windows 上 execute_code 持久 Python 内核跨 cell 未关闭文件/PDF 句柄，无 WinError 5/32 诊断提示 | P2 工具链缺陷，Windows 强制锁导致后续 cell 读写失败，影响代码执行技能的稳定性。 | 1 条评论 | https://github.com/NousResearch/hermes-agent/issues/163198 |
| #163197 | microsoft-office 技能脚本 (xlsx_recalc/pptx_render) 在 Windows headless 下因 soffice.exe、环境变量/PATH 被剥离及共享 LibreOffice 配置而挂起或失败 | P2 技能生态跨平台兼容性问题，直接影响办公自动化场景的可用性。 | 1 条评论 | https://github.com/NousResearch/hermes-agent/issues/163197 |
| #90853 | Bot Mode/Kanban 编排器对委派任务 busy-wait（sleep+poll），每次交接约 2 min 延迟量化且上下文无限增长 | P3 性能缺陷，缺乏事件驱动唤醒机制，影响多代理协作的响应速度与上下文管理。 | 1 条评论 | https://github.com/NousResearch/hermes-agent/issues/90853 |
| #149303 | 视频提供商接口需支持源视频与驱动音频，当前 `video_generate` 拒绝 `video_url`，无法触达 fal 194 个视频端点及 Minimax 图像+音频头像端点 | P3 多模态功能需求，涉及视频生成能力的扩展与提供商接口对齐。 | 1 条评论 | https://github.com/NousResearch/hermes-agent/issues/149303 |
| #163218 | 桌面端非默认 agent 的提供商行点击无响应，且无删除/移除操作 | P2 设置页缺陷，仅默认 profile 可正常配置提供商，影响多 agent 环境下的提供商管理。 | 0 条评论 | https://github.com/NousResearch/hermes-agent/issues/163218 |
| #163051 | 桌面端重构追踪器：自 #152168 重构成为默认界面以来的 bug、UX 问题与回归汇总 | P2 跟踪性 Issue，集中反映重构后的经典壳问题，适合跟进桌面端稳定性修复优先级。 | 0 条评论 | https://github.com/NousResearch/hermes-agent/issues/163051 |

## 重要 PR 进展（精选 10 条）

| # | 标题 | 功能/修复摘要 | 状态 | 链接 |
|---|------|--------------|------|------|
| #163191 | perf(bundles): 将纯 Python SDK 打包为 .hpkg，并修剪 PortableGit Tcl/Tk | Windows 安装包优化，MSIX 文件减少约 11k，扫描文件从 63,950 降至约 52.8k（-17%），通过 zipimport 纯 SDK 并修剪 Tcl/Tk 与 git-gui。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163191 |
| #163219 | feat(catalog): 添加 APA Workbench 插件 | 社区目录新增 `apa` (awesome-personal-agent) v0.2.0 单插件包，扩展 Hermes 插件生态。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163219 |
| #163213 | feat(desktop): 让桌面重构界面采用每个主题自身的调色板 | 修复 Everforest 等主题被强制渲染为 Portal Navy 的问题，使重构界面尊重所选主题配色。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163213 |
| #163207 | fix(cron): 不在未经过托管层的情况下共享路由快照读取 | 修复多路由 cron 触发周期中 `profile_routes` 读取与托管配置层不一致导致的 fail-open 问题。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163207 |
| #162172 | Quoted flags like `rm '-rf'` 和 `kill -9 '-1'` 再次触发审批提示与硬拦截 | 安全修复，堵住通过引号绕过终端命令审批与硬拦截（含 yolo 模式）的漏洞， salvage 自 #131540。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/162172 |
| #163214 | Add ollama-cloud-usage to the plugin catalog | 目录新增 Ollama Cloud 使用情况插件，提供状态栏芯片与侧边栏消费历史/模型成本明细。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163214 |
| #163206 | feat(desktop): 后台预打包更新，支持“重启即更新” | 桌面端更新体验改进，更新在后台预阶段，点击重启后直接应用，支持 OS 特定 prepare 与退出开关。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163206 |
| #163208 | fix(sessions,desktop): 持久化并跨设备同步显式项目聊天成员 | 会话项目 ID 持久化至 state.db，通过 metadata PATCH + create 实现跨设备项目聊天可见性。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163208 |
| #163052 | fix(skills): 为无会话生命周期 emit 提供当前 turn 的 session | 修复 `on_skill_lifecycle` 在 7 个 emit 站点中有 4 个传入空 `session_id` 的问题，提升技能生命周期追踪准确性。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163052 |
| #163215 | fix(desktop): 阻止 mid-turn 刷新重绘早前答案与实时提示 | 修复桌面端后台刷新在 turn 进行中将新 transcript 页 graft 到屏幕窗口，导致实时行重复追加的问题。 | OPEN | https://github.com/NousResearch/hermes-agent/pull/163215 |

## 功能需求趋势

从 Issues 与 PR 中可提炼出社区当前关注的四个功能方向：

1. **技能评估与自改进闭环**  
   #96704 提出的 `evals/skills/` RFC 体现社区希望量化“技能是否真正有用”，推动 Hermes 自改进 Agent 承诺从文案落地到可测指标。

2. **多模态与视频生成能力扩展**  
   #149303 要求视频提供商接口支持源视频与驱动音频，反映开发者希望 Hermes 对接 fal、Minimax 等端点，提升图像/视频生成与编辑能力。

3. **本地模型插件化集成**  
   #163212 请求为本地模型集成（llama.cpp、vLLM、Ollama）提供插件钩子，显示无 GPU 服务器通过远程 GPU 机器调度模型的需求在增长。

4. **桌面端重构的可用性修复**  
   #162911、#163051、#163216/17 等集中反映门户侧边栏、主题调色板、强调色渲染等 UX 回归，社区期待重构界面在保持现代外观的同时恢复经典控件与中性深色模式。

## 开发者关注点

- **Windows 平

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-03)

## 今日速览

OpenClaw 今日发布 **v2026.12.1 正式版**，包含 3,466 次提交和 3,184 个 PR，社区活跃度保持高位。核心关注点集中在 **Gateway 重连机制稳定性**、**macOS 客户端凭证恢复循环** 以及 **插件激活与 Doctor 检查失败** 等 P0/P1 级问题上。同时，社区持续推进移动端体验优化（iOS/Android 任务桌面、侧边栏导航）与多账户命令所有权等安全与可用性增强。

---

## 版本发布

### OpenClaw v2026.12.1
- **规模**：3,466 commits · 3,184 pull requests · 180 contributors
- **发布说明与变更日志**：[Release notes](https://docs.openclaw.ai/release)

### OpenClaw v2026.12.1-beta.4
- **Gateway 重启与重连**：已接受的消息在优雅重启期间保持入队，重试通知会提示早前工作可能已执行，计划账户重连后频道会话可继续。  
  相关 PR：#204848、#208406、#208736（@obviy）

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 核心摘要 | 链接 |
|---|------|-------------|----------|------|
| #203065 | macOS: app-owned bundled Gateway 服务停留在 2026.11.4，凭证恢复循环 | P0, impact:ux-release-blocker | macOS 客户端自带 Gateway 服务未被替换，导致凭证恢复循环并退出，严重影响 macOS 用户可用性。 | [查看](https://github.com/openclaw/openclaw/issues/203065) |
| #203442 | 更新 activation Doctor 失败："Plugin deepseek Doctor source must be prepared before loading" | P1, bug:behavior | 从 2026.11.4 升级至 2026.11.10-beta.1 后，激活阶段的 `openclaw doctor` 步骤因 DeepSeek 插件源未准备就绪而失败。评论数较多（25 条），社区关注度高。 | [查看](https://github.com/openclaw/openclaw/issues/203442) |
| #201874 | Managed Git 安装加载 DeepSeek 原始 Web-search 合同，导致 Gateway MCP 启动失败 | P1, clawsweeper:source-repro | 托管 Git 安装下，Node 因类型剥离拒绝加载 `node_modules` 中的原始 TypeScript 合同，阻断 MCP 启动。 | [查看](https://github.com/openclaw/openclaw/issues/201874) |
| #201903 | 插件替换后，工具调用仍到达已销毁实例的 before_tool_call 钩子 | P1, clawsweeper:linked-pr-open | 代码模式触发评估失败，插件重载后全局钩子运行器仍向已销毁实例分发钩子。 | [查看](https://github.com/openclaw/openclaw/issues/201903) |
| #201818 | Muse 模型在成功登录后仍显示 "Sign-in needed" | P1, impact:auth-provider | 当 `models.providers.meta` 路由未配置 API Key 时，隐藏了模型就绪状态，导致登录后模型仍不可用。 | [查看](https://github.com/openclaw/openclaw/issues/201818) |
| #201800 | 自定义压缩钩子可提交空白或仅空格的摘要 | P2, impact:session-state | `session.compact()` 会接受并提交空摘要，导致会话上下文丢失。 | [查看](https://github.com/openclaw/openclaw/issues/201800) |
| #201806 | SSH 沙箱文件工具在并发调用时失败，报 tar "File exists" | P2, clawsweeper:not-repro-on-main | 双并发调用下，远程 tar 错误间歇性出现，影响基于 SSH 的沙箱后端稳定性。 | [查看](https://github.com/openclaw/openclaw/issues/201806) |
| #201884 | LiteLLM 流式调用间歇性丢失 Token 用量 | P2, impact:other | 流式模型调用成功但 `usageReport` 为不可用，`totalTokens` 为 null，影响计费与监控准确性。 | [查看](https://github.com/openclaw/openclaw/issues/201884) |
| #211025 | 新增 Control UI 滚动条厚度设置 | enhancement, clawsweeper:intake:feature | 社区反馈侧边栏会话列表滚动条过窄，难以鼠标点击，建议增宽 2-3 倍。 | [查看](https://github.com/openclaw/openclaw/issues/211025) |
| #211085 | 移动端滚动时保持聊天导航菜单可见 | Feature request, impact:ux-friction | 手机端长对话滚动后，顶部三横线导航菜单不随滚动回显，需回到顶部才能切换对话。 | [查看](https://github.com/openclaw/openclaw/issues/211085) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态/优先级 | 功能或修复内容 | 链接 |
|---|------|-------------|----------------|------|
| #210598 | fix: preserve expected access during recovery | OPEN, P1, 👀 ready for maintainer look | 恢复和保留的工作可能丢失请求者、权限或物理会话事实，导致访问变更、中断工作和凭据变更行为不一致。涉及安全敏感变更。 | [查看](https://github.com/openclaw/openclaw/pull/210598) |
| #210600 | feat: support account-qualified command owners | OPEN, P2, impact:security | 允许运营商为单个通道账户指定命令所有者，同时保留全局所有者条目；`commands.ownerAllowFrom` 接受 `account:<...>` 格式。 | [查看](https://github.com/openclaw/openclaw/pull/210600) |
| #210599 | fix: preserve retained workspace ownership | OPEN, P2, impact:security | 修复保留工作区恢复在会话已删除时的所有权处理，非管理员恢复需精确匹配现有所有者会话。 | [查看](https://github.com/openclaw/openclaw/pull/210599) |
| #211082 | fix: finish turning on Skill Workshop when the Gateway is busy | OPEN, P2, impact:ux-friction | 网关启动后立即点击"开启 Skill Workshop"可能因临时拒绝而插件未开启，现改为在竞争期保持挂起直至完成。 | [查看](https://github.com/openclaw/openclaw/pull/211082) |
| #211091 | fix(doctor): retire update-blocking service startup advice | OPEN, P2, impact:ux-friction | 移除 Raspberry Pi 服务 drop-in 和 Doctor 启动提示中可能阻止托管更新完成的配置建议（如 `NODE_COMPILE_CACHE`、`OPENCLAW_NO_RESPAWN`）。 | [查看](https://github.com/openclaw/openclaw/pull/211091) |
| #211089 | feat(ui): show task desktops only after the first visible frame | OPEN, P2, impact:session-state | 任务桌面在首个可见帧缓冲区绘制前保持"连接中"状态，避免空白画面，并将待处理问题路由到精确来源。 | [查看](https://github.com/openclaw/openclaw/pull/211089) |
| #211093 | feat(android): open pending task desktops with explicit recheck controls | OPEN, P2, impact:session-state | Android 在前台任务中打开精确的待处理桌面请求，支持返回/重新连接保留，会话或网关变更时使旧展示失效。 | [查看](https://github.com/openclaw/openclaw/pull/211093) |
| #211092 | feat(ios): open task desktops with compact keyboard controls | OPEN, P2, impact:ux-friction | iOS 自动展示当前前台任务桌面，返回聊天时保留待处理问题，并提供紧凑键盘控件。 | [查看](https://github.com/openclaw/openclaw/pull/211092) |
| #211041 | fix: keep Claude CLI chat cache when a sessions_send result returns | OPEN, P2, impact:session-state | 修复 `sessions_send` 返回结果的处理指令被错误保留在系统提示中，导致 Claude CLI 缓存污染。 | [查看](https://github.com/openclaw/openclaw/pull/211041) |
| #211080 | fix: show a plain Installed status on chat plugin cards | CLOSED, P3 | 移除已安装插件卡片中重复的"Sign in needed"文本，改为显示对勾图标，优化视觉权重。 | [查看](https://github.com/openclaw/openclaw/pull/211080) |

---

## 功能需求趋势

从近 24 小时的 Issues 和 PR 中，社区关注的功能方向呈现以下趋势：

1. **移动端与 UI 可用性增强**：多个 Issue 和 PR 指向 iOS/Android 任务桌面展示、侧边栏导航滚动可见性、Control UI 滚动条厚度等，表明移动端体验是当前社区改进的重点。
2. **多账户与访问控制细化**：`account-qualified command owners` 及工作区所有权保留等 PR，反映企业/团队用户对多账户隔离、精细权限管理的需求增加。
3. **插件与模型提供商扩展**：出现 Mistral 图像生成提供商请求，以及 DeepSeek 插件源加载问题，说明社区正在推动更多第三方模型与插件生态的接入。
4. **会话状态与上下文管理**：自定义压缩钩子、会话压缩边界、ACP 重载消息丢失等问题集中，说明开发者对会话上下文完整性和状态恢复的稳定性要求很高。

---

## 开发者关注点

1. **macOS 客户端稳定性**：P0 级 Issue #203065 揭示 macOS 自带 Gateway 服务版本滞后导致凭证恢复循环，是当前最紧迫的发布阻塞问题之一。
2. **插件激活与 Doctor 检查失败**：#203442 等问题显示插件源准

:::
