---
title: "AI CLI 工具社区动态日报"
published: 2026-12-15
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-15

> 生成时间: 2026-12-15 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-15）

## 1. 生态全景

当前 AI CLI 工具已进入“稳定性与生态深化”阶段，各主流产品从单一对话能力向多代理编排、MCP 插件集成及跨平台桌面端体验延伸。社区共性痛点高度集中在配额计量透明度、子代理状态可靠性、跨平台终端兼容性（尤其是 Windows 与 Linux）以及本地记忆/上下文管理上。整体呈现“高频小版本迭代、重大功能 Alpha/Canary 分道扬镳”的特征，企业级安全合规与可观测性需求正成为产品差异化的核心竞争点。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 更新 | 今日 PR 更新 | 今日 Release | 主要版本 | 社区活跃度评价 |
|------|------|-----------------|-------------|-------------|---------|--------------|
| **Claude Code** | anthropics/claude-code | 高（热点 Issues 评论数破百，如 #34229 有 757 条评论） | 0（无新合并） | v2.1.347（小版本） | 稳定版 | 问题积累深，长线 Issue 未解决，发布偏保守 |
| **OpenAI Codex** | openai/codex | 中高（10 条精选 Issue，多条评论数 18-78） | 10 条精选 PR（机器人自动化优化为主） | 4 个 Rust Alpha 预发布（0.178.x / 0.179.0） | Alpha/Canary | 迭代频繁，但多为底层库与发布流程优化，用户可见功能更新有限 |
| **Gemini CLI** | google-gemini/gemini-cli | 47 条 | 41 条 | v0.75.0-nightly（Nightly） | Nightly | 最活跃，Issue 与 PR 双高，处于快速实验与修复循环 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | — | 无活动，处于停滞或档案状态 |
| **OpenCode** | anomalyco/opencode | 中高（10 条精选 Issue，#59387 有 466 条评论） | 50 条待合并 PR | 无新版本 | v2.5.1（稳定版） | 社区讨论浓厚，免费层配额与 TUI 稳定性为核心矛盾 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | v0.3.0-rc.2 | RC 候选版 | 低活跃，围绕单一版本发布与修复 |
| **Hermes** | NousResearch/hermes-agent | 7 条 | 50 条 | v1.0.4（稳定版）+ 2 个 Canary | 稳定版/Canary | 中等活跃，桌面端与多平台适配为重点 |
| **OpenClaw** | openclaw/openclaw | 2 条 | 50 条待合并 | v2026.12.12-beta.3 / v2026.12.11 / v2026.11.33 | Beta/LTS | PR 积压明显，Issue 更新偏少，审查流程成瓶颈 |

> 注：Issues/PR 数量为日报中精选或明确统计的条目，非全量仓库数据。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **配额透明度与计费可观测性** | OpenAI Codex、OpenCode、Claude Code | Codex 用户反馈 GPT-6.3 Astra 配额异常快速耗尽（#67784、#67899）；OpenCode 免费层配额重置失效（#59387，466 条评论）；Claude Code 企业用户关注组织策略与 CLI 反馈入口不一致（#111693） |
| **子代理 / 多代理编排与可观测性** | Gemini CLI、OpenCode、Claude Code | Gemini CLI 子代理状态误报、挂起（#22323、#21409）；OpenCode 缺乏子会话状态查看、分叉与取消工具（#59566）；Claude Code 关注 `/code-review` 对历史 PR 的回归评估（`/eval-builder`） |
| **跨平台终端与桌面端体验一致性** | Claude Code、OpenAI Codex、Gemini CLI、Hermes | Claude Code：macOS TCC 沙盒、Windows 使用量环消失、Linux Ctrl+Z 退出；Codex：Windows Schannel TLS 失败、TUI 调色板缓存；Gemini CLI：Wayland 浏览器失败、WSL2 剪贴板、Windows 路径大小写；Hermes：TUI/CLI 请求远程网关连接（#114691） |
| **MCP / 插件生态稳定性与权限模型** | Claude Code、Gemini CLI、OpenCode、OpenClaw | Claude Code：Meetings 连接器权限缺失（#110197）；Gemini CLI：MCP 发现超时导致静默挂起（#30835）；OpenCode：远程 MCP 服务器 401 重新认证失败（#56195）；OpenClaw：ClawHub 插件包更新与版本一致性（#222748） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 代码审查回归评估（`/eval-builder`）、Auto Mode、桌面端集成 | 企业级开发团队、付费 Claude 用户 | Electron/桌面端 + CLI 混合，强调组织策略与合规（电话验证、反馈入口策略控制） |
| **OpenAI Codex** | Rust 核心库重构、Responses API 元数据、Plan Mode、子代理家族 | AI 原生开发者、多代理编排探索者 | Rust 驱动 CLI 核心，Alpha 预发布频繁，底层网络与沙箱（Schannel、WSL2）兼容性为短板 |
| **Gemini CLI** | Subagent 稳定性、AST 感知代码理解、MCP 发现超时修复 | Google 生态开发者、复杂代码库导航用户 | Nightly 快速迭代，侧重 Shell 解析对齐、登录 shell 环境保留、跨平台（Wayland/WSL2）适配 |
| **OpenCode** | 多代理编排、上下文压缩确定性保留、Android/iOS 移动端体验 | 全栈开发者、移动端优先团队 | Bun 运行时，桌面端 TUI 为主，正向移动端与浏览器标签页撕离等原生体验延伸 |
| **Deepseek Harness** | 自动电脑操作（Computer Use）内置插件配置、版本兼容性 | DeepSeek 模型生态用户、Agent 自动化场景 | 插件页开关控制功能，侧重 NPM 辅助程序签名与旧版配置迁移 |
| **Hermes** | 跨端网关连接（Slack/Docker/Vertex）、会话导出与项目源复用 | 多账户/多计划用户、Slack 企业团队 | 桌面端/CLI/Webapp 三端统一，强调计费透明度（哪个账户为哪条路由付费）与媒体处理 |
| **OpenClaw** | 持续推理（Persistent Reasoning）、Gateway 会话状态一致性、ClawHub 插件生态 | 知识库与记忆导入用户、Obsidian/ClawHub 插件用户 | Beta/LTS 双通道，Gateway 状态机复杂，PR 审查积压明显 |

## 5. 社区热度与成熟度

- **最高活跃度**：Gemini CLI（47 Issues + 41 PR，Nightly 快速迭代）、OpenCode（50 待合并 PR + #59387 超长线 Issue）、Claude Code（单 Issue 评论数破百，社区情绪强烈）。
- **快速迭代阶段**：OpenAI Codex（4 个 Rust Alpha 预发布，底层库持续演进）、Hermes（v1.0.4 稳定版 + Canary 双轨并行）。
- **成熟但积压明显**：OpenClaw（50 待合并 PR，审查流程瓶颈）、Claude Code（无新 PR 合并，长线 Issue 未解决）。
- **低活跃/停滞**：DeepSeek Reasonix（24 小时无活动）、Deepseek Harness（仅围绕 RC 版本发布，无 Issue/PR 更新）。

## 6. 值得关注的趋势信号

1. **配额与计费透明度成为用户留存关键**  
   Codex、OpenCode、Claude Code 均出现配额异常或计费策略不透明引发的社区强烈反馈。建议开发者在选型时优先评估工具的使用量可视化、重置策略及多模型成本归属能力，避免“黑盒消耗”导致的信任危机。

2. **子代理编排从“锦上添花”变为“刚需”**  
   Gemini CLI、OpenCode、Claude Code 社区均在追问子会话状态可见性、分叉恢复与配置一致性。未来 AI CLI 的竞争将不再是单轮对话能力，而是多代理协作的可观测性与容错恢复能力。

3. **跨平台终端兼容性是桌面端 AI 工具的“最后一公里”**  
   Windows（Schannel、TUI 字符宽度）、Linux（Ctrl+Z、WSL2 剪贴板）、macOS（TCC 沙盒）问题频发，说明 Electron/原生终端封装尚未完全抹平操作系统差异。跨平台团队应将终端适配测试纳入 CI 必选项。

4. **MCP/插件生态正从“功能演示”转向“生产级稳定性”**  
   多个工具出现 MCP 发现超时、认证 401、插件目录阻塞等问题，插件可发现性、版本一致性与权限隔离成为企业采用的门槛。

