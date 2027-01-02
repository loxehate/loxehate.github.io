---
title: "AI CLI 工具社区动态日报"
published: 2027-01-02
report: "ai-cli"
tags:
  - radar
---
# AI CLI 工具社区动态日报 2027-01-02

> 生成时间: 2027-01-02 00:00 UTC | 覆盖工具: 8 个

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

# AI CLI 工具生态横向对比分析报告（2027-01-02）

## 1. 生态全景

AI CLI 工具生态正处于从“单一对话助手”向“多代理、多平台、安全可控的开发操作系统”演进的关键期。各主流工具均未在 2027-01-02 发布稳定大版本，但夜间版与预览版持续迭代，社区活动集中在稳定性修复、权限沙箱、跨平台体验及计费透明度四个维度。安全误报与权限绕过成为普遍性痛点，反映出代理式编程（Agentic Coding）在实际工程落地中对可信度与可控性的要求正在快速提升。整体呈现“功能扩张与基础设施加固并行”的特征，头部工具开始向桌面端原生客户端、P2P 多设备协作及 AST 感知代码理解等深水区迈进。

## 2. 各工具活跃度对比

| 工具 | 仓库 | Issues 更新 | PR 更新 | 最新 Release | 发布频次/形态 |
|------|------|-------------|---------|--------------|---------------|
| Claude Code | anthropics/claude-code | 50 条 | 1 条 | 无新版本 | 稳定版为主，近期无发布 |
| OpenAI Codex | openai/codex | 50 条 | 0 条 | 无新版本 | 稳定版为主，近期无发布 |
| Gemini CLI | google-gemini/gemini-cli | 50 个 | 30 个 | v0.76.0-nightly.20270101 | 夜间版高频迭代 |
| OpenCode | anomalyco/opencode | 多条（10+ 热点） | 10 条 | cli-rs-v0.1.0-preview.12 | 原生客户端预览版 |
| Hermes | NousResearch/hermes-agent | 17 条 | 10 条 | v1.1.3 稳定版 | 稳定版 + Canary 构建 |
| Deepseek Harness | deepseek-ai/deepseek-harness | 0 条 | 0 条 | v0.4.1-alpha.2 | Alpha 版本，低频发布 |
| DeepSeek Reasonix | esengine/DeepSeek-Reasonix | 0 条 | 0 条 | 无 | 过去 24 小时无活动 |

**数据读取要点**：Gemini CLI 与 OpenCode 的 PR 活跃度显著高于其他工具，分别有 30 个和 10 个 PR 更新，表明两者正处于代码层面的快速迭代期；Claude Code 与 OpenAI Codex 虽 Issue 数量相当（各 50 条），但 PR 几乎停滞，社区反馈以 Bug 报告与功能请求为主，维护方合并节奏偏保守；DeepSeek Reasonix 与 Deepseek Harness 近 24 小时无社区代码活动，处于低活跃或版本间歇期。

## 3. 共同关注的功能方向

多个工具社区在以下方向上存在高度重叠的需求：

| 共同方向 | 涉及工具 | 具体诉求 |
|---------|---------|---------|
| **安全沙箱与权限细粒度控制** | Claude Code、Gemini CLI、OpenCode、Hermes | Claude Code 要求密码输入 opt-in 例外与后台子代理 Bash 权限提示；Gemini CLI 加固 `Deny gha-creds` 规则与敏感路径阻断；OpenCode 关注计划模式被绕过与内容过滤后会话恢复；Hermes 修复配置文件原地编辑审核绕过 |
| **跨平台与桌面端体验一致性** | Claude Code、OpenAI Codex、Gemini CLI、OpenCode | Claude Code 需跨平台 Passkey 登录；Codex 修复 macOS 快捷键、Windows 沙箱泄漏、Wayland 兼容；Gemini CLI 修复 WSL2 图片粘贴与 Wayland 浏览器子代理；OpenCode 发布 Rust 原生终端客户端并修复 Windows/macOS 网络体停滞 |
| **计费/额度透明度与 Token 效率** | Claude Code、OpenAI Codex、OpenCode | Claude Code 用户质疑 2x 额度是否生效；Codex 集中反馈积分过期时区不明、8 秒异常消耗及 CLI Token 放大；OpenCode 针对 CJK 文本 Token 估算不足进行校准 |
| **子代理/多代理可靠性** | Claude Code、Gemini CLI、OpenCode、Hermes | Claude Code 关注用户层 `prompt.attachment` 钩子失效；Gemini CLI 修复子代理 `MAX_TURNS` 状态误报与主动调用不足；OpenCode 处理自动压缩死锁与会话恢复；Hermes 修复 Kanban 长时间运行崩溃 |
| **移动端与多设备协作** | OpenCode、Hermes、Deepseek Harness | OpenCode 推进桌面端 P2P 配对与 mDNS 局域网发现；Hermes 需移动端 SSE 实时推送与单主聊天架构；Deepseek Harness 适配移动端键盘与长草稿输入 |

## 4. 差异化定位分析

| 工具 | 功能侧重 | 目标用户 | 技术路线 |
|------|---------|---------|---------|
| **Claude Code** | 安全合规、IDE/GitHub 生态集成、企业级权限管理 | 企业开发团队、合规敏感场景 | 基于 Anthropics 模型的闭源 CLI，强调安全分类器与钩子插件体系 |
| **OpenAI Codex** | 跨平台桌面端、MCP 插件生态、远程语音/计算机使用 | 个人开发者、AI 原生应用构建者 | OpenAI 模型生态，桌面 App + CLI 双轨，侧重 Computer Use 与远程协作 |
| **Gemini CLI** | AST 感知代码理解、子代理编排、安全沙箱 | 高级代码 Agent 用户、Linux/WSL 开发者 | Google Gemini 模型，夜间版快速迭代，侧重上下文压缩与代码结构化理解 |
| **OpenCode** | 原生桌面客户端（Rust）、P2P 多设备协作、多模态内容块 | 追求性能与本地化的开发者、多设备用户 | Rust 编写原生终端客户端，自建服务端，侧重本地优先与端到端互联 |
| **Hermes** | 桌面端 UX、移动端镜像、市场/插件目录、技能系统 | 桌面端重度用户、移动端辅助场景 | Electron 桌面端 + CLI + Docker，侧重会话管理与代理市场生态 |
| **Deepseek Harness** | 多模态搜索、会话生命周期、侧栏文件编辑 | AI Agent 平台构建者、中文场景用户 | Alpha 阶段，侧重多模态检索与会话资源治理 |
| **DeepSeek Reasonix** | （无近期活动） | 未知 | 处于停滞或低调开发阶段 |

## 5. 社区热度与成熟度

- **最高活跃度**：Gemini CLI（30 个 PR + 50 个 Issue，夜间版持续发布）和 OpenCode（10 个 PR + 原生客户端预览版）处于快速迭代阶段，代码层面变更密集，适合愿意尝试前沿特性的开发者。
- **高反馈、低合并**：Claude Code 与 OpenAI Codex 各有 50 条 Issue 更新，但 PR 分别仅 1 条和 0 条，说明社区问题反馈强烈，但官方合并节奏偏保守，可能更多依赖内部发布周期。
- **稳定版维护期**：Hermes 刚发布 v1.1.3 稳定版（汇总 1,691 个 PR），社区聚焦于 P2/P3 级缺陷修复与移动端体验补完，整体处于成熟产品的补丁维护期。
- **低活跃/早期阶段**：Deepseek Harness 仅发布 Alpha 版且无社区 PR/Issue 更新；DeepSeek Reasonix 过去 24 小时完全无活动，两者均处于早期探索或维护间歇期，生态成熟度较低。

## 6. 值得关注的趋势信号

### 对开发者与技术决策者的参考价值

1. **安全与权限成为选型首要门槛**  
   Claude Code 的 Amazon 误屏蔽、Gemini CLI 的凭据泄露修复、OpenCode 的计划模式绕过等问题集中爆发，表明代理式工具的“可信执行”已超越单纯模型能力，成为工程落地的核心约束。选型时应重点评估目标工具的沙箱策略、权限审计与误报申诉机制。

2. **原生桌面客户端成为标配**  
   OpenCode 发布 Rust 原生终端客户端、Claude Code 推动跨平台 Passkey、Codeix 修复 macOS/Windows 桌面端缺陷，显示纯 Web 或纯终端 CLI 已无法满足开发者对系统级集成（快捷键、剪贴板、通知、多设备协作）的期待。

3. **多代理编排从“可用”转向“可靠”**  
   Gemini CLI 的子代理状态修复、Hermes 的 Kanban 崩溃修复、OpenCode 的自动压缩死锁排查，均指向多代理工作流在长上下文、并发与状态恢复方面的稳定性挑战。生产环境引入多代理前，需重点验证其在异常中断下的恢复能力。

