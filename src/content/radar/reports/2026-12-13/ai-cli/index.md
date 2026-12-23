---
title: "AI CLI 工具社区动态日报"
published: 2026-12-13
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-13

> 生成时间: 2026-12-13 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告 (2026-12-13)

## 1. 生态全景

当前 AI CLI 工具生态正处于从“单一对话助手”向“多模态、多提供商、可编排的开发操作系统”演进的关键期。各工具普遍进入稳定版迭代与细节打磨阶段，社区反馈重心已从核心功能缺失转向跨平台兼容性、子代理治理、会话数据安全及计费透明度等企业级关切。桌面端稳定性与提供商适配成为普遍痛点，而 MCP 生态隔离、模型路由与上下文可观测性则是共同的技术前沿。整体呈现“头部工具高频迭代、长尾工具停滞或 RC 阶段”的两极分化态势。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新数 | PR 更新数 | 24h 发布情况 | 主要版本 |
|------|------|--------------|----------|-------------|---------|
| **OpenCode** | anomalyco/opencode | 20 | 50 | 无新版本 | 无 (桌面端 v2.4.6 存在回归) |
| **Hermes** | NousResearch/hermes-agent | 13 | 50 | 稳定版 + Canary | v1.0.3 (2026-12-12) |
| **Claude Code** | anthropics/claude-code | 50 | 0 | 无 | 无 |
| **OpenAI Codex** | openai/codex | ~10+ (精选) | 10+ (精选) | 3 个 Rust 端版本 | rust-v0.177.4 / v0.178.0-alpha.4/5 |
| **Gemini CLI** | google-gemini/gemini-cli | ~10+ (精选) | 10+ (精选) | 夜间版 | v0.75.0-nightly.20261212 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | 候选版 | v0.3.0-rc.1 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无 |
| **OpenClaw** | openclaw/openclaw | ~10+ (精选) | 10+ (精选) | Beta 版 | v2026.12.12-beta.2 |

> 注：部分仓库仅披露精选热点 Issues/PR，总数可能高于表格所示；OpenClaw 未在原日报中明确给出 Issues/PR 总数，按精选条目估算。

## 3. 共同关注的功能方向

