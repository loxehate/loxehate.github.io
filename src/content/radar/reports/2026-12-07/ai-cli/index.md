---
title: "AI CLI 工具社区动态日报"
published: 2026-12-07
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-07

> 生成时间: 2026-12-07 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具社区动态横向对比分析报告（2026-12-07）

## 1. 生态全景

当前 AI CLI 工具正处于从“单轮对话”向“长周期自主编程”转型的关键期，各主流工具均在加速迭代桌面端集成、多代理协作与本地工具链能力。安全分类器误报、上下文压缩可靠性及跨平台稳定性已成为行业共性瓶颈，社区对“可审计、可回滚、可控制”的自动化需求显著上升。OpenAI Codex 与 OpenCode 表现出最高的发布与代码活跃度，Claude Code 与 Gemini CLI 则集中在稳定性修复与架构演进，DeepSeek 系列工具近期处于低活跃状态。整体来看，AI CLI 生态正从功能探索阶段转向企业级可靠性与供应链安全的深水区。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues（精选/总计） | 今日 PR（更新/合并） | Release 情况 | 主要活跃特征 |
|------|------|------------------------|---------------------|-------------|-------------|
| **Claude Code** | anthropics/claude-code | 10+（未披露总数） | 0 / 0 | 无新版本 | 围绕 Amazon 封锁回归 Bug、Hooks 权限、上下文压缩展开高强度讨论 |
| **OpenAI Codex** | openai/codex | 10（未披露总数） | 9 / 9（均 CLOSED） | 7 个 alpha 预览版（0.176.0-alpha.22～.28） | CLI 核心模块高频迭代，TUI 性能优化与 TypeScript SDK 现代化并行 |
| **Gemini CLI** | google-gemini/gemini-cli | 10（未披露总数） | 10 / 10（精选） | 1 个夜间版（v0.73.0-nightly.20261206） | 子代理稳定性、AST 感知代码操作、多模型代际适配为核心 |
| **OpenCode** | anomalyco/opencode | 14（已更新） | 50 / 10（精选） | 无新版本 | 桌面端交互缺陷、SDK 供应链安全、插件机制稳定性讨论密集 |
| **Hermes** | NousResearch/hermes-agent | 10（未披露总数） | 10 / 10（精选） | 无新 Release | MCP 工具链、插件目录安全治理、会话生命周期为主要关注点 |
| **OpenClaw** | openclaw/openclaw | 10（未披露总数） | 10 / 10（精选） | 1 个 LTS 等效稳定版（v2026.10.35） | P0 级登录缺陷、网关重启状态丢失、自动化任务误删等开箱即用问题 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 过去 24 小时无活动 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 过去 24 小时无活动 |

> 注：表格中 Issues/PR 数量为报告中明确披露或精选统计的数值，部分仓库未公开 24 小时总增量。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重合的诉求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **桌面端与跨平台稳定性** | Claude Code、OpenAI Codex、OpenCode、Hermes | Chrome/桌面端域名封锁、快捷键失效、Linux Wayland 适配、Windows 桌面回归缺陷 |
| **上下文压缩与长会话可靠性** | Claude Code、OpenCode | 自动压缩触发阈值过高、事实召回率低、子代理压缩失败导致任务中断 |
| **Hooks/权限系统透明度与可审计性** | Claude Code、OpenCode | PreToolUse 重写导致批量工具调用失效、PermissionDenied 缺少拒绝原因、空 assistant turn 导致会话中断 |
| **插件/扩展生态安全** | OpenCode、Hermes | SDK 依赖漏洞（cross-spawn）、插件目录缺乏版本/能力校验、基于文件的第三方插件静默注册失败 |
| **会话状态与撤销机制** | OpenAI Codex、Claude Code | `/undo` 撤销功能回归、会话中断后状态恢复、模型思考块持久化与重放 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 浏览器内嵌代理、Remote Control、Hooks 自动化 | 重度 Anthropic 生态用户、电商/广告开发者 | 基于 Claude 模型的原生 CLI，强调浏览器自动化与桌面端集成，安全分类器策略严格 |
| **OpenAI Codex** | TUI 终端交互、VS Code 扩展、跨平台远程主机 | OpenAI Plus/企业订阅用户、全栈开发者 | Rust 编写的 CLI 核心，高频 alpha 发布，侧重终端用户体验与 IDE 插件生态 |
| **Gemini CLI** | 子代理（Subagent）、AST 感知代码操作、多模型支持 | Google 生态开发者、大型代码库维护者 | 夜间版快速迭代，侧重模型原生 Bash 能力与沙箱增强，AST 感知上下文压缩 |
| **OpenCode** | 桌面客户端、插件槽位、NixOS 系统集成 | 桌面端 AI 编程用户、多平台部署团队 | 原生客户端与 TS 客户端双轨，强调 GUI 可扩展性与跨平台部署（Windows/macOS/Linux） |
| **Hermes** | MCP 工具链、即时通讯适配器（微信/飞书/Matrix）、文档链底层网络 | 多模态 Agent 构建者、企业级即时通讯集成者 | 网关 + 插件目录架构，侧重会话生命周期管理与多平台消息路由 |
| **OpenClaw** | 网关（Gateway）、自动化任务（Automations）、多平台客户端（Android/iOS/X） | 中国区模型用户（Kimi/Moonshot）、自动化工作流构建者 | 网关专用 LTS 版本，侧重设备端与云端状态同步，开箱即用稳定性为核心短板 |

## 5. 社区热度与成熟度

- **最高活跃度**：OpenAI Codex（7 个 alpha 版本 + 9 个 PR，TUI 性能专项优化明显）和 OpenCode（14 个 Issues + 50 个 PR，桌面端与插件生态讨论密集）处于快速迭代阶段，适合追求前沿功能的早期采用者。
- **稳定性聚焦期**：Claude Code 虽无新版本发布，但围绕回归 Bug（Amazon 封锁）和压缩失效展开高强度社区讨论，处于“修复优先于新功能”的成熟期；Gemini CLI 夜间版持续发布，子代理与 AST 感知架构仍在打磨，属于快速演进期。
- **企业级/长期支持**：OpenClaw 发布 LTS 等效稳定版（v2026.10.35），但 P0 级登录缺陷显示其开箱即用体验尚需打磨；Hermes 在插件目录安全与 MCP 稳定性上投入较多，偏向企业级 Agent 基础设施。
- **低活跃/停滞**：DeepSeek Reasonix 与 Deepseek Harness 过去 24 小时无任何活动，社区关注度与迭代速度显著低于其他工具。

## 6. 值得关注的趋势信号

1. **安全分类器过度纠正成为行业共性痛点**  
   Claude Code（安全分类器误报导致 session-halted）与 OpenCode（SDK 供应链漏洞）均暴露出“安全机制与开发体验”的张力。开发者在选型时应重点评估工具的误报申诉机制与依赖漏洞响应流程。

2. **长上下文可靠性优于单纯窗口扩容**  
   Claude Code 原生压缩仅召回 22% 早期事实，而模型编写的前向压缩（handoff）可达 96%；OpenCode 子代理在压缩场景下反复失败。这表明未来竞争点不再是上下文窗口大小，而是压缩后的信息保真度与可控性。

3. **桌面端 AI 编程从“终端工具”向“集成工作台”演进**  
   OpenCode 推 NixOS 系统模块与 GUI 插件槽位，Hermes 修复桌面端 Portal 边栏与 IM 适配器，Claude Code 寻求 Linux 原生 Computer Use 支持。AI CLI 正在向具备桌面集成、多代理协作和可视化插件的“本地 AI 工作台”方向发展。

4. **可审计的自动化成为企业级刚需**  
   多个社区要求在 Hooks 负载中暴露拒绝原因（Claude Code #72589）、支持 per-server 强制重新认证（MCP OAuth）、技能压缩重放前置 opt-out（Claude Code #85138）。对于技术决策者而言，具备细粒度权限审计与显式自动化开关的工具，更适合合规敏感的企业环境。

5. **DeepSeek 系列工具社区活跃度偏低，需谨慎评估**  
   Reasonix 与 Harness 近期无活动，若依赖其生态进行关键开发流程，建议关注其长期维护承诺与社区响应能力，避免单一供应商风险。

---

**报告生成时间**：2026-12-07  
**适用对象**：技术决策者、AI 开发工具选型与架构评审人员

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-07）

