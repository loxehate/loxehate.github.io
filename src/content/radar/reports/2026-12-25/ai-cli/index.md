---
title: "AI CLI 工具社区动态日报"
published: 2026-12-25
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2026-12-25

> 生成时间: 2026-12-25 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2026-12-25）

## 1. 生态全景

当前 AI CLI 工具正处于从“单一对话助手”向“多平台、多模态、企业级编排平台”演进的关键期。主流工具普遍进入高频迭代阶段，Codex 以 7 个 alpha 版本连续发布展现最强工程动能，Claude Code 与 Hermes 分别发布补丁版本修复关键缺陷，而 Gemini CLI、OpenCode 则集中在核心稳定性与跨平台体验的补齐上。社区共识高度集中于“模型路由透明度”“跨平台功能对齐”“桌面端稳定性”以及“子代理/多代理可靠性”四个维度。整体来看，工具生态正从功能探索转向生产级可用性与安全治理的深水区。

## 2. 各工具活跃度对比

| 工具 | 仓库 | 今日 Issues 数（精选/提及） | 今日 PR 数（精选/提及） | Release 情况 | 社区活跃度评价 |
|------|------|---------------------------|------------------------|-------------|--------------|
| **Claude Code** | anthropics/claude-code | 10 条热点 | 0 条（无新 PR 合并） | v2.1.358（小版本，修复 Windows Git Bash `rm` 检测） | 中等，Issue 讨论活跃，代码贡献低位 |
| **OpenAI Codex** | openai/codex | 10 条热点 | 10 条精选 PR（多由 bot 合并） | 7 个 `0.181.0-alpha` 版本（alpha.14–20） | 高，高频 alpha 迭代，工程投入大 |
| **Gemini CLI** | google-gemini/gemini-cli | 10 条热点 | 10 条精选 PR | 无新版本 | 高，Issue 与 PR 活跃度保持高位 |
| **OpenCode** | anomalyco/opencode | 10 条热点 | 10 条精选 PR | 无新版本 Release | 高，围绕桌面端稳定性与跨语言 parity 展开广泛讨论 |
| **Hermes** | NousResearch/hermes-agent | 10 条热点 | 10 条精选 PR | v1.1.1 补丁版本 + Canary 构建（全平台） | 高，39 个 Issue 与 50 个 PR 获更新，安全与桌面端体验双线推进 |
| **DeepSeek Reasonix** | esengine/DeepSeek-Reasonix | 0 | 0 | 无 | 无活动 |
| **Deepseek Harness** | deepseek-ai/deepseek-harness | 0 | 0 | 无 | 无活动 |

> 注：表格中 Issues/PR 数为日报中精选列出的代表性条目，非全量统计。

## 3. 共同关注的功能方向

多个工具社区在以下四个方向上存在高度重叠的需求：

| 功能方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **跨平台能力均等化** | Claude Code、Codex、Gemini CLI、OpenCode | Linux 缺少 CLI 计算机使用（Claude Code #103071）；Linux 缺失 Skydive（Codex #68349）；Wayland/WSL2 兼容性问题（Gemini CLI #21983、#31007）；Linux 高 CPU 与旧 glibc 兼容性（OpenCode #73557、#51796） |
| **模型路由与选择器透明度** | Claude Code、Codex | Pro 订阅模型被静默替换为低阶模型（Codex #69748、#69755）；第三方应用认证与 OIDC 云端会话（Claude Code #81502、#82266）；模型可见性缺失（Codex #69365） |
| **桌面端稳定性与 UI 一致性** | Claude Code、Codex、OpenCode、Hermes | macOS 图片间歇性消失（OpenCode #75916）；Windows MSIX 更新锁死与 Junction 数据丢失（Codex #25770、#34702）；桌面端侧边栏/跨设备同步（Claude Code #112743）；Ctrl+K 调色板与图表布局抖动（Hermes #174635、#176086） |
| **子代理/多代理可靠性与安全边界** | Claude Code、Gemini CLI、Hermes、OpenCode | 子代理中断被误报为成功（Gemini CLI #22323）；破坏性命令拦截（Gemini CLI #22672）；会话守卫中断消息丢失（Hermes #176036）；Shell 权限检查被重定向绕过（OpenCode #66053） |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线特征 |
|------|---------|---------|------------|
| **Claude Code** | 企业级身份集成（OIDC、第三方认证）、Git 托管中立化（GitLab）、桌面端权限模型 | 企业开发团队、多平台代码托管用户 | 以 Anthropic 模型为核心，强调桌面端与 CLI 的统一权限体系，正向 IDE 级体验演进 |
| **OpenAI Codex** | 模型路由与 HPC 计费、TUI 工作流（Goal/Persistent）、跨平台桌面端（Skydive、MSIX） | 重度 AI 编程用户、研究与高性能计算场景 | Rust 端高频 alpha 迭代，底层侧重 MCP 执行器、JSON-RPC 通信稳定性与 TUI 性能优化 |
| **Gemini CLI** | 子代理编排、AST 感知代码理解、原生 POSIX 工具亲和性 | 代码理解深度要求高的开发者、Agent 工作流构建者 | 强调零依赖 OS 沙箱、AST 感知文件读取与任务追踪，侧重上下文管理与 Token 效率 |
| **OpenCode** | 本地化/自托管部署、多提供商集成（Antigravity/ACP）、TS 与 Rust AI 包 parity | 自托管爱好者、多语言 SDK 一致性追求者 | 双语言（TS/Rust）并行演进，注重本地服务器支持与终端交互增强（可点击路径、路径选择器） |
| **Hermes** | 多租户容器隔离安全（Docker 沙箱）、会话转录与凭据池调度、桌面端交互（Ctrl+K 调色板） | 多模型池调度用户、注重安全隔离的团队 | 网关-客户端架构，强调会话状态一致性、MCP 工具链稳定性与跨平台桌面端构建（macOS/Windows/Linux） |

## 5. 社区热度与成熟度

- **最高热度与快速迭代**：OpenAI Codex。7 个 alpha 版本在 24 小时内连续发布，PR 合并频繁，表明工程团队正处于密集迭代窗口，适合愿意尝试前沿特性并容忍 alpha 级不稳定性的开发者。
- **高活跃、稳步演进**：Gemini CLI、OpenCode、Hermes。三者均无大版本发布，但 Issue 与 PR 更新频繁，集中在修复 P1/P2 级缺陷与补齐跨平台短板，整体处于成熟期的稳定性加固阶段。
- **中等活跃、以 Issue 驱动**：Claude Code。今日无新 PR 合并，但 GitLab 集成等高赞 Issue（163 个赞）显示社区需求强烈，产品方向清晰，代码贡献端暂时处于低位。
- **无活动**：DeepSeek Reasonix、Deepseek Harness。过去 24 小时无任何社区动态，生态活跃度极低，短期内不宜作为主要决策依据。

## 6. 值得关注的趋势信号

1. **模型路由信任危机浮现**  
   Codex 用户反馈 Pro 订阅模型被静默替换为低阶模型并导致巨额 HPC 核时消耗（#69755），这提示开发者在选型时应重点考察模型路由的可审计性与配额透明度，避免“黑盒路由”导致成本失控。

2. **桌面端从 CLI 包装器向 IDE 级体验演进**  
   Claude Code、Hermes、OpenCode 均在推进桌面端侧边栏同步、本地项目支持、图片/缩略图渲染等能力，AI CLI 正在向具备完整 UI 交互的桌面应用延伸，纯终端工具的差异化空间在收窄。

3. **子代理可靠性成为 Agent 工作流的瓶颈**  
   Gemini CLI（#22323）与 Hermes（#176036）均出现子代理状态丢失或中断掩盖问题，说明多代理编排仍处于早期阶段，企业在落地 Agent 工作流前需额外评估状态一致性与异常恢复机制。

4. **安全策略误报与绕过并存**  
   Claude Code 的 Opus 5.6 密码分析误报（#119738）与 OpenCode 的 Shell 权限检查被重定向绕过（#66053）形成对比：一方面安全过滤过度影响正常科研，另一方面权限系统存在绕过风险。开发者需关注工具的安全策略粒度与可配置性。