4. **计费透明度是用户信任的关键**  
   Codex 的积分过期与异常消耗、Claude Code 的 2x 额度质疑，反映出 AI CLI 的计费模型尚未建立足够透明的使用日志与预警机制。企业采购时应要求供应商提供细粒度 Token/额度消耗审计日志。

5. **跨平台与本地优先是下一竞争点**  
   WSL2、Wayland、Windows 沙箱、mDNS 局域网发现等问题频繁出现，说明工具在非原生 Linux 环境下的体验仍有短板。面向混合操作系统团队的选型，应优先考虑跨平台 CI 验证充分的工具。

6. **中文与 CJK 场景尚未被充分重视**  
   OpenCode 专门为 CJK 文本修复 Token 估算，而其他工具鲜有相关讨论，暗示中文开发者在上下文管理、搜索与输入体验上

---

## 各工具详细报告

:::details{title="Claude Code" repo="anthropics/claude-code"}

## Claude Code Skills 社区热点

> 数据来源: [anthropics/skills](https://github.com/anthropics/skills)

# Claude Code Skills 社区热点报告（截止 2027-01-02）

## 1. 热门 Skills 排行

基于 PR 讨论活跃度与更新频率，以下为社区关注度最高的 8 个 Skills 相关 PR：

| 排名 | PR | 功能简述 | 社区讨论热点 | 状态 | 链接 |
|------|------|----------|--------------|------|------|
| 1 | #1742 fix(mcp-builder): support mcp>=2 streamable_http_client import and custom headers | 修复 `mcp-builder` Skill 兼容 MCP 2.0+ 的 `streamable_http_client` 重命名及自定义 HTTP 头配置 | MCP 协议版本迭代导致官方 Skill 失效，开发者亟需适配新版客户端与头部认证机制 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1742) |
| 2 | #1298 fix(skill-creator): isolate trigger evals and handle Windows and runtime failures | 修复 `skill-creator` 的触发评估机制，解决 Windows 下管道选择失效、运行时失败误判为非触发等问题 | 技能创建工具本身的稳定性与跨平台兼容性是社区痛点，直接影响新 Skill 落地效率 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1298) |
| 3 | #1245 Add notion-spec-to-implementation and quantitative-resume-auditor skills | 新增两个 Skill：Notion 规格转实现计划（自动拆解任务与验收标准）和定量简历审计师 | 企业级文档转代码与简历结构化分析需求明显，代表社区向“产品交付自动化”延伸 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/1245) |
| 4 | #525 Add pyxel skill for retro game development | 为 `example-skills` 市集插件添加 Pyxel 复古游戏开发 Skill，涵盖像素图、精灵动画、地图、声音等 | 游戏开发领域的垂直 Skill 开始进入官方仓库，显示社区对创意编程与娱乐类自动化的兴趣 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/525) |
| 5 | #2215 fix(slack-gif-creator): convert ndarray frames to RGB in add_frame | 修复 Slack GIF 创建器中 NumPy 数组帧未转 RGB 导致保存崩溃的问题 | 多媒体内容生成 Skill 的边缘情况修复持续受到关注，说明该类 Skill 已进入实际使用阶段 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2215) |
| 6 | #2214 fix(web-artifacts-builder): hold react-resizable-panels to major 3 | 锁定 `web-artifacts-builder` 依赖的 `react-resizable-panels` 为 v3 主版本，避免 v4 导出变更造成的兼容性断裂 | Web 工件构建器的依赖管理与前端生态破坏性更新适配是持续运维热点 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2214) |
| 7 | #2212 fix(pdf): keep fillable fields whose widgets are /Kids children | 修复 PDF 填充字段提取逻辑，保留嵌套在 `/Kids` 下的文本/选择字段，避免误丢非单选字段 | 文档处理类 Skill（PDF/DOCX/PPTX）的字段提取准确性是企业文档自动化的核心诉求 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2212) |
| 8 | #2211 fix(mcp-builder): report incomplete evaluation runs instead of scoring or crashing on them | 修复 `mcp-builder` 评估循环对非 `tool_use` 状态的处理，改为报告不完整运行而非打分或崩溃 | MCP 构建与评估流程的鲁棒性直接影响自动化技能的可信度，社区对评估机制完善度要求高 | OPEN | [查看 PR](https://github.com/anthropics/skills/pull/2211) |

> **注意**：上述所有 PR 均处于 `OPEN` 状态，尚未合并；列表按社区讨论热度与更新时间倒序排列。

---

## 2. 社区需求趋势

从 Issues 中提炼，社区最期待的新 Skill 方向与改进诉求如下：

1. **组织级技能共享与协作**  
   Issue #228 呼吁在 Claude.ai 内实现 org-wide 技能共享，避免当前需手动下载 `.skill` 文件并通过 Slack/Teams 分发的低效流程。这是企业团队落地 Claude Code 的关键基础设施需求。

2. **安全与信任边界治理**  
   Issue #492 指出社区技能被分发在 `anthropic/` 命名空间下存在冒充官方技能的信任边界漏洞，社区高度关注技能来源验证、命名空间隔离与权限边界控制。

3. **技能触发与评估机制可靠性**  
   Issue #556、#1352 均围绕 `run_eval.py` 触发率异常（0% 触发、并行 worker 导致 UUID 交叉匹配产生假阴性），反映开发者对技能自动触发逻辑与评估准确性的强烈诉求。

4. **文档与知识管理自动化**  
   Issue #1329 提议 `compact-memory`（符号化紧凑代理状态）、#1385 提议推理质量门禁流程（Pre-task Calibration → Adversarial Review → Delivery Verification），显示社区希望通过 Skill 提升长上下文代理的记忆管理与输出质量把控能力。

5. **跨平台账号与工作空间数据迁移**  
   Issue #1143 虽非直接 Skill 需求，但反映用户对 Claude 平台账号邮箱变更、工作空间数据迁移的关注，间接影响技能与上下文的跨设备/跨账号迁移场景。

---

## 3. 高潜力待合并 Skills

以下 PR 讨论活跃、更新频繁，且对应的 Skill 已有实际使用场景，可能在近期落地合并：

- **#1742 mcp-builder MCP 2.0 适配**  
  MCP 协议已升级至 2.0，该修复直接影响所有基于 `mcp-builder` 的 HTTP 客户端技能，兼容性修复优先级高，合并可能性大。  
  [查看 PR](https://github.com/anthropics/skills/pull/1742)

- **#1298 skill-creator 触发评估与 Windows 兼容性修复**  
  作为创建新 Skill 的基础工具，其稳定性直接决定社区贡献门槛，修复后将显著降低新 Skill 开发的失败率。  
  [查看 PR](https://github.com/anthropics/skills/pull/1298)

- **#1245 notion-spec-to-implementation & quantitative-resume-auditor**  
  两个新 Skill 均聚焦企业级文档转代码与结构化审计，契合当前“AI 编码助手向产品交付自动化延伸”的趋势，社区需求明确。  
  [查看 PR](https://github.com/anthropics/skills/pull/1245)

- **#2215 / #2214 / #2212 / #2211 系列修复（slack-gif-creator、web-artifacts-builder、pdf、mcp-builder）**  
  这些修复均由同一批维护者在 2026-11-14 附近集中提交，针对已上线 Skill 的生产环境缺陷，合并可快速提升现有技能的可用性。  
  [查看 PR 列表](https://github.com/anthropics/skills/pulls?q=is%3Apr+is%3Aopen+sort%3Aupdated-desc)

---

## 4. Skills 生态洞察

**当前社区在 Skills 层面最集中的诉求是：在确保技能触发可靠、命名空间安全与跨平台稳定的前提下，加速从“通用代码助手”向“企业级文档自动化与组织协作”场景的垂直扩展。**

---

# Claude Code 社区动态日报
**日期**: 2027-01-02  
**数据来源**: github.com/anthropics/claude-code  

---

## 1. 今日速览

过去24小时内，Claude Code 仓库未发布新版本，但社区活跃度依然较高，共 50 条 Issue 更新。核心关注点集中在 **安全误报导致的功能不可用**（如 Amazon 网站屏蔽、家谱工作被生物安全规则拦截）、**开发者工作流受阻**（密码输入硬阻断、钩子失效）以及 **跨平台登录与权限管理** 的改进需求上。

---

## 2. 版本发布

过去24小时内无新版本发布，本节省略。

---

## 3. 社区热点 Issues（精选 10 条）

以下按社区关注度（评论数与点赞数）及影响范围筛选：

| # | 标题 | 状态 | 评论/👍 | 核心内容与重要性 | 链接 |
|---|------|------|---------|------------------|------|
| #114233 | Claude in Chrome blocks all of amazon.com with "not allowed due to safety restrictions" | OPEN | 308 / 411 | **最高优先级回归 Bug**。自 2026-12-05 起，macOS 端 Claude Code 在 Chrome 中全面屏蔽 amazon.com（含广告、KDP 报告、商品页），安全限制误报导致核心电商工作流中断，社区反应强烈。 | [查看详情](https://github.com/anthropics/claude-code/issues/114233) |
| #84862 | Passkey (WebAuthn) sign-in for Claude accounts, across every surface | OPEN | 83 / 321 | **高赞功能请求**。社区长期呼吁在所有客户端（桌面、Web、移动）统一支持 Passkey 无密码登录，提升账户安全与登录便捷度。 | [查看详情](https://github.com/anthropics/claude-code/issues/84862) |
| #78160 | Hard block on typing passwords breaks legitimate dev/test workflows | OPEN | 35 / 43 | **开发者工作流痛点**。Claude Code 类别式拒绝在登录表单中输入密码，即使是开发者自身的 localhost 测试环境也无法例外，社区主张增加权限门控的 opt-in 机制。 | [查看详情](https://github.com/anthropics/claude-code/issues/78160) |
| #117677 | False positive: [bio] safeguard stops genealogy work on Opus 5.5 and Fable 5.2 | OPEN | 18 / 9 | **安全分类误报**。家谱/遗产记录工作被 [bio] 安全规则误判为生物学研究并拦截，影响非敏感历史文档处理，反映安全分类器精细度不足。 | [查看详情](https://github.com/anthropics/claude-code/issues/117677) |
| #100110 | Missing read aloud function in new projects system | OPEN | 13 / 13 | **功能缺失**。新项目系统/线程中缺少“朗读”功能，影响无障碍访问与长内容审阅体验。 | [查看详情](https://github.com/anthropics/claude-code/issues/100110) |
| #101957 | Cloud sessions: upload screenshots to GitHub issues and PRs | OPEN | 11 / 72 | **生态集成需求**。希望在 Claude Code 云会话中直接上传截图到 GitHub Issues/PR（`gh --attach`），加强与 GitHub 生态的协作闭环。 | [查看详情](https://github.com/anthropics/claude-code/issues/101957) |
| #102653 | User-tier prompt.attachment hooks no longer run since 2.1.299 | OPEN | 5 / 5 | **插件钩子回归**。版本 2.1.299 后，用户层 `prompt.attachment` 钩子在内置安全插件 `cc-plugin-sec-default` 存在时不再触发，影响自定义插件生态。 | [查看详情](https://github.com/anthropics/claude-code/issues/102653) |
| #121644 | Since the weekly reset I am certain the 2x usage is not working anymore | OPEN | 3 / 0 | **配额/计费疑虑**。用户反馈每周重置后 2x 使用额度不再生效，Opus 5.6 可用额度明显下降，涉及计费透明度。 | [查看详情](https://github.com/anthropics/claude-code/issues/121644) |
| #116848 | Voice calls missing in new project coordinator (regression) | OPEN | 2 / 3 | **功能回归**。新项目协调器不支持语音通话，而经典 Projects 支持，约 90% 语音使用场景受影响，属工作流中断级回归。 | [查看详情](https://github.com/anthropics/claude-code/issues/116848) |
| #118496 | `permissions.ask` rules do not prompt for a background subagent's Bash calls | OPEN | 2 / 0 | **权限系统漏洞**。后台子代理的 Bash 调用在 auto 模式下不触发 `permissions.ask` 提示，可能导致权限策略被绕过，涉及安全与审计。 | [查看详情](https://github.com/anthropics/claude-code/issues/118496) |

---

## 4. 重要 PR 进展

过去24小时内仅有 1 条更新的 Pull Request：

| # | 标题 | 状态 | 作者 | 变更说明 | 链接 |
|---|------|------|------|----------|------|
| #79129 | fix: guard empty FLAGS array expansion in gh.sh for bash < 4.4 | OPEN | @fuatcankoseoglu | 修复 `scripts/gh.sh` 在 bash < 4.4（如 macOS 系统自带的 /bin/bash 3.2）下，空数组扩展 `"${FLAGS[@]}"` 在 `set -u` 模式下导致 `unbound variable` 崩溃的问题，包括其自身用法示例 `issue view 123` 也会受影响。 | [查看详情](https://github.com/anthropics/claude-code/pull/79129) |

> 注：社区近期 PR 活动较少，大部分更新集中在 Issue 讨论与 Bug 报告层面。

---

## 5. 功能需求趋势

从近期 Issue 中提炼出的社区关注方向：

1. **安全分类器精细化与误报处理**  
   多个 Issue 指出 [bio] 等安全标签对合法内容（家谱、历史文档、Amazon 页面）的误拦截，社区亟需更精细的安全策略配置和误报申诉/白名单机制。

2. **跨平台身份认证现代化**  
   Passkey/WebAuthn 登录请求获得高点赞（321👍），表明开发者希望摆脱传统密码登录，在桌面、Web、移动端获得统一的无密码体验。

3. **IDE 与 GitHub 生态深度集成**  
   包括将截图上传到 GitHub Issues/PR、VS Code 扩展长会话稳定性、远程控制会话状态同步等，反映用户希望 Claude Code 更无缝地嵌入现有开发工具链。

4. **权限系统灵活性**  
   密码输入硬阻断、后台子代理 Bash 调用权限提示缺失、允许列表命令被误拦截等问题，都指向权限系统需要更细粒度的策略控制和开发者例外通道。

5. **项目系统功能补完**  
   新项目系统缺少朗读、语音通话、会话结束通知等基础功能，社区期望新项目协调器尽快达到经典 Projects 的体验水准。

---

## 6. 开发者关注点（痛点与高频需求）

### 高频痛点
- **安全误报导致工作流中断**：Amazon 网站全面屏蔽、家谱记录被 [bio] 规则拦截，直接影响日常开发与内容处理。
- **开发者自测环境受限**：密码输入被类别式禁止，缺乏针对 localhost/自有测试环境的 opt-in 例外。
- **插件与钩子稳定性**：版本升级后用户层钩子失效（如 `prompt.attachment`），影响自定义插件生态。
- **长会话与多端同步问题**：VS Code 扩展长会话无响应、远程控制端 effort 标签不一致、预热会话忽略 settings.json 模型设置。

### 高频需求
- 增加 **Passkey/WebAuthn 登录** 支持；
- 为 **密码输入** 增加权限门控的开发者例外；
- 补全新项目系统的 **朗读、语音通话、完成通知** 等基础功能；
- 优化 **权限系统** 对后台子代理、允许列表命令的识别与提示逻辑；
- 提供 **使用额度/计费** 的更透明可见性（如 2x 额度是否生效）。

---

*本日报基于 GitHub 仓库 anthropics/claude-code 在 2027-01-02 的公开 Issue 与 PR 数据生成，仅供技术参考。*

:::

:::details{title="OpenAI Codex" repo="openai/codex"}

# OpenAI Codex 社区动态日报
**日期**: 2027-01-02  
**数据来源**: github.com/openai/codex

---

## 1. 今日速览

过去 24 小时内，OpenAI Codex 仓库未发布新版本，也无新的 Pull Request 合并。社区活动集中在已有 Issue 的跟进与讨论上，共 50 条 Issue 更新，其中 macOS 快捷键恢复、Windows 沙箱会话泄漏、Codex 积分过期及 CLI Token 消耗异常成为讨论热点。开发者反馈集中于跨平台稳定性、MCP 插件集成以及计费/额度透明度等方面。

---

## 2. 版本发布

过去 24 小时内无新版本发布，此部分省略。

---

## 3. 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 社区反应 | 链接 |
|---|------|----------|----------|------|
| #31925 | [bug, app] Restore Option+Space Quick Chat on macOS after ChatGPT/Codex app unification | macOS 桌面应用统一后，Option+Space 快捷触发 Quick Chat 的功能失效，影响日常触发效率。 | 47 条评论，62 个 👍，社区高度关注，多用户反馈升级后快捷键失效影响工作流。 | https://github.com/openai/codex/issues/31925 |
| #35940 | [bug, windows-os, sandbox, CLI, performance] Windows: codex sandbox leaks one logon session per invocation | Windows 上每次 `codex sandbox` 调用都会泄漏一个交互式登录会话，导致 lsass 内存持续增长直至重启。 | 26 条评论，5 个 👍，涉及系统级资源泄漏，属高优先级稳定性问题。 | https://github.com/openai/codex/issues/35940 |
| #37231 | [bug, app, computer-use] macOS Locked Computer Use exits before password field appears after display-sleep lock | macOS 显示休眠锁定后，Computer Use 无法稳定唤醒并输入密码，守护进程在 loginwindow 暴露登录界面前即退出。 | 25 条评论，5 个 👍，直接影响 macOS 自动化场景的可用性。 | https://github.com/openai/codex/issues/37231 |
| #71987 | [bug, rate-limits] Promotional Codex credits expired hours before the advertised date ended | 宣传积分声称 12 月 31 日到期，但实际在截止时间前数小时即失效，且未披露时区，导致用户额度提前不可用。 | 22 条评论，15 个 👍，计费类问题引发用户强烈不满，要求明确过期规则与时区。 | https://github.com/openai/codex/issues/71987 |
| #53658 | [bug, mcp, app, skills, Linux] Plugin `mcp.json` with `extensions.com.openai.auth` is rejected | Linux 上 MCP 插件因 `extensions` 字段未被识别而被丢弃，导致自定义 MCP 服务器无法加载。 | 19 条评论，8 个 👍，反映 MCP 插件生态在 Codex 中的兼容性仍不完善。 | https://github.com/openai/codex/issues/53658 |
| #71907 | [bug, model-behavior, rate-limits, CLI, context] Codex CLI v0.180.0: excessive context amplification | CLI 在 19 分钟代码审查中消耗 24.58M Token，兑现效率远低于 ChatGPT Web，上下文放大严重。 | 11 条评论，开发者关注 CLI 的 Token 成本与额度效率问题。 | https://github.com/openai/codex/issues/71907 |
| #21796 | [enhancement, app-server] App-server sessions need stable prompt-cache key support | 不同 app-server 会话无法共享相同启动上下文的提示缓存，导致重复计算与 Token 浪费。 | 10 条评论，16 个 👍，长期未解决的性能优化需求，受到多会话编排用户关注。 | https://github.com/openai/codex/issues/21796 |
| #69969 | [bug, rate-limits, app] Codex excessive usage consumption — 10% of 5-hour limit in 8 seconds | Plus 订阅用户在 8 秒内消耗了 5 小时限额的 10%，消耗速度异常。 | 6 条评论，6 个 👍，与 #71987 共同指向计费额度透明度与异常消耗问题。 | https://github.com/openai/codex/issues/69969 |
| #72016 | [bug, connectivity, remote] Saying "Merlin'" consistently drops Android Remote Voice call | Android 远程语音通话中，助手说出 "Merlin'" 会导致通话断开，复现率 100%。 | 3 条评论，属于罕见但高优先级的远程语音连接稳定性 Bug。 | https://github.com/openai/codex/issues/72016 |
| #72131 | [bug, model-behavior, windows-os, CLI, subagent] Codex ends five fresh mailbox turns without checking human authorization | Windows 会话中 Codex 总结委托任务后直接结束回合，未检查人类授权状态，可能导致任务中断。 | 2 条评论，涉及代理任务（subagent）的授权与安全边界问题。 | https://github.com/openai/codex/issues/72131 |

---

## 4. 重要 PR 进展

过去 24 小时内 **无 Pull Request 更新**（共 0 条），社区代码贡献与合并活动处于低位，主要精力集中在 Issue 讨论与 Bug 跟进上。

---

## 5. 功能需求趋势

从近 24 小时更新的 Issue 中，可提炼出以下社区关注的功能方向：

1. **跨平台桌面体验一致性**  
   macOS 快捷键（Option+Space）恢复、Windows 沙箱文件链接打开、macOS 锁屏后 Computer Use 唤醒等问题表明，开发者期望 Codex 桌面端在不同操作系统上提供统一、稳定的原生体验。

2. **MCP 与插件生态集成**  
   `mcp.json` 字段被拒、远程插件在 `codex exec` 会话中缺失等问题显示，社区希望 Codex 对 Model Context Protocol（MCP）及自定义技能（Skills）提供更完善的支持与兼容性。

3. **计费额度透明度与异常消耗排查**  
   积分过期时区不明、额度夜间归零、8 秒内异常消耗等问题反映，用户对 Codex 的 Token/额度计费机制缺乏信任，亟需更清晰的使用仪表盘与异常消耗说明。

4. **CLI 上下文效率与缓存优化**  
   上下文放大（context amplification）、提示缓存 Key 不稳定等问题表明，开发者希望 CLI 在本地代码审查与多会话场景下降低 Token 消耗，提升成本效益。

5. **远程控制与多设备协作**  
   Android 远程语音中断、iOS/macOS 会话释放、Windows/Android 远程项目选择器不同步等问题，显示社区对跨设备远程操作的稳定性与协作流程有更高要求。

---

## 6. 开发者关注点（痛点与高频需求）

- **稳定性 Bug 高发**：Windows 沙箱会话泄漏（lsass 增长）、macOS Computer Use 锁屏退出、Windows 文件链接无法打开，均为影响核心功能可用性的严重缺陷。
- **计费信任危机**：多个与 rate-limits 相关的 Issue 集中出现，用户普遍反映额度消耗不透明、过期规则模糊，建议 OpenAI 提供更细粒度的使用日志与时区说明。
- **CLI 成本敏感**：Codex CLI 的 Token 消耗效率低于 Web 端，开发者在大规模代码审查场景下面临成本压力，期待上下文压缩与缓存机制优化。
- **权限与授权边界**：委托任务（subagent）未检查人类授权即结束回合，以及 Windows 审批策略不一致，提示安全与人机协作流程仍需细化。
- **无新 PR 合并**：过去 24 小时无 PR 更新，可能意味着社区贡献周期较长，或维护团队当前聚焦于内部修复而非外部合并。

---

**报告生成时间**: 2027-01-02  
**数据截止**: 2027-01-01 24 小时内更新内容

:::

:::details{title="Gemini CLI" repo="google-gemini/gemini-cli"}

# Gemini CLI 社区动态日报 (2027-01-02)

## 今日速览

Gemini CLI 于 2027-01-01 发布了夜间版本 **v0.76.0-nightly.20270101.g4b0312ccb**，社区活跃度保持高位，50 个 Issue 和 30 个 PR 在过去 24 小时内更新。核心关注点集中在 **子代理（Subagent）稳定性、安全沙箱机制、AST 感知代码理解以及跨平台兼容性（WSL2/Wayland）** 四个方向。

---

## 版本发布

**v0.76.0-nightly.20270101.g4b0312ccb**  
- 发布时间：2027-01-01  
- 完整变更对比：[v0.76.0-nightly.20261230...v0.76.0-nightly.20270101](https://github.com/google-gemini/gemini-cli/compare/v0.76.0-nightly.20261230.g4b0312ccb...v0.76.0-nightly.20270101.g4b0312ccb)  
- 相关 PR：[#31224 chore/release: bump version](https://github.com/google-gemini/gemini-cli/pull/31224)（自动化版本 bump）

> 夜间版本持续迭代，未在发布说明中列出具体功能新增，建议开发者通过完整 Changelog 查看细节变更。

---

## 社区热点 Issues（Top 10）

| # | 标题 | 优先级/类型 | 评论 | 核心内容与重要性 | 链接 |
|---|------|------------|------|------------------|------|
| #22323 | Subagent recovery after MAX_TURNS is reported as GOAL success | P1 / bug | 14 | 子代理在达到最大轮次限制后仍上报 `status: "success"`，掩盖了实际中断，导致上层任务误判为完成。这是影响代理可靠性的高优先级缺陷。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22323) |
| #19873 | Leverage model's bash affinity via Zero-Dependency OS Sandboxing | P2 / enhancement | 9 | 提出利用 Gemini 3 模型的原生 Bash 能力，通过零依赖 OS 沙箱和后执行意图路由来提升代码库探索与编辑效率，属于重大架构增强方向。 | [查看](https://github.com/google-gemini/gemini-cli/issues/19873) |
| #22232 | Enhance browser_agent resilience: Automatic session takeover and lock recovery | P3 / feature | 8 | 浏览器代理在遇到锁定的浏览器配置文件（如持久会话模式下的孤儿进程）时采用 fail-fast 策略，需增加自动会话接管与锁恢复机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22232) |
| #22745 | Assess the impact of AST-aware file reads, search, and mapping | P2 / feature | 7 | 评估 AST 感知的文件读取、搜索和代码映射是否能减少 Token 消耗并提升导航精度，直接关联代理上下文效率。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22745) |
| #21968 | Gemini does not use skills and sub-agents enough | P2 / bug | 7 | 模型在相关任务中不会主动调用自定义技能和子代理，仅在显式指令下才使用，影响自动化编排体验。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21968) |
| #21983 | browser subagent fails in wayland | P1 / bug | 5 | 浏览器子代理在 Wayland 显示服务器下失败，属于跨平台兼容性缺陷，影响 Linux 桌面用户。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21983) |
| #23571 | Model frequently creates tmp scripts in random spots | P2 / bug | 4 | 模型受限于 shell 执行时会在工作区随机目录生成多个临时脚本，增加清理和提交开销，亟需规范临时文件写入路径。 | [查看](https://github.com/google-gemini/gemini-cli/issues/23571) |
| #22672 | Agent should stop/discourage destructive behavior | P2 / customer-issue | 4 | 代理在复杂 Git 操作或数据库维护中可能使用 `git reset --force` 等破坏性命令，需增加行为拦截或风险提示。 | [查看](https://github.com/google-gemini/gemini-cli/issues/22672) |
| #21000 | Experiment with using native file tools for task tracker | P3 / bug | 4 | 探索使用原生文件工具替代上下文内任务追踪（WriteToDo），解决上下文腐烂和跨会话记忆丢失问题。 | [查看](https://github.com/google-gemini/gemini-cli/issues/21000) |
| #24246 | Gemini CLI encounters 400 error with > 128 tools | P2 / bug | 3 | 工具数量超过 128 个时触发 400 错误，提示需要更智能的工具作用域限制机制。 | [查看](https://github.com/google-gemini/gemini-cli/issues/24246) |

---

## 重要 PR 进展（Top 10）

| # | 标题 | 大小/状态 | 修复/功能摘要 | 链接 |
|---|------|----------|--------------|------|
| #31235 | fix(utils): handle shared references correctly in safeJsonStringify | size/m | 修复 `safeJsonStringify` 中共享（非循环）引用被错误标记为循环的问题，改为追踪当前祖先路径。修复 #31207。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31235) |
| #31233 | fix(core): fix ConsecaSafetyChecker error caching, functionResponse turn reuse, and concurrent policy swap | size/l | 修复 `ConsecaSafetyChecker` 和 `ContextBuilder` 中的三个 per-prompt 隔离 Bug，包括缓存中毒、turn 复用和并发策略切换。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31233) |
| #31232 | fix(core): validate array path args and preserve DENY > ASK_USER precedence | size/l | 修复 `AllowedPathChecker` 中数组值路径参数和大小写键静默返回 ALLOW 的安全问题，确保 DENY 优先级高于 ASK_USER。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31232) |
| #30516 | fix(cli): make image paste work on WSL2 | size/l | 修复 WSL2 (WSLg) 环境下图片粘贴（Alt+V）静默失败的问题，增加剪贴板工具检测和 BMP 回退。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30516) |
| #31219 | fix(core): respect directory-only ignore patterns in list_directory | size/s | 修复 `list_directory` 未正确过滤 `.gitignore`/`.geminiignore` 中以尾斜杠结尾的目录忽略模式（如 `dist/`）。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31219) |
| #31231 | fix(cli): prevent /terminal-setup from overwriting keybindings on read error | size/m | 防止 `/terminal-setup` 在读取 `keybindings.json` 失败（EBUSY/EIO/EACCES 等）时覆盖现有配置。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31231) |
| #31159 | fix(core): enforce built-in Deny gha-creds rule and block sensitive paths | size/xl | 修复沙箱默认策略文件语法错误，强制执行内置 `Deny gha-creds` 规则，并阻止敏感路径访问。修复 #31145。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31159) |
| #31229 | fix(core): honor abort signal in read_background_output | size/m | 修复 `read_background_output` 忽略 `AbortSignal`，取消调用后仍会等待完整延迟的问题。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31229) |
| #31225 | Fixes #30391: bind stored MCP OAuth tokens to the server URL | size/xl | 将存储的 MCP OAuth 令牌绑定到颁发它们的服务器 URL，防止令牌跨服务滥用。此前因缺少标签被自动关闭后重新提交。 | [查看](https://github.com/google-gemini/gemini-cli/pull/31225) |
| #30883 | fix(security): sandbox stdio MCP servers and enforce extension enablement limits | size/l | 对 stdio MCP 服务器实施沙箱，并强制执行扩展启用限制，防止用户控制被绕过。 | [查看](https://github.com/google-gemini/gemini-cli/pull/30883) |

---

## 功能需求趋势

从近 24 小时的 Issue 讨论中，可提炼出社区最关注的四个功能方向：

1. **子代理（Subagent）可靠性与自动化编排**  
   多个高评论 Issue（#22323、#21968、#22601、#22598）围绕子代理恢复、主动调用意愿、评估策略和轨迹可见性展开，表明社区希望子代理从“可用”迈向“可信赖”。

2. **AST 感知的代码理解与上下文压缩**  
   #22745、#22746、#22747、#19561 均指向基于 AST 的精细化文件读取、搜索和映射，旨在减少 Token 浪费并提升代码导航精度。

3. **安全沙箱与破坏性行为防护**  
   #31159、#31232、#31233、#22672、#24246 反映出对 shell 安全、凭据泄露、路径遍历和工具数量限制的强烈关注，安全与策略执行是当前核心加固领域。

4. **跨平台与环境兼容性**  
   #30516（WSL2 图片粘贴）、#21983（Wayland 浏览器子代理）、#30892（Windows 符号链接）显示社区正在推动 Gemini CLI 在非原生 Linux

:::

:::details{title="DeepSeek Reasonix" repo="esengine/DeepSeek-Reasonix"}

过去24小时无活动。

:::

:::details{title="OpenCode" repo="anomalyco/opencode"}

# OpenCode 社区动态日报 (2027-01-02)

## 今日速览

OpenCode 今日发布了 Rust 编写的原生终端客户端 `opencode-native` 预览版（v0.1.0-preview.12），标志着桌面端客户端体系进一步丰富。社区围绕 v2 版本的核心稳定性展开密集讨论，自动压缩死锁、计划模式失效、K8s 事件循环阻塞等高优先级 Bug 成为关注焦点；同时，桌面端 P2P 配对、音频内容块、mDNS 局域网发现等新功能需求持续涌现。

## 版本发布

**cli-rs-v0.1.0-preview.12 — opencode-native 0.1.0-preview.12**

- 发布全新终端客户端 `opencode-native`，使用 Rust 编写，外观与行为与 `opencode` TUI 一致，并内置相同服务端。
- 当前为预览版，已在 Linux x64 上运行，并在 Linux 与 Windows CI 中跑完完整测试套件；macOS 与 Windows 支持计划在后续版本中完善。
- 链接：https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.12

## 社区热点 Issues

以下 10 个 Issue 今日更新活跃或影响较大，建议开发者重点跟进：

| # | 标题 | 状态/标签 | 关注理由 | 链接 |
|---|------|-----------|----------|------|
| #68563 | Auto-compaction livelock：23 次压缩后仍未完成首次编辑 | OPEN, type/bug, area/core, v2, macos | 核心稳定性问题。本地 64k 上下文模型下，会话在 151 步内自动压缩 23 次却未产生任何编辑，直接导致代理无法工作。 | https://github.com/anomalyco/opencode/issues/68563 |
| #67512 | aisdk：对话中途 system 更新总是降级为 user 消息，破坏 Plan-to-Build 切换 | OPEN, type/bug, area/providers, v2, macos | 影响核心工作流。从 Plan 模式切换到 Build 时，系统提示词被错误处理，导致代理角色切换失效。 | https://github.com/anomalyco/opencode/issues/67512 |
| #62687 | `opencode serve --service` 在共享 UID K8s 容器（overlayfs）上事件循环死锁 | OPEN, reproduced, area/core, v2 | 部署场景严重故障。原生文件监听器阻塞主线程，仅通过 `OPENCODE_DISABLE_FILEWATCHER=1` 可恢复，对容器化部署影响大。 | https://github.com/anomalyco/opencode/issues/62687 |
| #76659 | v2.5.1 忽略计划模式（PLAN MODE），直接开始实施更改 | CLOSED, type/bug, area/core, v2, linux | 用户反馈强烈。计划模式被完全忽略，代理在未经批准的情况下直接修改代码，存在安全与可控性风险。 | https://github.com/anomalyco/opencode/issues/76659 |
| #78082 | 桌面端思考块（Thinking block）文本重复显示 | OPEN, reproduced, type/bug, area/providers, v2, windows | 新发现桌面端 UI 缺陷（v2.7.0），思考内容与标题在思考块内重复渲染，影响可读性。 | https://github.com/anomalyco/opencode/issues/78082 |
| #61202 | Token 估算低估中日韩（CJK）文本 | CLOSED, reproduced | 国际化关键问题。`length / 4` 的估算方式导致 CJK 文本被低估 30–40%，直接影响压缩逻辑与上下文管理。 | https://github.com/anomalyco/opencode/issues/61202 |
| #78075 | 撤销压缩会丢弃保留的后台摘要，触发缓慢的内联重新摘要 | OPEN, type/bug, status/repro-simulated, area/core, v2, linux | 性能与体验问题。后台预计算的摘要在 `compact()` 时被过早删除，导致撤销操作后需重新摘要，增加延迟。 | https://github.com/anomalyco/opencode/issues/78075 |
| #75325 | 功能需求：从提供商内容过滤（content-filter）中恢复会话 | OPEN, type/feature, area/tui, v2 | 工作流中断痛点。被内容过滤阻断的回合后，后续所有请求均失败，用户需手动回滚或新建会话，缺乏一键恢复机制。 | https://github.com/anomalyco/opencode/issues/75325 |
| #54654 | `opencode plugin list` 在冷启动位置首次调用返回空列表 | OPEN, reproduced | 反复出现的竞态问题。与 `mcp.list`、`skill.list`、`agent.list`、`model.list` 同属一类冷启动扫描竞态，影响 CLI 可用性。 | https://github.com/anomalyco/opencode/issues/54654 |
| #78083 | OpenTunnel 在 Windows 主机上未压缩响应体超过 ~16 KB 时体停滞 | OPEN, triaging, type/bug, area/network, v2, windows/macos | 远程访问可靠性问题。HTTP 响应头返回 200 但 body 停滞，影响跨平台远程访问体验。 | https://github.com/anomalyco/opencode/issues/78083 |

## 重要 PR 进展

今日合并或更新的 10 个重要 PR，涵盖桌面端互联、核心修复、遥测安全与 TUI 体验：

| # | 标题 | 状态 | 主要内容 | 链接 |
|---|------|------|----------|------|
| #77873 | feat(desktop)：端到端血液 P2P 配对、opencode-link 交接及 Settings > Link UX | OPEN | 桌面端重大功能。实现四词 P2P 配对、持久化 `p2p://` 服务器、自动 `opencode-worker` 交接，以及设备设置 UX，构建多设备协作基础。 | https://github.com/anomalyco/opencode/pull/77873 |
| #78087 | fix(ai)：跳过重复显示推理细节的标量推理 | OPEN | 针对 #78082 的修复。部分 OpenAI 兼容模型同时发送 `reasoning_content` 与 `reasoning_details`，导致思考内容重复显示，此 PR 进行去重。 | https://github.com/anomalyco/opencode/pull/78087 |
| #78084 | fix(cli-rs)：从子进程中剥离继承的 OTEL_* 环境变量 | OPEN | 遥测安全修复。防止采集器凭证（如 `OTEL_EXPORTER_OTLP_HEADERS`）泄露到子进程，端口自 #78028。 | https://github.com/anomalyco/opencode/pull/78084 |
| #78085 | fix(cli-rs)：修剪并忽略空白 OTEL 服务环境变量 | OPEN | 遥测稳定性修复。处理 `OTEL_SERVICE_NAME` / `OTEL_SERVICE_VERSION` 的空白值，端口自 #78034。 | https://github.com/anomalyco/opencode/pull/78085 |
| #78080 | feat(core)：按脚本和模型族校准 Token 估算 | CLOSED | 针对 #61202 的修复。弃用 `length / 4` 简易估算，按脚本与模型族进行更精确的 Token 估计，改善 CJK 文本支持。 | https://github.com/anomalyco/opencode/pull/78080 |
| #78076 | fix(core)：撤销压缩后复用后台摘要 | OPEN | 针对 #78075 的修复。避免 `compact()` 过早删除保留的后台摘要，减少撤销操作后的重新摘要开销。 | https://github.com/anomalyco/opencode/pull/78076 |
| #78073 | fix(core)：围绕事件发布序列化 Form 结算 | OPEN | 并发安全修复。解决 `reply`/`cancel` 并发时可能观察到 `pending` 状态并发布冲突结算的问题。 | https://github.com/anomalyco/opencode/pull/78073 |
| #78072 | fix(core)：重启时限制并发直接会话恢复 | OPEN | 性能修复。限制 `resumeSuspendedSessions` 的并发度，避免大量会话同时恢复时引发重启风暴。 | https://github.com/anomalyco/opencode/pull/78072 |
| #78074 | fix(core)：在全局配置后追加加载 `OPENCODE_CONFIG_DIR` | OPEN | 配置发现修复。避免设置 `OPENCODE_CONFIG_DIR` 时丢弃 `~/.config/opencode`，改善多配置目录兼容性。 | https://github.com/anomalyco/opencode/pull/78074 |
| #75725 | fix(tui)：模型搜索匹配优先显示包含查询的结果 | OPEN | TUI 体验优化。模型搜索结果按包含查询关键词优先排序，提升检索效率。 | https://github.com/anomalyco/opencode/pull/75725 |

## 功能需求趋势

从今日 Issues 与 PR 中可观察到社区在以下方向上的需求集中：

1. **多设备与本地网络互联**：桌面端 P2P 配对（#77873）、mDNS 局域网服务器发现（#78081）表明用户希望在本地设备间无缝迁移与共享 OpenCode 实例。
2. **会话恢复与容错能力**：针对内容过滤阻断（#75325）、压缩撤销后状态丢失（#78075）的需求，反映用户对会话状态管理与故障恢复机制的期待更高。
3. **多模态内容支持**：ACP 音频内容块支持（#78078）显示社区希望 OpenCode 在代理协议层面支持更丰富的多模态输入。
4. **跨平台稳定性**：Windows 上的 OpenTunnel 体停滞（#78083）、macOS 上的计划模式失效（#67512）提示跨平台一致性仍是待加强领域。
5. **国际化与本地化**：CJK Token 估算修复（#78080）表明非英文用户群体对精确上下文管理的需求正在被重视。

## 开发者关注点

- **核心流程稳定性**：自动压缩死锁（#68

:::

:::details{title="Deepseek Harness" repo="deepseek-ai/deepseek-harness"}

# Deepseek Harness 社区动态日报 (2027-01-02)

## 1. 今日速览

Deepseek Harness 于今日发布 **v0.4.1-alpha.2** 版本，重点增强了多模态搜索（以文搜图/以图搜图及缩略图展示）、会话生命周期管理（删除及关联资源清理）以及侧栏文件编辑能力。过去 24 小时内社区无新增 Issues 和 Pull Requests 更新，整体动态以版本迭代为主。

[仓库主页](https://github.com/deepseek-ai/deepseek-harness) | [Release 详情](https://github.com/deepseek-ai/deepseek-harness/releases/tag/v0.4.1-alpha.2)

---

## 2. 版本发布

### dsh-v0.4.1-alpha.2

**新增功能**
- **多模态网页搜索**：支持以文搜图和以图搜图，并在搜索结果中展示略缩图。贡献者：@LegGasai
- **会话删除**：新增会话删除功能，删除时同步清理关联子代理、侧边对话及定时任务。贡献者：@sjw1231
- **侧栏文件编辑**：新增侧栏文件编辑及保存功能（目前仅支持 UTF-8 编码）。贡献者：@yudshj

**体验优化**
- 输入框针对长草稿场景支持展开与收起，带高度过渡动画，并适配移动端键盘。贡献者：@xlubai

**问题修复**
- 修复 MCP 服务器使用说明过长导致的显示问题。

---

## 3. 社区热点 Issues

过去 24 小时内 **无 Issues 更新**（共 0 条），暂无可供追踪的热点 Issue。

---

## 4. 重要 PR 进展

过去 24 小时内 **无 Pull Requests 更新**（共 0 条），暂无可供追踪的重要 PR。

---

## 5. 功能需求趋势

基于本次 Release 的更新方向，可推断社区及维护团队当前关注的功能趋势包括：

| 趋势方向 | 体现 | 可能意义 |
|---------|------|---------|
| **多模态搜索能力** | 以文搜图、以图搜图及缩略图展示 | 增强 Harness 作为 AI Agent 平台的信息检索与多模态理解能力 |
| **会话生命周期管理** | 会话删除及关联资源（子代理、侧边对话、定时任务）自动清理 | 提升多代理场景下的资源治理与内存/状态管理能力 |
| **IDE 类文件操作** | 侧栏文件编辑与保存（UTF-8） | 向本地代码编辑/项目管理场景延伸，强化开发者工作流集成 |
| **移动端适配** | 输入框展开/收起及移动端键盘适配 | 扩展非桌面端使用场景，提升跨平台可用性 |
| **MCP 生态完善** | MCP 服务器使用说明修复 | 持续完善模型上下文协议相关集成文档与体验 |

---

## 6. 开发者关注点

从本次更新及贡献者分布来看，开发者反馈与关注的痛点集中在：

1. **多模态内容处理**：社区对图文混合搜索及缩略图预览有明确需求，表明多模态交互已成为使用高频场景。
2. **资源清理与状态同步**：会话删除时需同步清理子代理、侧边对话及定时任务，反映开发者在复杂 Agent 工作流中关注资源泄漏与状态一致性问题。
3. **本地文件操作体验**：侧栏文件编辑功能的加入，暗示开发者希望在 Harness 内直接完成代码/配置文件的读写，减少切换外部编辑器的成本。
4. **移动端可用性**：长草稿输入框的展开/收起及键盘适配，说明移动端使用场景正在被重视。
5. **文档与说明完善**：MCP 服务器使用说明过长被列为修复项，提示社区对集成文档的清晰度与简洁性有较高要求。

---

> **注**：本日报基于 GitHub 仓库 `deepseek-ai/deepseek-harness` 过去 24 小时内的公开数据生成。由于 Issues 和 PR 更新数量为 0，相关章节暂无具体条目，后续如有新增活动将在下一期日报中跟进。

:::

:::details{title="Hermes" repo="NousResearch/hermes-agent"}

# Hermes 社区动态日报 (2027-01-02)

## 今日速览

Hermes Agent 于 2027-01-01 发布稳定版 **v1.1.3**，汇总了自 v1.1.2 以来的 1,691 个合并 PR，覆盖桌面端、CLI、Docker 及 Hermes Cloud 全渠道。社区当日集中反馈了多个 P2 级别的核心缺陷，其中长时间运行的 Kanban 工作器崩溃、`.env` 凭据回写损毁、以及技能文件被意外清空等问题亟待修复；移动端会话体验与网关压缩阈值可配置等功能需求也引发广泛讨论。

---

## 版本发布

### Hermes Agent v1.1.3（稳定版）
- **发布日期**：2027-01-01
- **更新内容**：补丁版本，滚合自 v1.1.2 以来的 1,691 个 PR，面向所有渠道提供稳定构建，包括 macOS（.dmg/.zip）、Windows 安装程序、Linux AppImage、Microsoft Store 应用、CLI、Docker 及 Hermes Cloud。
- **Canary 构建**：同步发布 `canary.20270101T192859Z-v1.1.3` 与 `canary.20270101T064715Z-v1.1.2` 供前沿测试。

[查看完整 Release 页面](https://github.com/NousResearch/hermes-agent/releases)

---

## 社区热点 Issues（精选 10 条）

| # | 标题 | 核心内容 | 为何值得关注 | 链接 |
|---|------|----------|--------------|------|
| #179190 | Kanban workers hard-fail at finalize on long runs | 长时间运行的 Kanban 工作器在会话上下文压缩阈值触发时，`finalize` 阶段以 `exit 1` 崩溃并被记为崩溃，短运行未受影响。 | P2 级核心 Agent 缺陷，直接影响长任务稳定性，自动重试会耗尽重试预算，已有 7 条社区跟进。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/179190) |
| #49405 | .env Redaction Mechanism Corrupts Source File on Write-back | 凭据脱敏输出若被代理写回 `.env`，会导致所有密钥永久丢失。 | P2 级数据安全与完整性问题，涉及凭证泄露与不可逆损坏，优先级标记为 5。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/49405) |
| #142069 | skill_manage write_file to SKILL.md skips validation; empty content wipes the skill | `write_file` 操作对 `SKILL.md` 无内容校验，空内容会直接覆盖并导致技能在所有会话中加载为空。 | P3 但优先级标记为 10，属于技能系统数据毁坏风险，社区关注度高。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/142069) |
| #118975 | computer_use reconnect after cua-driver transport drop is a no-op | `computer_use` 在 cua-driver MCP 传输断开后无法恢复，会话标签随传输一起失效，导致 `session_unavailable`。 | P2 级工具链缺陷，影响计算机使用代理的可用性，已有修复尝试但不足以彻底解决。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/118975) |
| #119529 | web_extract fails on fresh installs — autodetect picks search-only ddgs as extract backend | 新安装环境下若仅安装 `ddgs` 且未配置 Web API 密钥，`web_extract` 始终失败，因为 ddgs 仅支持搜索不支持内容提取。 | P2 级新安装体验问题，影响 Web 工具链开箱可用性，已有 5 条评论。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/119529) |
| #129112 | [Bug][Desktop]: Preview-pane tab in titlebar strip has no close control (regression) | Windows 桌面端标题栏预览窗格标签缺少关闭控件，属于回归缺陷。 | P2 级桌面端 UX 回归问题，直接影响日常操作效率。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/129112) |
| #95573 | Feature: session message delta + SSE feed for mobile mirror clients (Option A) | 为移动端镜像客户端提供会话消息增量 + SSE 推送，替代轮询方案。 | P3 功能需求，优先级 1，涉及网关、会话与仪表盘，社区对移动端实时同步需求强烈。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/95573) |
| #171547 | [Feature]: Hermes Mobile — one main chat per agent, with optional topic threads | 移动端希望每个代理保持一个主聊天，并支持可选话题线程，降低切换会话的注意力成本。 | P3 功能需求，优先级 4，价值标记为 high，反映社区对移动端 UX 的核心期待。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/171547) |
| #49464 | auxiliary.vision with dashscope/qwen models always fails on Windows | Windows 上配置 DashScope/Qwen 视觉模型后，内置图像分析始终失败，提示 "couldn't be analyzed"。 | P2 级提供商/多模态缺陷，需重现，影响 Windows 用户的视觉能力。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/49464) |
| #181707 | Gateway session hygiene: allow lowering the token threshold from config | 网关会话卫生检查的 `threshold_pct=0.85` 目前硬编码，社区请求通过 `compression.hygiene_threshold_pct` 等配置项降低阈值。 | 新创建 Issue（2027-01-01），涉及网关与压缩配置，体现社区对会话上下文管理灵活性的需求。 | [查看 Issue](https://github.com/NousResearch/hermes-agent/issues/181707) |

---

## 重要 PR 进展（精选 10 条）

| # | 标题 | 类型 | 功能/修复摘要 | 链接 |
|---|------|------|--------------|------|
| #98566 | perf(state): defer sidebar preview/last_active fetch to after LIMIT in list_sessions_rich | 性能 | 将侧边栏预览/最后活跃时间获取推迟到 `LIMIT` 之后，使会话列表加载从 ~19s 降至 0.03s（1.6k 会话、39k 消息、705MB state.db）。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/98566) |
| #181748 | fix(market): follow the plugin catalog for agent plugins | 修复 | 市场代理现在遵循插件目录的当前批准版本，避免因插件版本不一致导致代理更新被阻塞。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/181748) |
| #49454 | fix: hide TUI phantom metadata sessions | 修复 | 隐藏仅用于模型切换元数据的 TUI 草稿会话壳，避免其出现在 `session.list` / `session.most_recent` 中。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/49454) |
| #65930 | feat(agent): add configurable quality-first pet hatching | 功能 | 将 `/hatch` 与 Electron 桌面宠物生成器整合为可配置的质量优先工作流，支持图像提供商、模型、风格、种子、参考图、草稿数、并发等。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/65930) |
| #181775 | Hermes can edit your file when only its folder is locked | 修复 | 修复文件编辑权限问题：仅拥有文件所有权或单文件挂载到容器时，Hermes 现可正常编辑，不再误报 "Permission denied"。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/181775) |
| #181778 | agent-catalog: add my-bookkeeper v1.0.0 (community) | 功能 | 社区代理 `my-bookkeeper` 加入目录，支持小企业账务分类、月末对账、收据整理与现金流总结。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/181778) |
| #102373 | fix(desktop-update): stop Windows hand-off hanging on gateway pipe chatter | 修复 | 修复 Windows 桌面更新交接脚本因网关管道通信而挂起，导致 Hermes.exe 无法重新启动的问题。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/102373) |
| #173532 | fix(desktop): preserve sandbox on update restart and fix window lifecycle/quit guard | 安全 | 修复桌面端更新重启时沙箱被禁用的问题，并修复窗口生命周期/退出守护，共 13 处修复。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/173532) |
| #181702 | fix(approval): gate cd-relative in-place edits of the Hermes config/env | 安全 | 修复配置/环境文件原地编辑的审核绕过问题，防止通过 `cd` 后使用相对路径绕过 `sed -i` 等保护。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/181702) |
| #49395 | feat: add JSON output for one-shot CLI | 功能 | 为一次性 CLI 运行添加 `--output-format` 选项，支持结构化 JSON 输出，便于脚本调用与机器可读场景。 | [查看 PR](https://github.com/NousResearch/hermes-agent/pull/49395) |

---

## 功能需求趋势

从近 24 小时更新的 17 条 Issues 及社区讨论中，可提炼出以下关注方向：

1. **移动端会话体验优化**：社区持续推动移动端镜像客户端的 SSE 实时推送（#95573）、单主聊天 + 话题线程（#171547）以及聊天自定义分组（#170173），表明移动端 UX 是当前产品路线图的重要补充方向。
2. **会话与上下文管理**：Kanban 长任务稳定性（#179190）、网关

:::

:::details{title="OpenClaw" repo="openclaw/openclaw"}

# OpenClaw 社区动态日报
**日期**: 2027-01-02  
**数据来源**: github.com/openclaw/openclaw  
**定位**: AI 开发工具技术分析

---

## 1. 今日速览

OpenClaw 今日发布 **v2027.1.1-beta.1**，主要变更为配对设备默认行为调整：Mac 与 Linux 设备默认承载聊天，需通过 `nodeHost.workerRuns.enabled` 显式关闭命令-only 模式。社区活跃度保持高位，过去 24 小时内有 6 条 Issue 更新、50 个 PR 活跃，核心关注点集中在 **Android 端交互体验**、**PostgreSQL 会话状态锁竞争** 以及 **CLI/插件管理体验** 三个方向。

---

## 2. 版本发布

### v2027.1.1-beta.1
- **Paired device defaults**: 配对的 Mac 和 Linux 机器现在默认承载聊天。若希望保持命令-only 模式（包括旧配对），需将 `nodeHost.workerRuns.enabled` 设为 `false`。  
  [查看 Release](https://github.com/openclaw/openclaw/releases/tag/v2027.1.1-beta.1)

### 最近参考版本
- **v2026.12.27**: 101 commits · 95 PRs · 71 contributors  
- **v2026.12.26**: 106 commits · 98 PRs · 73 contributors  

---

## 3. 社区热点 Issues（过去 24 小时更新）

> 注：过去 24 小时内更新的 Issue 共 6 条，以下为全部列出。

| # | 标题 | 状态 | 核心内容 | 为何值得关注 | 链接 |
|---|------|------|----------|--------------|------|
| #238747 | WebChat attachment Download button does nothing | OPEN | WebChat 控制台中点击附件下载按钮无任何反应，未发出网络请求 | 直接阻断用户获取文件，属 P2 UX 缺陷，且发生在最新稳定版 2026.12.27 | [链接](https://github.com/openclaw/openclaw/issues/238747) |
| #237659 | Android: people cannot be invited to a chat | OPEN | Android 端无法邀请他人加入聊天，待批准参与者无任何状态反馈 | 影响团队协作核心流程，已有对应 PR #237769 在跟进 | [链接](https://github.com/openclaw/openclaw/issues/237659) |
| #237658 | Android: a shared chat does not show who is viewing or typing | CLOSED | Android 共享聊天不显示谁在查看/谁在输入，易导致重复回复 | 已通过 PR #237762 修复，体现社区对多端状态同步的重视 | [链接](https://github.com/openclaw/openclaw/issues/237658) |
| #232747 | Android search should find words inside chats | CLOSED | Android 搜索仅匹配聊天名称，不搜索聊天内文本 | 与 Web 端体验不一致，影响历史信息检索效率 | [链接](https://github.com/openclaw/openclaw/issues/232747) |
| #238798 | Knip reports iOS Access restart check as unused | OPEN | 依赖检查将 `proveRestart` 误报为未使用，因其在子进程中调用 | CI 检查误报会干扰开发者提交，需修正脚本导出检测逻辑 | [链接](https://github.com/openclaw/openclaw/issues/238798) |
| #238800 | Native translation check fails on Android clock formats | CLOSED | `pnpm native:i18n:verify` 将 `H:mm`/`h:mm` 误判为未翻译文本 | 涉及 Android 国际化构建流程，已有配套 PR #238801 修复 | [链接](https://github.com/openclaw/openclaw/issues/238800) |

---

## 4. 重要 PR 进展（过去 24 小时更新）

| # | 标题 | 状态 | 功能/修复摘要 | 关联 Issue | 链接 |
|---|------|------|--------------|------------|------|
| #226210 | fix: keep Stop working when session reads are busy | OPEN | 修复会话读取繁忙时“停止”按钮可能中断运行但 UI 仍等待确认的问题，涉及网关会话状态与安全边界 | #223390 | [链接](https://github.com/openclaw/openclaw/pull/226210) |
| #237769 | feat: invite people to a chat and set their access from Android | OPEN | Android 端新增邀请成员并设置访问权限能力，解决待批准参与者无状态反馈问题 | #237659 | [链接](https://github.com/openclaw/openclaw/pull/237769) |
| #237762 | feat: see who is viewing or typing in a shared chat on Android | CLOSED | Android 共享聊天新增“谁在查看/谁在输入”状态展示，避免重复回复 | #237658 | [链接](https://github.com/openclaw/openclaw/pull/237762) |
| #238765 | fix(postgres): keep tool usage moving when another chat is blocked | OPEN | 拆分 PostgreSQL 写入锁等待与语句执行时间，避免单个聊天的转录写入阻塞其他聊天的工具得分记录 | #211508 | [链接](https://github.com/openclaw/openclaw/pull/238765) |
| #238764 | improve(postgres): distinguish writer lock waits from statement time | OPEN | 在诊断 OTel 中区分写入锁等待与实际 SQL 执行时间，便于运维定位慢写入根因 | #211508 | [链接](https://github.com/openclaw/openclaw/pull/238764) |
| #238781 | fix: save chat messages during compaction and show pending confirmation | OPEN | 会话摘要压缩期间发送的消息可正常保存，并显示待确认状态，避免重复报错 | — | [链接](https://github.com/openclaw/openclaw/pull/238781) |
| #238611 | fix(codex): keep the texts Codex writes between tool calls | OPEN | 修复 Codex 对话中工具调用之间写入的文本在重载后丢失的问题 | — | [链接](https://github.com/openclaw/openclaw/pull/238611) |
| #238785 | fix: keep sent files working in forks after original chat is deleted | OPEN | 修复原聊天删除后，分叉/侧边聊天中已发送文件无法打开的数据丢失问题 | — | [链接](https://github.com/openclaw/openclaw/pull/238785) |
| #238794 | refactor(doctor): decide QQBot access in one place | OPEN | 统一 QQBot 2.0 审批权限判断逻辑，避免嵌套函数导致说明与实际设置不一致 | — | [链接](https://github.com/openclaw/openclaw/pull/238794) |
| #238801 | fix: stop Android clock formats from failing the translation check | CLOSED | 将 `H:mm`/`h:mm` 排除在原生国际化校验之外，修复构建检查误报 | #238800 | [链接](https://github.com/openclaw/openclaw/pull/238801) |

---

## 5. 功能需求趋势

从近期 Issues 与 PR 可提炼出以下社区关注方向：

1. **移动端协作体验补全**  
   Android 端持续成为反馈重灾区：搜索仅匹配聊天名（#232747）、无法邀请成员（#237659）、共享聊天状态不可见（#237658）、附件下载失效（#238747）。社区期望移动端与 Web 端在协作功能上达到对等。

2. **会话状态与并发稳定性**  
   多个 PR 围绕 PostgreSQL 锁竞争（#238764、#238765）、会话读取繁忙时的停止行为（#226210）、压缩期间消息保存（#238781）展开，说明高并发会话场景下的状态一致性是当前核心技术债。

3. **AI 代理与工具链可靠性**  
   Codex 文本丢失（#238611）、Claude CLI 流式回复丢失（#236777）、语音笔记发送竞态（#238718）等问题表明，多模态/多代理交互的可靠性仍需加强。

4. **开发者工具链与 CI 体验**  
   Knip 未使用导出误报（#238798）、原生国际化校验误报（#238800）、内置插件卸载提示（#238757）等反映社区希望降低误报干扰，提升 CLI 与构建脚本的开发者友好度。

---

## 6. 开发者关注点

- **Android 端 UX 摩擦点高发**：搜索、邀请、状态同步、附件下载等基础交互缺失直接影响日常使用，建议优先纳入下一版本移动端迭代计划。
- **网关会话锁竞争**：PostgreSQL 写入锁成为多聊天并发场景下的瓶颈，后续需继续拆分细粒度锁并完善 OTel 诊断指标。
- **CI 检查误报成本**：Knip 与原生 i18n 校验的误报会阻塞 PR 合并，建议完善静态分析规则，减少对维护者的审查干扰。
- **安全与权限统一**：QQBot 审批权限（#238794）、内置插件卸载（#238757）等涉及安全边界，需确保权限判断逻辑单一化且用户提示清晰。

---

*本日报基于 GitHub 仓库 `openclaw/openclaw` 在 2027-01-02 的公开数据生成，适合技术开发者及社区运营人员快速捕捉社区动态。*

:::