## 1. 热门 Skills 排行

以下按 PR 列表曝光度与社区讨论活跃度选取的 8 个代表性 Skills，均当前处于 **OPEN（未合并）** 状态：

| 排名 | PR | 功能简介 | 社区讨论热点 | 链接 |
|------|------|----------|--------------|------|
| 1 | **#1245** Add notion-spec-to-implementation and quantitative-resume-auditor skills | 将 Notion 产品/技术规格拆解为可执行的 Claude Code 任务，附验收标准与进度追踪；另含简历定量审计 Skill | 企业知识库与 AI 编程结合的典型场景，社区关注其对 Notion 页面结构的解析能力及落地实用性 | https://github.com/anthropics/skills/pull/1245 |
| 2 | **#1742** fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 MCP Builder 在 `mcp>=2.0.0` 下的 `streamable_http_client` 导入问题，并支持自定义 HTTP 头 | MCP 协议版本迭代导致的兼容性断裂，是当前技术栈升级痛点 | https://github.com/anthropics/skills/pull/1742 |
| 3 | **#1298** fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 Skill 创建器中触发器评估的误报/漏报，解决 Windows 下 `select()` 管道失效及运行时失败误判问题 | 跨平台稳定性与 Skill 触发机制可靠性，影响所有自定义 Skill 的开发体验 | https://github.com/anthropics/skills/pull/1298 |
| 4 | **#1980** webapp-testing: avoid shell=True in with_server.py | 消除 Web App 测试 Skill 中 `subprocess.Popen(shell=True)` 带来的命令注入风险（CWE-78） | 安全加固需求，社区对 Skill 脚本中的安全漏洞修复反应敏感 | https://github.com/anthropics/skills/pull/1980 |
| 5 | **#1792** fix(docx): report LibreOffice timeout as an error and verify the output | DOCX Skill 在 LibreOffice 超时时返回错误，并校验输出文件不再包含修订痕迹 | 文档自动化处理的鲁棒性与错误处理规范 | https://github.com/anthropics/skills/pull/1792 |
| 6 | **#1771** feat(skills): add proofcore-contract-auditor for smart contract notarization | Web3 智能合约审计 Skill，对 Solidity/Rust 合约进行静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约安全审计是社区新兴的垂直领域需求 | https://github.com/anthropics/skills/pull/1771 |
| 7 | **#1703** Add md2video-audio skill | 基于 Markdown 零成本生成带真人语音的 MP4 视频（Marp 幻灯片 + 语音合成） | 内容自动化生成与多模态输出，受创作者与营销团队关注 | https://github.com/anthropics/skills/pull/1703 |
| 8 | **#525** Add pyxel skill for retro game development | 复古游戏开发 Skill，支持 Pyxel 游戏的实现、头less 输入运行、帧检查与状态验证 | 游戏开发垂直领域，社区对娱乐/教育类 Skill 持续有兴趣 | https://github.com/anthropics/skills/pull/525 |

> 注：上述 PR 均显示为 `OPEN`，尚未合并至主分支。

---

## 2. 社区需求趋势

从 13 条社区 Issues 中提炼出以下四大需求方向：

### ① 技能共享与组织协作（最高关注度）
- **Issue #228**（17 评论，8 👍）：期望在 Claude.ai 内直接实现组织级 Skill 共享，避免当前“下载 .skill 文件 → Slack/Teams 传输 → 手动上传”的低效流程。
- **Issue #1143**（7 评论，21 👍）：虽然主要关于账号邮箱修改，但反映用户对工作空间数据迁移与账号管理的强烈需求，间接影响技能资产的迁移与保留。

### ② 安全与信任边界
- **Issue #492**（46 评论，3 👍）：社区技能被分发在 `anthropic/` 命名空间下，存在冒充官方技能的信任边界漏洞，用户可能误将社区技能当作官方技能授予高权限。这是讨论最热的安全议题。

### ③ Skill 开发者工具链与评估可靠性
- **Issue #556**（13 评论，7 👍）：`run_eval.py` 触发率为 0%，Skill 触发机制失效，严重影响自定义 Skill 的调试与验证。
- **Issue #1352**（6 评论，3 👍）：并行 Worker 下 Skill UUID 交叉匹配导致假阴性，触发率统计失真。
- **Issue #202**（8 评论，1 👍）：`skill-creator` 本身应遵循最佳实践，当前过于冗长，不符合技能自身的 token 效率原则。

### ④ 新 Skill 领域提案
- **Issue #1329**（10 评论）：`compact-memory`，面向长周期 Agent 的符号化紧凑状态记忆，缓解上下文膨胀。
- **Issue #1385**（8 评论）：推理质量门禁流水线（预校准 → 对抗评审 → 交付验证），关注 AI 输出质量管控。
- **Issue #412**（6 评论）：`agent-governance`，AI Agent 系统的安全策略、威胁检测、信任评分与审计追踪。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且修复了核心功能或安全缺陷，大概率在近期被 Review 并合并：

| PR | 核心价值 | 合并可能性判断 | 链接 |
|------|----------|----------------|------|
| **#1980** webapp-testing: avoid shell=True | 消除命令注入漏洞（CWE-78），属于安全强制修复 | 极高，安全类补丁优先级最高 | https://github.com/anthropics/skills/pull/1980 |
| **#1742** fix(mcp-builder): mcp>=2 兼容 | 解决 MCP 2.0 协议变更导致的导入断裂，影响所有 MCP 相关 Skill | 高，生态依赖强 | https://github.com/anthropics/skills/pull/1742 |
| **#1298** fix(skill-creator): 触发器评估隔离 | 修复跨平台触发误报，直接影响 Skill 开发者调试体验 | 高，开发者工具链基础设施 | https://github.com/anthropics/skills/pull/1298 |
| **#1792** fix(docx): LibreOffice 超时错误处理 | 文档处理 Skill 鲁棒性提升，防止误报成功 | 中高，文档类 Skill 使用广泛 | https://github.com/anthropics/skills/pull/1792 |
| **#1245** notion-spec-to-implementation | 新增企业级需求（Notion 规格转实现），功能完整且实用 | 中，新功能 PR 需更长 Review 周期 | https://github.com/anthropics/skills/pull/1245 |
| **#1771** proofcore-contract-auditor | Web3 合约审计新领域，技术前沿性强 | 中，涉及区块链与加密证明，审核周期可能较长 | https://github.com/anthropics/skills/pull/1771 |

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建安全、可信、可跨组织共享的技能基础设施，并修复 Skill 开发者工具链（尤其是触发器评估与跨平台兼容性）的核心缺陷，以支撑从“个人实验性技能”向“企业级可信自动化工作流”的规模化落地。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-07  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

过去24小时内，Claude Code 社区未发布新版本，但围绕 **Chrome 浏览器对 Amazon 全域封锁** 的回归性 Bug（Issue #114233）引发最高强度讨论，评论数突破 146 条并获得 177 个赞，成为今日核心热点。与此同时，开发者持续反馈 **上下文压缩失效**、**Hooks 权限交互异常** 以及 **安全分类器误报** 等问题，社区对语音交互（TTS/Voice Mode）和 Linux 桌面支持的功能需求也保持活跃。

---

## 2. 版本发布

过去24小时内无新版本发布，该部分暂无内容。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、赞数及影响范围）筛选，每条均附 GitHub 链接：