多个工具社区在以下维度上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **桌面端稳定性与跨平台兼容** | Claude Code、OpenAI Codex、OpenCode、Hermes、OpenClaw | Chrome/Safari 浏览器屏蔽与兼容 (#114233, #108712)、Windows 渲染器卡顿与 Esc 回归 (#69101, #70495)、macOS 内置浏览器不可用 (#116582)、Linux XDG 规范 (#1455) |
| **子代理/Subagent 治理与可观测性** | Claude Code、Gemini CLI | Subagent 权限拒绝静默失败 (#76726)、子代理状态误报为成功 (#22323)、Hook 载荷 session_id 错误、缺乏轨迹可见性 |
| **MCP 与工具链按会话隔离** | Claude Code、Gemini CLI、Deepseek Harness | 按会话粒度声明 MCP 服务器/技能/工具 (#116495)、MCP 连接器安装与管理 (v0.3.0-rc.1)、MCP 发现超时控制 (#30775) |
| **会话与工作区数据安全** | OpenCode、Claude Code、Hermes | 消息回滚不应跨会话丢弃未提交更改 (#54026)、会话恢复逻辑避免历史重放 (#70503)、后台会话无法删除导致僵尸会话 (#168953) |
| **模型路由与提供商兼容** | OpenAI Codex、OpenCode、Gemini CLI | 新模型 (GPT-6.x Astra) 客户端适配滞后 (#67375)、同名模型区分 Go 与 Zen 副本 (#70508)、数值路由规则与复杂度评分 (#30783, #30777) |
| **计费与用量透明度** | Claude Code、OpenCode | $200 订阅用量异常快速消耗 (#116550)、System One 决策请求未记录但已计费 (#70501) |

## 4. 差异化定位分析

| 工具 | 核心定位 | 目标用户 | 技术路线特征 | 差异化优势 |
|------|---------|---------|------------|-----------|
| **Claude Code** | Anthropic 生态原生 CLI，强调桌面端集成与多账号工作流 | Anthropic 订阅用户、跨项目开发者 | Electron 桌面端 + CLI，深度绑定 Claude Desktop | 多账号切换需求最强 (#18435，1,193 赞)，Artifact/Docs 生态成熟 |
| **OpenAI Codex** | OpenAI 官方 CLI，侧重 TUI 权限隔离与云计算机 (Dots) | OpenAI API/Plus 用户、Rust 开发者 | Rust 端 + TUI，高频 Alpha 迭代 (v0.178 alpha) | 权限覆盖与会话状态持久化修复密集，模型默认选择按订阅计划分流 (#67380) |
| **Gemini CLI** | Google Gemini 生态 CLI，强调子代理编排与浏览器自动化 | Google Cloud 开发者、Agent 工作流构建者 | 核心模块化，夜间版快速迭代 | AST 感知文件读取、数值路由规则、浏览器 Agent 弹性恢复 (#22232) |
| **OpenCode** | 多提供商中立 CLI，侧重桌面端体验与工作区 Git 集成 | 多模型混合使用的开发者、团队协作场景 | Electron 桌面端 + CLI，支持 Anthropic/OpenAI/Zen 等多提供商 | 工作区徽章、会话分支、Git 工作树集成 (#63553, #54026)，多提供商兼容性最全 |
| **Hermes** | NousResearch 本地/云端混合 Agent，强调语音与多模态插件 | 本地大模型部署者、语音交互用户 | macOS/Windows/Linux 多渠道发布，Docker + Cloud | KittenTTS、GPT-Live 语音交互，AMD Strix Halo 统一内存适配 (#140507)，移动端扩展需求强烈 |
| **OpenClaw** | 移动端优先 (iOS) AI 客户端，侧重长对话性能与无障碍 | iOS 重度用户、语音/多模态交互者 | iOS 原生 + 持续推理 (Persistent reasoning) | iOS 聊天渲染优化极深 (表格二次布局、VoiceOver)、GPT-6.3 Astra 持续推理 |
| **Deepseek Harness** | DeepSeek 代码审阅与智能体协作平台 | DeepSeek 生态开发者、代码审查团队 | 代码审阅页面 + MCP/CLI 连接器 | 代码审阅页面聚焦“本人相关 PR”，智能体协作审阅 (v0.3.0-rc.1) |
| **DeepSeek Reasonix** | (无活动) | — | — | 过去 24h 无社区活动，生态边缘化 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenCode (20 Issues / 50 PR) 和 Hermes (13 Issues / 50 PR) 今日代码贡献与 Issue 讨论最为密集，处于快速迭代与补丁修复期。
- **高关注低代码贡献**：Claude Code Issue 更新数达 50 条，但 PR 为 0，说明社区反馈强烈但官方代码合并暂停，可能处于内部版本冻结或审核瓶颈。
- **稳定版迭代**：OpenAI Codex 发布 3 个 Rust 端版本（含 2 个 Alpha），Hermes 发布 v1.0.3 稳定版并整合 372 个 PR，显示两者处于成熟产品的持续维护阶段。
- **RC/早期阶段**：Deepseek Harness 仅发布 v0.3.0-rc.1 且无 Issues/PR 更新，社区处于版本发布后的观察期；DeepSeek Reasonix 及 OpenClaw 活动相对有限，OpenClaw 虽有 Beta 版但集中在 iOS 细分领域。
- **成熟度梯队**：OpenAI Codex / Claude Code / Hermes > OpenCode / Gemini CLI > OpenClaw > Deepseek Harness > DeepSeek Reasonix。

## 6. 值得关注的趋势信号

### (1) 子代理治理成为安全新红线
Claude Code (#76726, #79953) 与 Gemini CLI (#22323, #21409) 均出现子代理权限静默失败、状态误报等问题。这表明 AI CLI 正从单模型调用转向多代理编排，缺乏细粒度的 Subagent 审计与回滚机制将成为企业采用的主要障碍。开发者应优先评估工具的子代理可见性与权限隔离能力。

### (2) 多提供商中立性是桌面端 CLI 的必然方向
OpenCode 明确支持 Anthropic/OpenAI/Zen 多提供商并修复同名模型混淆 (#70508)；OpenAI Codex 也在按订阅计划分流模型 (#67380)。单一模型厂商的 CLI 正面临多模型混合使用的压力，开发者选型时应关注提供商适配速度与模型参数兼容性（如 prefill、image detail 等）。

### (3) 会话数据安全从“功能”升级为“刚需”
OpenCode 的工作区回滚误删问题 (#54026)、Hermes 的僵尸会话 (#168953)、Claude Code 的会话恢复逻辑缺陷 (#70503) 共同指向同一核心问题：AI CLI 正在承担传统 IDE 的会话管理职责，但缺乏文件级回滚、跨会话隔离和状态一致性保障。对开发者而言，会话数据的可恢复性与不可篡改性将是工具选型的关键指标。

### (4) MCP 生态

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（数据截止 2026-12-13）

## 1. 热门 Skills 排行

基于 PR 活跃度与更新频率，以下为社区关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|---------|-------------|------|------|
| 1 | #1742 `fix(mcp-builder)` | 修复 `mcp-builder` 对 `mcp>=2.0.0` 的兼容性，适配 `streamable_http_client` 重命名及自定义 HTTP Header 配置 | MCP 协议版本迁移导致连接脚本失效，社区急需官方适配以保障 MCP 工具链可用性 | OPEN | https://github.com/anthropics/skills/pull/1742 |
| 2 | #1298 `fix(skill-creator)` | 增强 `skill-creator` 触发评估（trigger eval）的隔离能力，修复 Windows 下 `select()` 管道失效及运行时误判问题 | 技能创建工具本身的稳定性与跨平台支持是社区核心痛点，直接影响新 Skill 落地质量 | OPEN | https://github.com/anthropics/skills/pull/1298 |
| 3 | #1245 `Add notion-spec-to-implementation...` | 新增两个 Skill：`notion-spec-to-implementation`（将产品/技术规格拆解为 Notion 可执行任务）和 `quantitative-resume-auditor`（简历定量审计） | 社区对“规格→代码/任务”自动化转换及简历审计等垂直场景的 Skill 需求旺盛 | OPEN | https://github.com/anthropics/skills/pull/1245 |
| 4 | #1980 `webapp-testing` | 移除 `with_server.py` 中 `shell=True` 的子进程调用，消除命令注入风险（CWE-78） | Web 应用测试 Skill 的安全加固成为高频讨论话题，反映社区对执行安全性的关注 | OPEN | https://github.com/anthropics/skills/pull/1980 |
| 5 | #1703 `Add md2video-audio skill` | 新增 `md2video-audio`，基于 Marp 将 Markdown 转为带真人语音的 MP4 视频 | 内容生成类 Skill（文档→多媒体）受到关注，体现社区希望 Claude Code 跨越纯代码领域 | OPEN | https://github.com/anthropics/skills/pull/1703 |
| 6 | #525 `Add pyxel skill` | 新增 `pyxel` Skill，辅助 Python 复古游戏的创建、调试、帧检测与状态验证 | 游戏开发领域的专用 Skill 获得长期关注，PR 从 3 月持续更新至 11 月 | OPEN | https://github.com/anthropics/skills/pull/525 |
| 7 | #1771 `feat(skills): add proofcore-contract-auditor` | 新增 Web3 智能合约审计 Skill，支持 Solidity/Rust 静态分析并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计是社区新兴的垂直需求方向 | OPEN | https://github.com/anthropics/skills/pull/1771 |
| 8 | #1792 `fix(docx)` | 修复 `docx` Skill 中 LibreOffice 超时被误报为成功的问题，并验证输出 DOCX 无修订痕迹 | 文档处理 Skill 的可靠性与错误处理机制是企业用户关注重点 | OPEN | https://github.com/anthropics/skills/pull/1792 |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进方向如下：

1. **工作流自动化与规格转换**  
   如 `notion-spec-to-implementation`（#1245）、`compact-memory`（#1329），社区希望通过 Skill 将产品规格、会议记录或长上下文记忆自动转化为可执行任务或紧凑状态，减少人工拆解成本。

2. **代码审查与安全治理**  
   如 `proofcore-contract-auditor`（#1771）、`agent-governance`（#412），社区对智能合约静态分析、AI Agent 政策执行、威胁检测与审计追踪等安全导向 Skill 需求明显。

3. **测试生成与 Web 应用测试**  
   `webapp-testing` 系列安全修复（#1980、#1976）及 `run_eval.py` 触发率问题（#556、#1352）表明，社区亟需更可靠的自动化测试、元素发现及 Skill 触发评估工具。

4. **文档处理与排版质量**  
   `docx`（#1792、#1734）、`pptx`（#1975）、`xlsx`（#2019、#1120）、`document-typography`（#514）等 Issue/PR 集中于办公文档的格式校验、超时处理、孤立评论检测及排版质量控制，反映企业文档自动化是高频场景。

5. **跨平台稳定性与技术债修复**  
   Windows 兼容（#1298、#1120）、MCP 协议版本适配（#1742）、失效文档 URL 修复（#1730）等基础设施类 Issue 评论活跃，社区期望官方 Skill 工具链更稳定、可维护。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且功能切合社区痛点，大概率在近期落地：

- **#1742 `fix(mcp-builder)`**  
  MCP 是 Claude Code 生态核心扩展点，该修复直接影响所有基于 `mcp>=2.0.0` 的技能连接，兼容性修复优先级高，合并可能性大。  
  https://github.com/anthropics/skills/pull/1742

- **#1298 `fix(skill-creator): isolate trigger evals...`**  
  触发评估是 Skill 创建与质量把控的关键环节，修复 Windows 兼容与误判问题将显著提升社区自建 Skill 的成功率。  
  https://github.com/anthropics/skills/pull/1298

- **#1245 `Add notion-spec-to-implementation...`**  
  涵盖 Notion 任务拆解与简历审计两个实用场景，更新持续至 10 月，社区关注度高，具备较强落地价值。  
  https://github.com/anthropics/skills/pull/1245

- **#1980 `webapp-testing: avoid shell=True...`**  
  涉及命令注入安全漏洞（CWE-78），属于高优先级安全修复，预计会快速推进合并。  
  https://github.com/anthropics/skills/pull/1980

- **#1703 `Add md2video-audio skill`**  
  零成本 Markdown 转视频带语音，创新性强且契合多模态内容生成趋势，社区讨论持续。  
  https://github.com/anthropics/skills/pull/1703

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在办公文档自动化、Web 安全测试及 MCP 工具链兼容性等基础场景上夯实官方 Skill 的稳定性与安全性，同时扩展向智能合约审计、规格转换与多媒体生成等垂直领域。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-13  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

过去24小时内，Claude Code 仓库未发布新版本，也无新的 Pull Request 合并。社区活动集中在 Issue 讨论上，共 50 条 Issue 被更新，其中多账号管理、Chrome 下 Amazon 网站屏蔽、Linux XDG 目录规范支持等议题引发高度关注。开发者反馈的核心集中在跨平台兼容性、Agent/Subagent 钩子机制、MCP 权限管理以及订阅用量计费透明度等方面。

---

## 2. 版本发布

过去24小时内无新版本发布，本节省略。

---

## 3. 社区热点 Issues（精选 10 条）

以下是基于评论数、点赞数及时效性筛选的 10 个最值得关注的 Issue：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #18435 | [FEATURE] Claude Desktop 支持多账号管理与轻松切换 | 请求在 Claude Desktop 中增加多账号/个人资料管理功能，支持在不同账号间快速切换 | 评论数最高（290 条）、点赞最多（1,193 个），社区强烈需求跨账号工作流支持 | [查看 Issue](https://github.com/anthropics/claude-code/issues/18435) |
| #114233 | [BUG] Claude 在 Chrome 中屏蔽所有 amazon.com 页面 | 自 2026-12-05 起，Chrome 中 Claude 以“安全限制”为由拒绝访问 Amazon 所有页面（广告、KDP 报告、商品页），此前正常 | 232 条评论，315 个赞，回归性缺陷，影响电商和广告运营场景用户 | [查看 Issue](https://github.com/anthropics/claude-code/issues/114233) |
| #1455 | [BUG] Claude Code 不遵循 XDG Base Directory 规范 | Linux 下缓存和配置写入 `~/.claude.json` 和 `~/.claude`，而非遵循 XDG 规范的 `$XDG_CONFIG_HOME` 等环境变量 | 73 条评论，462 个赞，长期未解决的 Linux 兼容性问题，Linux 开发者持续关注 | [查看 Issue](https://github.com/anthropics/claude-code/issues/1455) |
| #116550 | [BUG] $200 Claude 订阅用量限制异常快速消耗 | 用户报告 $200 订阅计划的用量限制被异常快速耗尽，要求官方调查 | 新建 Issue（2026-12-12），已有 6 条评论，涉及计费透明度，可能引发更多用户跟进 | [查看 Issue](https://github.com/anthropics/claude-code/issues/116550) |
| #116582 | [BUG] macOS Desktop 新聊天未关联本机，内置浏览器不可用 | 新建聊天默认未关联当前计算机，且内置浏览器在添加文件夹前不可用（继 #91268 后仍未修复） | 2026-12-12 新建，3 条评论，macOS 桌面端可用性回归问题 | [查看 Issue](https://github.com/claude-code/issues/116582) |
| #108712 | [BUG] Artifact 和 Docs 查看器拒绝 Safari 浏览器 | Claude Code 生成的 Artifact 链接在 Safari 中显示“此浏览器不受支持”，无法查看内容 | 4 条评论，12 个赞，macOS 默认浏览器兼容性问题，影响 Apple 生态用户 | [查看 Issue](https://github.com/claude-code/issues/108712) |
| #76726 | [BUG] Subagent PreToolUse 拒绝不向父级暴露，Hook 载荷携带父级 session_id | 子代理（Task/Agent）的权限拒绝静默失败，父代理无法得知；Hook 载荷中的 session_id 也是父级而非子代理 | 8 条评论，涉及 Agent 钩子机制的安全与可观测性缺陷 | [查看 Issue](https://github.com/claude-code/issues/76726) |
| #79953 | [FEATURE] Workflow 内部 agent() 调用不受阻塞 Agent PreToolUse Hook 或运行时预算约束 | 外部 Workflow 被 Hook 阻止后，内部 agent() 调用仍可执行，且无法设置累积 Agent 预算 | 7 条评论，工作流安全与资源控制需求 | [查看 Issue](https://github.com/claude-code/issues/79953) |
| #116495 | [FEATURE] 允许每个 Agent 会话在启动时声明加载哪些 MCP 服务器、技能和工具 | 请求支持按会话粒度配置 MCP 连接、技能和工具加载列表，提升隔离性和安全性 | 3 条评论，1 个赞，MCP 生态权限管理需求 | [查看 Issue](https://github.com/claude-code/issues/116495) |
| #114343 | [FEATURE] 将常驻规则和任务状态保留在上下文压缩之外；显示正在填充上下文的内容 | 请求在上下文压缩时保留 standing rules 和 task state，并提供上下文填充可视化 | 3 条评论，长上下文管理与可观测性需求 | [查看 Issue](https://github.com/claude-code/issues/114343) |

---

## 4. 重要 PR 进展

过去24小时内，**Claude Code 仓库无任何 Pull Request 更新**（共 0 条）。社区目前的代码贡献和合并活动处于停滞状态，所有讨论集中在 Issue 跟踪与功能反馈层面。

---

## 5. 功能需求趋势

从近期更新的 Issues 中，可以提炼出以下社区关注的功能方向：

1. **多账号与个人资料管理**  
   #18435 的高热度表明，团队协作和多项目切换场景下，用户迫切需要在 Claude Desktop 中管理多个 Claude 账号并快速切换。

2. **Agent/Subagent 钩子与安全治理**  
   #76726、#79953、#100198 等 Issue 指向 Subagent 权限控制、PreToolUse Hook 可见性、工作流内部 Agent 调用审计等治理需求，开发者希望获得更细粒度的 Agent 行为管控。

3. **MCP 与工具链隔离**  
   #116495 等请求支持按会话声明加载的 MCP 服务器、技能和工具，反映出社区对模型上下文协议（MCP）权限隔离和按需加载的需求日益增长。

4. **跨平台桌面端稳定性**  
   #114233（Chrome/Amazon 屏蔽）、#79220（Windows RTX 50 系列闪烁）、#108712（Safari 不支持）、#116582（macOS 内置浏览器不可用）等问题集中在桌面端和浏览器集成的兼容性与回归缺陷上。

5. **上下文管理与可观测性**  
   #114343、#114345 等请求涉及上下文压缩保留策略、子代理活跃度心跳、默认超时等，开发者希望在长任务中获得更好的上下文控制和执行透明度。

6. **计费与用量透明度**  
   #116550、#116729 等反映用户对订阅用量限制消耗速度和重置机制的关注，计费透明度成为社区新兴关注点。

---

## 6. 开发者关注点

### 高频痛点
- **桌面端回归缺陷**：Chrome 下 Amazon 网站被误屏蔽、macOS 新聊天未关联本机、Windows MSIX 包阻止 NVIDIA 闪烁 workaround，均影响核心使用体验。
- **子代理（Subagent）权限失效**：PreToolUse 拒绝在子代理中静默失败，且 Hook 载荷 session_id 错误，导致安全策略形同虚设。
- **Linux 桌面集成不足**：长期未遵循 XDG Base Directory 规范，配置与缓存路径不符合 Linux 发行版惯例。
- **浏览器兼容性**：Safari 无法查看 Artifact/Docs，Chrome 下特定域名被误拦截，跨浏览器体验不一致。

### 高频需求
- **多账号切换**：Claude Desktop 缺乏原生多账号管理，影响多项目/多团队开发者。
- **按会话 MCP 配置**：希望每个 Agent 会话可独立声明加载的 MCP 服务器和工具，避免全局污染。
- **上下文与执行可视化**：需要显示上下文填充情况、子代理存活状态、默认超时和心跳机制，减少“静默停滞”。
- **可访问性改进**：Screen reader 模式下自定义输入交互体验差（NVDA 场景），亟需无障碍优化。

---

**注**：本日报基于 GitHub 仓库 `anthropics/claude-code` 在 2026-12-12 至 2026-12-13 期间的公开 Issue 与 PR 数据生成，未包含未公开的内部版本或私有讨论。

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-13  
**数据来源**: github.com/openai/codex  

---

## 1. 今日速览

Codex 社区今日围绕 **CLI 权限与会话状态持久化** 展开密集迭代，多个由 `copyberry[bot]` 提交的 PR 集中修复 TUI 中权限覆盖、工作区根目录丢失及模型刷新中断等问题。与此同时，Windows 桌面端与云计算机（Dots）的稳定性问题仍是社区高频反馈焦点，GPT-6.3 Astra 模型在 Windows CLI 上的适配缺失引发新一轮关注。

---

## 2. 版本发布

过去 24 小时发布了 3 个 Rust 端版本：

| 版本 | 类型 | 说明 |
|------|------|------|
| `rust-v0.177.4` | 稳定版 | 完整变更日志：[rust-v0.177.3 → rust-v0.177.4](https://github.com/openai/codex/compare/rust-v0.177.3...rust-v0.177.4) |
| `rust-v0.178.0-alpha.5` | Alpha 预览 | [Release 0.178.0-alpha.5](https://github.com/openai/codex/releases/tag/rust-v0.178.0-alpha.5) |
| `rust-v0.178.0-alpha.4` | Alpha 预览 | [Release 0.178.0-alpha.4](https://github.com/openai/codex/releases/tag/rust-v0.178.0-alpha.4) |

> 注：Alpha 版本连续发布，说明 0.178 系列正处于活跃迭代期，建议参与测试的开发者关注后续稳定版合并时间。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区讨论热度（评论数、点赞数）及代表性筛选：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #60537 | [Linux] 听写（Dictation）导致播放增益永久降低 | Linux 桌面端当音频流在听写结束前消失时，播放增益会被永久降低，影响音频体验。 | 34 条评论，9 👍，Linux 桌面用户高度关注 | [查看](https://github.com/openai/codex/issues/60537) |
| #46182 | 桌面应用：归档的云任务缺少删除操作 | 归档聊天界面仅提供“取消归档”，无永久删除入口，用户无法清理云端任务。 | 32 条评论，21 👍（点赞最高），功能缺失诉求强烈 | [查看](https://github.com/openai/codex/issues/46182) |
| #62673 | [Windows][Dots] 云计算机条目在桌面应用更新后丢失 | Windows 桌面应用更新后，Dot 配置文件中云计算机条目消失，影响云端环境访问。 | 25 条评论，11 👍，Windows 用户反馈集中 | [查看](https://github.com/openai/codex/issues/62673) |
| #42315 | [iOS Remote on Windows] 自定义区块同步名称但省略 Codex 项目 | 跨平台同步时，自定义区块名称可同步，但关联的 Codex 项目未同步，导致项目丢失。 | 19 条评论，9 👍，涉及 iOS-Windows 跨端协作 | [查看](https://github.com/openai/codex/issues/42315) |
| #60812 | [Windows] 桌面端省略附加的次要项目文件夹 | Windows 版本 26.1106.6628.0 中，带有多个附加源文件夹的本地项目，次要文件夹未被加入可写根目录。 | 18 条评论，6 👍，影响多文件夹工作区开发 | [查看](https://github.com/openai/codex/issues/60812) |
| #59191 | 应用更新期间运行的线程永久丢失 cua_repl 浏览器工具 | 应用自动更新时，正在运行的线程会永久丢失 `cua_repl` 浏览器工具，需手动恢复。 | 15 条评论，1 👍，自动更新机制存在隐患 | [查看](https://github.com/openai/codex/issues/59191) |
| #53273 | [Windows] 宠物覆盖层导致窗口拖动闪烁跳动 | Windows 桌面应用的宠物覆盖层（Pet overlay）在拖动窗口时引起闪烁和位置跳动。 | 13 条评论，UI 体验类问题 | [查看](https://github.com/openai/codex/issues/53273) |
| #33542 | [CLI] 事件驱动后台任务回调 | 希望 Codex CLI 支持启动后台进程并返回空闲，进程退出后自动通知并恢复会话，无需模型调用或消耗 Token。 | 11 条评论，6 👍，CLI 自动化增强需求 | [查看](https://github.com/openai/codex/issues/33542) |
| #67375 | [Windows CLI] GPT-6.2 Astra 缺失，GPT-6.3 Astra 被拒绝 | Windows CLI 0.177.1 的模型选择器未显示 GPT-6.2 Astra，GPT-6.3 Astra 被拒绝，仅提供旧版模型。 | 5 条评论，新模型适配问题，Pro 订阅用户受影响 | [查看](https://github.com/openai/codex/issues/67375) |
| #67568 | 连接问题：服务器繁忙，正在重新连接 | 用户反馈“服务器繁忙，执行重新连接 1/5”，选定模型处于满载状态，影响可用性。 | 2 条评论，连接稳定性问题 | [查看](https://github.com/openai/codex/issues/67568) |

---

## 4. 重要 PR 进展（精选 10 条）

今日合并的 PR 绝大多数由 `copyberry[bot]` 提交，集中在 **TUI 权限隔离、会话状态恢复、模型默认选择及底层依赖升级**：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #67550 | Overlap the Linux reduced-motion lookup with TUI startup | 将 Linux 减少动画查找与 TUI 启动并行，避免慢速桌面门户阻塞启动验证和配置加载。 | [查看](https://github.com/openai/codex/pull/67550) |
| #67540 | Retry interrupted model refreshes during initial TUI thread setup | 初始 TUI 线程设置时，若模型刷新被中断导致目录为空，则请求替换模型列表，恢复推理等级快捷方式。 | [查看](https://github.com/openai/codex/pull/67540) |
| #67523 | Append piped stdin to explicit prompts in `exec resume` and `exec fork` | 修复 `codex exec resume` 和 `exec fork` 忽略管道标准输入的问题，与 `exec` 保持一致的提示处理逻辑。 | [查看](https://github.com/openai/codex/pull/67523) |
| #67519 | Preserve saved permissions and verify overrides in `codex fork` | `codex fork` 现在保存并验证权限覆盖，避免启动默认值覆盖已保存线程的权限设置。 | [查看](https://github.com/openai/codex/pull/67519) |
| #67512 | Preserve parent permissions and workspace roots in TUI session forks | TUI 会话分叉时保留父级权限和工作区根目录，防止其他客户端更新后覆盖当前设置。 | [查看](https://github.com/openai/codex/pull/67512) |
| #67511 | Preserve saved workspace roots when resuming threads in the TUI | TUI 恢复线程时不再单独使用 `--cd` 或 `--add-dir` 替换根目录列表，保留已保存的工作区根目录。 | [查看](https://github.com/openai/codex/pull/67511) |
| #67508 | Preserve saved permissions when switching threads in the TUI | TUI 切换线程时保留已保存权限，避免启动标志应用到具有独立权限配置的旧线程。 | [查看](https://github.com/openai/codex/pull/67508) |
| #67507 | Keep TUI permissions scoped to the active thread | 清除线程切换或重连前的传出权限覆盖，防止排队输入携带错误权限发送。 | [查看](https://github.com/openai/codex/pull/67507) |
| #67380 | Select TUI model defaults by plan and honor upgrade opt-outs | 新线程无模型配置时，按订阅计划选择默认模型：消费者/企业账户使用 `gpt-6.3-astra`（Light effort），其他工作区账户使用 `gpt-6.2-sol`（Medium effort）。 | [查看](https://github.com/openai/codex/pull/67380) |
| #67359 | Upgrade `rmcp` to 3.12.1 and preserve MCP client compatibility | 升级 `rmcp` 至 3.12.1，在刷新时保留提供商实际授权，并支持缺少对应能力的服务器。 | [查看](https://github.com/openai/codex/pull/67359) |

---

## 5. 功能需求趋势

从近 24 小时 Issues 中提炼出的社区关注方向：

1. **跨平台与云端同步稳定性**  
   Windows、macOS、iOS 之间的项目、云计算机（Dots）及自定义区块同步存在断裂（如 #42315、#62673），用户期望更可靠的多端状态一致性。

2. **CLI 自动化与后台任务**  
   事件驱动后台任务回调（#33542）等需求表明，开发者希望 Codex CLI 在不占用模型调用或 Token 的前提下，支持更轻量的异步工作流。

3. **新模型快速适配**  
   GPT-6.2/6.3 Astra 在 Windows CLI 上的缺失（#67375）反映出，新模型发布后客户端端侧适配滞后，成为 Pro 订阅用户的痛点。

4. **桌面应用权限与沙箱细化**  
   Windows 沙箱拒绝 Obsidian 管道（#61316）、次要项目文件夹不可写（#608

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-13)

## 今日速览

Gemini CLI 今日发布夜间版本 `v0.75.0-nightly.20261212`，修复了流处理与 Hook 终止逻辑中的穿透问题，并支持识别符号链接的 Agent Markdown 文件。社区围绕 **Subagent 稳定性**、**浏览器 Agent 异常恢复** 以及 **模型路由与工具调用安全** 展开密集讨论，多个 P1 级 Bug 仍待修复，开发者正推进 AST 感知文件读取、数值路由规则及沙箱安全等多项核心能力增强。

---

## 版本发布

**v0.75.0-nightly.20261212.g2ecf9dce4**

- **fix(core)**: 修复 `InvalidStream` 和 Hook 终止的回合会穿透至 `checkNextSpeaker` 的问题，防止异常状态被误判为正常发言者切换。  
  PR: [#30731](https://github.com/google-gemini/gemini-cli/pull/30731) by @tadipavan
- **fix(core)**: 支持识别符号链接的 Agent Markdown 文件，提升自定义 Agent 配置的灵活性。  
  PR: [@duvanka-prasad](https://github.com/google-gemini/gemini-cli/pull/30731) (原始 PR 链接未完整展示)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级 | 评论/👍 | 核心内容与重要性 | 链接 |
|---|------|--------|---------|------------------|------|
| #22323 | Subagent recovery after MAX_TURNS is reported as GOAL success | P1 | 14 / 2 | 子代理在达到最大轮次后仍上报 `status: "success"`，掩盖了实际中断，导致用户误以为任务已完成。严重影响任务可靠性。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #21409 | Generalist agent hangs | P1 | 8 / 8 | 通用代理在处理简单操作（如创建文件夹）时无限挂起，用户需手动取消。社区关注度高，亟需根因修复。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21409) |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | P2 | 9 / 1 | 提出利用模型原生 Bash 能力，通过零依赖 OS 沙箱与后执行意图路由增强代码库探索与编辑能力。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | P2 | 7 / 1 | 探索 AST 感知的文件读取、搜索与代码库映射，旨在减少上下文膨胀并提升代码导航精度。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini does not use skills and sub-agents enough | P2 | 7 / 0 | 模型在未显式指令的情况下极少主动调用自定义技能与子代理，影响自动化工作流效率。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #21983 | browser subagent fails in wayland | P1 | 4 / 1 | 浏览器子代理在 Wayland 环境下失败，影响 Linux 桌面用户的浏览器自动化场景。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #22267 | Browser Agent ignores settings.json overrides | P2 | 5 / 0 | 浏览器 Agent 完全忽略全局/项目级 `settings.json` 中的配置覆盖（如 `maxTurns`），导致配置失效。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22267) |
| #22672 | Agent should stop/discourage destructive behavior | P2 | 4 / 1 | 模型可能执行 `git reset --force` 等破坏性命令，社区呼吁增加安全拦截与行为劝阻机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #23571 | Model frequently creates tmp scripts in random spots | P2 | 4 / 0 | 模型在受限 Shell 执行下倾向于在工作区各处生成临时脚本，增加清理与提交难度。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22232 | Enhance browser_agent resilience: Automatic session takeover | P3 | 6 / 0 | 浏览器 Agent 遇到锁定的配置文件时采用 fail-fast 策略，社区建议增加自动会话接管与锁恢复机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心变更 | 链接 |
|---|------|------|----------|------|
| #30788 | fix(core): preserve explicit gemini-3-pro-preview model request | Bugfix | 显式请求 `gemini-3-pro-preview` 不再被静默重写为 `gemini-3.1-pro-preview`，仅对 `auto`/`pro` 等别名应用升级逻辑。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30788) |
| #30787 | fix(core): omit null exit code in list_background_processes output | Bugfix | 修复信号杀死的进程在 `list_background_processes` 中错误显示 `(Exit Code: null)`。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30787) |
| #30786 | fix(core): preserve oversized single-line background output | Bugfix | 修复 `read_background_output` 读取超大单行日志时返回空内容的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30786) |
| #30783 | feat(core,cli): add configurable numerical routing rules | Feature | 新增基于分数的数值路由规则与 Gemma 数值复杂度评分，支持用户自定义模型分流策略。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30783) |
| #30777 | feat(core): route complexity scores to configurable models | Feature | 允许将简单请求路由至 Flash Lite，常规工作指定特定模型，仅将难题交给 Pro 模型。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30777) |
| #30785 | feat(core): read models-metadata facts from listing | Feature | 从 `/models` 列表读取 `models-metadata` (`describedby`) 事实，集成至 `tokenLimits` 与 `ModelConfigService`。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30785) |
| #30738 | fix(core): validate base64 options and paths in command safety | Security | 对 BSD/macOS 与 GNU `base64` 参数及路径进行严格校验，防止 URL 解码路径遍历。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30738) |
| #30773 | fix(security): block execution-affecting GIT_* env vars | Security | 在项目 `.env` 与 `getSafeGitEnv` 中阻止影响执行的 `GIT_*` 环境变量，提升供应链安全。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30773) |
| #30775 | fix(core): bound MCP tool/prompt discovery RPC timeout to 30s | Bugfix | 将 MCP 工具/提示发现 RPC 超时限制为 30 秒，替代原先 10 分钟的默认超时。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30775) |
| #30784 | fix(cli): bound concurrent reads in getAllSessionFiles | Performance | 为 `getAllSessionFiles()` 增加并发读取上限（`SESSION_READ_CONCURRENCY = 16`），避免 `EMFILE` 错误。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30784) |

---

## 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **子代理（Subagent）稳定性与可见性**  
   多个 P1/P2 Issue 指出子代理在达到轮次上限后状态上报错误、通用代理挂起、缺乏轨迹可见性（`/chat share` 不支持子代理轨迹）。社区强烈希望提升子代理的可恢复性、状态准确性与可观测性。

2. **AST 感知的代码理解能力**  
   围绕 AST 感知的文件读取、搜索与代码库映射（如 `tilth`、`glyph`、`ast-grep`）的讨论持续升温，目标是减少上下文膨胀、降低 Token 消耗并提升代码导航精度。

3. **模型路由与多模型调度**  
   数值路由规则、Gemma 复杂度评分、显式模型请求保留等 PR 表明，用户希望对模型选择有更细粒度的控制，以在成本、延迟与能力之间取得平衡。

4. **浏览器 Agent 弹性与跨平台支持**  
   Wayland 失败、会话锁恢复、`settings.json` 配置被忽略等问题集中在浏览器子代理，反映社区对跨平台 GUI 自动化的稳定性有较高期待。

5. **安全沙箱与破坏性操作拦截**  
   `GIT_*` 环境变量阻断、`base64` 路径校验、MCP 发现超时限制等安全加固 PR 密集出现，同时社区提出应劝阻模型执行 `git reset --force` 等破坏性命令。

---

## 开发者关注点

- **高频痛点**：子代理状态上报不准确（将中断误报为成功）、通用代理无限挂起、浏览器 Agent 在 Wayland 及锁定配置文件下失效。
- **配置一致性**：`settings.json` 中的覆盖配置在部分子代理（如 Browser Agent）中未生效，导致开发者难以统一管理项目行为。
- **上下文管理**：模型倾向于在工作区随机生成临时脚本，且大文件读取导致上下文膨胀，开发者期待更手术式的代码读取与自动清理机制。
- **安全边界**：在允许模型调

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-13)

## 今日速览

OpenCode 社区今日活跃度持续高位，共更新 20 个 Issue 和 50 个 PR，暂无新版本发布。社区核心关注点集中在 **桌面端稳定性回归（Windows/macOS）**、**提供商兼容性（Anthropic/OpenAI/Zen）** 以及 **会话与工作区数据安全** 三个方向。多个高优先级 Bug 已有对应修复 PR 提交，待社区审核合并。

---

## 版本发布

过去 24 小时内无新版本 Release。

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 关注点 | 链接 |
|---|------|------|--------|------|
| #54026 | Reverting a message restores the whole worktree and discards other sessions' uncommitted changes | OPEN | **严重数据安全隐患**。回滚消息会恢复整个共享工作树，静默丢弃其他会话的未提交更改，缺乏文件级回滚范围。社区关注度高（2👍，5条评论），建议优先修复。 | https://github.com/anomalyco/opencode/issues/54026 |
| #51308 | TUI setting to show tool calls expanded by default | OPEN | **热门功能需求**。社区希望在 TUI 中默认展开工具调用详情，而非当前的折叠单行摘要，提升调试可见性（10👍，5条评论）。 | https://github.com/anomalyco/opencode/issues/51308 |
| #56250 | Step-capped agents fail with an assistant prefill 400 | OPEN | **提供商兼容性问题**。配置 `steps: 2` 的 Agent 在通过 GitLab Duo 调用 Anthropic 模型时，因 assistant prefill 不被支持导致 400 错误，影响多步骤 Agent 工作流。 | https://github.com/anomalyco/opencode/issues/56250 |
| #59404 | Responses image parts omit detail, 400 on strict upstreams | OPEN | **OpenAI Schema 兼容性**。Open Responses 适配器原样转发图片 `detail` 字段，在严格实现 OpenAI Schema 的上游提供商上触发 400，需规范化媒体部分序列化。 | https://github.com/anomalyco/opencode/issues/59404 |
| #69101 | [Desktop] Regression in v2.4.6: Pressing Esc during reasoning deletes the entire turn | OPEN | **桌面端回归 Bug**。Windows 端 v2.4.6 在推理/思考阶段按 Esc 会删除整个 Assistant 回合及部分推理块，v2.4.5 未出现此问题，需尽快回溯修复。 | https://github.com/anomalyco/opencode/issues/69101 |
| #70503 | claude-agent provider resumes a stale Claude Code session → "Prompt is too long" | OPEN | **会话恢复逻辑缺陷**。长时间运行的会话错误恢复了两天前的首个 Claude Code 会话，并将约 1.4M 字符历史作为单条 checkpoint 发送，导致提示过长。 | https://github.com/anomalyco/opencode/issues/70503 |
| #63551 | ShellParse.scan misses PowerShell `sl` alias (`Set-Location`) | OPEN | **Windows 路径检测缺失**。`external_directory` 检查未识别 PowerShell 内置别名 `sl`，可能导致目录变更检测失效，标记为 severity:high。 | https://github.com/anomalyco/opencode/issues/63551 |
| #70496 | Web search configuration errors have no actionable diagnostic | OPEN | **诊断信息缺失**。Web 搜索未配置提供商、提供商不可用或被禁用时，均返回通用错误，缺乏可操作的下一步指引。 | https://github.com/anomalyco/opencode/issues/70496 |
| #70495 | desktop: switching session tabs can freeze the renderer for seconds | OPEN | **桌面端性能问题**。Windows 端切换会话标签页会阻塞渲染器主线程 0.8–4.2 秒，涉及样式重计算和布局测量，影响交互体验。 | https://github.com/anomalyco/opencode/issues/70495 |
| #70500 | desktop: Todo pill not visible above composer with experimental.todo enabled | CLOSED | **桌面端 UI 缺陷**。启用 `experimental.todo` 后，Todo 工具正常工作但桌面端未显示 Todo pill/列表，已关闭，可参考修复思路。 | https://github.com/anomalyco/opencode/issues/70500 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #70497 | fix(core): explain web search configuration errors | OPEN | 针对 Issue #70496，为 Web 搜索缺失/禁用/不可用的提供商配置添加可操作的错误诊断，替代通用失败提示。 | https://github.com/anomalyco/opencode/pull/70497 |
| #70508 | fix(cli-rs): distinguish Go models from pay-as-you-go copies | OPEN | 修复 Go 与 Zen 提供商同名模型混淆问题，避免用户误选 Zen 副本导致按量付费扣费。 | https://github.com/anomalyco/opencode/pull/70508 |
| #66977 | fix(acp): resolve ~/ paths in tool call locations | OPEN | 修复 ACP 协议下工具调用路径中 `~` 展开问题，确保文件工具正确解析用户主目录路径。 | https://github.com/anomalyco/opencode/pull/66977 |
| #63558 | fix(core): detect PowerShell sl alias in ShellParse directory extraction | CLOSED | 针对 Issue #63551，在 `ShellParse.scan` 中补充 PowerShell `sl` (`Set-Location`) 别名识别，修复 Windows 外部目录检测。 | https://github.com/anomalyco/opencode/pull/63558 |
| #63579 | fix(core): preserve smaller tool outputs during compaction | CLOSED | 会话摘要压缩时保留较小的工具输出，避免 150k Token 结果被错误截断，保留上下文完整性。 | https://github.com/anomalyco/opencode/pull/63579 |
| #63591 | fix(server): only redeem pairing codes on POST | CLOSED | 修复配对链接被链接预览（WhatsApp/Slack 等）提前兑换的问题，仅在 POST 请求时兑换 pairing code。 | https://github.com/anomalyco/opencode/pull/63591 |
| #63578 | fix(tui): copy through tmux to the client showing the pane | CLOSED | 修复 TUI 在 tmux 内通过 OSC 52 复制到客户端的问题，需开启 `allow-passthrough` 才能正常工作。 | https://github.com/anomalyco/opencode/pull/63578 |
| #63562 | feat(tui): mention skills with a mid-prompt slash | CLOSED | 新增 TUI 功能：支持在提示词中间使用 `/` 提及技能，此前仅支持 `@` 符号，提升技能调用便捷性。 | https://github.com/anomalyco/opencode/pull/63562 |
| #63553 | feat(app): show worktree badges in the sidebar | CLOSED | 桌面端侧边栏新增工作区（worktree）徽章，区分来自同一项目不同工作区的会话，便于多工作区管理。 | https://github.com/anomalyco/opencode/pull/63553 |
| #63609 | feat(core): add experimental session attention | CLOSED | 新增实验性会话注意力机制，每个位置返回待处理权限和问题，包括子会话，用于服务器端会话协调。 | https://github.com/anomalyco/opencode/pull/63609 |

---

## 功能需求趋势

从本日更新的全部 Issues 中，社区最关注的功能方向可归纳为：

1. **桌面端体验增强**
   - 会话标签页切换性能优化（#70495）
   - 会话视图显示当前 Git 分支（#67755）
   - Todo pill 可见性与会话存档后标签页自动关闭（#70500、#70507）

2. **TUI 可用性提升**
   - 工具调用默认展开（#51308）
   - 技能提及支持 `/` 斜杠（#63562）

3. **多提供商与模型兼容性**
   - Anthropic/OpenAI/Zen 提供商的参数兼容（prefill、image detail、同名模型区分）（#56250、#59404、#70508）
   - 文本仅模型的能力门控（#70416）

4. **会话与工作区数据安全**
   - 消息回滚范围控制，避免跨会话数据丢失（#54026）
   - 会话恢复逻辑修复，防止历史重放导致提示过长（#70503）

---

## 开发者关注点

1. **高优先级 Bug 待修复**
   - #54026（工作区回滚误删其他会话更改）和 #69101（v2.4.6 桌面端 Esc 回归）均标记为严重或回归问题，建议社区尽快评审并合并对应修复。

2. **Windows 平台适配压力**
   - 多个 Issue 集中在 Windows 桌面端（#69101、#63551、#70495、#70506），涉及渲染器卡顿、PowerShell 别名识别、Diff 查看器错误，建议加强 Windows CI 覆盖。

3. **错误诊断与可观测性**
   - Web 搜索配置错误缺乏可操作提示（#70496）、System One 决策请求未在 Console Logs 中记录但已计费（#70501），开发者呼吁改善错误信息和计费透明度。

4. **自动化 PR 清理影响**
   - 大量带 `[automated-pr-cleanup]` 标签的 PR 被批量关闭（如 #63456、#63609 等），部分可能包含有价值的功能，建议社区在自动化清理前进行二次 triage，避免误杀有效贡献。

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报 (2026-12-13)

## 1. 今日速览

过去 24 小时，Deepseek Harness 社区的核心动态集中在 **v0.3.0-rc.1 候选版本的发布**，该版本引入了代码审阅页面及 MCP/CLI 连接器管理能力。同期仓库内 **无新增或更新的 Issues 和 Pull Requests**，社区活动呈现“版本迭代为主、日常讨论暂歇”的状态。

## 2. 版本发布

### dsh-v0.3.0-rc.1
- **发布链接**：https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.3.0-rc.1
- **版本定位**：0.3.0 系列首个候选版本，汇总自 v0.2.2-rc.5 以来的主要用户与开发者相关变更。

**已知新增功能（基于可见 Release Notes）：**
1. **代码审阅页面**：可集中查看和处理本人相关的 PR；页面内支持打开会话与智能体协作审阅；单个变更请求也可在右侧边栏标签中打开。
   - 贡献者：@LegGasai, @shigma, @imccyu, @turtle2099, @ZiyaZhang
2. **MCP 与 CLI 连接器安装/管理能力**：提供相关连接器的安装与管理功能（Release Notes 文本在“提供 Li”处截断，完整内容请查阅原链接）。

> ⚠️ 注：上述 Release Notes 中文描述在 GitHub 数据中被截断，部分功能细节未完整展示，建议开发者以英文原文或仓库文档为准。

## 3. 社区热点 Issues

**过去 24 小时内无 Issues 更新（共 0 条），因此无法列出 10 个值得关注的 Issue。**

如需追踪社区长期关注点，建议访问仓库 Issues 页面：  
https://github.com/deepseek-ai/deepseek-harness/issues

## 4. 重要 PR 进展

**过去 24 小时内无 Pull Requests 更新（共 0 条），因此无法列出 10 个重要 PR。**

如需查看合并历史与代码变更，建议访问仓库 Pull Requests 页面：  
https://github.com/deepseek-ai/deepseek-harness/pulls

## 5. 功能需求趋势

尽管近 24 小时无新增 Issue/PR，但从本次 **v0.3.0-rc.1 的发布内容** 可推断社区与开发团队当前的功能关注方向：

| 趋势方向 | 依据 | 可能影响 |
|---------|------|---------|
| **智能体协作审阅** | 新增代码审阅页面，支持与智能体协作审阅 PR | AI 驱动的代码审查工作流将成为核心协作场景 |
| **MCP 生态集成** | 新增 MCP 连接器安装与管理能力 | 模型上下文协议（MCP）的工具链集成将进一步深化 |
| **CLI 工具链完善** | 新增 CLI 连接器管理能力 | 命令行操作将成为开发者本地集成 Harness 的重要入口 |
| **个人化 PR 管理** | 代码审阅页面聚焦“本人相关的 PR” | 面向个体开发者的任务聚合与待办管理需求上升 |

## 6. 开发者关注点

基于 v0.3.0-rc.1 的发布主题，开发者当前可能关注的痛点与需求包括：

1. **代码审阅效率**：是否需要更便捷的方式聚合分散在多个仓库的 PR，并减少上下文切换。
2. **智能体协作体验**：与 AI 智能体协作审阅代码时，交互界面、上下文传递及审阅结论的可信度。
3. **连接器配置门槛**：MCP 与 CLI 连接器的安装、管理及跨环境配置是否足够简单。
4. **版本稳定性**：作为 0.3.0 系列首个 RC 版本，开发者可能关注从 v0.2.2 升级的兼容性及已知问题。

---

**数据来源**：https://github.com/deepseek-ai/deepseek-harness  
**报告日期**：2026-12-13  
**说明**：因过去 24 小时 Issues 与 PR 更新数量均为 0，第 3、4 部分未列出具体条目，建议开发者定期访问上述仓库链接获取最新社区动态。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-13)

## 今日速览

Hermes Agent 于 2026-12-12 发布稳定版 **v1.0.3**，汇总了自 v1.0.2 以来约 372 个 PR 的修复与改进，覆盖桌面端、CLI、Docker 及 Hermes Cloud 全渠道。当日社区活跃度较高，13 个 Issue 与 50 个 PR 获得更新，核心关注点集中在桌面端性能卡顿、网关会话存储异常、TTS/语音插件兼容性以及本地大模型硬件适配等方面。

## 版本发布

### Hermes Agent v1.0.3 (稳定版)
- **发布日期**：2026-12-12
- **更新内容**：补丁版本，整合了自 v1.0.2 以来约 372 个合并的 PR，面向所有发布渠道提供稳定版本，包括 macOS (.dmg/.zip)、Windows 安装程序、Linux AppImage、Microsoft Store 应用、CLI、Docker 及 Hermes Cloud。
- **Canary 构建**：同日还发布了两个 Canary 版本（`canary.20261212T203744Z-v1.0.3` 与 `canary.20261212T065149Z-v1.0.2`），供追求前沿特性的用户测试。

[查看 Release 详情](https://github.com/NousResearch/hermes-agent/releases)

## 社区热点 Issues（精选 10 条）

| # | 标题 | 状态/优先级 | 核心内容 | 关注理由 |
|---|------|-------------|----------|----------|
| [#146852](https://github.com/NousResearch/hermes-agent/issues/146852) | Desktop session switch blocks renderer main thread 0.4–1.7 s | OPEN · P2 | 桌面端切换会话会阻塞渲染器主线程，每次切换耗时 0.4–1.7 秒（强制同步布局） | 直接影响桌面端核心交互体验，P2 级性能瓶颈，已附带性能追踪文件 |
| [#140507](https://github.com/NousResearch/hermes-agent/issues/140507) | Hermes agent on Windows on AMD Strix Halo 128 GB | OPEN · P3 | Windows 11 上 AMD Strix Halo 128GB 统一内存设备，无法下载/运行本地大模型（如 Qwen 系列），未考虑统一内存能力 | 涉及本地模型与新硬件架构的适配，代表高端本地部署场景的痛点 |
| [#168953](https://github.com/NousResearch/hermes-agent/issues/168953) | Background (/bg) session cannot be deleted: storage_unavailable (503) | OPEN · P2 | 从本地聊天启动的后台会话无法删除，`session.mutate delete` 返回存储不可用 (HTTP 503) | 网关会话生命周期管理缺陷，可能导致僵尸会话累积 |
| [#168776](https://github.com/NousResearch/hermes-agent/issues/168776) | Gateway: restoring pre-multiplex local session refuses storage_unavailable | OPEN · P3 | 多路复用网关下，恢复拆分前的本地会话因命名空间未迁移而永久被拒绝 | 涉及会话数据迁移与向后兼容性，对升级用户影响较大 |
| [#168937](https://github.com/NousResearch/hermes-agent/issues/168937) | KittenTTS on linux-arm64: install rolls back, pulls ~4 GB CUDA wheels | OPEN · P2 | Linux ARM64 无 GPU 环境安装 KittenTTS 回滚，错误拉取约 4 GB CUDA 依赖 | TTS 插件在 ARM64/CPU-only 环境下的依赖分类问题，影响边缘设备部署 |
| [#168888](https://github.com/NousResearch/hermes-agent/issues/168888) | Peer-route member dispatch cannot carry attachments | OPEN · P2 | 网关对等成员目录声明 `attachments: false`，发送图片/文件直接失败且无日志记录 | 多模态内容在 P2P 路由中的传输缺陷，影响文件协作场景 |
| [#155858](https://github.com/NousResearch/hermes-agent/issues/155858) | Desktop: explicit closed fence unwrapped to prose, loses Copy button | OPEN · P2 | 桌面端明确的代码围栏被误识别为普通段落，丢失代码卡片与复制按钮 | 代码块渲染准确性问题，直接影响开发者日常使用体验 |
| [#168880](https://github.com/NousResearch/hermes-agent/issues/168880) | Discord fetch_messages drops thread-starter, reply-target and forwarded text | OPEN · P2 | Discord 插件获取消息时丢失线程起始帖、回复目标及转发文本，Agent 看到空白开篇 | 第三方平台集成（Discord）的上下文丢失问题，影响机器人可用性 |
| [#168944](https://github.com/NousResearch/herves-agent/issues/168944) | iOS App | OPEN · P3 | 社区请求推出 iOS 版 Hermes 应用，或同时推出 iOS 与 Android 版 | 移动端扩展需求，反映社区对跨平台覆盖的期待 |
| [#168954](https://github.com/NousResearch/hermes-agent/issues/168954) | Desktop sidebar search - option to exclude archived chats | OPEN · P3 | 桌面侧边栏搜索结果混入归档聊天，缺乏排除归档项的开关 | 细粒度内容管理需求，体现用户对工作区整理的关注 |

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 核心修复/功能 | 链接 |
|---|------|------|--------------|------|
| [#168957](https://github.com/NousResearch/hermes-agent/pull/168957) | fix(voice): GPT-Live hand-off never opens Hermes turn | Bug · P2 | 修复语音交互中 GPT-Live 承诺转交但未触发 `session.delegation.created` 的问题，避免通话静默 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168957) |
| [#168474](https://github.com/NousResearch/hermes-agent/pull/168474) | fix(pricing): resolve google-ai-ultra routes as subscription_included | Bug · P2 | 将 Google AI Ultra 及其别名解析为 `subscription_included` 计费模式，统一计费路由 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168474) |
| [#168473](https://github.com/NousResearch/hermes-agent/pull/168473) | fix(prompt-cache): classify Gemini implicit cache | Bug · P2 | 修复原生 Google Gemini 隐式缓存分类，使 `route_ttl_ceilings` 对 OpenAI spec 与 Google implicit 路由一致生效 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168473) |
| [#168789](https://github.com/NousResearch/hermes-agent/pull/168789) | fix(agent): honor non-retryable rate_limit hooks | Bug · P2 | 修复回退路由、主冷却触发及终端错误展示，正确处理非可重试的 429 限流 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168789) |
| [#168929](https://github.com/NousResearch/hermes-agent/pull/168929) | fix(titles): strip agent-client system_instructions wrapper | Bug · P2 | 修复标题生成时未剥离 `<system_instructions>` 包装，导致标题包含系统指令 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168929) |
| [#168894](https://github.com/NousResearch/hermes-agent/pull/168894) | fix(gateway): warn on deferred SQLite integrity check timeout | Bug · P2 | 网关 SQLite 延迟完整性检查超时时改为记录警告而非误判为完整性失败 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168894) |
| [#160130](https://github.com/NousResearch/hermes-agent/pull/160130) | fix(sessions): auto-prune closes one-shot runs | Bug · P2 | 自动清理机制新增对 `oneshot` 来源的支持，关闭中途夭折的单次运行记录 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/160130) |
| [#168955](https://github.com/NousResearch/hermes-agent/pull/168955) | fix(desktop): keep closed chat fences as code blocks with Copy | Bug · P2 | 确保桌面端助手输出中的闭合代码围栏始终渲染为代码块并保留复制按钮 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168955) |
| [#168914](https://github.com/NousResearch/hermes-agent/pull/168914) | fix(desktop): voice-only call creates and names its chat | Bug · P2 | 纯语音通话（GPT-Live/Grok/Gemini Live/ElevenLabs）现在会创建真实聊天并保留语音行 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/168914) |
| [#164759](https://github.com/NousResearch/hermes-agent/pull/164759) | Desktop terminal tabs show process state | Feature · P3 | 桌面终端标签页新增程序运行/等待/完成/失败状态指示，避免权限提示时误认为空闲 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/164759) |

## 功能需求趋势

从近 24 小时的 Issues 与 PR 中可观察到以下社区关注方向：

1. **桌面端交互与性能优化**：会话切换卡顿（#146852）、代码围栏渲染（#155858）、侧边栏搜索过滤（#168954）、作曲器占位符开关（#166866）等，表明用户对桌面客户端的流畅度与细粒度控制要求提高。
2. **本地大模型与硬件适配**：AMD Strix Halo 128GB 统一内存支持（#140507）、KittenTTS 在 Linux ARM64 上的 CUDA 依赖误判（#168937），反映社区在非 x86/无 GPU 设备上部署本地模型的需求迫切。
3. **移动端扩展**：iOS App 请求（#168944）再次被提出

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-13)

## 1. 今日速览

OpenClaw 今日发布了 **v2026.12.12-beta.2**，引入 GPT-6.3 Astra 模型及持续推理（Persistent reasoning）支持；社区持续聚焦 iOS 端性能与内存优化，大量针对聊天渲染、消息队列与无障碍体验的 Issue 和 PR 同步更新。此外，AWS Bedrock 认证提供商的 `agentTurn` 拒绝问题（#192524）仍未解决，值得后续关注。

## 2. 版本发布

### v2026.12.12-beta.2
- 集成 **GPT-6.3 Astra** 与内置 Codex 运行时，在受支持的 OpenClaw 路径上启用 **Persistent reasoning**。
- 保留 Astra 的上下文长度与速度设置。
- 相关 PR：#218671、#218618、#218616、#218626；致谢 @VACInc、@VictorSes。

### v2026.12.12-beta.1（补充）
- Knowledge 模块新增 **Learn from Notion scribe**，可从 Notion 页面学习（#214877）。
- Google AI Ultra 订阅者可直接使用 Gemini 网页搜索，无需单独 API key。

### v2026.12.10
- 12 次提交、9 个 PR、6 名贡献者参与。完整发布说明：[docs.openclaw.ai/releases/2026.1](https://docs.openclaw.ai/releases/2026.1)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 为何重要 | 链接 |
|---|------|---------|---------|------|
| #192524 | 2026.10.10 拒绝通过 `aws-sdk` 提供商路由的 scheduled `agentTurn` | Bedrock 实例角色等 AWS 默认凭证链下，无 model@profile 或 Doctor 路径绑定，导致定时任务被拒绝 | P1 级别，影响生产环境定时 Agent 可用性，已有 11 条讨论 | [查看](https://github.com/openclaw/openclaw/issues/192524) |
| #219769 | GPT-Live 将自定义 OpenAI 语音静默替换为 `marin` | 非内置语音 ID 无法在 Live API 中表达，自定义语音被强制替换 | 影响语音交互定制能力，新创建 Issue（12-12） | [查看](https://github.com/openclaw/openclaw/issues/219769) |
| #219570 | iOS：附件加载失败后，废弃对话仍驻留内存 | 切换 Agent 时，失败的附件及其重试动作仍持有聊天引用 | P2，session-state 影响，稳定版已存在 | [查看](https://github.com/openclaw/openclaw/issues/219570) |
| #219568 | iOS：发送过程中切换聊天可能导致消息丢失 | 消息未进入队列即切换会话，草稿与队列内容均可能消失 | P2，data-loss 风险，直接影响用户数据 | [查看](https://github.com/openclaw/openclaw/issues/219568) |
| #219552 | iOS：历史请求重试后可能重现已移除消息 | 缓存页与重试成功后的确认历史不一致，已删除消息可能重新显示 | P2，session-state，影响阅读一致性 | [查看](https://github.com/openclaw/openclaw/issues/219552) |
| #219777 | iOS：追加新回复时重新检查整个对话 | 长对话下每条新消息都会与自身比对，主线程开销随对话增长 | 性能瓶颈，直接影响聊天流畅度 | [查看](https://github.com/openclaw/openclaw/issues/219777) |
| #219774 | iOS：Markdown 表格滚入视图时布局两次 | 首次显示即按零宽度构建整个网格，后再调整 | 主线程渲染浪费，影响长文档滚动体验 | [查看](https://github.com/openclaw/openclaw/issues/219774) |
| #219776 | iOS：VoiceOver 在名称缺失时错误报告反应总数 | 无障碍标签可能只读单人名或漏读总数 | 无障碍可访问性缺陷，影响辅助技术用户 | [查看](https://github.com/openclaw/openclaw/issues/219776) |
| #219775 | iOS：消息副本为缺失的源元数据预留内存 | 每条消息都预分配完整源详情空间，长对话内存占用升高 | 内存优化方向，影响长会话设备占用 | [查看](https://github.com/openclaw/openclaw/issues/219775) |
| #219548 | iOS：模型警告出现时读取位置可能丢失 | 警告替换消息列表或因其他会话活动导致行重建 | P2，ux-friction，影响长文阅读体验 | [查看](https://github.com/openclaw/openclaw/issues/219548) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 功能/修复内容 | 状态 | 链接 |
|---|------|--------------|------|------|
| #219701 | perf(ios)：追加回复时跳过与自身的对话匹配 | 减少长聊天处理新回复、工具结果的主线程开销 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/219701) |
| #219153 | fix(ios)：附件失败后释放废弃聊天 | 关闭 #219570，避免失败附件持有聊天引用导致内存泄漏 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/219153) |
| #219070 | improve(ios)：缓存代码高亮跳过行计数 | 重新打开已高亮代码块时不再重复计数 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/219070) |
| #219481 | perf(ios)：跳过未变更聊天设置的路由工作 | 避免因无关默认模型变更触发反应/编辑路由查找 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/219481) |
| #219744 | perf(ios)：跨聊天消息副本共享源元数据 | 减少每条消息对源详情的重复内存预分配 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/219744) |
| #219129 | fix(ios)：发送中切换聊天时保留未发送文本 | 关闭 #219568，防止草稿与队列消息丢失 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/219129) |
| #218996 | fix(ios)：历史重试后排除已移除消息 | 关闭 #219552，确保读取者仅看到确认后的消息 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/218996) |
| #218878 | improve(ios)：长对话列表中更快定位 Main 聊天徽章 | 减少侧边栏重复解析主会话键的开销 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/218878) |
| #219741 | perf(ios)：表格滚入视图时避免二次布局 | 利用已知阅读宽度首次即正确构建 Markdown 表格 | 待维护者审查 | [查看](https://github.com/openclaw/openclaw/pull/219741) |
| #219598 | fix(ios)：反应名称不完整时宣布总数 | 修复 VoiceOver 反应标签，同时朗读表情总数与可用名称 | 等待作者回应 | [查看](https://github.com/openclaw/openclaw/pull/219598) |

---

## 5. 功能需求趋势

从近 24 小时的 Issue 与 PR 分布来看，社区关注度呈现以下趋势：

1. **iOS 端性能与内存优化**：占据绝对主导，涉及聊天渲染（表格布局、代码高亮、行计数）、消息缓存（源元数据共享、废弃会话释放）、主线程卡顿（重复路由查找、自我匹配）。
2. **会话状态与数据一致性**：发送中切换会话、历史重试后消息重现、附件失败后内存残留等问题集中暴露，表明用户对跨设备/跨会话状态同步的稳定性要求较高。
3. **无障碍与多模态交互**：VoiceOver 反应总数错误、GPT-Live 自定义语音丢失，反映社区对辅助技术支持和语音/多模态能力的细节打磨需求上升。
4. **外部集成与认证**：#192524 暴露 AWS Bedrock 等云厂商认证提供商在定时 Agent 场景下的适配缺口，未来可能需要更通用的凭证绑定与 Doctor 诊断路径。

---

## 6. 开发者关注点

- **高频痛点**：iOS 长对话下的主线程重复工作（自我匹配、表格二次布局、行计数）是当前最集中的性能瓶颈，多个 PR 针对同一类问题提出“跳过未变更工作”的优化。
- **数据安全与丢失风险**：发送中切换会话导致消息丢失（#219568）、历史重试后已删除消息重现（#219552）属于 P2 级数据一致性问题，建议优先合并相关修复。
- **审查积压**：部分网关与脚本类 PR（如 #198939）因 ClawSweeper 安全审查挂起，维护者资源可能成为高风险变更上线的瓶颈。
- **外部模型提供商适配**：AWS Bedrock 实例角色认证下的 `agentTurn` 被拒问题（#192524）已悬而未决，涉及多个相关 PR，建议社区尽快

:::