5. **发布策略分化：稳定版 vs. Canary/Nightly 双轨制**  
   Hermes、OpenAI Codex、Gemini CLI 均采用稳定版与 Canary/Nightly 并行发布，适合不同风险偏好的用户。企业团队建议锁定稳定版通道，个人开发者可通过 Canary 尽早验证新功能

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-15）

## 1. 热门 Skills 排行

以下按社区活跃度与更新频率筛选的 8 个代表性 PR，均处于 **OPEN** 状态，尚未合并入主分支。

| 排名 | Skill / PR | 功能简介 | 社区讨论热点 | 链接 |
|------|-----------|---------|------------|------|
| 1 | **pyxel** (#525) | 复古游戏开发技能，支持 Python 2D 游戏、Pyxel Cube、像素画、动画精灵、Tilemap、声音与输入时序 | 持续半年以上更新（最后活跃于 12-13），是社区关注度最长的娱乐/游戏类 Skill 提案 | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 2 | **mcp-builder** (#1742) | 修复 `mcp>=2.0.0` 中 `streamable_http_client` 导入变更及自定义 HTTP 头配置问题 | 涉及 MCP 协议版本迁移，影响所有基于 MCP 的技能连接稳定性 | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 3 | **skill-creator** (#1298) | 隔离触发评估（trigger evals），修复 Windows 子进程管道兼容性及运行时失败误报 | 直接影响技能创建与质量评估工具链的可靠性，跨平台支持是社区痛点 | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 4 | **notion-spec-to-implementation / quantitative-resume-auditor** (#1245) | 前者将 Notion 产品/技术规格拆解为可执行任务与验收标准；后者进行定量简历审计 | 企业文档自动化与人力资源类技能需求代表，更新持续至 10 月 | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 5 | **webapp-testing** (#1980) | 移除 `with_server.py` 中 `shell=True`，消除命令注入风险（CWE-78） | Web 应用测试技能的安全加固，社区对供应链与代码注入问题高度敏感 | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 6 | **proofcore-contract-auditor** (#1771) | Web3 智能合约（Solidity/Rust）静态分析，并将审计证明锚定至 TON 区块链 | 区块链/智能合约审计是新兴垂直领域，代表社区对去中心化安全技能的探索 | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 7 | **docx** (#1792) | LibreOffice 超时改为报错，并验证输出 DOCX 无修订痕迹（`w:ins`/`w:del` 等） | 文档自动化流程的鲁棒性修复，影响企业级文档处理工作流 | [查看 PR](https://github.com/anthropics/skills/pull/1792) |
| 8 | **md2video-audio** (#1703) | 基于 Marp 将 Markdown 转为带真人感 AI 语音的 MP4 视频，零成本 | 内容创作与多媒体自动化方向，体现社区对文档转视频场景的需求 | [查看 PR](https://github.com/anthropics/skills/pull/1703) |

> 注：上述 PR 均显示为 `OPEN`，未见合并（merged）或草稿（draft）标记。

---

## 2. 社区需求趋势

从 Issues 中提炼出四个最明显的新 Skill 方向：

1. **工作流自动化与企业协作**
   - 组织内技能共享（#228）：期待 Claude.ai 原生支持 org-wide 技能库，避免手动通过 Slack/Teams 传递 `.skill` 文件。
   - Notion 规格转实现（#1245）：产品规格到工单的自动拆解，体现企业研发流程自动化需求。

2. **代码审查与安全审计**
   - 智能合约审计（#1771）：Solidity/Rust 静态分析 + 区块链存证。
   - Agent 治理（#412）：AI 代理系统的策略执行、威胁检测、审计追踪。
   - 文档技能质量门户（#1385）：预任务校准 → 对抗性审查 → 交付验证的三级质量管道。

3. **测试生成与质量评估**
   - `skill-creator` 触发评估修复（#1298、#1352、#556）：社区高度关注技能触发率（trigger rate）的准确测试，尤其是多 worker 并行与跨平台兼容性。
   - Web 应用测试安全加固（#1980）：避免 `shell=True` 引入的命令注入风险。

4. **文档处理与多媒体转换**
   - DOCX/PPTX/XLSX 系列修复（#1792、#1975、#2019、#1734）：办公文档自动化是社区使用频率最高的领域。
   - Markdown 转视频（#1703）、文档排版质量控制（#514）：内容生产链条的自动化扩展。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且修复了明确的功能缺陷或安全问题，大概率在近期落地：

- **#1742 mcp-builder**：MCP 2.0 协议适配是技能连接层的基础修复，阻塞其他依赖 MCP 的技能，合并优先级高。
- **#1298 skill-creator**：触发评估是技能质量把关的核心环节，Windows 兼容性修复将扩大技能创建工具的可用范围。
- **#1980 webapp-testing**：消除命令注入漏洞（CWE-78），属于安全合规类强制修复。
- **#1792 docx**：LibreOffice 超时错误处理与输出验证，直接提升企业文档自动化的可靠性。
- **#525 pyxel**：虽为娱乐类，但持续半年以上更新，社区关注度稳定，具备合并条件。

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可跨平台运行的企业级自动化技能，并通过更严格的触发评估与安全加固，确保技能在生产环境中的可靠性与可审计性。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-15  
**数据来源**: github.com/anthropics/claude-code

---

## 1. 今日速览

Claude Code 发布 v2.1.347 小版本更新，引入 `/eval-builder`（付费计划 Beta）用于评估 `/code-review` 对历史 PR 的效果，并补充 auto mode 被阻断时的操作提示。社区方面，过去24小时无新 PR 合并，但 Issues 保持高度活跃，macOS 与 Windows 桌面端的权限、认证及 TUI 行为问题成为讨论焦点；长期未解决的电话验证问题（#34229）继续牵动社区关注。

---

## 2. 版本发布

### v2.1.347
- **`/eval-builder`（Beta，付费 Claude 计划）**：可在历史拉取请求上测试 `/code-review`，并查看 `REVIEW.md` 变更是否带来改进，用于评审流程的回归评估。
- **Auto Mode 阻断提示**：当 Claude 在 auto mode 下因缺少必要操作而停止时，现在会显示允许该操作的提示。终端命令可通过 `ctrl+x` 触发相关交互。

[查看完整 Release 详情](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)

---

## 3. 社区热点 Issues

以下选取过去24小时内更新、评论量或社区影响力较大的 10 个 Issue：

| # | 标题 | 状态 | 评论/👍 | 关注理由 | 链接 |
|---|------|------|---------|----------|------|
| #34229 | [BUG] Phone verification | OPEN | 757 / 818 | 社区评论与点赞数遥遥领先，问题跨度近一年，持续未解决，是当前社区最具争议的账号/验证类痛点。 | [链接](https://github.com/anthropics/claude-code/issues/34229) |
| #60705 | [bug] Model behavior: /goal Stop-hook directive... | CLOSED | 358 / 0 | 涉及模型行为偏差、Stop-hook 授权误读及结构化推断问题，已关闭但讨论深入，对规则配置用户有参考价值。 | [链接](https://github.com/anthropics/claude-code/issues/60705) |
| #110197 | [BUG] claude.ai Meetings connector tools always fail | OPEN | 9 / 30 | MCP 连接器权限缺失（`user:projects:read`），`/login` 无法补齐，影响 claude.ai Meetings 工具链可用性。 | [链接](https://github.com/anthropics/claude-code/issues/110197) |
| #90227 | [BUG] Bash sandbox: TCC attribution fails... | OPEN | 7 / 1 | macOS 沙盒 TCC 审计令牌失效导致 Documents 访问丢失，需手动切换 TCC 开关恢复，属于系统级集成缺陷。 | [链接](https://github.com/anthropics/claude-code/issues/90227) |
| #108098 | [Bug] AskUserQuestion hides assistant text... | OPEN | 6 / 3 | TUI 交互缺陷：同一轮中助手文本被用户确认对话框遮盖，导致信息丢失，影响多模态/多步任务体验。 | [链接](https://github.com/claude-code/issues/108098) |
| #112651 | [Bug] Ctrl+Z suspends/exits the app... | OPEN | 6 / 1 | Linux 终端下 Ctrl+Z 导致应用退出而非被忽略或重映射，违背终端操作惯例，属于回归性体验问题。 | [链接](https://github.com/claude-code/issues/112651) |
| #106016 | [FEATURE] MEMORY.md load cap (25 KB / 200 lines)... | OPEN | 5 / 0 | 社区持续请求提升记忆文件上限（建议 60 KB / 500 lines），反映长上下文工作流对本地记忆容量的刚性需求。 | [链接](https://github.com/claude-code/issues/106016) |
| #111693 | [BUG] /feedback refuses... on 2.1.330 CLI | OPEN | 5 / 0 | CLI 反馈入口被组织策略误判为禁用，尽管组织后台已开启，影响企业用户的问题上报路径。 | [链接](https://github.com/claude-code/issues/111693) |
| #116860 | [BUG] Desktop (Windows): usage ring gone... | OPEN | 4 / 2 | Windows 桌面端 12 月 13 日网页更新后，模型选择器旁的使用量环（5 小时/周限额）消失，属于 UI 回归。 | [链接](https://github.com/claude-code/issues/116860) |
| #117297 | [BUG] SSE parser overwrites signature_delta chunks... | OPEN | 0 / 0 | 新近报告的 API 层缺陷：SSE 解析器会覆盖而非拼接 `signature_delta` 分块，导致思考签名损坏，对流式推理可靠性有潜在影响。 | [链接](https://github.com/claude-code/issues/117297) |

---

## 4. 重要 PR 进展

过去24小时内 **Claude Code 仓库无新 Pull Request 更新或合并**（共 0 条）。  
建议开发者关注已合并但未在本日数据中体现的修复，或通过 Issues 中的 CLOSED 标签追踪相关修复进度（如 #60705、#109811、#117210 等已关闭问题）。

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出以下社区功能关注方向：

1. **MCP 与连接器生态**  
   claude.ai Meetings 连接器权限缺失（#110197）、MCP 工具参数校验与 `null` 传输问题（#95239）表明社区对第三方工具接入的稳定性与权限模型要求更高。

2. **本地记忆与上下文管理**  
   `MEMORY.md` 容量上限扩容请求（#106016）、`/rewind` 撤销 compact 需求（#112303）反映用户在长会话、大代码库场景下对记忆与上下文回溯能力的依赖加深。

3. **跨平台桌面端体验一致性**  
   Windows 使用量环消失（#116860）、macOS TCC 沙盒失效（#90227）、Linux Ctrl+Z 退出（#112651）等问题集中在桌面客户端，提示跨平台 UI/权限适配仍是短板。

4. **安全与敏感信息处理**  
   请求在文本到达模型前用可逆占位符掩码秘密（#115220），体现企业用户对数据泄露与合规的敏感度提升。

5. **IDE 与终端集成细节**  
   VS Code 扩展提示词幽灵文本失效（#111668）、TUI 面板座位选择（#111071）、全局搜索覆盖 Cowork 会话（#117295）等，显示开发者希望 Claude Code 更深度融入现有开发工作流。

---

## 6. 开发者关注点

**高频痛点与反馈总结：**

- **认证与账号问题**：电话验证长期未解（#34229）；Windows 新 Ultra 账号 `setup-token` 授权按钮空转并提示签名尝试过多（#117210）；组织策略与 CLI 反馈入口不一致（#111693）。
- **模型指令遵循**：多个 Issue 报告 Claude 忽略 `CLAUDE.md` 技能指令或 Hook 注入的规则，回退到通用模式（#114914、#117292），属于模型行为与用户配置冲突的核心痛点。
- **桌面端权限与 UI 回归**：macOS TCC 审计令牌失效导致文件夹访问中断（#90227）；Windows 使用量环意外消失（#116860）；“Bypass permissions”芯片设计被误读为警告而非模式开关（#116615）。
- **API/流式解析稳定性**：SSE 分块处理缺陷导致思考签名损坏（#117297），可能影响依赖流式思考输出的下游工具。
- **移动端与远程会话**：Claude 移动端 Remote Control 会话缺少语音双向模式（#115580），仅支持单向听写，体验不完整。

---

**数据截止**: 2026-12-14 24 小时内 GitHub 活动  
**下一份日报预计**: 2026-12-16

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-15  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

过去24小时，OpenAI Codex 仓库发布了 4 个 Rust 相关的 Alpha 预发布版本（0.178.x 与 0.179.0-alpha.2），社区活跃度集中在 **配额计量异常**、**Windows 平台兼容性** 以及 **Plan Mode 交互回归** 三个方向。近期新上线的 GPT-6.3 Astra 系列模型引发大量用户反馈配额快速耗尽的问题，而多个长期悬而未决的 Windows TUI/CLI 与沙箱网络问题仍未得到根本解决。

---

## 2. 版本发布

过去24小时内发布了以下 Rust 预发布版本，均为代码仓库的持续集成产出，暂无详细变更日志：

| 版本 | 标签 | 类型 |
|------|------|------|
| rust-v0.179.0-alpha.2 | `0.179.0-alpha.2` | Alpha 预发布 |
| rust-v0.178.0-alpha.7 | `0.178.0-alpha.7` | Alpha 预发布 |
| rust-v0.178.0-alpha.6 | `0.178.0-alpha.6` | Alpha 预发布 |
| rust-v0.178.0-alpha.5.1 | `0.178.0-alpha.5.1` | Alpha 预发布（补丁） |

> 建议关注 Rust 工具链团队的后续 Release Notes，以了解具体的 CLI 核心库变更与破坏性更新。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数、点赞数、紧迫性）筛选，涵盖配额、平台兼容、核心交互与安全误报等维度：

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #57641 | Terminal CLI @Browser 失败："The browser access host is unavailable" | Windows 11 + Brave 浏览器，桌面应用更新至 26.1023.6123.0 后，Terminal CLI 的浏览器访问不可用 | 78 条评论 / 56 👍，社区高度关注，影响跨平台浏览器集成场景 | [查看](https://github.com/openai/codex/issues/57641) |
| #45163 | TUI 启动时仅缓存一次调色板，系统明暗模式切换后输入不可读 | Codex CLI 0.154.0，主题切换后 TUI 输入区域对比度异常 | 54 条评论 / 53 👍，长期未修复的 UI/UX 痛点 | [查看](https://github.com/openai/codex/issues/45163) |
| #67784 | 每周 Codex 配额在数小时内耗尽，而非常规 5–6 天 | 2026年12月付费用户反馈配额异常下降，疑似计量或策略变更 | 新出高优先级问题，10 条评论，涉及付费用户核心权益 | [查看](https://github.com/openai/codex/issues/67784) |
| #67899 | GPT-6.3 Astra High 上线后配额严重回退，5 小时额度 1 分钟消耗 20% | 新模型发布后出现配额消耗异常 | 4 条评论，与新模型发布窗口期高度相关 | [查看](https://github.com/openai/codex/issues/67899) |
| #67644 | GPT-6.3 Astra Medium：会话重连后 5 分钟内丢失 100% 5 小时额度和 19% 每周额度 | Windows + Plus 订阅，会话重连触发配额重置异常 | 3 条评论，集中反映会话状态与配额同步问题 | [查看](https://github.com/openai/codex/issues/67644) |
| #36596 | Codex 反复终止主动自主工作，尽管用户明确指示继续直到需要输入 | 自主代理模式下任务被意外中断 | 20 条评论 / 7 👍，影响自动化工作流可靠性 | [查看](https://github.com/openai/codex/issues/36596) |
| #17459 | Windows 沙箱 HTTPS 通过 Schannel 失败，报 `SEC_E_NO_CREDENTIALS` | PowerShell/.NET/curl 在沙箱内无法建立 TLS 连接 | 18 条评论 / 17 👍，底层网络安全组件兼容性问题 | [查看](https://github.com/openai/codex/issues/17459) |
| #48563 | Windows 桌面应用：未回答的问题卡片在助手发送后续文本后消失 | 交互式问题选择项不可访问，反复打断工作流 | 18 条评论 / 6 👍，TUI/桌面交互体验缺陷 | [查看](https://github.com/openai/codex/issues/48563) |
| #67402 | Astra 6.3 persistent 因 "security" 立即终止，导致无法复现并修复问题 | Linux 环境下安全检查误杀正常开发行为 | 6 条评论，涉及安全策略与开发体验的平衡 | [查看](https://github.com/openai/codex/issues/67402) |
| #68008 | 误报网络安全警告，中断 Mesa D3D12 视频驱动开发（Windows/WSL2/Docker） | 代码安全扫描对合法底层图形开发产生误报 | 4 条评论，开发者工具链安全误报典型案例 | [查看](https://github.com/openai/codex/issues/68008) |

---

## 4. 重要 PR 进展（精选 10 条）

过去24小时合并的 PR 多为自动化机器人（copyberry[bot]）提交的代码质量与性能优化，以下选取对用户体验和系统稳定性影响较大的 10 条：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #68053 | 在 Responses API 客户端元数据中包含 `originator` | HTTP 和 WebSocket 请求均统一设置 `client_metadata.originator`，便于请求来源追踪与审计 | [查看](https://github.com/openai/codex/pull/68053) |
| #68050 | 向 TUI 添加动画化 2026 Codex 年度回顾 | 12 月–1 月空闲会话展示年度回顾，支持 `/usage` 再次查看或跳过 | [查看](https://github.com/openai/codex/pull/68050) |
| #68048 | 按模型控制环境上下文延迟 | 替代单一全局 Feature Flag，使用模型目录字段 `defer_environment_context` 分模型控制提示内容与工具行为 | [查看](https://github.com/openai/codex/pull/68048) |
| #68044 | 使用当前线程 Daybreak 设置进行自动目标回合 | 修复目标回合在更改 Daybreak 设置或重启服务器后仍沿用旧策略的问题 | [查看](https://github.com/openai/codex/pull/68044) |
| #68043 | 独立网络代理通过 Unix 策略套接字咨询策略 | 允许独立代理对允许列表未命中的目标咨询外部策略进程，而非直接拒绝 | [查看](https://github.com/openai/codex/pull/68043) |
| #68036 | 在符号链接别名中保留沙箱限制 | 修复 macOS 上通过别名访问时，只读子路径可能被错误标记为可写的沙箱绕过问题 | [查看](https://github.com/openai/codex/pull/68036) |
| #68032 | 按模型配置技能工具延迟与描述长度 | 新增 `defer_skill_tools` 与短描述选项，支持代码模式或工具搜索模式下延迟原生技能工具 | [查看](https://github.com/openai/codex/pull/68032) |
| #68027 | 完成后排空分块 SSE 响应体以允许连接复用 | 修复 HTTP/1.1 分块传输未结束即丢弃体导致连接无法返回连接池的问题 | [查看](https://github.com/openai/codex/pull/68027) |
| #68026 | 在单个回合内复用 Responses HTTP 连接池 | 缓存每回合的 HTTP 客户端，避免同一回合内后续请求重新建立连接 | [查看](https://github.com/openai/codex/pull/68026) |
| #68020 | Windows TUI 尊重模糊字符宽度 | 修复 Windows 终端中 `·` 等字符被错误按单列宽度计算，导致光标定位与历史行预留错误 | [查看](https://github.com/openai/codex/pull/68020) |

---

## 5. 功能需求趋势

从近期 Issues 中可提炼出社区最关注的四个功能方向：

1. **配额透明度与计费可观测性**  
   大量用户反馈 GPT-6.3 Astra 系列及每周配额出现异常快速耗尽，社区强烈要求发布“模型感知的 Plus vs Pro 使用与性能对比”（#61783），并提供更细粒度的配额消耗明细与重置策略说明。

2. **子代理与多线程管理增强**  
   #26112 要求允许调用者为生成的子代理设置稳定的可见显示名称；#28550 希望将分叉线程按“线程家族”折叠分组；#45390 期望侧边对话可向父线程发送显式交接。说明社区正在向更复杂的多代理协作场景迈进。

3. **跨平台 TUI/CLI 稳定性（尤其是 Windows）**  
   从浏览器主机不可用（#57641）、Schannel 证书失败（#17459）、阿拉伯文 RTL 渲染（#34871）、WSL 退出后终端输入损坏（#67801）等问题可见，Windows 平台的终端兼容性与沙箱网络是当前最大的平台级短板。

4. **Plan Mode 与自主工作流可控性**  
   #67354、#67670 反映 Plan Mode 不再等待用户回答、忽略用户响应；

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2026-12-15)

## 今日速览

Gemini CLI 今日发布 nightly 版本 v0.75.0-nightly，修复了 shell 注释与行续解析以对齐 Bash 词边界。社区活跃度持续高位，47 个 Issue 与 41 个 PR 在过去 24 小时内更新，核心关注点集中在 **Subagent 稳定性（挂起、状态误报、配置覆盖失效）**、**MCP 发现超时导致的静默挂起** 以及 **跨平台兼容性（Wayland、WSL2、Windows 路径大小写）** 上。

## 版本发布

**v0.75.0-nightly.20261214.g1ae374fd5**

- **修复 (core)**: 对齐 shell 注释与行续解析至 Bash 词边界，避免命令解析歧义。
- 完整变更对比：https://github.com/google-gemini/gemini-cli/compare/v0.75.0-nightly.20261213.g2ecf9dce4...v0.75.0-nightly.20261214.g1ae374fd5

## 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/标签 | 评论/👍 | 关注理由 | 链接 |
|---|------|-------------|---------|----------|------|
| #22323 | Subagent recovery after MAX_TURNS 报告为 GOAL 成功，掩盖中断 | P1, bug, need-retesting | 14 / 2 | 子代理在达到最大轮次后仍返回 `status: "success"`，导致中断被掩盖，影响任务可靠性。 | https://github.com/google-gemini/gemini-cli/issues/22323 |
| #21409 | Generalist agent 挂起 | P1, bug, need-retesting | 8 / 8 | 代理在委派给通用代理后无限期挂起，甚至简单操作（如创建文件夹）也会卡住一小时以上。 | https://github.com/google-gemini/gemini-cli/issues/21409 |
| #19873 | 通过零依赖 OS 沙箱与后执行意图路由利用模型 Bash 亲和力 | P2, enhancement, large | 9 / 1 | 探索让模型以原生 Bash 用户方式操作，同时保持安全与 UX，属于重大架构增强方向。 | https://github.com/google-gemini/gemini-cli/issues/19873 |
| #22745 | 评估 AST 感知文件读取、搜索与映射的影响 | P2, feature | 7 / 1 | 追踪 AST 感知工具是否能减少读取轮次、降低 Token 噪声并改进代码库导航。 | https://github.com/google-gemini/gemini-cli/issues/22745 |
| #22232 | 增强 browser_agent 弹性：自动会话接管与锁恢复 | P3, feature | 7 / 0 | 浏览器代理在遇到锁定配置文件时采用“快速失败”策略，缺乏会话接管与孤立进程恢复机制。 | https://github.com/google-gemini/gemini-cli/issues/22232 |
| #21968 | Gemini 不足够使用技能与子代理 | P2, bug, need-retesting | 7 / 0 | 模型不会主动调用自定义技能和子代理，仅在显式指令下才使用，影响自动化体验。 | https://github.com/google-gemini/gemini-cli/issues/21968 |
| #22267 | Browser Agent 忽略 settings.json 覆盖（如 maxTurns） | P2, bug, need-retesting | 5 / 0 | 全局/项目级 settings.json 的配置被 Browser Agent 完全忽略，配置一致性受损。 | https://github.com/google-gemini/gemini-cli/issues/22267 |
| #23571 | 模型频繁在随机位置创建 tmp 脚本 | P2, bug | 4 / 0 | 限制模型仅使用 shell 执行后，其在不同目录生成多个编辑脚本，增加工作区清理负担。 | https://github.com/google-gemini/gemini-cli/issues/23571 |
| #22672 | 代理应阻止/劝阻破坏性行为 | P2, customer-issue | 4 / 1 | 涉及 `git reset --force` 等危险操作时，缺乏足够的安全提示与替代方案引导。 | https://github.com/google-gemini/gemini-cli/issues/22672 |
| #21983 | browser subagent 在 Wayland 下失败 | P1, bug, agent/browser | 4 / 1 | 浏览器子代理在 Wayland 环境下异常终止，影响 Linux 桌面用户的可用性。 | https://github.com/google-gemini/gemini-cli/issues/21983 |

## 重要 PR 进展（精选 10 条）

| # | 标题 | 状态/优先级 | 核心内容 | 链接 |
|---|------|-------------|----------|------|
| #30835 | fix(core): MCP 发现错误时快速失败，并分离发现超时 | OPEN, P1 | 修复 MCP 服务器返回不匹配 JSON-RPC 响应 ID 或工具发现挂起时，CLI 静默等待 10 分钟的问题；引入独立的发现/连接超时。 | https://github.com/google-gemini/gemini-cli/pull/30835 |
| #30833 | fix(core): 执行 shell 工具命令时保留登录 shell 包装器 | OPEN | 修复 `bash -lc` 等命令不再以登录 shell 执行，确保 `~/.bash_profile`、nvm/rbenv/pyenv/Homebrew `shellenv` 等环境可用。 | https://github.com/google-gemini/gemini-cli/pull/30833 |
| #30736 | fix(core,cli): 在 /bug 报告中包含受限的净化子代理上下文 | CLOSED, P1 | `/bug` 命令现包含有界、脱敏的子代理诊断上下文，帮助维护者调试子代理内部失败，而非仅查看主会话日志。 | https://github.com/google-gemini/gemini-cli/pull/30736 |
| #30738 | fix(core): 验证命令安全中的 base64 选项与路径 | CLOSED, P1 | 对 BSD/macOS 与 GNU `base64` 参数进行严格验证，防止 URL 解码路径遍历，并统一危险命令分类（大小写与 `.exe` 变体）。 | https://github.com/google-gemini/gemini-cli/pull/30738 |
| #30830 | fix(core): 统计以 `++` 或 `--` 开头的新增/删除行 | OPEN | 修复 `getDiffStatFromPatch` 丢弃以 `++` 或 `--` 开头的行（如 `++i;`、`---` Markdown 规则）的补丁统计问题。 | https://github.com/google-gemini/gemini-cli/pull/30830 |
| #30802 | fix(core): list_background_processes 显示退出码或信号 | CLOSED, P3 | 后台进程列表现对每个已退出进程显示退出码或终止信号，避免 `(Exit Code: null)` 等非数字输出。 | https://github.com/google-gemini/gemini-cli/pull/30802 |
| #30832 | fix(cli): 无效 CLI 参数时退出码为 42 | OPEN | 修复无效参数（如 `--output-format invalid`）退出码从 1 改为文档规定的 `ExitCodes.FATAL_INPUT_ERROR` (42)。 | https://github.com/google-gemini/gemini-cli/pull/30832 |
| #30645 | fix(cli): 保留 null 或非对象 schema 节的默认值 | OPEN | 防止 `settings.json` 中 `advanced: null`、`hooksConfig: null` 等非对象值导致启动时 `TypeError` 崩溃，同时保留验证警告。 | https://github.com/google-gemini/gemini-cli/pull/30645 |
| #30829 | fix(cli): 支持 WSL2 剪贴板图片粘贴与 BMP 转换 | OPEN, P2, help wanted | 修复 Linux/WSL2 (WSLg) 下 `Ctrl+V` / `Alt+V` 图片粘贴失败，支持 `image/bmp` 回退及 `@` 路径转义恢复。 | https://github.com/google-gemini/gemini-cli/pull/30829 |
| #30798 | fix(vscode-ide-companion): Windows 上不区分大小写匹配 fsPath | OPEN, P1 | 修复 VS Code IDE 伴侣在 Windows 上按大小写匹配文件系统路径的问题，提升跨平台兼容性。 | https://github.com/google-gemini/gemini-cli/pull/30798 |

## 功能需求趋势

从近 24 小时的 Issue 与 PR 中可观察到以下社区关注方向：

1. **子代理（Subagent）可靠性与可见性**：多个 P1/P2 Issue 指出子代理状态误报（#22323）、通用代理挂起（#21409）、技能调用不足（#21968）以及配置被忽略（#22267）。社区期望子代理在失败、超时或配置变更时能更透明地反馈并自动恢复。
2. **AST 感知的代码理解**：#22745、#22746、#22747 等 EPIC 追踪基于 AST 的文件读取、搜索与代码库映射，旨在减少 Token 浪费并提升代码导航精度。
3. **跨平台与环境兼容性**：Wayland 浏览器失败（#21983）、WSL2 剪贴板图片粘贴（#30829、#30516）、Windows 路径大小写（#30798）以及登录 shell 环境保留（#30833）表明开发者希望在 Linux、WSL2、Windows 上获得一致体验。
4. **安全与破坏性操作防护**：#22672 与 #30738 反映社区对模型执行 `git reset --force`、路径遍历等危险命令的担忧，期望更强的安全分类与用户提示。
5. **MCP 与工具发现稳定性**：#30835 针对 MCP 发现超时导致的静默挂起，显示社区对外部工具协议（MCP）集成的稳定性要求提高。

## 开发者关注点

- **高频痛点**：代理挂起（Generalist agent、Browser agent）、子代理状态不准确、配置（settings.json）未被子代理尊重、跨平台剪贴板与路径问题。
- **安全期望**：对破坏性 shell 命令（如 `git reset --force`）缺乏足够的

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2026-12-15)