| # | 标题 | 核心内容 | 社区反应/重要性 | 链接 |
|---|------|----------|----------------|------|
| #114233 | Claude in Chrome blocks all of amazon.com with "not allowed due to safety restrictions" | 自 2026-12-05 起，Claude 在 Chrome 中拒绝访问所有 amazon.com 页面（含 Ads、KDP 报告、商品页），此前 12-04 正常。标记为 `regression`、`platform:macos`。 | **今日最高热点**。146 条评论、177 个赞，大量用户确认同步出现，严重影响电商与广告开发工作流，社区强烈要求 Anthropic 确认是否为故意封锁并尽快回滚。 | https://github.com/anthropics/claude-code/issues/114233 |
| #114337 | Claude in Chrome: please confirm whether blocking Amazon sites is intended | 追踪 kdp.amazon.com、amazon.com 被封锁，引用 #114312、#114273、#114318 等多个相关报告。 | 与 #114233 形成“主楼+跟进”结构，8 条评论、11 个赞，社区希望获得官方文档化说明，区分误报与策略性封锁。 | https://github.com/anthropics/claude-code/issues/114337 |
| #42700 | TTS readback of responses + voice mode for Remote Control sessions | 请求为 Remote Control 会话增加 TTS 朗读与语音交互模式。 | 49 条评论、87 个赞，是社区长期关注的无障碍与多模态交互方向，讨论持续数月，反映开发者对“免手操作”编程的需求。 | https://github.com/anthropics/claude-code/issues/42700 |
| #85138 | Skills need a frontmatter opt-out from post-compaction replay | 压缩（compaction）后，Claude Code 会重新附带之前调用的 Skill，但携带的是渲染后的不完整指令，可能导致 `$ARGUMENTS` 重复执行，甚至触发非预期的 `git push`。 | 11 条评论，涉及数据安全与自动化风险，社区关注 Skill 机制在长上下文会话中的可靠性。 | https://github.com/anthropics/claude-code/issues/85138 |
| #109300 | Auto mode refuses tool calls after a PreToolUse hook returns updatedInput | Auto 模式下，PreToolUse Hook 通过 `updatedInput` 重写工具调用输入后，分类器会拒绝该调用，并使同一响应中的其他工具调用（Write、Edit 等）整体失效。 | 5 条评论，影响 Hook 开发者与自动化流程，属于 Hooks/权限领域的核心缺陷。 | https://github.com/anthropics/claude-code/issues/109300 |
| #72589 | Expose auto-mode denial reason in PermissionDenied hook payload | 请求在 `PermissionDenied` Hook 负载中暴露 Auto 模式拒绝原因，目前仅在转录、toast 和 `/permissions` 中可见。 | 4 条评论、3 个赞，开发者希望通过 Hook 实现更精细的权限审计与自动化处理。 | https://github.com/anthropics/claude-code/issues/72589 |
| #114268 | Auto-compact does not trigger until context is in the hundreds of thousands of tokens (2.1.337) | 长时间交互会话中，自动压缩不再在保护性阈值触发，上下文指标已达 1M 窗口的 75% 以上仍不压缩，每轮携带 50-75 万 Token，导致费用快速耗尽。 | 1 条评论，但涉及成本控制与会话稳定性，对长任务开发者影响直接。 | https://github.com/anthropics/claude-code/issues/114268 |
| #114703 | Reliability horizon: native compaction recalls 22% of early facts at 3x chat length | 原生压缩在多次压缩后仅能召回 22% 的早期事实，而模型编写的前向压缩（handoff）可召回 96%。 | 0 条评论但提出了量化对比数据，为社区讨论“压缩策略”与“长上下文可靠性”提供了技术参考。 | https://github.com/anthropics/claude-code/issues/114703 |
| #114708 | Computer Use in Claude Desktop on Linux (KDE Wayland): working reference implementation | Linux 桌面版尚未包含 Computer Use，该 Issue 提供了 KDE Wayland 下的原生实现参考，填补 X11 全局捕获缺失的空白。 | 0 条评论，但代表 Linux 桌面用户对 Computer Use 功能的迫切需求及社区自主适配的尝试。 | https://github.com/anthropics/claude-code/issues/114708 |
| #97608 / #97605 / #97599 / #97606 / #97615 / #97607 / #97603 / #97594 / #97554 | 一系列 CLOSED 的安全分类器误报（Cyber false positives） | 涉及云 IAM 恢复、硬编码凭据重构、可疑文件访问检测、二进制检查等合法安全工作被 `Fable 5.1` / `Opus 4.8` / `Opus 5.5` 误拦截，severity 为 `session-halted`，部分 silently fallback 到 `Opus 4.8`。 | 共计 30+ 条评论，多个 Issue 被标记 `duplicate`，反映开发者在安全加固、凭据轮换等场景下频繁遇到安全过滤器过度纠正（over-correction），导致会话中断。 | https://github.com/anthropics/claude-code/issues/97608 |

---

## 4. 重要 PR 进展

过去24小时内 **无 Pull Request 更新**（共 0 条），暂无可报告的代码合并或修复进展。

---

## 5. 功能需求趋势

从全部 Issues 中提炼出社区当前最关注的五个功能方向：

1. **浏览器与桌面集成稳定性**  
   Chrome 内置浏览器对特定域名（Amazon）的封锁、桌面端快捷键失效（session up/down、Ctrl+F 查找）、Linux 桌面版缺失 Computer Use，均指向跨平台集成层的稳定性与功能完备性不足。

2. **语音与无障碍交互（TTS / Voice Mode）**  
   Issue #42700 持续获得高赞，表明开发者希望在 Remote Control 及日常编码会话中获得语音朗读与语音输入能力，降低对键盘鼠标的依赖。

3. **上下文压缩与长会话可靠性**  
   自动压缩触发阈值过高（#114268）、原生压缩事实召回率低（#114703），社区对“长上下文下信息丢失”和“费用失控”高度敏感，期待更可控的压缩策略或模型编写的 Handoff 机制。

4. **Hooks 与权限系统透明度**  
   PreToolUse 重写导致批量工具调用失效（#109300）、PermissionDenied 缺少拒绝原因（#72589），开发者需要更细粒度的 Hook 负载与拒绝理由，以构建可审计的自动化流程。

5. **MCP 与 OAuth 认证控制**  
   要求允许 MCP OAuth 客户端退出自动 `offline_access`（#101303）、支持 per-server 强制重新认证（`prompt=login` / `max_age`）及 PAR/form_post（#114706），反映企业级身份管理与安全合规需求在上升。

---

## 6. 开发者关注点（痛点与高频需求）

### 高频痛点
- **安全分类器误报（False Positives）**：大量 CLOSED 但重复报告的 Issue（如 #97608 系列）显示，在云 IAM、凭据轮换、二进制检查等合法安全运维场景中，模型安全过滤器频繁误判并导致 `session-halted`，开发者缺乏有效的例外处理或申诉机制。
- **回归性 Bug**：#114233（Amazon 封锁）与多个 Re-raised Issue（#114702、#114653、#114681）表明，部分已关闭问题在新版本中复现，或修复未彻底，削弱了社区对 Issue 闭环的信心。
- **桌面端交互缺陷**：macOS/Windows/Linux 桌面版均出现快捷键失效、查找功能不可用、页面卡片无法隐藏等 UI/UX 问题，影响日常编码效率。

### 高频需求
- **官方文档化与透明度**：社区多次要求 Anthropic 确认 Amazon 封锁是否为意图行为，并将其记录在已发布的阻止类别文档中（#114337）。
- **Linux 原生支持**：Arch Linux 打包（#96963）、KDE Wayland 下的 Computer Use（#114708）等请求表明，Linux 桌面用户希望获得与 CLI 同等的官方支持。
- **可控的自动化行为**：无论是 Skill 压缩重放（#85138）还是 Auto 模式 Hook 交互（#109300），开发者都希望在自动化场景下拥有更多显式控制开关与审计能力。

---

**报告生成时间**: 2026-12-07  
**数据

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-07  
**数据来源**: github.com/openai/codex  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

过去 24 小时，OpenAI Codex 社区围绕 **Rust CLI 0.176.0-alpha 系列** 密集发布了 7 个预览版本，持续迭代命令行工具栈。社区高度关注 **`/undo` 撤销功能的回归**（Issue #9203，超 500 个赞）以及 **跨平台模型容量限制导致服务不可用** 的一系列故障报告。同时，TUI 渲染性能、Windows/macOS 桌面端稳定性及远程 Linux 主机支持成为开发者反馈的核心方向。

---

## 2. 版本发布

过去 24 小时内，Codex Rust 端连续发布 7 个 alpha 版本，均属于 `0.176.0-alpha.x` 系列：

| 版本 | 发布标签 | 说明 |
|------|---------|------|
| rust-v0.176.0-alpha.28 | `0.176.0-alpha.28` | 最新预览版 |
| rust-v0.176.0-alpha.27 | `0.176.0-alpha.27` | - |
| rust-v0.176.0-alpha.26 | `0.176.0-alpha.26` | - |
| rust-v0.176.0-alpha.25 | `0.176.0-alpha.25` | - |
| rust-v0.176.0-alpha.24 | `0.176.0-alpha.24` | - |
| rust-v0.176.0-alpha.23 | `0.176.0-alpha.23` | - |
| rust-v0.176.0-alpha.22 | `0.176.0-alpha.22` | - |