5. **本地化与自托管需求回升**  
   OpenCode 社区反复提及本地服务器指定方式（#76012），结合 Claude Code 的 OIDC 与第三方认证需求，说明企业用户希望在“云端便捷性”与“本地数据控制”之间获得更灵活的部署选项。

**对技术决策者的建议**：若追求前沿特性与高频迭代，可重点关注 Codex 的 alpha 通道；若侧重企业级身份集成与多平台 Git 支持，Claude Code 的 GitLab 集成需求值得跟进；若需要 AST 感知代码理解与子代理编排，Gemini CLI 的相关 Issue 可作为技术预研参考；自托管与多提供商集成场景下，OpenCode 的本地化路线更具参考价值。

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2026-12-25）

## 1. 热门 Skills 排行

基于 PR 活跃度与更新频率，以下为社区关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能描述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | **#525 Add pyxel skill for retro game development** | 为复古游戏开发添加 Pyxel 技能，涵盖 2D 游戏、Pyxel Cube、像素艺术、动画精灵、瓦片地图、声音和输入时序 | 游戏开发领域技能需求；更新持续至 12 月，社区维护活跃 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 2 | **#1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills** | 新增两个技能：Notion 规格转实现（将产品/技术规范拆解为可执行的 Notion 任务）和定量简历审计师 | 企业文档自动化与人力资源场景；跨技能打包提交引发讨论 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 3 | **#1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers** | 修复 MCP Builder 适配 MCP 2.0+ 的 `streamable_http_client` 导入及自定义 HTTP 头配置 | MCP 协议版本迁移兼容性；连接层稳定性是核心痛点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 4 | **#1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures** | 修复 skill-creator 的触发评估机制，解决 Windows 下 subprocess 管道问题及运行时失败误判 | 技能创建工具链本身的可靠性；跨平台支持 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 5 | **#1703 Add md2video-audio skill** | 零成本将 Markdown 文档编译为带真人般旁白的专业 MP4 视频（基于 Marp） | 内容多模态转换；文档转视频的自动化需求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1703) |
| 6 | **#1771 feat(skills): add proofcore-contract-auditor for smart contract notarization** | Web3 开发者技能：对 Solidity/Rust 智能合约进行静态分析，并将审计证明锚定到 TON 区块链 | 智能合约安全审计；区块链与 AI 技能的结合 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1771) |
| 7 | **#1980 webapp-testing: avoid shell=True in with_server.py** | 修复 Web 应用测试技能中的命令注入风险（CWE-78），移除 `shell=True` | 技能脚本安全加固；供应链与执行安全 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| 8 | **#2215 fix(slack-gif-creator): convert ndarray frames to RGB in add_frame** | 修复 Slack GIF 创建器中 numpy 数组帧颜色空间转换缺陷，防止保存时崩溃 | 多媒体处理技能的边界情况修复；图像/视频工作流 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2215) |

> 注：上述 PR 均处于 **OPEN** 状态，尚未合并至主分支。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区目前最期待的新 Skill 方向与改进方向如下：

### 新 Skill 方向
1. **工作流自动化与企业协作**
   - 组织内技能共享（Issue #228）：期待 Claude.ai 支持组织级技能库，避免手动通过 Slack/Teams 传递 `.skill` 文件。
   - Notion 规格转实现（PR #1245）：产品规范到可执行任务的自动化拆解。

2. **代码审查与安全**
   - 智能合约审计（PR #1771）：Solidity/Rust 静态分析 + 区块链存证。
   - Agent 治理模式（Issue #412）：AI 系统的策略执行、威胁检测、审计追踪。

3. **文档与内容处理**
   - Markdown 转视频/音频（PR #1703）：文档多模态输出。
   - DOCX/PPTX/PDF 修复与增强（PR #1792, #1975, #2212）：办公文档自动化处理的长尾需求。

4. **代理记忆与状态管理**
   - Compact Memory（Issue #1329）：面向长运行 Agent 的符号化紧凑状态表示，降低上下文开销。

### 技术痛点与基础设施需求
- **技能触发机制不可靠**：`run_eval.py` 触发率为 0%（Issue #556），多 worker 下 UUID 交叉匹配导致假阴性（Issue #1352）。
- **安全与信任边界**：社区技能冒用 `anthropic/` 命名空间，存在信任边界滥用风险（Issue #492，48 条评论，最高关注度）。
- **技能重复与插件冲突**：`document-skills` 与 `example-skills` 安装内容重复（Issue #189）。
- **账号与数据迁移**：缺乏邮箱修改机制，可能导致工作区数据丢失（Issue #1143，22 个赞）。

---

## 3. 高潜力待合并 Skills

以下 PR 评论活跃、更新频繁，且修复了明确的功能缺陷或安全问题，可能在近期落地：

| PR | 技能 | 合并潜力分析 | 链接 |
|------|------|--------------|------|
| **#2215** | slack-gif-creator | 修复 `ndarray` 帧 RGB 转换崩溃，更新至 12-22，修复链路清晰（Fixes #1886） | [查看 PR](https://github.com/anthropics/skills/pull/2215) |
| **#2214** | web-artifacts-builder | 锁定 `react-resizable-panels` 主版本，解决 v4 导出变更导致的兼容性崩溃（Fixes #1893） | [查看 PR](https://github.com/anthropics/skills/pull/2214) |
| **#2212** | pdf | 修复可填充字段 `/Kids` 子节点被跳过的问题（Fixes #1883） | [查看 PR](https://github.com/anthropics/skills/pull/2212) |
| **#2211** | mcp-builder | 报告不完整的评估运行而非打分或崩溃，增强 MCP 构建器稳健性 | [查看 PR](https://github.com/anthropics/skills/pull/2211) |
| **#1980** | webapp-testing | 消除 `shell=True` 命令注入风险（CWE-78），安全合规性强 | [查看 PR](https://github.com/anthropics/skills/pull/1980) |
| **#1742** | mcp-builder | 适配 MCP 2.0+ 协议变更，连接层兼容性是当前 MCP 技能的基础依赖 | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| **#1298** | skill-creator | 修复触发评估误报及 Windows 平台兼容性，直接影响技能创建工具链质量 | [查看 PR](https://github.com/anthropics/skills/pull/1298) |

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：构建可信、可靠且可跨组织共享的技能基础设施——即在丰富垂直领域技能（办公文档、Web3 审计、游戏开发、多模态内容）的同时，优先解决技能触发机制失效、命名空间信任边界及插件重复安装等底层可用性与安全问题。**

---

# Claude Code 社区动态日报
**日期**: 2026-12-25  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

Claude Code 昨日仅发布了一个小版本 **v2.1.358**，主要修复了 Windows 平台 Git Bash 下 `rm` 命令的自动模式检测问题。社区活动集中在 Issue 讨论，过去24小时内无新 PR 合并，但多个跨平台集成、桌面端权限与插件兼容性问题持续引发开发者关注，其中 GitLab 集成需求（#12346）以 163 个赞和 64 条评论成为当日最热议题。

---

## 2. 版本发布

**v2.1.358**  
- **Windows**: 改进了自动模式（auto mode）对 Git Bash 中 `rm` 命令的检测逻辑。现在能够识别目标未明确写出的删除操作（例如 `cd out && rm -rf *`），而非一律询问或拒绝，提升了 Windows 开发者在 Bash 环境下的操作流畅度。

[查看完整 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)

---

## 3. 社区热点 Issues

以下选取过去24小时内更新、评论或点赞度较高的 10 个 Issue，供开发者跟踪：