## 今日速览

OpenCode 社区今日活跃度持续高位，围绕 v2.5.1 版本的 TUI 稳定性、Linux 服务模式及免费层配额问题展开广泛讨论。开发团队集中发布多个桌面端性能优化与发布流程修复 PR，同时 MCP SDK 升级与子会话可观测性等功能需求持续获得关注。

## 版本发布

过去 24 小时内无新版本发布。

## 社区热点 Issues

以下 10 个 Issue 今日更新最为频繁或社区关注度最高：

| # | 标题 | 状态 | 核心内容 | 社区反应 | 链接 |
|---|------|------|----------|----------|------|
| #59387 | [zen] Free tier issues: read this first, then post your report here | OPEN | 免费层配额问题汇总贴，涉及“免费使用已超限”“重置不生效”“桌面版不再工作”等报错 | 评论数高达 466 条、33 个赞，是社区最活跃的长线问题追踪帖 | [查看](https://github.com/anomalyco/opencode/issues/59387) |
| #59566 | [FEATURE]: agents: expose child-session 可观测性与恢复工具 | OPEN | 编排会话可生成子代理，但缺乏对子会话状态/消息/上下文的查看、分叉提示、取消等代理面向工具 | 10 条评论，代表高级编排场景下的刚需 | [查看](https://github.com/anomalyco/opencode/issues/59566) |
| #51014 | tui: 多实例运行时重复通知 | OPEN | 多个 TUI 实例运行时，同一事件会被每个实例处理，导致重复桌面通知 | 9 条评论、5 个赞，已复现，影响日常多窗口使用体验 | [查看](https://github.com/anomalyco/opencode/issues/51014) |
| #49463 | [FEATURE]: Compaction: 确定性保留用户消息及可配置压缩提示 | OPEN | 压缩后模型仅看到摘要输出和近期 token 尾部，原始用户消息丢失，需确定性保留机制 | 4 条评论，涉及长上下文记忆与上下文压缩策略 | [查看](https://github.com/anomalyco/opencode/issues/49463) |
| #70945 | tui: todowrite 渲染两次（v2.5.1） | CLOSED | v2.5.1 中单次 todowrite 调用同时渲染内联 `# Todos` 片段和持久 Todo 组件 | 4 条评论，已关闭待合并，直接影响 v2.5.1 用户 | [查看](https://github.com/anomalyco/opencode/issues/70945) |
| #56195 | mcp: 机器人保护主机返回 401 重新认证失败 | OPEN | 从 1.x 升级到 2.0.31 后，Cloudflare 机器人保护后的远程 MCP 服务器（如 Sentry）返回 401 invalid_token | 2 条评论，MCP 生态兼容性痛点 | [查看](https://github.com/anomalyco/opencode/issues/56195) |
| #71033 | TUI 崩溃: ot_session_control failed: OutputBackpressure | CLOSED | TUI 崩溃，错误为 OutputBackpressure，涉及原生 Bun 运行时会话控制 | 2 条评论，桌面端稳定性问题 | [查看](https://github.com/anomalyco/opencode/issues/71033) |
| #71089 | claude-agent: Linux 原生服务模式未注册模型 | OPEN | Linux 上 `opencode serve --service` 后，通过 `opencode service set env` 保存的 `OPENCODE_CLAUDE_PATH` 未传递至服务器进程，导致无模型可用 | 1 条评论，Linux 服务器部署关键问题 | [查看](https://github.com/anomalyco/opencode/issues/71089) |
| #71090 | [FEATURE]: Android 渲染工作区 HTML 文件为预览/内置浏览器 | OPEN | Android 端打开工作区 `.html` 文件时显示原始 HTML 源码，而非预览 | 1 条评论，移动端体验增强需求 | [查看](https://github.com/anomalyco/opencode/issues/71090) |
| #71088 | [FEATURE]: 桌面端支持将标签页拖出窗口分离为新窗口 | OPEN | 支持浏览器/VS Code 风格的标签页撕离（tab tear-off） | 1 条评论，桌面端工作流改进建议 | [查看](https://github.com/anomalyco/opencode/issues/71088) |