**分析**: 该版本号区间内未附带详细变更日志，连续高频发布暗示团队正处于 CLI 核心模块的快速迭代或回归验证阶段，建议关注后续稳定版发布说明。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数）及问题严重性排序：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|---------|---------|------|
| #9203 | **[enhancement, TUI, session] Please make "/undo" back** | 请求恢复 `/undo` 命令，用于撤回 Codex 意外删除或修改未纳入 Git 管理的文件。 | 评论 106 条，👍 510，社区最高热度，多位开发者表示因缺乏撤销功能遭遇数据误操作。 | [查看](https://github.com/openai/codex/issues/9203) |
| #57641 | **[bug, windows-os, browser] Terminal CLI @Browser fails...** | Windows 11 + Brave 浏览器下，桌面应用更新后 Terminal CLI 的 `@Browser` 报错 "The browser access host is unavailable"。 | 评论 67 条，👍 52，Windows 平台浏览器集成的典型回归故障。 | [查看](https://github.com/openai/codex/issues/57641) |
| #23200 | **[enhancement, iOS, remote, Linux] Support headless remote Linux hosts...** | Codex mobile 希望支持无需桌面端常驻在线的头less 远程 Linux 主机，适配 SSH 直连场景。 | 评论 26 条，👍 69，移动端远程开发工作流的重要需求。 | [查看](https://github.com/openai/codex/issues/23200) |
| #65305 | **[enhancement, CLI, agent] RFC: Make repository-owned governance...** | 提议将仓库级治理（超越 AGENTS.md 约定）设为 Agent 原语，规范跨环境 Agent 生命周期。 | 评论 23 条，架构层面 RFC，尚未获得社区点赞但讨论深度较高。 | [查看](https://github.com/openai/codex/issues/65305) |
| #66017 | **[bug, auth, rate-limits, app, connectivity] Codex unusable for over 24 hours...** | 自 2026-12-05 起，macOS 桌面端所有模型均返回 "Selected model is at capacity"，服务不可用超 24 小时。 | 新建高优先级故障，Plus 订阅用户也受影响，需紧急关注。 | [查看](https://github.com/openai/codex/issues/66017) |
| #65794 | **[bug, rate-limits, app, connectivity] Account-specific persistent "Selected model is at capacity"...** | 账号级持续容量限制，300-360s 重试循环，尽管 Plus 配额剩余 99%。 | 评论 4 条，👍 1，反映容量调度与订阅状态不同步的问题。 | [查看](https://github.com/openai/codex/issues/65794) |
| #65823 | **[bug, extension, rate-limits] Selected model is at capacity...** | VS Code 扩展端出现模型容量错误，需切换模型才能继续。 | 评论 4 条，IDE 插件生态的可用性问题。 | [查看](https://github.com/openai/codex/issues/65823) |
| #64084 | **[bug, windows-os, sandbox, app] Windows Codex Desktop Update Regression...** | Windows 桌面端更新后，新 ChatGPT 会话中审批选择器（Approval Selector）缺失。 | 评论 12 条，👍 2，Windows 桌面端交互回归问题。 | [查看](https://github.com/openai/codex/issues/64084) |
| #66081 | **[bug, app, performance] macOS desktop app stuck on blank blue-glow screen...** | macOS 27.2.1 上，Codex 桌面端因 renderer SIGBUS 崩溃循环（exit_code=10）卡在空白蓝光屏。 | 新建故障，Chromium 158 相关，Apple Silicon 设备受影响。 | [查看](https://github.com/openai/codex/issues/66081) |
| #66070 | **[bug] just fmt-check passes a missing file to buildifier...** | Bazel/Starlark 文件重命名后，格式化检查同时传入旧路径和新路径，导致 buildifier 因旧文件不存在退出。 | 评论 2 条，构建工具链与工作流集成的细节缺陷。 | [查看](https://github.com/openai/codex/issues/66070) |

---

## 4. 重要 PR 进展（精选 9 条）

过去 24 小时内更新的 9 个 PR 均已 **CLOSED**，主要由 `copyberry[bot]` 自动提交，聚焦 TUI 渲染优化、TypeScript SDK 工具链及 Agent 能力细节：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|-------------|------|
| #66071 | Update the TypeScript SDK build, lint, and test tooling | 使用 `tsdown` 构建 SDK，原生 TypeScript 7.1 类型检查与声明打包；引入 Oxlint 及 `pnpm typecheck`。 | [查看](https://github.com/openai/codex/pull/66071) |
| #66068 | Add on-demand lookup for subagent model choices | 新增无参数 `list_agent_models` 工具（默认关闭，受 `model_catalog` 控制），让 Agent 在 `spawn_agent` 前查询当前模型目录。 | [查看](https://github.com/openai/codex/pull/66068) |
| #66061 | Coalesce queued TUI frame requests into a single draw | 合并排队的 TUI 帧请求为单次绘制，避免冗余渲染；统一单调时钟与 Tokio 定时器，修复截止时间触发问题。 | [查看](https://github.com/openai/codex/pull/66061) |
| #66060 | Reduce rendering work for TUI patch previews | 补丁预览仅检查可见性而不渲染完整 diff；短预览不再对整段文件/代码块做语法高亮后再丢弃。 | [查看](https://github.com/openai/codex/pull/66060) |
| #66037 | Refresh TUI image previews when terminal cell size changes | Sixel 预览随终端单元像素尺寸变化刷新，修复启动时尺寸缺失或缩放时布局错位。 | [查看](https://github.com/openai/codex/pull/66037) |
| #65973 | Honor model-required Daybreak access in the TUI | 仅提供 Daybreak 的模型不再因线程偏好显示 "Daybreak off"；侧边聊天也会正确传递访问程序。 | [查看](https://github.com/openai/codex/pull/65973) |
| #65982 | Make the settings update example task-specific | 示例技能仅提交任务所需的设置变更，通过 `codex_settings__update` 应用，不再局限于子 Agent 限制为 8。 | [查看](https://github.com/openai/codex/pull/65982) |
| #65972 | Surface the configurable agent concurrency limit in role instructions | 在角色指令中暴露可配置的 Agent 并发限量，并说明如何调整以适配更多并发槽位的任务。 | [查看](https://github.com/openai/codex/pull/65972) |
| #65970 | Include `message_user` in deferred tool snapshots | 远程 zsh 凭证掩码快照及 Code Mode 环境信息快照，在延迟工具列表中预期包含 `message_user` 命名空间。 | [查看](https://github.com/openai/codex/pull/65970) |

**分析**: 本期 PR 呈现明显的 **TUI 性能优化专项** 特征（#66061、#66060、#66037），同时 TypeScript SDK 工具链现代化（#66071）表明多语言 SDK 体系正在持续完善。

---

## 5. 功能需求趋势

从 Issues 与 PR 中提炼出的社区关注方向：

1. **会话安全与撤销机制**  
   `/undo` 功能回归呼声极高（#9203），开发者期望在 AI 误操作未跟踪文件时具备一键回滚能力，这可能成为下个版本的优先增强项。

2. **跨平台远程开发**  
   头less 远程 Linux 主机支持（#23200）、macOS Remote 项目消失（#64523）以及 Windows/Android 远程显示问题（#36754）表明，移动端与远程主机的无缝连接是社区

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-07)

## 今日速览

Gemini CLI 今日发布夜间版本 `v0.73.0-nightly.20261206`，社区围绕 **Subagent（子代理）稳定性** 与 **模型工具调用行为** 展开密集讨论。多个 P1/P2 级别问题持续更新，涵盖子代理状态误报、通用代理挂起、浏览器子代理兼容性及配置覆盖失效等核心痛点，开发者正推动 AST 感知代码读取与沙箱增强等长期架构改进。

---

## 版本发布

