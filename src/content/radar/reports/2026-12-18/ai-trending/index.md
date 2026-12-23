---
title: "AI 开源趋势日报"
published: 2026-12-18
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-18

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-18 00:00 UTC

---

# AI 开源趋势日报（2026-12-18）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“Agent 工程化”爆发态势，OpenAI、Gemini 等大模型厂商相继开源插件与技能库，推动 Agent 从对话向自动化执行转型。自主红队 Agent、个人编程 Agent 及垂直领域 Agent（交易、求职、股票分析）集中登榜，显示社区正加速将大模型能力落地为具体生产力工具。同时，Rust 与轻量化训练框架（如 rig、minimind）获得关注，表明开发者在追求推理效率与本地部署的同时，也在探索低成本模型定制路径。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [openai/plugins](https://github.com/openai/plugins) | - / +1,248 | OpenAI 官方插件生态，今日新增 stars 激增，标志着大模型插件标准化与生态扩张再度受到社区高度关注。 |
| [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | - / +265 | Gemini API 官方技能库与 SDK 示例，为构建基于 Gemini 的模型与 Agent 交互提供标准化模板。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,485 / - | Rust 编写的模块化 LLM 应用框架，适合追求高性能与类型安全的 AI 工程化开发。 |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 39,315 / - | Agent 前端栈与 AG-UI 协议实现，支持 React/Angular/Mobile 等多端生成式 UI，连接 Agent 与前端的关键基础设施。 |
| [codewhale-hq/Codewhale](https://github.com/codewhale-hq/Codewhale) | 41,271 / - | Rust 编程 Agent，支持多 Agent 舰队、MCP 插件及 OS 沙箱，为终端与桌面端 AI 编程提供底层工具链。 |
| [FonaTech/Project_Chronos](https://github.com/FonaTech/Project_Chronos) | 208 / - | 基于 Lookahead Prediction 与异步 DMA 预取的零停顿 MoE 推理优化，针对 SSD I/O 做了专项加速。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [mattpocock/skills](https://github.com/mattpocock/skills) | - / +1,347 | 面向工程师的 Agent 技能库，直接源于作者 .agents 目录，今日新增 stars 榜首，反映 Agent 技能共享需求旺盛。 |
| [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | - / +1,265 | 从“vibe coding”到 Agentic 工程实践的 Claude Code 最佳实践集，为 AI 原生开发方法论提供参考。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | - / +1,419 | 自主红队 Hacking Agent，今日新增 stars 破千，显示安全自动化 Agent 成为社区新热点。 |
| [obra/superpowers](https://github.com/obra/superpowers) | - / +571 | Agentic 技能框架与软件开发方法论，主打 Shell 层面的 Agent 自动化编排。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 273,935 / - | NousResearch 开源的个人成长型 AI Agent，主打“随你一起成长”的交互模型。 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 121,718 / - | 赋予 AI Agent 浏览整个互联网的能力（Twitter/Reddit/YouTube 等），零 API 费用 CLI 工具。 |
| [zhayujie/CowAgent](https://github.com/zhayujie/CowAgent) | 48,394 / - | 开源个人 AI 助手与 Agent Harness，支持多 Agent、多模型、多模式，具备任务规划与自我进化记忆。 |
| [Eigenwise/atomic-agents](https://github.com/Eigenwise/atomic-agents) | 6,365 / - | 原子化构建 AI Agent，强调模块化与可组合的 Agent 工作流设计。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [commaai/openpilot](https://github.com/commaai/openpilot) | - / +218 | 基于 AI 的机器人操作系统与驾驶辅助系统，已支持 300+ 车型，代表端侧 AI 在自动驾驶的落地规模。 |
| [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | 89,204 / - | 开源 AI 求职 Agent，聚合数万家公司的数百万岗位并打分匹配，垂直场景 Agent 的代表作。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 85,323 / - | AI 将文档或主题转换为原生 PowerPoint 幻灯片，支持图表、动画与音频，面向办公自动化场景。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 77,493 / - | LLM 驱动的多市场股票智能分析系统，集行情、新闻、决策看板与自动推送于一体。 |
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 40,196 / - | 个人交易 AI Agent，面向量化与投资决策的垂直 Agent 应用。 |
| [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47,734 / - | 隐私优先、自托管的知识工作空间，支持人与 AI Agent 协作，兼具知识管理与 AI 应用属性。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 77,336 / - | 两小时从零训练 64M 参数大模型，极低门槛的 LLM 从零训练教程与代码，适合教育与快速实验。 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,699 / - | LLM 评测平台，覆盖 OpenAI、Anthropic、Gemini、Qwen、GLM、DeepSeek 等 100+ 数据集，模型能力评测基础设施。 |
| [samchon/nestia](https://github.com/samchon/nestia) | 2,186 / - | NestJS 辅助工具与 AI 聊天机器人开发框架，连接后端开发与 LLM 应用。 |
| [datamllab/OpenEBFM](https://github.com/datamllab/OpenEBFM) | 652 / - | 能量基础模型（Energy-Based Foundation Models）训练与规模化开源代码，探索非自回归模型新范式。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47,734 / - | 自托管知识工作空间，支持人机协作，可作为私有化 RAG 知识库的前端与承载平台。 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | 61,691 / - | 《深入理解 AI Agent》开源配套仓库，含全书正文、PDF 与章节代码，适合构建 Agent 知识体系。 |
| [llm-jp/awesome-japanese-llm](https://github.com/llm-jp/awesome-japanese-llm) | 1,452 / - | 日本语 LLM 综合清单，为区域语言模型检索与知识积累提供索引。 |

## 趋势信号分析

今日热榜显示，**AI Agent 工程化与技能化**是社区获得爆发式关注的核心方向。OpenAI Plugins、Gemini Skills、mattpocock/skills 与 obra/superpowers 等项目集中登榜，表明开发者正从单一模型调用转向构建可复用、可编排的 Agent 技能体系；BitterSecurity/Decepticon 的高增速进一步揭示“自主安全 Agent”已成为新兴细分赛道。

在技术栈方面，**Rust 语言在 AI 基础设施中的渗透加速**，0xPlaygrounds/rig 与 codewhale-hq/Codewhale 均主打 Rust 实现的 LLM 框架与编程 Agent，侧重类型安全、性能与沙箱隔离。与此同时，jingyaogong/minimind 等“两小时训练 64M 模型”的极简训练项目走红，反映社区对低成本、可本地化部署的模型定制需求持续升温。

与行业事件关联方面，OpenAI 与 Google 相继开源插件与技能库，呼应近期大模型厂商推动“模型即平台（Model-as-Platform）”战略的趋势；Claude Code 最佳实践项目的出现，则与 AI 原生编程（vibe coding → agentic engineering）的方法论演进同步。整体来看，2026 年底的 AI 开源热点已从模型竞赛转向 Agent 应用层与基础设施层的落地竞争。

## 社区关注热点

- **[BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon)**：自主红队 Agent，今日新增 stars 破千，安全自动化方向值得关注。
- **[mattpocock/skills](https://github.com/mattpocock/skills)**：Agent 技能共享库，今日新增 stars 榜首，反映 Agent 技能标准化需求。
- **[0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig)**：Rust 原生 LLM 框架，适合关注高性能 AI 工程化的开发者。
- **[jingyaogong/minimind](https://github.com/jingyaogong/minimind)**：极低门槛的 LLM 从零训练项目，适合快速原型验证与教学场景。
- **[CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit)**：Agent 前端栈与 AG-UI 协议，连接 Agent 与多端 UI 的关键基础设施。

---

## Trending top10项目

1. [openai/plugins](https://github.com/openai/plugins) [JavaScript]
   ⭐ 0 | 今日 +1248
   OpenAI 插件
2. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1347
   真正工程师的技能。来自我的 .agents 目录。
3. [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) [HTML]
   ⭐ 0 | 今日 +1265
   从 vibe 编码到代理工程，熟能生巧，让 Claude 完美
4. [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) [Python]
   ⭐ 0 | 今日 +265
   Gemini API、SDK 及模型/代理交互技能
5. [danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams) [Rust]
   ⭐ 0 | 今日 +670
   快速、原生的 Microsoft Teams 聊天客户端
6. [gofiber/fiber](https://github.com/gofiber/fiber) [Go]
   ⭐ 0 | 今日 +385
   ⚡️ 受 Express 启发的 Go Web 框架
7. [commaai/openpilot](https://github.com/commaai/openpilot) [Python]
   ⭐ 0 | 今日 +218
   openpilot 是机器人操作系统，可升级 300 多款支持汽车的驾驶辅助系统
8. [aquasecurity/trivy](https://github.com/aquasecurity/trivy) [Go]
   ⭐ 0 | 今日 +369
   在容器、Kubernetes、代码仓库、云等中查找漏洞、误配、密钥、SBOM 等
9. [Zaneris/passenger](https://github.com/Zaneris/passenger) [C#]
   ⭐ 0 | 今日 +386
   跨平台免费开源 C#/.NET IDE：后退调试、热重载、CPU/内存分析、数据库工具、实时 XAML 预览、Godot、Aspire 和容器支持，以及 AI 编码代理工具
10. [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) [Python]
   ⭐ 0 | 今日 +1419
   红队自动化黑客代理