## 重要 PR 进展

今日更新的 50 个 PR 中，以下 10 个对开发者最具参考价值：

| # | 标题 | 类型 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #71108 | refactor(release): 优化 Phase 2 发布流程耗时并修复头less Intel macOS 验证 | 发布流程 | 发布流水线优化，修复 Intel macOS 头less 验证问题，当前为 Draft 状态 | [查看](https://github.com/anomalyco/opencode/pull/71108) |
| #71110 | fix(release): 修复 publish-desktop.sh 中 heredoc 引用问题 | 发布流程 | 修复发布阻塞的 Bash 引用 Bug，当 `desktop-deltas/patches.json` 非空时会中断 | [查看](https://github.com/anomalyco/opencode/pull/71110) |
| #70181 | refactor(core): 升级至 MCP SDK v2.5.0 | 核心依赖 | 将 `@modelcontextprotocol/client`、core 和 server 升级至 v2.5.0 | [查看](https://github.com/anomalyco/opencode/pull/70181) |
| #71109 | fix(core): 报告已运行但退出失败的格式化程序 | 核心修复 | 修复 `Formatter.file()` 在格式化程序非零退出时返回 false 的问题 | [查看](https://github.com/anomalyco/opencode/pull/71109) |
| #71107 | fix(core): 非 Git 仓库外不列出 Git worktrees | 核心修复 | 修复 `Worktree.refresh` 在非 Git 项目文件夹中错误列出 worktrees | [查看](https://github.com/anomalyco/opencode/pull/71107) |
| #71106 | fix(cli-rs): 移植登录取消、身份状态和登出等待 | CLI 修复 | 将 #70997、#71027、#70935 移植到 `packages/cli-rs`，并统一错误消息格式 | [查看](https://github.com/anomalyco/opencode/pull/71106) |
| #71105 | fix(ai): 报告非标准 HTTP 状态码的提供商失败 | AI 层修复 | 处理代理返回非 RFC 9110 状态码（如 999）的情况，Bun fetch 可返回此类响应 | [查看](https://github.com/anomalyco/opencode/pull/71105) |
| #71099 | fix(desktop): 回滚 rune pin 以修复 macOS Metal 二进制归档守护 | 桌面端修复 | 修复 Intel macOS / 虚拟化 Metal 启动中断问题 | [查看](https://github.com/anomalyco/opencode/pull/71099) |
| #71098 | chore(desktop): 将 anomalyco/rune 回滚至 217dd36dd9 | 桌面端依赖 | 回滚 rune 依赖并适配 `MacUpdateConfig::version_key` 新增字段 | [查看](https://github.com/anomalyco/opencode/pull/71098) |
| #71091 | [contributor] feat(desktop): 显示并静音播放音频的浏览器标签页 | 桌面端新增 | 在标签页显示扬声器图标，支持静音正在播放音频的页面 | [查看](https://github.com/anomalyco/opencode/pull/71091) |