**v0.73.0-nightly.20261206.g8ba1fdb29**  
- 发布时间：2026-12-06  
- 完整变更对比：https://github.com/google-gemini/gemini-cli/compare/v0.73.0-nightly.20261205.g8ba1fdb29...v0.73.0-nightly.20261206.g8ba1fdb29  
- 相关自动化 PR：#30649（版本号 bump）

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 评论 | 关注理由 | 链接 |
|---|------|-------------|------|----------|------|
| #22323 | Subagent recovery after MAX_TURNS is reported as GOAL success | P1, bug, need-retesting | 14 | 子代理在达到最大轮次后仍错误上报 `status: "success"`，掩盖中断，直接影响任务可靠性与调试体验。 | https://github.com/google-gemini/gemini-cli/issues/22323 |
| #21409 | Generalist agent hangs | P1, bug, need-retesting | 8 (👍8) | 通用代理在处理简单操作（如创建文件夹）时无限挂起，用户需手动取消，是当前最高优先级的稳定性缺陷之一。 | https://github.com/google-gemini/gemini-cli/issues/21409 |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | P2, enhancement, effort/large | 9 | 提议利用模型原生 Bash 能力，通过零依赖 OS 沙箱与后执行意图路由提升代码探索与编辑效率，属重大架构增强。 | https://github.com/google-gemini/gemini-cli/issues/19873 |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | P2, feature | 7 | 探索 AST 感知的文件读取/搜索/代码映射，旨在减少上下文膨胀并提升代码定位精度，对大型代码库友好度至关。 | https://github.com/google-gemini/gemini-cli/issues/22745 |
| #21968 | Gemini does not use skills and sub-agents enough | P2, bug | 7 | 模型在相关任务中未主动调用自定义技能与子代理，需显式指令才触发，影响自动化工作流的落地。 | https://github.com/google-gemini/gemini-cli/issues/21968 |
| #22267 | Browser Agent ignores settings.json overrides | P2, bug | 5 | 浏览器子代理完全忽略全局/项目级 `settings.json` 中的配置（如 `maxTurns`），导致配置失效。 | https://github.com/google-gemini/gemini-cli/issues/22267 |
| #21983 | browser subagent fails in wayland | P1, bug, agent/browser | 4 (👍1) | 浏览器子代理在 Wayland 环境下失败，影响 Linux 桌面用户的自动化浏览场景。 | https://github.com/google-gemini/gemini-cli/issues/21983 |
| #20079 | ~/.gemini/agents/filename.md symlink not recognized | P2, bug | 5 | 代理目录下的符号链接文件不被识别为子代理，限制了用户通过链接方式管理共享代理的灵活性。 | https://github.com/google-gemini/gemini-cli/issues/20079 |
| #23571 | Model frequently creates tmp scripts in random spots | P2, bug | 4 | 模型在受限 shell 执行下倾向于在工作区各处生成临时编辑脚本，增加清理与提交维护成本。 | https://github.com/google-gemini/gemini-cli/issues/23571 |
| #30658 | Headless JSON output emits terminal color compatibility warning | need-triage | 1 | 无头 JSON 模式下向 stderr 写入终端渲染警告，破坏纯 JSON 输出契约，影响 CI/CD 集成。 | https://github.com/google-gemini/gemini-cli/issues/30658 |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型/规模 | 核心内容 | 链接 |
|---|------|-----------|----------|------|
| #30616 | fix(core): replace retired gemini-3-pro-preview | size/m | 将内部工具别名中的已退役模型 `gemini-3-pro-preview` 替换为 `gemini-3.1-pro-preview`，涉及循环检测、对话压缩等工具。 | https://github.com/google-gemini/gemini-cli/pull/30616 |
| #30614 | fix(core): add isGemini4Model | size/m, size/l | 新增 `isGemini4Model` 与 `isModernGeminiModel`，支持识别 Gemini 4 系列（argon/carbon/neon/hydrogen 等），完成模型能力检查的代际覆盖。 | https://github.com/google-gemini/gemini-cli/pull/30614 |
| #23446 | feat(skills): add performance & memory investigation skills | size/xl | 新增三个性能与内存调试技能（`memory-investigator` 等），实现三快照堆泄漏检测等自动化诊断能力。 | https://github.com/google-gemini/gemini-cli/pull/23446 |
| #30504 | fix(mcp): forward setProtocolVersion and sessionId | size/s | 修复 `McpComplianceTransport` 未转发 `setProtocolVersion` 与 `sessionId`，导致有状态 MCP 服务器请求缺少协议版本头。 | https://github.com/google-gemini/gemini-cli/pull/30504 |
| #30513 | fixed system settings and policy paths | size/l | 修复 A2A 服务器设置加载，使系统默认值与系统覆盖值能与用户/工作区设置一起生效，保留工具限制逻辑。 | https://github.com/google-gemini/gemini-cli/pull/30513 |
| #30512 | fix(core): correct exitCode null check | priority/p1, size/xs | 修复 shell 沙箱拒绝启发式中对 `exitCode` 的空检查逻辑，避免信号终止进程被误判为拒绝。 | https://github.com/google-gemini/gemini-cli/pull/30512 |
| #30507 | fix(core): say that a stopped tool call may have taken effect | size/m | 头部模式下，SIGINT 中断 MCP 工具调用时，记录结果应提示“可能已生效”，而非简单标记为取消，提升模型决策准确性。 | https://github.com/google-gemini/gemini-cli/pull/30507 |
| #30603 | docs(extensions): document delegating to an external CLI agent | size/m | 扩展文档补充通过 `!{...}` 委托外部 CLI 代理的说明，涵盖交互标志阻塞与 stdout 泛滥等边界情况。 | https://github.com/google-gemini/gemini-cli/pull/30603 |
| #27684 | chore(lint): eliminate no-unsafe-return suppressions | size/s | 消除代码库中三处 `@typescript-eslint/no-unsafe-return` 抑制，通过正确类型替代 `any`，提升类型安全。 | https://github.com/google-gemini/gemini-cli/pull/27684 |
| #30397 | docs(cli): remove stale references to /shells | size/s | 清理交互式 CLI 中已删除的 `/shells` 命令的过时文档引用，统一背景任务 UI 说明。 | https://github.com/google-gemini/gemini-cli/pull/30397 |

---

## 功能需求趋势

从近期 Issues 与 PR 可观察到以下社区关注方向：

1. **子代理（Subagent）可靠性与可见性**  
   多个 P1/P2 问题集中于子代理状态误报、挂起、配置不生效、轨迹不可见等，社区强烈希望子代理能更稳定、更可观测（如 `/chat share` 支持子代理轨迹）。

2. **AST 感知的代码操作**  
   围绕 AST 感知的文件读取、搜索与代码映射展开多个 Epic，期望通过精确方法边界读取减少上下文膨胀与 Token 浪费。

3. **模型原生 Shell 能力与沙箱增强**  
   提议利用模型对 Bash 的原生亲和力，结合零依赖 OS 沙箱与后执行意图路由，在安全前提下提升代码探索与编辑效率。

4. **多模型代际支持**  
   陆续适配 Gemini 3.1 与 Gemini 4 系列模型，替换已退役的预览版模型标识，体现社区对新模型能力的快速跟进。

5. **配置一致性与策略管理**  
   系统设置、工作区设置与用户设置的合并逻辑、工具限制策略的生效问题，成为配置层的高频痛点。

---

## 开发者关注点

- **稳定性优先**：P1 级别的通用代理挂起（#21409）与子代理状态误报（#22323）是当前最紧迫的修复目标，直接影响日常可用性。
- **浏览器子代理兼容性**：Wayland 环境失败（#21983）与 `settings.json` 覆盖失效（#22267）表明浏览器自动化模块仍需平台适配与配置治理。
- **工作区污染**：模型在随机位置生成临时脚本（#23571）及破坏性命令风险（#22672），开发者希望 CLI 能更好地约束模型的文件系统写入行为。
- **无头/集成场景**：无头 JSON 输出的终端警告（#30658）及工具数量超限导致 400 错误（#24246），反映 CI/CD 与头less 集成的鲁棒性仍需加强。
- **子代理发现与注册**：符号链接代理不被识别（#20079）、基于 `settings.json` 的子代理发现

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-07)

## 今日速览

OpenCode 社区今日活跃度较高，共更新 14 个 Issue 和 50 个 PR，其中多个问题集中在 v2 桌面客户端、SDK 安全及插件机制。值得关注的是，`@opencode-ai/sdk` 中 `cross-spawn` 依赖存在已知安全漏洞（严重级别），且多个桌面端交互缺陷（配对链接失效、按钮误触风险）引发社区讨论。当前暂无新版本发布。

## 版本发布

过去 24 小时内无新版本发布。

## 社区热点 Issues

以下 10 个 Issue 今日更新最为活跃或影响范围较广，建议开发者重点跟进：