| # | 标题 | 状态 | 评论/👍 | 关注理由 | 链接 |
|---|------|------|---------|----------|------|
| #12346 | [FEATURE] Add GitLab Integration | OPEN | 64 / 163 | 社区长期请求的 GitLab 仓库连接与 MR 支持，点赞数遥遥领先，反映多代码托管平台集成的强烈需求。 | [链接](https://github.com/anthropics/claude-code/issues/12346) |
| #81502 | [FEATURE] Issue an OIDC identity token for cloud sessions | OPEN | 4 / 33 | 涉及云端会话无密钥认证（keyless auth），对企业级云原生集成具有重要架构意义。 | [链接](https://github.com/anthropics/claude-code/issues/81502) |
| #82266 | [FEATURE] Allow Pro/Max auth from third-party apps | OPEN | 3 / 13 | 请求打破订阅 Token 仅限第一方应用的限制，涉及生态开放与第三方 IDE/工具集成。 | [链接](https://github.com/anthropics/claude-code/issues/82266) |
| #103071 | [FEATURE] Computer use in Claude Code CLI on Linux | OPEN | 7 / 9 | 扩展 Linux 桌面端的计算机使用能力，目前 CLI 计算机使用仅限 macOS 预览，Linux 用户期待功能对齐。 | [链接](https://github.com/anthropics/claude-code/issues/103071) |
| #83643 | [BUG] Desktop remote sessions: plugin sync omits hooks/ | OPEN | 6 / 4 | 桌面远程会话中插件钩子未同步至远程插件目录，导致钩子不触发，影响插件开发者的远程调试体验。 | [链接](https://github.com/anthropics/claude-code/issues/83643) |
| #102945 | [FEATURE] Desktop: local Projects with project-level permission | OPEN | 5 / 2 | 桌面端“代码”标签页目前仅支持云端项目，社区呼吁增加本地项目及会话级权限模式。 | [链接](https://github.com/anthropics/claude-code/issues/102945) |
| #112743 | [FEATURE] Sync sidebar groups/pins across desktop and mobile | OPEN | 4 / 5 | 跨设备侧边栏状态同步（分组、置顶、手动排序），以及移动端排序支持，属于多端体验一致性需求。 | [链接](https://github.com/anthropics/claude-code/issues/112743) |
| #119780 | [BUG] Opus 5.6 cryptanalysis safeguard blocks crypto-notes | OPEN | 1 / 0 | Opus 5.6 的密码分析安全防护误伤合法加密学习内容，甚至导致会话卡死，属于模型安全策略误报问题。 | [链接](https://github.com/anthropics/claude-code/issues/119780) |
| #119738 | [BUG] OPUS 5.6 flagged for cryptographic safety on toy cipher | OPEN | 1 / 3 | 与上述类似，模型在处理 Reddit 玩具密码题目时被安全过滤拦截，引发对安全策略粒度的讨论。 | [链接](https://github.com/anthropics/claude-code/issues/119738) |
| #120370 | [BUG] Agent SDK: dangerous rm denied without canUseTool | OPEN | 0 / 0 | Linux 上 Agent SDK 自动模式下直接拒绝危险 `rm` 且不调用 `canUseTool` 回调，绕过了自定义权限逻辑，对 SDK 集成者影响较大。 | [链接](https://github.com/anthropics/claude-code/issues/120370) |

---

## 4. 重要 PR 进展

过去24小时内 **claude-code 仓库无新 Pull Request 更新**（共 0 条）。  
社区目前的代码贡献活动处于低位，主要动能集中在 Issue 讨论与功能需求反馈上。建议开发者关注上述热点 Issue 的后续维护者回复与潜在 PR 触发。

---

## 5. 功能需求趋势

从近24小时更新的 Issues 中可提炼出以下社区关注方向：

1. **多平台代码托管集成**  
   GitLab 集成（#12346）成为最高赞需求，暗示用户希望 Claude Code 超越 GitHub，成为中立化的 AI 编程助手，支持主流 Git 托管服务。

2. **桌面端与远程会话体系完善**  
   本地项目（#102945）、远程会话插件钩子同步（#83643）、桌面/移动端侧边栏同步（#112743）等需求集中，表明桌面应用正从简单 CLI 包装器向完整 IDE 级体验演进。

3. **跨端与多设备一致性**  
   移动端排序（#112743）、Linux 计算机使用（#103071）、第三方应用授权（#82266）等，反映开发者期望在 Windows/Linux/macOS/iOS 之间获得统一的会话、权限与界面状态。

4. **模型安全策略与误报处理**  
   Opus 5.6 的密码分析防护误伤（#119738、#119780）显示，安全过滤策略的精细化与可配置性已成为影响正常科研与学习场景的痛点。

---

## 6. 开发者关注点

**高频痛点与需求总结：**

- **权限系统透明度与可扩展性**：多个 Issue 指出自动模式下的拒绝缺乏规则标签（#105336）、Agent SDK 绕过 `canUseTool` 回调（#120370）、PreToolUse 钩子默认高亮缺失（#64338），开发者希望权限决策更透明、可自定义。
- **桌面端插件与钩子生态**：远程会话中插件钩子不触发（#83643）直接影响插件开发者，亟需修复插件同步机制。
- **跨平台功能对齐**：Linux 缺少 CLI 计算机使用（#103071）、Windows Git Bash 命令检测不完善（已在 v2.1.358 部分修复）、macOS 桌面会话自启动异常（#113411），平台差异仍是体验瓶颈。
- **企业与云端认证**：OIDC 身份令牌（#81502）和第三方应用订阅授权（#82266）反映企业用户希望将 Claude Code 接入现有身份体系与 CI/CD 流程。
- **辅助功能与本地化**：NVDA 光标跳转问题（#120366）和希伯来语 RTL 支持（#116401）表明无障碍与国际化需求开始被更多开发者提出。

---

*本日报基于 GitHub 仓库 anthropics/claude-code 在 2026-12-24 至 2026-12-25 期间的公开数据生成，仅供技术参考。*

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2026-12-25  
**数据来源**: github.com/openai/codex  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

Codex 社区今日活跃度较高，Rust 端连续发布 7 个 `0.181.0-alpha` 版本，显示团队正处于快速迭代阶段。社区核心关注点集中在**模型路由异常**（多个 Pro 订阅用户反馈会话被静默路由至 GPT-5.6 Luna）、**跨平台稳定性**（Windows/MSIX 更新失败、Linux Skydive 缺失）以及 **TUI 体验回归**（Goal 模式、路径截断等）。安全误报与配额计费问题也引发开发者广泛讨论。

---

## 2. 版本发布

过去 24 小时内，Codex CLI Rust 端连续发布 7 个 alpha 版本，版本号从 `0.181.0-alpha.14` 递进至 `0.181.0-alpha.20`。这表明工程团队正在高频推送修复与特性预览，建议关注 Rust 工具链的开发者尽快验证最新 alpha 版本的兼容性。