## 功能需求趋势

从今日 Issues 和 PR 可提炼出社区关注的四个主要功能方向：

1. **多代理编排与子会话管理**：#59566 等需求表明，开发者希望在 OpenCode 中获得更细粒度的子会话状态观测、分叉提示和取消能力，以支撑复杂的多代理工作流。
2. **上下文压缩与记忆保留**：#49463 指出压缩后原始用户消息丢失，社区期待确定性保留机制和可配置的压缩提示，以改善长对话中的上下文连续性。
3. **跨平台与移动端体验**：#71090（Android HTML 预览）和 #71088（桌面标签页撕离）反映用户希望在移动端和桌面端获得更接近原生 IDE/浏览器的交互体验。
4. **MCP 生态兼容性**：#56195 暴露出 v2 版本在机器人保护主机后的 MCP 认证问题，MCP 服务器接入与认证刷新成为稳定性关注点。

## 开发者关注点

1. **免费层配额与计费透明度**：#59387 作为社区最大的长线 Issue（466 条评论），持续反映免费用户在配额重置、订阅提示和桌面版可用性方面的困惑，是社区情绪的风向标。
2. **TUI 稳定性与重复渲染**：#70945（todowrite 双重渲染）、#71033（OutputBackpressure 崩溃）、#51014（多实例重复通知）集中指向 v2.5.1 TUI 端的渲染与通知机制缺陷。
3. **Linux 服务模式部署**：#71089 显示原生 Linux 服务模式下环境变量未正确传递，影响无头服务器场景下的模型注册与使用。
4. **发布流水线与平台适配**：今日多个 PR 围绕发布流程优化、macOS Intel 验证和 rune 依赖回滚展开，说明团队正在加强跨平台构建与发布稳定性。

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报