| # | 标题 | 状态 | 核心内容 | 为何重要 | 链接 |
|---|------|------|----------|----------|------|
| #68513 | `@opencode-ai/sdk` pins `cross-spawn` to exactly 7.0.6，存在三个安全 advisory（已在 7.1.1 修复） | OPEN / severity:high | SDK 依赖锁定旧版 `cross-spawn`，Windows 平台存在已知安全漏洞 | 涉及供应链安全，属高严重性缺陷，建议尽快升级依赖 | [查看](https://github.com/anomalyco/opencode/issues/68513) |
| #32825 | `OPENCODE_CONFIG_DIR` 在 v2 服务中替换而非追加全局配置 | OPEN / reproduced | 旧配置加载器将其视为额外目录，v2/core 路径将其视为 XDG 全局配置替换，导致配置行为不一致 | 核心配置 Bug，已有 12 条评论，影响多环境部署一致性 | [查看](https://github.com/anomalyco/opencode/issues/32825) |
| #56862 | Subagents 在上下文压缩时反复失败 | OPEN / reproduced | 子代理读取大文件（106KB–427KB）后触发 compaction 失败，尽管未超过上下文限制 | 影响复杂任务下的多代理稳定性，社区关注度高（11 评论、4 赞） | [查看](https://github.com/anomalyco/opencode/issues/56862) |
| #64771 | 空 assistant turn 仍发送至提供商，导致 Bedrock/DeepSeek 400 错误 | CLOSED | 会话无法恢复，后续请求全部失败 | 直接导致会话中断，已有对应修复 PR（#56942） | [查看](https://github.com/anomalyco/opencode/issues/64771) |
| #68725 | Mac 原生应用无法添加 2.4+ 服务器 | CLOSED | 通过 UI 添加服务器时报连接失败，密码或配对方式均不可用 | 桌面端核心功能缺陷，影响 Mac 用户升级后的在线协作 | [查看](https://github.com/anomalyco/opencode/issues/68725) |
| #68791 | Windows 桌面端 Pairing Refresh 产生过期链接/二维码，无法连接 | OPEN | 终端命令 `opencode pair` 正常，GUI 用户无法完成配对 | 阻碍非终端用户使用桌面端，体验断层明显 | [查看](https://github.com/anomalyco/opencode/issues/68791) |
| #68788 | 权限确认按钮直接覆盖 STOP 按钮，存在误触风险 | OPEN | 双击确认可能误触停止，导致权限误批准或会话中断 | UI/UX 安全隐患，需优先修复布局 | [查看](https://github.com/anomalyco/opencode/issues/68788) |
| #68794 | 新会话应默认使用上次选定的模型，而非静默切换至最新发布 | OPEN | `Model.default` 目前会跟随最近更新的顶层会话模型 | 用户体验一致性问题，涉及模型选择逻辑 | [查看](https://github.com/anomalyco/opencode/issues/68794) |
| #68797 | 在 Composer 上方增加 GUI 插件槽位（支持文本 + Canvas） | OPEN | 插件可渲染独立内容区域，按插件状态显示/隐藏 | 插件生态扩展方向，体现社区对 GUI 可扩展性的需求 | [查看](https://github.com/anomalyco/opencode/issues/68797) |
| #68786 | 基于文件的第三方插件：setup 运行至 ready，但代理未注册（静默失败） | OPEN | Linux CI 环境下插件声明后代理不注册，无错误提示 | 插件机制可靠性问题，影响自动化部署场景 | [查看](https://github.com/anomalyco/opencode/issues/68786) |

## 重要 PR 进展

今日更新的 50 个 PR 中，以下 10 个具有较高代表性，涵盖 Bug 修复、功能增强及文档完善：

| # | 标题 | 状态 | 功能/修复内容 | 链接 |
|---|------|------|--------------|------|
| #68795 | fix(cli-rs): 等待 Windows 仍在删除的锁目录 | OPEN | 原生客户端与 TS 客户端共享锁目录，修复 Windows 上锁目录删除竞争问题 | [查看](https://github.com/anomalyco/opencode/pull/68795) |
| #68796 | feat(nix): 添加 NixOS 声明式 OpenCode 服务模块 | OPEN | 通过 `nixosModules.default` 以 systemd 服务形式运行 `opencode serve` | [查看](https://github.com/anomalyco/opencode/pull/68796) |
| #55560 | fix(ai): Anthropic Messages 中将未知 provider-executed 工具调用降级为文本 | CLOSED | 解决 `claude-code/*` 会话继续时，provider 执行的工具调用导致的兼容性问题 | [查看](https://github.com/anomalyco/opencode/pull/55560) |
| #56942 | fix(core): 在 AI SDK 线路边界丢弃无 provider 内容的 assistant turn | CLOSED | 修复 #64771，防止空内容 turn 导致 Bedrock/DeepSeek 400 错误 | [查看](https://github.com/anomalyco/opencode/pull/56942) |
| #68790 | fix(core): 重载通过符号链接目录编辑的代理和命令 | OPEN | 修复 `agents` 目录为 symlink 时，编辑后新会话仍获取旧内容的问题 | [查看](https://github.com/anomalyco/opencode/pull/68790) |
| #68738 | fix(core): 接受 PowerShell 字符串字面量中的 Unicode 破折号 | OPEN | 修复 `scanPowerShell` 对 U+2013..U+2015 的误拒，避免 `invalid-structure` 错误 | [查看](https://github.com/anomalyco/opencode/pull/68738) |
| #67973 | fix(util): `containsDirectory` 拒绝空路径 | OPEN | 修复空父路径归一化导致的路径遍历风险（如 `/etc/passwd` 误匹配） | [查看](https://github.com/anomalyco/opencode/pull/67973) |
| #68789 | docs(models): 记录本地 Git 命令预览 | OPEN | 补充 Ollama 专用 Git 命令预览的 provider 和工具策略文档 | [查看](https://github.com/anomalyco/opencode/pull/68789) |
| #68792 | docs: 在生态项目中添加 AI Meter | OPEN | 将 Windows 11 任务栏应用 AI Meter 加入生态项目列表 | [查看](https://github.com/anomalyco/opencode/pull/68792) |
| #62440 | docs: 在生态项目中添加 AI Meter | CLOSED | 同上文档贡献的合并闭环 | [查看](https://github.com/anomalyco/opencode/pull/62440) |

## 功能需求趋势

从今日 Issues 中可提炼出社区关注的四个主要功能方向：

1. **桌面端交互与可用性**：用户强烈希望改进桌面应用的模型选择器（可折叠提供商分组 #68724）、配对流程（二维码/链接失效 #68791）、权限对话布局（避免误触 STOP #68788）以及服务器添加流程（Mac 端 #68725）。桌面端已成为当前用户体验的主要瓶颈。

2. **插件生态扩展**：社区积极提出 GUI 插件槽位（#68797）、冷启动位置目录读取等待插件（#68793）等需求，并反映基于文件的第三方插件注册失败（#68786），表明插件机制的稳定性与前端扩展性是下一阶段重点。

3. **会话与模型管理体验**：新会话默认模型策略（#68794）、实验性生成 API 参数扩展（#49549）等反映用户希望获得更可预测、更灵活的会话配置与模型调用能力。

4. **跨平台与部署便捷性**：NixOS 模块（#68796）、Windows 锁目录修复（#68795）、PowerShell 兼容性（#68738）等显示社区在多平台部署和原生客户端稳定性上的投入。

## 开发者关注点

综合今日反馈，开发者最集中的痛点包括：

- **SDK 供应链安全**：`@opencode-ai/sdk` 依赖的 `cross-spawn@7.0.6` 存在已知漏洞，建议尽快升级至 7.1.1 并放宽锁版策略。
- **v2 配置加载不一致**：`OPENCODE_CONFIG_DIR` 在旧加载器与 v2/core 加载器中的语义差异，导致全局配置被意外替换，影响多环境部署。
- **子代理稳定性**：在上下文压缩场景下，子代理读取大文件后反复失败，需优化 compaction 机制。
- **空内容 Turn 导致会话中断**：向 Bedrock、DeepSeek 等严格提供商发送空 assistant turn 会引发 400 错误并使会话不可恢复，需在边界层做拦截。
- **桌面端 UI/UX 缺陷**：配对链接失效、按钮重叠误触、服务器添加失败等问题直接影响桌面用户的日常使用，建议提升优

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-07  
**仓库**: NousResearch/hermes-agent  
**数据范围**: 过去 24 小时 GitHub 活动

---

## 1. 今日速览