- [rust-v0.181.0-alpha.20](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.20)
- [rust-v0.181.0-alpha.19](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.19)
- [rust-v0.181.0-alpha.18](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.18)
- [rust-v0.181.0-alpha.17](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.17)
- [rust-v0.181.0-alpha.16](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.16)
- [rust-v0.181.0-alpha.15](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.15)
- [rust-v0.181.0-alpha.14](https://github.com/openai/codex/releases/tag/rust-v0.181.0-alpha.14)

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心指标 | 为何值得关注 | 链接 |
|---|------|----------|--------------|------|
| #70477 | Models generate MIDI, music notation, or compose music without using the "sound" plugin | 41 评论 / 66 👍 | 模型行为异常：未启用 sound 插件时仍生成音乐内容，涉及插件边界与模型能力管控，社区讨论最活跃。 | [查看](https://github.com/openai/codex/issues/70477) |
| #69755 | Pro: GPT-6.3 Astra sessions served by GPT-5.6 Luna; unattended run burned ~180,000 HPC core-hours | 4 评论 / 2 👍 | **高严重性**：Pro 订阅用户明确选择 GPT-6.3 Astra，实际会话被静默替换为 GPT-5.6 Luna，导致无人值守运行消耗约 18 万 HPC 核时，涉及计费与模型路由信任危机。 | [查看](https://github.com/openai/codex/issues/69755) |
| #69748 | Codex subscription models appear to be silently routed to GPT-5.6 Luna since ~Dec 14 | 8 评论 / 0 👍 | 与上述问题相关，多位订阅用户报告自 12 月 14 日起模型质量下降但配额按原模型扣除，疑似路由层故障。 | [查看](https://github.com/openai/codex/issues/69748) |
| #25770 | Windows Store Codex repeatedly fails to update because old MSIX package remains locked/in use | 26 评论 / 5 👍 | Windows 平台长期痛点：MSIX 包被占用导致商店更新反复失败，影响企业级桌面端可用性。 | [查看](https://github.com/openai/codex/issues/25770) |
| #67707 | [Regression] Preserve legacy Goal mode for models that do not support Persistent | 13 评论 / 16 👍 | TUI 回归问题：PR #67314/#67315 移除了传统 Goal 工作流，不支持 Persistent 的模型被迫切换，影响既有工作习惯。 | [查看](https://github.com/openai/codex/issues/67707) |
| #68349 | Bring Skydive to Linux | 9 评论 / 24 👍 | 功能需求：Skydive 已在 macOS 上线，Windows 即将到来，但 Linux 用户长期未被提及，社区点赞数高，显示跨平台期待强烈。 | [查看](https://github.com/openai/codex/issues/68349) |
| #36650 | Codex Desktop: add a “Promote to chat” button to side conversations | 6 评论 / 23 👍 | 产品体验需求：侧边对话升级为主对话缺乏入口，用户在发现对话价值后难以迁移，影响长线项目管理。 | [查看](https://github.com/openai/codex/issues/36650) |
| #34702 | [Critical data loss][Windows Desktop] Archiving a managed worktree follows a Junction and deletes files in the external target | 4 评论 / 1 👍 | **数据安全**：Windows 桌面端归档托管工作树时会跟随 Junction 删除外部目标文件，属于严重数据丢失风险。 | [查看](https://github.com/openai/codex/issues/34702) |
| #69365 | GPT-6.3 Astra missing from Codex CLI model picker on macOS | 8 评论 / 1 👍 | 模型可见性问题：macOS CLI 模型选择器中缺失 GPT-6.3 Astra，影响开发者使用最新模型。 | [查看](https://github.com/openai/codex/issues/69365) |
| #70590 / #70593 | False positive for cybersecurity in Codex CLI for regular app development | 各 2 评论 / 0 👍 | 安全误报：常规应用开发被网络安全检查误拦截，两条 Issue 同天提交，提示安全策略规则过于敏感。 | [#70590](https://github.com/openai/codex/issues/70590) / [#70593](https://github.com/openai/codex/issues/70593) |

---

## 4. 重要 PR 进展（精选 10 条）

今日合并的 PR 多由 `copyberry[bot]` 提交，集中在底层稳定性、性能优化与客户端通信机制上：

| # | 标题 | 功能/修复说明 | 链接 |
|---|------|--------------|------|
| #70628 | Keep MCP executor stdio open after recoverable oversized replies | 修复单条超过 8 MiB 的回复导致共享传输关闭，现改为 drain 超大行并恢复 JSON-RPC 请求 ID，避免影响后续调用。 | [查看](https://github.com/openai/codex/pull/70628) |
| #70622 | Avoid quadratic storage when truncating paths in the TUI | 优化 TUI 路径截断逻辑，避免对深层路径构建和排序二次数量级的前后缀组合，改为按优先级按需生成候选。 | [查看](https://github.com/openai/codex/pull/70622) |
| #70621 | Keep persistent goal indicators on one TUI footer row when paging | 修复终端对歧义宽度字符按双单元格渲染时，`∞ Persistent` / `∞ Sleeping` 指示器在翻页时被推出屏幕的问题。 | [查看](https://github.com/openai/codex/pull/70621) |
| #70618 | Notify app-server clients when the default model list changes | 模型列表变更后主动通知客户端，解决模型选择器因 `model/list` 成功后未刷新而显示 stale 数据的问题。 | [查看](https://github.com/openai/codex/pull/70618) |
| #70617 | Expose the installed package path in plugin summaries | 新增 `PluginSummary.installedPath`，客户端可通过 `source` 和 `localVersion` 可靠定位已安装插件包。 | [查看](https://github.com/openai/codex/pull/70617) |
| #70614 | Notify clients of background changes to the non-curated plugin cache | 后台 `plugin/list` 刷新更新缓存时触发插件变更回调，确保 MCP 服务器与客户端状态同步。 | [查看](https://github.com/openai/codex/pull/70614) |
| #70606 | Track model list changes and prevent stale cache loads after denial | 增加模型列表变更跟踪，防止缓存读取与访问拒绝重叠时恢复已被撤销的模型。 | [查看](https://github.com/openai/codex/pull/70606) |
| #70568 | Stabilize the MCP catalog prewarm cancellation test | 修复慢运行器上预热取消测试的竞态，确保查找在 turn 入场后才执行。 | [查看](https://github.com/openai/codex/pull/70568) |
| #70554 | Downgrade `etherparse` to `0.15.1` in the Linux sandbox and enable `std` | Linux 沙箱依赖回退，启用 std 支持，可能修复沙箱网络解析相关问题。 | [查看](https://github.com/openai/codex/pull/70554) |
| #70544 | Fix a race when creating directories for ad hoc memory notes | 修复并发笔记写入时目录竞态，避免 `AlreadyExists` 错误导致笔记写入失败。 | [查看](https://github.com/openai/codex/pull/70544) |

---

## 5. 功能需求趋势

从 Issues 中提炼出社区当前最关注的四个功能方向：

1. **跨平台能力均等化**  
   Linux 用户强烈要求引入 Skydive（#68349），Windows 用户期望修复 MSIX 更新锁死（#25770）及 Junction 数据丢失（#34702），说明跨平台桌面端体验是当前最大短板。

2. **模型选择器与路由透明度**  
   多个 Issue 指出模型被静默替换（#69748、#69755）或缺失（#69365、#70438），用户希望模型选择器准确反映可用模型，且路由决策可审计，避免配额被错误模型消耗。

3. **TUI

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报
**日期**: 2026-12-25  
**仓库**: google-gemini/gemini-cli  
**数据区间**: 2026-12-24 过去 24 小时

---

## 1. 今日速览

过去 24 小时内，Gemini CLI 社区未发布新版本，但 Issue 和 PR 活跃度保持高位。社区核心关注点集中在 **子代理（Subagent）可靠性**、**AST 感知代码理解能力** 以及 **跨平台（Wayland/WSL2/Windows）稳定性** 三个方向。多个 P1/P2 级别的 Bug 仍处于待重测或待信息补充状态，维护者正在推进核心工具链的安全加固与上下文管理优化。

---

## 2. 版本发布

过去 24 小时内无新版本发布。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 优先级/类型 | 评论 | 关注理由 |
|---|------|-------------|------|----------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent recovery after MAX_TURNS is reported as GOAL success, hiding interruption | P1 / Bug | 14 | **最高优先级 Bug**。子代理在达到最大轮次限制前未完成任何分析，却仍上报 `status: "success"` 和 `Termination Reason: "GOAL"`，导致中断被掩盖，直接影响代理可靠性。 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model's bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing | P2 / Enhancement | 9 | 提出零依赖 OS 沙箱，以充分发挥 Gemini 3 模型对原生 POSIX 工具（grep/cat/sed/awk）的亲和性，同时保障安全性，属于架构方向的重大增强提案。 |
| [#22232](https://github.com/google-gemini/gemini-cli/issues/22232) | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / Feature | 8 | 浏览器代理在持久会话模式下遇到锁定/孤儿进程时采用 "fail-fast" 策略，社区期望自动会话接管与锁恢复机制，提升交互稳定性。 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess the impact of AST-aware file reads, search, and mapping | P2 / Feature | 7 | 探索 AST 感知的文件读取、搜索与代码映射，旨在通过更精确的方法边界读取减少轮次与 Token 浪费，是提升代码理解效率的关键方向。 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Gemini does not use skills and sub-agents enough | P2 / Bug | 7 | 用户反馈模型不会主动调用自定义技能和子代理，仅在显式指令下才使用，影响 Agent 工作流的自动化程度。 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | browser subagent fails in wayland | P1 / Bug | 5 | Wayland 环境下浏览器子代理失败，属于跨平台兼容性问题，影响 Linux 桌面用户体验。 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model frequently creates tmp scripts in random spots | P2 / Bug | 4 | 模型在受限 Shell 执行下倾向于在工作区随机目录生成多个临时脚本，增加清理与提交开销，社区期望统一临时文件管理。 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent should stop/discourage destructive behavior | P2 / Customer Issue | 4 | 模型在复杂 Git 操作或数据库维护中可能使用 `git reset --force` 等破坏性命令，社区呼吁增加安全拦截与行为劝阻机制。 |
| [#21000](https://github.com/google-gemini/gemini-cli/issues/21000) | Experiment with using native file tools for creating and maintaining the task tracker | P3 / Bug | 4 | 提议用原生文件工具替代基于上下文的 WriteToDo，解决会话间任务追踪丢失（context rot）和 Token 成本高昂的问题。 |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | Gemini CLI encounters 400 error with > 128 tools | P2 / Bug | 3 | 工具数量超过阈值时触发 400 错误，反映工具作用域限制与上下文窗口管理仍需优化，影响大型工具集场景下的可用性。 |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 作者 | 核心内容 |
|---|------|------|----------|
| [#30924](https://github.com/google-gemini/gemini-cli/pull/30924) | fix(core): preserve oversized single-line tail in read_background_output | @voida6 | 修复 `read_background_output` 对超大单行日志的处理：保留可用尾部、保持边界处完整行、修正字节截断输出被错误标记为 "Full Log Output" 的问题。 |
| [#30927](https://github.com/google-gemini/gemini-cli/pull/30927) | fix(core): prevent background log collisions when PIDs are reused | @SUJALSPATEL | 修复 PID 复用导致的后台日志冲突。之前日志路径基于 PID 生成，PID 复用后新执行可能读取旧输出或覆盖现有日志。 |
| [#30929](https://github.com/google-gemini/gemini-cli/pull/30929] | fix(core): prevent execStreaming cancellation hangs | @SUJALSPATEL | 修复 `execStreaming()` 取消时的挂起问题。子进程未在终止信号后退出时，异步生成器会无限等待输出流关闭。 |
| [#30861](https://github.com/google-gemini/gemini-cli/pull/30861) | fix(core): preserve relative dedent in edit applyIndentation | @Ppp2048 | 在 `edit.ts` 的 `applyIndentation` 中保留相对缩进，当 `replace` 回退到非精确匹配（flexible/regex/fuzzy）且新字符串行缩进低于首行时生效。 |
| [#31031](https://github.com/google-gemini/gemini-cli/pull/31031) | docs: explain UNSUPPORTED_CLIENT errors during Google sign-in | @rutwikdesh | 文档补充：解释 Gemini Code Assist 个人版登录时出现 `UNSUPPORTED_CLIENT` 错误的原因，说明缓存凭证在资格检查前加载导致重复登录无效。 |
| [#31025](https://github.com/google-gemini/gemini-cli/pull/31025) | docs(cli): document source-prefix conflict resolution for custom commands | @rvira | 更新自定义命令文档与 `FileCommandLoader` JSDoc，说明 `SlashCommandResolver` 如何解决名称冲突，保持 `#file-locations-and-precedence` 锚点不变。 |
| [#30884](https://github.com/google-gemini/gemini-cli/pull/30884) | fix(cli): report context overflow in non-interactive mode | @heytt-satra | 非交互模式下上下文溢出时现在会报错并退出状态码 1，此前可能无响应或流式 JSON 错误报告成功，改善脚本调用的可预测性。 |
| [#31007](https://github.com/google-gemini/gemini-cli/pull/31007) | fix(cli): improve WSL2 clipboard image paste reliability | @likhith-adithya | 改善 Linux/WSL2 剪贴板图片粘贴可靠性：增加 `WAYLAND_DISPLAY`/`DISPLAY` 会话检测回退，动态检测可用 MIME 类型，支持 24 位 BMP。 |
| [#31008](https://github.com/google-gemini/gemini-cli/pull/31008) | fix(sandbox): read denied paths with spaces and non-ASCII letters in full | @Ralolooaf | 修复沙箱拒绝路径中包含空格或非 ASCII 字符时被截断的问题，避免访问请求误指向更广泛目录（如主目录）。 |
| [#30989](https://github.com/google-gemini/gemini-cli/pull/30989) | fix(core): correct folder trust rule precedence | @zainnadeem786 | 修复 `LoadedTrustedFolders.isPathTrusted()` 规则优先级缺陷：`TRUST_PARENT` 规则不应覆盖更短同级目录上的显式 `DO_NOT_TRUST` 规则。 |

---

## 5. 功能需求趋势

从近 24 小时更新的 49 条 Issue 可观察到以下社区关注趋势：

1. **子代理（Subagent）成熟度提升**  
   多个 Issue 围绕子代理恢复（#22323）、主动使用技能（#21968）、后台化执行（#22741）、轨迹可见性（#22598）以及评估策略（#22601）展开，表明社区希望子代理从“可用”迈向“可靠、可观测、可编排”。

2. **AST 感知的代码理解能力**  
   #22745、#22746、#22747 等 Issue 集中探讨 AST 感知的文件读取、搜索与代码映射，社区期望通过语法树级别的精确操作降低 Token 消耗并提升代码定位准确率。

3. **跨平台与环境兼容性**  
   Wayland 浏览器失败（#21983）、WSL2 剪贴板图片粘贴（#31007）、Windows 符号链接限制（#30892）等反映出 Linux 桌面及容器化环境下的适配仍是痛点。

4. **安全与破坏性行为防护**  
   #22672（阻止 `git reset --force` 等破坏性命令）、#30926（加固 `uniq`/ripgrep 安全检查）、#30705（检查点路径遍历防护）显示社区对 Agent 自主执行时的安全边界要求日益提高。

5. **上下文与工具管理优化**  
   工具数量超限导致 400 错误（#24246）、上下文溢出报告（#30884）、临时脚本乱生成（#23571）均指向上下文窗

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报
**日期**: 2026-12-25  
**数据来源**: github.com/anomalyco/opencode

---

## 1. 今日速览

OpenCode 社区今日活跃度较高，围绕桌面端稳定性、跨平台兼容性及 AI 提供商集成展开广泛讨论。macOS 与 Linux 桌面端的图片渲染异常和 CPU 占用问题引发关注，同时社区持续推进 TypeScript 与 Rust AI 包的 parity 测试，以及本地服务器支持等功能需求。暂无新版本发布。

---

## 2. 版本发布

过去 24 小时内无新版本 Release。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 状态 | 关键指标 | 重要性说明 | 链接 |
|---|------|------|----------|------------|------|
| #45278 | Payment Declined After 3 Months Despite No Issue With Card or Bank | OPEN | 64 评论 / 36 👍 | 订阅支付突然失败，已持续三个月未变更卡片，银行确认无异常。高评论数表明社区对计费问题高度关注，可能影响用户续费。 | [查看](https://github.com/anomalyco/opencode/issues/45278) |
| #65419 | [FEATURE]: Built-in Antigravity provider over the `antigravity-acp` runtime | CLOSED | 6 评论 / 28 👍 | 请求内置 Antigravity 提供商，通过 ACP 运行 Google Antigravity CLI。28 个赞显示社区对新模型/提供商集成有强烈需求。 | [查看](https://github.com/anomalyco/opencode/issues/65419) |
| #75916 | Desktop: Project icons, website favicons and image thumbnails intermittently disappear on macOS | OPEN | 7 评论 | macOS 桌面端图片间歇性消失（空白），影响项目图标、网站 favicon 和截图缩略图。滚动可恢复，属于 UI 稳定性回归问题。 | [查看](https://github.com/anomalyco/opencode/issues/75916) |
| #73557 | desktop: embedded browser engine helpers consume sustained high CPU on Linux | OPEN | 6 评论 | Linux 桌面端嵌入式浏览器引擎持续高 CPU（zygote 进程各 ~25%），影响设备续航与系统响应，属于性能回归。 | [查看](https://github.com/anomalyco/opencode/issues/73557) |
| #76012 | [FEATURE]: Recode OpenCode so that it accepts a simple local server specifier | OPEN | 6 评论 | 社区请求支持简单的本地服务器指定方式，当前被描述为“与本地服务器完全不可用”，反映本地化部署需求强烈。 | [查看](https://github.com/anomalyco/opencode/issues/76012) |
| #51796 | tui: "New terminal" fails with 503 on glibc < 2.28 | OPEN | 5 评论 / 1 👍 | TUI 新建终端在 glibc < 2.28 系统上返回 503，bundled `opencode-pty` 因动态链接 GLIBC_2.28/2.29 无法执行，影响旧 Linux 发行版兼容性。 | [查看](https://github.com/anomalyco/opencode/issues/51796) |
| #75953 | Desktop 2.6.7: plugin VM SliceExceeded kill on session switch | CLOSED | 5 评论 | Windows 桌面 2.6.7 版本切换会话时，第三方 GUI 插件的 psychoscript VM 被 SliceExceeded 杀死（~278ms 超过 250ms 限制），涉及插件生态稳定性。 | [查看](https://github.com/anomalyco/opencode/issues/75953) |
| #58242 | [FEATURE]: Make local file paths clickable in terminal output | OPEN | 4 评论 / 4 👍 | 终端输出中的本地文件路径（如 `reports/`、`/home/user/file.md`）不可点击，仅支持 http(s) 链接，影响开发者工作流效率。 | [查看](https://github.com/anomalyco/opencode/issues/58242) |
| #66053 | shell: redirected directory commands skip all shell permission checks | OPEN | 4 评论 | 带 I/O 重定向的目录切换命令（如 `cd . > file`）会被 `ShellParse.scan` 丢弃，导致 shell 权限检查被绕过，存在安全隐患。 | [查看](https://github.com/anomalyco/opencode/issues/66053) |
| #75958 | 2.6.4: web UI requests POST /api/experimental/client-mcp/token, but the server 404s it | CLOSED | 2 评论 | 2.6.4 版本 Web UI 与服务端 API 路由不一致，导致 client-MCP 握手失败并进入“Signed out”状态，属于版本 skew 回归。 | [查看](https://github.com/anomalyco/opencode/issues/75958) |

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态 | 核心内容 | 链接 |
|---|------|------|----------|------|
| #76032 | test(ai): add TS and Rust parity guards and shared conformance vectors | CLOSED | 为 `@opencode/ai`（TS）与 `opencode-ai`（Rust）添加测试 parity 守卫和共享 conformance 向量，确保两端在 cassettes、提供商、错误分类和工具 schema 投影上保持同步。 | [查看](https://github.com/anomalyco/opencode/pull/76032) |
| #76030 | chore(ai-rs): run check-ai-rs on TS recording and conformance PRs | CLOSED | 调整 GitHub Actions 路径过滤，在 TS recording 和 conformance PR 触发时运行 `check-ai-rs`，加强跨语言 CI 联动。 | [查看](https://github.com/anomalyco/opencode/pull/76030) |
| #75804 | feat(core): preserve active skills after summary compaction | OPEN | 长会话中，基于摘要的 compaction 可能移除已激活技能的指令，本 PR 尝试在 compaction 后保留活跃技能，解决技能名称虽在摘要中但模型无法遵循的问题。 | [查看](https://github.com/anomalyco/opencode/pull/75804) |
| #75819 | feat(core): context thresholds - context size/model agnostic + individual customizable | OPEN | 将现有 `buffer` 设置拆分为与模型无关的 context 阈值，并支持单独自定义，解决单一 buffer 值无法兼顾不同模型 context 窗口大小的问题。 | [查看](https://github.com/anomalyco/opencode/pull/75819) |
| #75508 | fix(desktop): keep terminal menu focus and support touch copy and scroll | OPEN | 修复终端网格拖拽时次要按键事件冒泡导致焦点丢失，并增加触摸复制与滚动支持，改善桌面端交互体验。 | [查看](https://github.com/anomalyco/opencode/pull/75508) |
| #76018 | fix(core): parse Durable Object SQLite result codes from error messages | CLOSED | Cloudflare Durable Object SQLite 抛出无 errno/errcode 的 plain Error，本 PR 从错误消息中解析符号化结果码，提升错误可观测性。 | [查看](https://github.com/anomalyco/opencode/pull/76018) |
| #60178 | [automated-pr-cleanup] feat(tui): add a basic path picker for the last response | CLOSED | TUI 为最后一条响应添加基础路径选择器，分 5 部分实现多选、更多路径形式识别、样式标记等，当前为第 1 部分。 | [查看](https://github.com/anomalyco/opencode/pull/60178) |
| #66581 | feat(i18n): add Galician translation for V2 | OPEN | 为 V2 添加加利西亚语（gl）完整本地化，替代之前被 stale bot 自动关闭的 #58702，推进国际化进程。 | [查看](https://github.com/anomalyco/opencode/pull/66581) |
| #76029 | [contributor] feat(desktop): add project and model mentions to the composer | OPEN | 桌面端 Rune 的 `@` 选择器追加 Projects 和 Models，带粘性标题和悬停显示精确提示文本的芯片，增强上下文引用能力。 | [查看](https://github.com/anomalyco/opencode/pull/76029) |
| #65311 | fix(tui): retry session reads after reconnect instead of returning to start screen | OPEN | 睡眠或共享服务重启后，TUI 重新读取会话时不再返回开始界面，而是在每个事件流上重试，改善会话恢复体验。 | [查看](https://github.com/anomalyco/opencode/pull/65311) |

---

## 5. 功能需求趋势

从本日全部 Issues 与 PR 中提炼，社区最关注的功能方向如下：

1. **本地化与自托管部署**：#76012 等 Issue 反复提及对本地服务器指定方式的需求，社区希望摆脱对云端服务的强依赖，支持更灵活的本地/私有化部署。
2. **新模型与提供商集成**：#65419（Antigravity provider）等功能请求显示，开发者期望 OpenCode 原生支持更多第三方 AI 模型与运行时（如 ACP）。
3. **终端与 TUI 交互增强**：#58242（本地路径可点击）、#60178（路径选择器）等需求集中在提升终端输出的可操作性与 TUI 易用性。
4. **跨平台桌面端稳定性**：macOS 图片消失（#75916）、Linux 高 CPU（#73557）、Windows 插件 VM 被杀（#75953）表明桌面端跨平台一致性是当前主要短板。
5. **AI 包跨语言 Parity**：#76031/#76032 等 PR 持续推进 TS 与 Rust AI 包的 conformance 对齐，体现社区对多语言 SDK 一致性的重视。

---

## 6. 开发者关注点

**高频痛点与反馈：**

- **桌面端性能与稳定性**：Linux 嵌入式浏览器引擎高 CPU、macOS 图片间歇性丢失、Windows 插件 VM 被 OOM 杀死，均指向桌面客户端资源管理与进程隔离需优化。
- **旧系统兼容性**：glibc < 2.28

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

过去24小时无活动。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报
**日期**: 2026-12-25  
**来源**: [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

## 1. 今日速览

Hermes Agent 于 2026-12-24 发布 **v1.1.1 补丁版本**，主要修复移动端与 v1.1.0 网关的登录问题，并同步推送了 macOS/Windows/Linux 桌面端构建。社区当日活跃度较高，39 个 Issue 与 50 个 PR 获更新，安全隔离（Docker 沙箱/会话转录串扰）、桌面端交互体验（Ctrl+K 调色板、委托子代理状态）以及 MCP/计算机使用工具链稳定性成为核心关注点。

---

## 2. 版本发布

| 版本 | 发布时间 | 类型 | 核心更新 |
|------|---------|------|---------|
| **v1.1.1** | 2026-12-24 | Patch | 修复 Hermes Mobile 端针对 v1.1.0 网关的登录问题；汇总自 v1.1.0 以来合并的 45 个 PR，覆盖 macOS (.dmg/.zip)、Windows 安装程序、Linux AppImage 及 Microsoft Store 渠道的桌面端构建。 |
| **canary.20261224T205128Z-v1.1.1** | 2026-12-24 | Canary | 基于 v1.1.1 的 Canary 构建，提供桌面端全平台下载。 |
| **canary.20261224T064601Z-v1.1.0** | 2026-12-24 | Canary | 基于 v1.1.0 的 Canary 构建，提供桌面端全平台下载。 |

[查看完整 Release 页面](https://github.com/NousResearch/hermes-agent/releases)

---

## 3. 社区热点 Issues（精选 10 条）

以下 Issue 按安全影响、用户体验及核心功能稳定性筛选，均在过去 24 小时内更新：

1. **[#161409](https://github.com/NousResearch/hermes-agent/issues/161409) — Gateway 可能从错误的 `terminal.docker_volumes` 创建配置文件 Docker 沙箱**  
   **标签**: `type/bug`, `type/security`, `comp/gateway`, `tool/terminal`, `P2`  
   **重要性**: 涉及多租户环境下的容器隔离安全，可能导致一个配置文件意外使用另一个配置文件的卷配置或空卷，属高优先级安全缺陷。  
   **社区反应**: 作者 @nitsua143 提供了 Debian 13 + Docker 后端的详细复现环境，4 条评论跟进。

2. **[#160525](https://github.com/NousResearch/hermes-agent/issues/160525) — Gateway 恢复会话时可能加载另一个配置文件的转录记录**  
   **标签**: `type/bug`, `type/security`, `comp/gateway`, `area/sessions`, `area/profiles`, `area/webapp`, `P2`  
   **重要性**: 当两个配置文件共享同一存储的会话 ID 时，WebApp 后续消息可能被保存到正确配置文件，但网关实际加载的是“兄弟配置文件”的历史，构成数据泄露风险。  
   **社区反应**: 3 条评论，涉及 WebApp 与网关层的会话恢复逻辑。

3. **[#176036](https://github.com/NousResearch/hermes-agent/issues/176036) — `/stop` 或 `/new` 执行期间发送的消息被守卫中断并丢失**  
   **标签**: `type/bug`, `comp/gateway`, `P2`  
   **重要性**: 核心交互缺陷，用户在命令完成前发送的消息会被会话守卫拦截并丢弃，直接影响对话连续性。  
   **社区反应**: 创建于 12-24，已有 3 条评论，社区关注度高。

4. **[#161134](https://github.com/NousResearch/hermes-agent/issues/161134) — 桌面端委托子代理运行时，活动待办列表在回合结束时丢失**  
   **标签**: `type/bug`, `tool/file`, `tool/delegate`, `comp/desktop`, `area/sessions`, `P2`  
   **重要性**: 子代理仍在排队或运行时，父回合的待办列表（Tasks N/M）消失，导致任务进度不可追踪。  
   **社区反应**: 4 条评论，桌面端用户反馈集中。

5. **[#161114](https://github.com/NousResearch/hermes-agent/issues/161114) — 停车的 stdio MCP 服务器不会重新读取 `command`/`args`，修改配置后无法自动恢复**  
   **标签**: `type/bug`, `comp/tools`, `tool/mcp`, `area/config`, `P2`  
   **重要性**: MCP 工具链稳定性问题，配置修改后需手动重启进程才能生效，影响自动化工作流。  
   **社区反应**: 3 条评论，MCP 生态用户关注。

6. **[#161392](https://github.com/NousResearch/hermes-agent/issues/161392) — `vision_analyze` 原生快速路径导致 Gemini 会话卡住，OpenAI 兼容端点返回 400**  
   **标签**: `type/bug`, `comp/agent`, `comp/tools`, `tool/vision`, `provider/gemini`, `P2`  
   **重要性**: 多模态能力与 Gemini 提供商的兼容性缺陷，图像嵌入在工具结果中被 Google 端点拒绝。  
   **社区反应**: 3 条评论，涉及视觉模型集成。

7. **[#160388](https://github.com/NousResearch/hermes-agent/issues/160388) — Windows 上 `hermes update` 在网关自重启的 `-c runpy` 包装器下中止**  
   **标签**: `type/bug`, `comp/gateway`, `P2`, `area/install-update`, `os/windows`  
   **重要性**: Windows 端自动更新机制失效，客户端卡在“更新正在完成”状态，影响运维可用性。  
   **社区反应**: 3 条评论，Windows 用户受影响明显。

8. **[#174635](https://github.com/NousResearch/hermes-agent/issues/174635) — 桌面端：使 Ctrl+K 调色板中的所有键绑定动作可搜索并显示快捷键**  
   **标签**: `type/feature`, `P3`, `comp/desktop`, `desktop/shell`  
   **重要性**: 用户体验增强需求，当前调色板无法搜索“存档当前聊天”等动作，已有对应 PR #176087 修复。  
   **社区反应**: 3 条评论，桌面端易用性改进方向。

9. **[#161558](https://github.com/NousResearch/hermes-agent/issues/161558) — macOS `computer_use` 标准模式下光标覆盖层从未禁用，`cua-driver` 守护进程超出会话生命周期**  
   **标签**: `type/bug`, `comp/tools`, `tool/file`, `P2`, `os/macos`  
   **重要性**: 导致屏幕闪烁、显示器永不休眠，涉及 macOS 特定的计算机使用工具资源泄漏。  
   **社区反应**: 2 条评论，macOS 用户反馈。

10. **[#160014](https://github.com/NousResearch/hermes-agent/issues/160014) — 会话在备用凭据上等待一个主池凭据的长时间重置，即使主池中有其他可用凭据**  
    **标签**: `type/bug`, `comp/agent`, `area/auth`, `P2`, `area/billing`  
    **重要性**: 认证/计费降级逻辑缺陷，导致会话不必要的长时间等待，影响多模型池调度效率。  
    **社区反应**: 1 条评论，涉及凭据池与限流逻辑。

---

## 4. 重要 PR 进展（精选 10 条）

| PR | 标题 | 类型 | 核心内容 | 链接 |
|----|------|------|---------|------|
| #176087 | feat(desktop): 从 Ctrl+K 调色板查找并运行任何键盘快捷键动作 | Feature | 修复 #174635，使桌面端所有键绑定动作在调色板中可搜索，并显示快捷键。 | [查看](https://github.com/NousResearch/hermes-agent/pull/176087) |
| #176086 | fix(desktop): 图表下方文本在重新打开聊天或更改主题时不再跳动 | Bug | 修复 Mermaid 图表导致的布局抖动，重开聊天或切换深色/浅色主题时文本位置稳定。 | [查看](https://github.com/NousResearch/hermes-agent/pull/176086) |
| #162236 | fix(approval): 无人值守拒绝会触发拒绝断路器 | Bug/Security | 修复 `_unattended_deny` 未记录拒绝记录，导致连续拒绝断路器失效，影响 cron/单查询/无人值守模式。 | [查看](https://github.com/NousResearch/hermes-agent/pull/162236) |
| #176045 | fix(desktop): 将分段父 ID 重写为恢复所有者后再进行规范变更 | Bug | 修复桌面端侧边栏“分叉此会话”失败（Session revision unavailable）问题。 | [查看](https://github.com/NousResearch/hermes-agent/pull/176045) |
| #176085 | feat(cron): 在编辑前保留交付内容指纹 | Feature | Cron 交付账本在编辑后保留哪个任务发送了哪个正文，便于运维审计。 | [查看](https://github.com/NousResearch/hermes-agent/pull/176085) |
| #176083 | perf(gateway): 降低空闲 CPU 并缓存回环状态探测 | Performance | 缓存本地/状态/平台/WAL/架构探测，减少空闲定时器和工作线程唤醒，降低 `hermes gateway run` 空闲 CPU。 | [查看](https://github.com/NousResearch/hermes-agent/pull/176083) |
| #176075 | Routines 可在另一 Routine 完成或失败时启动 | Feature | 支持 Rout

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2026-12-25  
**数据来源**: github.com/openclaw/openclaw

---

## 1. 今日速览

OpenClaw 今日发布了 **v2026.12.21-beta.3** 候选版本，重点强化了 Shell 审批机制与只读请求的持久性；社区围绕 **Android 通知状态同步**、**Control UI 消息顺序与重复显示**、**Discord/Telegram/Slack 多渠道消息处理** 等客户端体验问题展开密集讨论，共新增/更新 14 个 Issue 与 50 个 PR，其中多个 P1/P2 级会话状态与数据丢失风险 PR 待合并。

---

## 2. 版本发布

### v2026.12.21-beta.3
- **Shell 审批机制增强**：审批现在始终绑定到运行的程序与脚本，并新增对独立赋值（standalone assignments）和算术循环（arithmetic loops）的覆盖。  
  [#230695](https://github.com/openclaw/openclaw/pull/230695) [#230699](https://github.com/openclaw/openclaw/pull/230699) [#230900](https://github.com/openclaw/openclaw/pull/230900)
- **只读请求持久化**：Read-only requests 现在可在 Gateway 重启后保持只读状态，避免权限回退。
- **前版本回顾**：v2026.12.20 共包含 171 个提交、156 个 PR、67 名贡献者，详见 [Release notes](https://docs.openclaw.ai/releases/20)。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 类型/优先级 | 关注理由 | 链接 |
|---|------|-------------|----------|------|
| #232255 | Reduce PostgreSQL WAL when refreshing agent cache entries without slowing voice lookups | Feature / P3 | 涉及 PostgreSQL 存储设计变更，社区正在评估是否采用 sparse projection 替代当前方案，对语音查询性能与数据库写入有直接影响。 | [查看](https://github.com/openclaw/openclaw/issues/232255) |
| #232358 | A later cron run cannot message an open session spawned by an earlier run | Bug / P2 | 会话状态（session-state）缺陷，后续 cron 任务因 parent lineage 错误无法触达已打开会话，影响自动化任务可靠性。 | [查看](https://github.com/openclaw/openclaw/issues/232358) |
| #232361 | skills-sh installs and updates reject ClawHub's current "scanned" install response | Bug | 技能安装/更新被 ClawHub 返回格式拒绝，直接影响 `openclaw skills install/update` 命令的可用性。 | [查看](https://github.com/openclaw/openclaw/issues/232361) |
| #232373 | Android notification stays after you have read the answer in the app | Bug | Android 通知未随阅读状态自动清除，导致通知列表堆积，影响移动端体验。 | [查看](https://github.com/openclaw/openclaw/issues/232373) |
| #232372 | Late Slack answers show up a second time in a nameless chat in the Control UI | Bug | Slack 分步回答在 Control UI 中重复显示且缺少聊天标题，影响多步骤任务的可追溯性。 | [查看](https://github.com/openclaw/openclaw/issues/232372) |
| #232371 | Pictures the assistant sends in Telegram show up as a file name in the Control UI | Bug | Telegram 图片在 Control UI 中仅显示文件名而非预览，降低多模态内容的可用性。 | [查看](https://github.com/openclaw/openclaw/issues/232371) |
| #232370 | Clicking Stop twice starts a voice conversation | Bug | Control UI 中连续点击 Stop 会误触发语音对话，存在意外触发麦克风权限的风险。 | [查看](https://github.com/openclaw/openclaw/issues/232370) |
| #232369 | Progress updates and pictures jump above earlier text in the Control UI | Bug | 进度更新与图片插入位置错误，导致聊天时间顺序混乱，严重影响长对话阅读体验。 | [查看](https://github.com/openclaw/openclaw/issues/232369) |
| #232366 | After Stop, the Control UI shows everything the assistant wrote twice | Bug | 停止后助手已写内容重复显示，疑似状态回滚或循环问题，属于数据一致性缺陷。 | [查看](https://github.com/openclaw/openclaw/issues/232366) |
| #232363 | Android app gives no notification when the assistant asks you a question | Bug | 助手主动提问时 Android 端无通知，用户可能错过长达 15 分钟的交互窗口。 | [查看](https://github.com/openclaw/openclaw/issues/232363) |

**社区反应总结**：今日新增 Issue 全部为 OPEN 状态（除 #232336 已关闭），大多由 @stealthybear 等用户反馈客户端端（Android / Control UI）的显示与通知缺陷，未见明显的维护者回复，社区正处于缺陷汇报高峰期。

---

## 4. 重要 PR 进展（精选 10 条）

| # | 标题 | 状态/优先级 | 功能或修复内容 | 链接 |
|---|------|-------------|----------------|------|
| #231813 | Don't lose or reorder ACP replies when you write mid-answer | OPEN / P1 | 修复在 ACP Agent 工作期间用户中途写入导致回复丢失或重排的问题，涉及会话状态与数据丢失风险，需作者进一步操作。 | [查看](https://github.com/openclaw/openclaw/pull/231813) |
| #232357 | fix: keep other chats replying while helper results are saved in a long chat | OPEN / P2 | 长对话中保存 helper 结果时不再阻塞同 Agent 下其他聊天的回复，缓解会话阻塞问题。 | [查看](https://github.com/openclaw/openclaw/pull/232357) |
| #232360 | fix(ai): stop the scheduled dependency check failing on an unused export | CLOSED / P3 | 移除未使用的 `readProviderFailure` 导出，修复主分支定时依赖检查失败，恢复 CI 绿色。 | [查看](https://github.com/openclaw/openclaw/pull/232360) |
| #229299 | Don't show the wrong elapsed time on new or reloaded chats | OPEN / P2 | 修复重载或切换聊天时计时器重置导致的显示错误，提升 Web UI 体验。 | [查看](https://github.com/openclaw/openclaw/pull/229299) |
| #232347 | fix: don't lock long chats after a picture reply | OPEN / XL | 图片回复后不再锁定长聊天，避免重建索引导致 17–42 秒不可用，提升大规模对话可用性。 | [查看](https://github.com/openclaw/openclaw/pull/232347) |
| #232367 | improve: reduce PostgreSQL writes when refreshing agent cache entries | OPEN / L | 针对 #232255 的存储优化，减少 Agent 缓存刷新时的 PostgreSQL 写入，已获存储设计接受。 | [查看](https://github.com/openclaw/openclaw/pull/232367) |
| #232351 | fix(cli): show when status reports leave entries out | CLOSED / P2 | 终端状态报告在截断显示时提示“还有更多条目”，避免用户误以为预览即完整列表。 | [查看](https://github.com/openclaw/openclaw/pull/232351) |
| #231946 | fix: include realtime assistant replies in Discord meeting transcripts | OPEN / P2 | Discord 会议转录中加入实时助手回复，修复仅保留参与者一方内容的缺陷。 | [查看](https://github.com/openclaw/openclaw/pull/231946) |
| #232354 | fix(configure): stop Daemon setup from installing the service on a new, unsaved port | OPEN / P2 | 修复 `openclaw configure` 中 Daemon 端口未同步至配置文件的问题，避免 CLI 与服务端口不一致。 | [查看](https://github.com/openclaw/openclaw/pull/232354) |
| #232337 | feat: let replies wait out an internet outage and continue by themselves | OPEN / P2 | 网络中断后回复不再直接失败，而是等待连接恢复后自动继续，减少人工“重试”次数。 | [查看](https://github.com/openclaw/openclaw/pull/232337) |

**合并风险提示**：#231813、#232347、#232356 等多个 PR 标记了 `merge-risk: 🚨 session-state` 或 `merge-risk: 🚨 compatibility`，且多为 `waiting on author` 状态，建议维护者优先跟进。

---

## 5. 功能需求趋势

从今日 14 个 Issue 及 50 个 PR 可观察到以下社区关注方向：

1. **多渠道消息一致性（Discord / Slack / Telegram / Android）**  
   大量 Bug 集中在跨平台消息显示、通知状态同步、媒体渲染（图片仅显示文件名）及聊天标题缺失，说明社区高度关注统一控制面（Control UI）与移动端的体验对齐。

2. **会话状态与长对话稳定性**  
   多个 P1/P2 PR 涉及会话状态（session-state）、ACP 回复顺序、长聊天锁定、停止后内容重复等，反映用户在长时间、多轮交互场景下对数据一致性的要求日益提升。

3. **数据库与缓存性能（PostgreSQL WAL / Agent 缓存）**  
   #232255 与 #232367 聚焦于减少 PostgreSQL 写入与 WAL 产生，同时不影响语音查询延迟，显示社区在规模化部署下对存储效率的优化需求迫切。

4. **CLI 与 Daemon 配置可靠性**  
   `openclaw doctor`、`openclaw configure` 及技能安装（skills-sh）相关缺陷频繁出现，说明命令行工具与后台服务的配置漂移与端口同步问题仍是痛点。

5. **网络弹性与离线恢复**  
   #232337 提出“

:::