**日期**: 2026-12-15  
**数据来源**: [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

---

## 1. 今日速览

- Deepseek Harness 发布了 **v0.3.0-rc.2** 候选版本，核心更新为「自动电脑操作（Computer Use）」功能正式接入插件页内置配置，并可通过开关开启。
- 该版本还修复了 NPM 发布的 Computer Use 辅助程序签名问题，以及旧版 `agents` 配置弃用导致的启动失败问题。
- 过去 24 小时内社区 **无新 Issues 更新，也无新 Pull Requests**，活动集中在本次 Release 的发布与相关修复上。

---

## 2. 版本发布

### dsh-v0.3.0-rc.2

**发布链接**: [v0.3.0-rc.2](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.3.0-rc.2)

#### 新增功能
- **自动电脑操作（Computer Use）**：现已在插件页的「内置插件配置」中提供开关，用户可直接开启该功能。  
  贡献者: @CreatixChu, @Tuyixiang, @Dudu-0223, @he-yufeng

#### 问题修复
- 对经 NPM 发布的 Computer Use 辅助程序进行签名，解决分发与信任问题。  
  贡献者: @yudshj
- 兼容旧版 profile 中已弃用的 `agents` 配置，修复因配置不兼容导致的启动失败。  
  贡献者: @Dudu-0223
- 修复会话面板中展开行为异常的问题（原文截断，具体细节以 Release 页面为准）。

---

## 3. 社区热点 Issues

过去 24 小时内 **无 Issues 更新（共 0 条）**，因此无法列出近期新增或活跃的 Issue。

基于本次 Release 的修复内容，社区可能正在关注以下方向（建议持续跟踪仓库 Issues 页面）：
- [Issues 页面](https://github.com/deepseek-ai/deepseek-harness/issues)

---

## 4. 重要 PR 进展

过去 24 小时内 **无 Pull Requests 更新（共 0 条）**，因此无法列出近期合并或活跃的 PR。

本次 Release 中涉及的代码变更已通过上述版本发布体现，相关贡献者包括 @CreatixChu、@Tuyixiang、@Dudu-0223、@he-yufeng、@yudshj。

[Pull Requests 页面](https://github.com/deepseek-ai/deepseek-harness/pulls)

---

## 5. 功能需求趋势

从本次 Release 的更新内容可以提炼出社区当前的关注方向：

| 趋势方向 | 说明 | 依据 |
|---------|------|------|
| **AI Agent / 计算机使用自动化** | Computer Use 功能成为核心新增能力，并通过内置插件配置暴露给用户 | v0.3.0-rc.2 新增功能 |
| **插件系统与配置管理** | 功能通过「内置插件配置」开关控制，说明插件化架构正在深化 | 插件页配置开关 |
| **版本兼容性与平滑迁移** | 专门修复旧版 `agents` 配置弃用导致的启动失败，显示社区对向后兼容性有较高要求 | 修复项 |
| **分发安全与签名** | 针对 NPM 发布的辅助程序进行签名，表明对供应链安全和完整性验证的关注 | 修复项 |
| **UI 交互稳定性** | 修复会话面板展开行为，说明前端交互体验仍在优化中 | 修复项 |

---

## 6. 开发者关注点

根据本次 Release 的修复记录，开发者反馈的痛点与高频需求包括：

1. **配置迁移痛点**：旧版 profile 中的 `agents` 配置已被弃用，直接导致启动失败，开发者需要明确的迁移路径或自动兼容层。
2. **辅助程序分发信任**：经 NPM 发布的 Computer Use 辅助程序缺乏签名，可能影响企业或安全敏感环境的使用。
3. **会话面板交互**：会话面板的展开/折叠行为存在异常，影响对话管理体验。
4. **Computer Use 功能可用性**：作为新功能，其稳定性、配置方式及与插件系统的集成是开发者接下来的关注重点。

---

> **说明**：本日报基于 2026-12-15 过去 24 小时内的 GitHub 数据生成。由于该时间窗口内 Issues 和 Pull Requests 均为 0，部分章节未能列出 10 个条目，建议开发者直接访问仓库 [Issues](https://github.com/deepseek-ai/deepseek-harness/issues) 与 [Pull Requests](https://github.com/deepseek-ai/deepseek-harness/pulls) 页面查看完整历史动态。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2026-12-15)

## 1. 今日速览

Hermes Agent 近期密集发布稳定版与 Canary 版本，v1.0.4 累积了约 146 个 PR 的修复，覆盖桌面端、CLI、Docker 及 Hermes Cloud 全渠道。社区今日活跃度集中在安全加固、多平台适配（Slack/Docker/Vertex）以及会话与项目管理功能增强上，共 7 个 Issue 和 50 个 PR 在过去 24 小时内更新，反映出开发者对权限隔离、媒体处理和远程网关连接的持续关注。

## 2. 版本发布

**Hermes Agent v1.0.4** (2026-12-13)  
补丁版本，汇总了自 v1.0.3 以来约 146 个合并的 PR，面向所有发布渠道：macOS (.dmg/.zip)、Windows 安装程序、Linux AppImage、Microsoft Store 应用、CLI、Docker 及 Hermes Cloud。建议桌面端和云端用户尽快升级以获取稳定性修复。

**Canary 版本** (2026-12-14)  
- `canary.20261214T150348Z-v1.0.4`：基于 v1.0.4 的 Canary 构建  
- `canary.20261214T070524Z-v1.0.3`：基于 v1.0.3 的 Canary 构建  
两者均提供 macOS Apple Silicon DMG 下载，适合追求最新功能的体验者。

## 3. 社区热点 Issues

以下 10 个 Issue 为过去 24 小时内更新最活跃或影响面最广的议题：

| # | 标题 | 核心内容 | 重要性 | 链接 |
|---|------|----------|--------|------|
| #170043 | 空格密码导致 vault 遮蔽失效 | 仅含单个 ASCII 空格的 vault 密码会被注册到遮蔽注册表，导致工具输出和回复中所有空格被掩码 | 影响工具输出可读性与隐私遮蔽逻辑 | [查看](https://github.com/NousResearch/hermes-agent/issues/170043) |
| #161387 | Webapp 图片附件数量未限制 | Webapp 允许附加超过网关接受上限的图片（如 28 张 JPEGs + PPT），发送时返回 `invalid_params` | 前端与后端校验不一致，影响多模态体验 | [查看](https://github.com/NousResearch/hermes-agent/issues/161387) |
| #114691 | TUI/CLI 支持远程网关连接 | 请求让 `hermes` / `hermes --tui` 能像桌面端一样连接远程/SSH/Cloud 网关，实现终端轻客户端 | 高赞（7 👍），社区长期关注的跨端一致性需求 | [查看](https://github.com/NousResearch/hermes-agent/issues/114691) |
| #170112 | 音频能力声明被忽略 | `models_dev.py` 合并模型能力时处理了 `supports_vision`，但忽略 `supports_audio`，导致 TTS 相关模型能力识别错误 | 直接影响多模态（语音）功能可用性 | [查看](https://github.com/NousResearch/hermes-agent/issues/170112) |
| #170111 | Memory 工具 Schema 与校验不一致 | `operations[].content` 在 Schema 中标记为可选，但服务端校验器对 `add`/`patch` 操作强制要求 `content` | 严格工具调用模式下会导致 Memory 工具调用失败 | [查看](https://github.com/NousResearch/hermes-agent/issues/170111) |
| #170107 | Slack 线程上下文重复注入 | Slack 网关适配器会重复注入已持久化的 assistant 回复，且 `@U...` 提及未解析为真实用户名 | 影响 Slack 平台多轮对话体验 | [查看](https://github.com/NousResearch/hermes-agent/issues/170107) |
| #170106 | 严格 Docker 缺少默认媒体输出目录 | `gateway.strict + trust_recent_files: false` 时，容器内无文档化的可写 MEDIA outbox，且 Slack 提示缺失 Docker 路径 | 涉及 Docker 部署与文件写入权限，影响自托管用户 | [查看](https://github.com/NousResearch/hermes-agent/issues/170106) |
| #170024 | 桌面端提示词历史作用域问题 | 切换网关后，旧网关的提示词历史仍被缓存并建议给新聊天，导致“历史跨机器泄漏” | 涉及会话隔离与数据作用域 | [查看](https://github.com/NousResearch/hermes-agent/pull/170024) |
| #169725 | 路由付费账户透明度 | 多账户/计划路由下，发送前未显示哪个账户为哪条路由付费 | 涉及计费透明度与用户信任 | [查看](https://github.com/NousResearch/hermes-agent/pull/169725) |
| #170114 | 支持导出单条回复 | 目前导出会话必须导出整个对话，缺乏导出单条 redacted 回答的能力 | 提升会话内容分享与合规导出的灵活性 | [查看](https://github.com/NousResearch/hermes-agent/pull/170114) |

## 4. 重要 PR 进展

以下 10 个 PR 代表了当前开发主线的重要方向：

| # | 标题 | 类型 | 功能/修复说明 | 链接 |
|---|------|------|--------------|------|
| #170024 | fix(desktop): scope composer prompt history to the live gateway socket | Bug | 修复桌面端提示词历史缓存作用域问题，切换网关后不再沿用旧网关的历史建议 | [查看](https://github.com/NousResearch/hermes-agent/pull/170024) |
| #169725 | feat(usage): show which account pays for each route before anything is sent | Feature | 发送前显示哪个账户为哪条路由付费，支持多计划/多 API Key 场景的成本透明化 | [查看](https://github.com/NousResearch/hermes-agent/pull/169725) |
| #170091 | ci(docs): deploy hermes-docs to Vercel from main through OIDC | CI/Docs | 文档合并到 main 后自动通过 OIDC 部署到 Vercel，消除手动构建上传环节 | [查看](https://github.com/NousResearch/hermes-agent/pull/170091) |
| #170093 | fix(cli): read /mcp checklist tools from the attached gateway | Bug | 修复 CLI 中 `/mcp` 查看工具时未从附加网关读取实时连接的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/170093) |
| #170114 | feat(sessions): share one redacted answer without the rest of the chat | Feature | 新增 `hermes sessions export --session-id ID --reply N`，仅导出单条脱敏回答 | [查看](https://github.com/NousResearch/hermes-agent/pull/170114) |
| #170115 | feat(projects): reusable project sources attached with @source: | Feature | 项目支持可复用的源列表（特定文件 + 已保存回复），通过 `@source:` 在 CLI/TUI/Desktop 中引用 | [查看](https://github.com/NousResearch/hermes-agent/pull/170115) |
| #170074 | fix(anthropic): a bound pool row honours the store's removal and bench before renewal | Bug | 修复 Anthropic 绑定池行在账户移除后仍续期、以及新冷却时间被忽略的问题 | [查看](https://github.com/NousResearch/hermes-agent/pull/170074) |
| #165957 | fix(tools): refuse tool_call entries with parameters outside arguments | Bug | 修复 tool_call 桥梁静默丢弃 `arguments` 外参数的问题，现返回纠错信息 | [查看](https://github.com/NousResearch/hermes-agent/pull/165957) |
| #169583 | feat(experiments): evaluate variants in Desktop, CLI and Webapp | Feature | 让桌面端、CLI 和 Webapp 可向 Portal 请求实验变体，支持同一账户跨客户端保持分配 | [查看](https://github.com/NousResearch/hermes-agent/pull/169583) |
| #170113 | fix(vertex): migrate the auxiliary default to Gemini 3.8 Flash | Bug | 因 Gemini 3.6 Flash 将于 2027-01-28 退役，将 Vertex 辅助调用默认模型迁移至 Gemini 3.8 Flash | [查看](https://github.com/NousResearch/hermes-agent/pull/170113) |

## 5. 功能需求趋势

从 Issues 与 PR 中可提炼出社区当前最关注的四个功能方向：

1. **多模态与媒体处理增强**  
   图片附件数量限制（#161387）、音频能力声明识别（#170112）、HTTP 413 分类与本地上传拆分（#167701）等问题集中出现，表明用户对图片/语音等多模态输入的稳定性要求在提升。

2. **跨端一致性与远程连接**  
   TUI/CLI 请求支持远程网关（#114691）、桌面端提示词历史作用域修复（#170024）、实验变体跨客户端同步（#169583），社区希望终端、桌面、Web 三端在会话、配置与功能表现上保持一致。

3. **计费透明度与成本管控**  
   路由付费账户显示（#169725）、定时任务支出预留（#169744）等 PR 表明企业用户和高频使用者对“谁在为哪条路由付费”以及“如何防止单次对话耗尽预算”有强烈需求。

4. **会话与内容导出灵活性**  
   支持导出单条脱敏回答（#170114）、项目级可复用源（#170115），反映用户希望更精细地管理、分享和复用会话内容，而非只能导出整段对话。

## 6. 开发者关注点

开发者反馈中出现的高频痛点与需求包括：

- **Schema 与服务端校验不一致**：Memory 工具（#170111）等场景中，客户端 Schema 标记字段为可选，但服务端强制要求，导致严格工具调用模式下调用失败。建议统一 Schema 与校验器契约。
-

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报 (2026-12-15)

## 1. 今日速览

OpenClaw 昨日发布了 `v2026.12.12-beta.3` 与 `v2026.12.11` 两个版本，重点在于持续推理（Persistent Reasoning）的稳定性修复、Gateway 会话状态处理以及多端 UI 体验优化。过去 24 小时社区 Issue 活动较为平静，仅有 2 条更新，但 PR 提交活跃，共 50 条待合并拉取请求，涉及安全、性能、多模态嵌入及插件生态等多个方向。

## 2. 版本发布

### v2026.12.12-beta.3
- **持续推理增强**：切换 Persistent Reasoning 开关时，GPT-6.3 Astra 对话保持响应；重新打开压缩对话时恢复截止时间；压缩后将已完成的工具结果交付至原始响应。  
  相关 Issue/PR：#218793、#218798 等  
  [查看发布详情](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.3)

### v2026.12.11
- 226 次提交，164 个拉取请求，67 名贡献者参与。  
  [查看完整发布说明](https://docs.openclaw.ai/releases/2026.12.11)

### v2026.11.33（extended-stable / LTS 等效）
- 仅 Gateway 通道发布，包含 2026 年 11 月底版本的关键安全更新、可靠性与性能修复，以及新模型支持。  
  [查看发布详情](https://github.com/openclaw/openclaw/releases/tag/v2026.11.33)

---

## 3. 社区热点 Issues

过去 24 小时内仅有 2 条 Issue 更新，社区讨论集中在 Gateway 会话状态与 Control UI 测试稳定性上：

| # | 标题 | 状态 | 重要性说明 | 链接 |
|---|------|------|-----------|------|
| #222763 | Stop 可在取消的后续任务仍在队列时报告成功 | OPEN | 涉及 Gateway 会话状态一致性，若网关在清理完成前退出，消息可能被误判为可恢复，存在数据恢复风险。P2 优先级，已关联待合并 PR。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/222763) |
| #222756 | Workboard 概览浏览器测试在打开 Settings 前停止 | CLOSED | Control UI 测试因概览页与 Apps 行描述重复导致测试中断，已修复并关闭，影响 E2E 测试可靠性。 | [查看 Issue](https://github.com/openclaw/openclaw/issues/222756) |

> **注**：过去 24 小时 Issue 更新量较低，社区活动重心已转移至 PR 评审与合并流程。

---

## 4. 重要 PR 进展

从过去 24 小时更新的 50 条 PR 中，选取以下 10 条具有代表性的进展：

| # | 标题 | 核心内容 | 状态/优先级 | 链接 |
|---|------|---------|------------|------|
| #218546 | fix: keep invitation links pending until sign-in is ready | 修复邀请链接在签名准备就绪前即可用的问题，避免所有者分享未就绪的链接；涉及 Web UI、Gateway，P2，安全敏感。 | OPEN，待作者处理 | [查看 PR](https://github.com/openclaw/openclaw/pull/218546) |
| #222765 | improve: reduce memory use when previewing chat PDFs | 优化聊天 PDF 预览内存占用，避免将整个缓冲区复制到预览 Worker，缓解大文件（16 MiB 限制）渲染压力。 | OPEN，P3 | [查看 PR](https://github.com/openclaw/openclaw/pull/222765) |
| #222748 | fix: keep current ClawHub bundles without a package manifest | 修复重复更新同一 ClawHub 发布版时的误报，避免无端重新安装 Obsidian 插件包。 | OPEN，等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/222748) |
| #220221 | feat: show YouTube embeds as playable cards in iOS replies | iOS 端将 YouTube 嵌入短代码渲染为可播放卡片，与 Control UI 体验对齐。 | OPEN，等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/220221) |
| #219506 | fix: stop run-once watchers repeating after cron edits | 修复 Cron 表达式变更时一次性监视器可能重复执行命令的问题。 | OPEN，等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/219506) |
| #221880 | fix: serve the requested Git revision after reinstalling a running macOS Gateway | 修复 macOS 网关重新安装 Git 检出后，运行中的网关仍服务旧构建版本的问题。 | OPEN，等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/221880) |
| #222761 | fix(gateway): keep background session observer failures out of chat | 防止后台会话观察器模型失败两次后，在成功回复后向对话弹出模型设置警告。 | OPEN，待维护者审查 | [查看 PR](https://github.com/openclaw/openclaw/pull/222761) |
| #222762 | fix(codex): keep large plugin catalogs from blocking new conversations | 避免 Codex 因缺失插件导致请求整个插件目录而超出 WebSocket 消息限制，阻塞新对话启动。 | OPEN，等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/222762) |
| #222739 | fix: focus the chat terminal when the session picker closes automatically | 修复会话选择器自动关闭后聊天终端未获取焦点，导致输入误入聊天草稿的问题。 | OPEN，待维护者审查 | [查看 PR](https://github.com/openclaw/openclaw/pull/222739) |
| #215320 | feat(knowledge): import saved LanceDB memories for the selected agent | 支持从 LanceDB 导入已保存的 Agent 记忆，解决切换到知识库后历史记忆丢失的问题。 | OPEN，等待作者 | [查看 PR](https://github.com/openclaw/openclaw/pull/215320) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 摘要中可提炼出以下社区关注方向：

1. **会话状态与 Gateway 可靠性**  
   多个 PR（如 #222763、#219506、#222761）聚焦于取消任务、定时监视器及后台观察器的状态一致性，表明社区对 Gateway 在异常与并发场景下的稳定性要求较高。

2. **多端 UI 体验对齐**  
   iOS YouTube 嵌入卡片（#220221）、Web UI 邀请链接（#218546）、聊天终端焦点（#222739）等，反映出社区希望 Web、iOS 与 Control UI 之间的交互体验保持一致。

3. **插件与扩展生态（ClawHub / Codex / Obsidian）**  
   多个 PR 涉及 ClawHub 插件包更新（#222748）、技能发现（#219237）、Codex 插件目录（#222762）及 LanceDB 记忆导入（#215320），插件可发现性与版本一致性是当前痛点。

4. **性能与资源占用优化**  
   PDF 预览内存优化（#222765）、Git 对象读取批处理（#222682）等，显示社区在大文件处理与大规模仓库回放场景下对性能的关注。

5. **安全与权限细粒度控制**  
   委派配置审批（#215688）、邀请链接安全（#218546）、`/btw` 文件读取与缓存复用（#222363）等，体现对安全边界与权限透明度的持续加固。

---

## 6. 开发者关注点

- **Gateway 状态机复杂性**：开发者反馈在取消、重试、网关重启及 Git 重新安装等场景下，会话状态容易出现不一致（如 #222763、#221880），需要更严格的状态清理与确认机制。
- **等待作者/维护者审查的积压**：大量重要 PR 长期处于 `waiting on author` 或 `ready for maintainer look` 状态（如 #218546、#222761、#222739），审查流程成为合并瓶颈。
- **跨平台差异**：macOS Gateway 版本服务（#221880）、iOS 嵌入渲染（#220221）等平台特定问题仍需持续修复。
- **测试稳定性**：Control UI E2E 测试因页面元素描述重复导致中断（#222756），提示自动化测试需要更稳健的定位策略。

---

*本日报基于 GitHub 仓库 `openclaw/openclaw` 在 2026-12-15 的公开数据生成，适合技术开发者及社区运营人员快速了解社区动态。*

:::