今日 Hermes 社区无新版本发布，但 Issue 与 PR 活跃度较高。社区核心关注点集中在 **MCP 工具链稳定性、插件目录安全治理、桌面端 UI 交互修复** 以及 **Cron/网关会话生命周期** 等领域。值得关注的是，一份关于“文档链底层网络（Doc-Chain Substrate）”的架构级 RFC 已积累 140 条讨论，成为当前社区最热的话题。

---

## 2. 版本发布

过去 24 小时内 **无新 Release 发布**，此部分省略。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态/优先级 | 核心内容 | 为何值得关注 | 链接 |
|---|------|-------------|----------|--------------|------|
| #143379 | RFC: THE DOC-CHAIN SUBSTRATE'S NETWORK | OPEN / P4 | 提出文档链底层网络，涉及读取、治理与压缩，强调会话压缩后耐久记录的来源可追溯 | 140 条评论，社区参与度最高的架构讨论，涉及安全、Agent、工具与压缩多个核心组件 | [查看](https://github.com/NousResearch/hermes-agent/issues/143379) |
| #139922 | Cron agent-based job turns fail 100% post-update | OPEN / P2 | 更新后所有基于 Agent 的 Cron 任务回合均失败，WebSocket 返回 HTTP 500，脚本任务不受影响 | P2 级严重 Bug，直接导致定时任务不可用，需优先排查网关与 Cron 组件交互 | [查看](https://github.com/NousResearch/hermes-agent/issues/139922) |
| #152175 | Multiplexed dashboard backend loses every MCP tool after loop teardown | OPEN / P2 | 多路复用仪表盘后端在 MCP 循环拆卸失败后，所有 MCP 工具消失，后台发现静默报告“零连接服务器” | 影响桌面客户端多配置文件场景，MCP 生态稳定性受挑战 | [查看](https://github.com/NousResearch/hermes-agent/issues/152175) |
| #165072 | plugin-catalog: nothing compares entry's version/capabilities to pinned tree | OPEN / P3 / security | 插件目录缺少对条目版本/能力与 pinned 代码树的比对机制，可能存在虚假版本或能力缩水 | 涉及供应链安全，社区正在审计插件目录，属于高风险领域 | [查看](https://github.com/NousResearch/hermes-agent/issues/165072) |
| #162016 | read pool of 8 exhausts under concurrent delegations + Desktop | OPEN / P2 | 并发委托下读取池耗尽，写入连接读取饿死，子任务因 pending_tool_result 死亡 | 涉及会话存储并发与桌面端集成，P2 级稳定性问题 | [查看](https://github.com/NousResearch/hermes-agent/issues/162016) |
| #150576 | Signed thinking blocks from LiteLLM proxy not persisted or replayed | OPEN / P3 | 通过 LiteLLM 代理的模型产生的签名思考块未被捕获、持久化或在恢复会话时重放 | 影响长上下文会话与推理可追溯性，社区对模型思考过程支持需求增加 | [查看](https://github.com/NousResearch/hermes-agent/issues/150576) |
| #151316 | Bot Mode: DM received during desktop turn cannot be answered | OPEN / P2 | 桌面聊天回合期间收到的 Bot 模式私信无法回复，单回复路径守卫假设仅 Bot Chat 存在 | 影响多模式会话切换体验，P2 级用户体验缺陷 | [查看](https://github.com/NousResearch/hermes-agent/issues/151316) |
| #149296 | 11 FAL endpoint ids no longer in fal's model catalog | OPEN / P3 / upstream | 11 个 FAL 端点 ID 已不在 FAL 模型目录中，部分已废弃 | 涉及图像/视频生成插件的上游依赖变更，需及时适配 | [查看](https://github.com/NousResearch/hermes-agent/issues/149296) |
| #139887 | settlement read-back raises storage_unavailable for resultless turns | OPEN / P2 | 中断/取消回合不提交结果 Blob，后续读取结算会抛出 storage_unavailable | 会话状态恢复与中断处理的边界情况，P2 级可靠性问题 | [查看](https://github.com/NousResearch/hermes-agent/issues/139887) |
| #165214 | Weixin adapter silently drops inbound messages with unrecognised item types | OPEN / P2 | 微信/iLink 适配器静默丢弃包含不可识别 item 类型的消息，无日志记录 | 即时通讯适配器可靠性问题，影响消息转发与历史合并场景 | [查看](https://github.com/NousResearch/hermes-agent/issues/165214) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #165127 | fix(gateway,cron): finalize cron and ACP session ends | OPEN / P2 | Cron 运行与 ACP 断连结束会话行但未执行 `finalize_session()`，导致 NeMo Relay 会话保持打开，插件 `on_session_finalize` 不触发 | [查看](https://github.com/NousResearch/hermes-agent/pull/165127) |
| #144701 | fix(gateway): keep bounded control reads off the serial queue | OPEN / P2 | `session.control.read` 可能因等待同 WebSocket 上的慢请求而错过 30 秒截止时间，将控制读取移出串行队列 | [查看](https://github.com/NousResearch/hermes-agent/pull/144701) |
| #165210 | fix(mcp): ignore unset SDK SEP-2549 cache defaults in `_paginate_full_list` | OPEN / P2 | 修复 MCP 列表结果未发送 SEP-2549 提示时，缓存默认值被错误记录为 `ttl_ms: 0` 的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/165210) |
| #165209 | fix(desktop): scale custom fixed portals under Webapp CSS zoom | CLOSED / P2 | 修复 Webapp CSS 缩放下固定门户缩放两次导致视口裁剪问题，涉及 6 个固定门户 | [查看](https://github.com/NousResearch/hermes-agent/pull/165209) |
| #165215 | fix(desktop): keep Portal right sidebar out of sessions and right of chat | OPEN / P2 | 修复 Portal 右侧边栏错误停靠到左侧或聊天区域，强制保持在右侧 | [查看](https://github.com/NousResearch/hermes-agent/pull/165215) |
| #165211 | fix(desktop): clear hidden-agent unread markers on Bot Chat open | OPEN / P2 | 修复隐藏代理未读标记在打开 Bot Chat 和“全部标记为已读”后未清除的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/165211) |
| #165204 | fix(desktop): Escape that cancels IME conversion keeps dialogs open | OPEN / P2 | 修复日文/中文/韩文输入法转换取消时，Esc 键误关闭整个对话框/弹出层的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/165204) |
| #165062 | fix(feishu): send inside a topic by replying, not create with thread_id | CLOSED / P2 | 修复飞书话题内消息因错误使用 `thread_id` 创建而导致发送静默失败（99992402 验证失败） | [查看](https://github.com/NousResearch/hermes-agent/pull/165062) |
| #165212 | feat(plugin-catalog): add gitbills (pre-PR guardrail and read-only PR tools) | OPEN / P3 | 新增 GitBills 插件目录条目，提供预 PR 护栏和只读拉取请求工具 | [查看](https://github.com/NousResearch/hermes-agent/pull/165212) |
| #163053 | chore(catalog): add Matrix Caller | OPEN / P3 | 新增 Matrix Caller 社区目录条目，支持从 Matrix 呼叫 Hermes | [查看](https://github.com/NousResearch/hermes-agent/pull/163053) |

---

## 5. 功能需求趋势

从本日全部 Issues 与 PR 中提炼，社区最关注的功能方向包括：

1. **插件目录安全与治理**  
   多个 Issue（如 #165072、#165213）指向插件目录缺乏版本/能力校验与名称冲突预警，社区正在推动插件供应链安全机制。

2. **MCP 工具链稳定性**  
   围绕 MCP 循环拆卸、分页缓存默认值、工具丢失等问题的讨论集中，表明 MCP 生态已成为 Hermes 扩展能力的核心，稳定性需求迫切。

3. **会话生命周期与状态恢复**  
   Cron 任务失败、中断回合结算读取、签名思考块未持久化等问题，反映社区对会话中断恢复、长上下文推理状态保留的关注度提升。

4. **桌面端与即时通讯适配器体验**  
   Webapp 缩放、Portal 边栏停靠、微信消息静默丢弃、飞书话题发送等问题，显示桌面客户端与多平台 IM 适配是当前用户体验的短板。

5. **模型代理与思考过程支持**  
   LiteLLM 代理下签名思考块不被持久化，以及 keyless Web 提供商注册机制硬编码等 Issue，体现社区对多模型代理兼容性与推理透明度的需求。

---

## 6. 开发者关注点

**高频痛点：**
- **网关与 Cron 任务集成**：更新后 Agent-based Cron 任务 100% 失败（HTTP 500），是当前最紧迫的 P2 级回归问题。
- **会话存储并发**：并发委托下读取池耗尽导致子任务死亡，需优

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-07  
**数据来源**: [github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)

---

## 1. 今日速览

OpenClaw 社区在 12 月 6 日集中爆发了大量核心缺陷反馈，其中 **P0 级 Moonshot CN 登录缺陷** 导致 Kimi 模型无法解析，属于开箱即用的致命问题；同时 **Gateway 在 npm 热替换后丢失重启状态** 等稳定性问题也引发开发者高度关注。项目发布了 `v2026.10.35` 网关专用扩展稳定版（LTS 等效），引入关键安全更新与新模型支持，社区正围绕会话状态、自动化任务和多平台客户端修复展开密集协作。

---

## 2. 版本发布

| 版本 | 类型 | 核心更新 |
|------|------|----------|
| **v2026.10.35** | `extended-stable`（网关专用，LTS 等效） | 基于 2026 年 10 月末的 OpenClaw 代码，补充关键安全更新、可靠性与性能修复，并新增模型支持。适合生产环境长期稳定运行。 |

[查看完整 Release 详情](https://github.com/openclaw/openclaw/releases/tag/v2026.10.35)

---

## 3. 社区热点 Issues（精选 10 条）

以下按严重程度与社区关注度排序，涵盖 P0/P1 级阻塞问题及高频反馈的稳定性缺陷。

| # | 标题 | 状态/优先级 | 核心问题与重要性 | 链接 |
|---|------|-------------|------------------|------|
| #214330 | Moonshot CN onboarding 写入空 `models.providers.moonshot.models[]`，导致 Kimi 无法解析 | OPEN / P0 | **开箱即用故障**。执行 `openclaw onboard --auth-choice moonshot-api-key-cn` 后，插件生成空模型列表，Kimi 模型彻底不可用，直接阻断中国区用户上手体验。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/214330) |
| #214327 | Owner 消息在子代理完成回合期间未被答复，DM 会话中消息丢失 | OPEN / P1 | **消息丢失**。Feishu 直聊中，隐藏原生子代理完成后，所有者发送的消息被系统拒绝，导致对话中断，影响多代理协作场景。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/214327) |
| #214333 | Automations 代理在 `toolsAllow` 省略后变为通配符，删除新建任务 | OPEN | **自动化任务误删**。工具权限回退为通配符后，代理会删除刚创建的任务，涉及自动化工作流的数据安全与可预期性。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/214333) |
| #214308 | Gateway 在 npm 替换其运行中包后丢失重启交接与启动结果 | OPEN / P2 | **网关稳定性**。运行中网关被 `npm install -g` 替换包目录后，关闭工作线程加载新包代码，因共享 SQLite 描述符字段未发布而无法保存重启状态，可能导致服务不可恢复。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/214308) |
| #214332 | Session Observer 在无计划运行时仍发布模型臆造的 `planProgress` | OPEN / P2 | **会话状态污染**。观察者从实用模型回复中读取 `planProgress` 并发布至摘要，导致无计划运行出现虚假进度，干扰会话可观测性。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/214332) |
| #179698 | 自 2026.10.1 起，隔离 cron 回滚被 `usageFamilySessionIds` 固定，`maxDiskBytes` 无法回收 cron 历史 | OPEN / P2 | **磁盘预算失效**。每次隔离 cron 运行都将前一会话 ID 加入基础行，磁盘预算检查将其视为活跃引用，导致 cron 历史永远无法被回收，长期运行会耗尽磁盘。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/179698) |
| #207725 | SQLite 备份因每归档自动提交嵌入而超过会话归档 180 秒截止时间 | OPEN / P2 | **备份超时**。嵌入大量文件支持的冷转录归档时，备份操作超过固定的 180 秒会话归档期限，可能导致会话数据丢失或备份失败。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/207725) |
| #214331 | 编辑运行中的间隔监视器会丢失其立即条件检查 | OPEN / P2 | **定时任务逻辑缺陷**。仅修改条件并保存后，旧的安静完成替换了新的立即检查截止时间，导致监视器触发时机异常。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/214331) |
| #214325 | 固定聊天在失败的“涉及我”查找后丢失子项与展开/折叠披露 | OPEN / P2 | **UX 回归**。固定聊天仍可见，但子项和展开/折叠控件消失，且无可见错误提示，影响聊天列表的可用性。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/214325) |
| #211452 | Skills 库静默丢弃显式空 `--skill-id/--revision`，扩展刷新/附加范围 | CLOSED / P2 | **CLI 参数处理缺陷**。显式传入空字符串被静默丢弃，网关收到的参数与用户意图不符，导致技能库刷新范围意外扩大。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/211452) |

---

## 4. 重要 PR 进展（精选 10 条）

以下 PR 多为对上述 Issues 的直接修复，或涉及核心模块（网关、客户端、自动化、安全）的重要改进。

| # | 标题 | 状态 | 功能/修复说明 | 链接 |
|---|------|------|---------------|------|
| #214334 | fix: 保存 Gateway 重启状态以跨 npm 替换 | OPEN / P2 | 修复 #214308。确保网关在 npm 替换运行中包后，重启交接与启动结果能被正确保存，避免服务无法恢复。 | [查看 PR](https://github.com/openclaw/openclaw/pull/214334) |
| #213180 | fix(agents): 保持后台运行通知中的 Emoji 完整 | CLOSED / P2 | 修复 #213178。后台运行通知不再在 140 字符截断处切断 Emoji，避免存储半个字符导致的乱码。 | [查看 PR](https://github.com/openclaw/openclaw/pull/213180) |
| #212160 | fix: 停止在存在第二个 OpenClaw 安装的主机上错误拒绝更新 | CLOSED / P2 | 修复 #212158。状态目录所有权不再由无关的默认配置 systemd 单元派生，支持并行安装场景下的更新。 | [查看 PR](https://github.com/openclaw/openclaw/pull/212160) |
| #214326 | fix: 在目录刷新期间保持归档历史可读 | OPEN / P2 | 修复 #214309。目录刷新不再清除归档会话的预准备行，确保原始历史请求能返回预期消息。 | [查看 PR](https://github.com/openclaw/openclaw/pull/214326) |
| #214328 | fix(android): 拒绝 `sms.send` 中 JSON null 收件人或文本 | OPEN / P2 | Android 第三方构建中，`sms.send` 不再将 `null` 读取为字符串 `"null"`，防止发送错误短信。 | [查看 PR](https://github.com/openclaw/openclaw/pull/214328) |
| #213807 | fix(agents): 在首次调用前显示延迟工具的硬输入限制 | OPEN / P2 | 修复 #213784。延迟 MCP 工具的输入签名现在包含 `minLength` 等硬约束，避免代理调用时参数校验缺失。 | [查看 PR](https://github.com/openclaw/openclaw/pull/213807) |
| #214273 | fix(ui): 关闭移动端模型选择器后保持输入焦点 | CLOSED / P2 | 修复 iPhone 上点击模型选择器上方聊天区域导致焦点丢失、键盘弹起/收起的问题，改善移动端输入体验。 | [查看 PR](https://github.com/openclaw/openclaw/pull/214273) |
| #213959 | fix(android): 保存的网关丢失证书信任时发出警告 | CLOSED / P2 | Android 重新连接已保存网关时，若证书信任已失效，提示将区别于首次连接，明确告知信任状态变更。 | [查看 PR](https://github.com/openclaw/openclaw/pull/213959) |
| #213896 | fix(x): 将受保护帖子排除在访客线程上下文之外 | OPEN / P2 | X 平台访客模式下，线程上下文不再包含受保护帖子，防止其影响公开访客回复，提升安全边界。 | [查看 PR](https://github.com/openclaw/openclaw/pull/213896) |
| #213579 | refactor: 退役捆绑的 Dreaming 并保留现有内存 | OPEN / P2 | Dreaming 作为捆绑功能退役，升级后不再启动其计划任务，但保留用户已有的内存与自动化配置。 | [查看 PR](https://github.com/openclaw/openclaw/pull/213579) |

---

## 5. 功能需求趋势

从近 24 小时 Issues 与 PR 中提炼，社区

:::
