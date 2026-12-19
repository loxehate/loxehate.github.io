---
title: "AI 开源趋势日报"
published: 2026-12-19
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-19

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-19 00:00 UTC

---

# AI 开源趋势日报（2026-12-19）

## 今日速览

今日 GitHub AI 生态呈现明显的“Agent 工程化”爆发态势，以 `.agents` 目录技能体系、Gemini Skills、Claude Code 最佳实践等项目为代表，开发者正从“会对话的模型”转向“可编排、可落地的智能体”。推理引擎侧，vLLM 登陆华为昇腾（vllm-ascend）标志着大模型推理框架的国产硬件适配进入加速期；与此同时，PhysicsNeMo 等物理 AI 框架表明“AI for Science”正从实验室走向工程化。整体来看，Agent 框架、端侧模型与垂直应用三条主线同步发力，社区关注重心已从模型本体转向可编排、可评测、可私有化部署的完整工具链。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [openai/plugins](https://github.com/openai/plugins) | - / +1136 | OpenAI 官方插件生态，今日登顶 Trending 增长，反映模型插件化扩展能力再受社区高度关注。 |
| [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | - / +718 | Gemini API 官方技能库，聚焦模型与 Agent 交互的 SDK 封装，为多模态 Agent 开发提供标准化组件。 |
| [vllm-project/vllm-ascend](https://github.com/vllm-project/vllm-ascend) | - / +22 | vLLM 社区维护的华为昇腾硬件插件，填补主流推理引擎在国产算力上的适配空白。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,490 / - | 基于 Rust 的模块化 LLM 应用构建框架，强调类型安全与可扩展性，适合构建生产级 Agent 应用。 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,703 / - | 全面的 LLM 评测平台，覆盖 Qwen、GLM、DeepSeek 等主流模型与 100+ 数据集，是模型能力对标的基础设施。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [mattpocock/skills](https://github.com/mattpocock/skills) | - / +1243 | 基于 `.agents` 目录的工程师技能体系，今日 Trending 增长最高，标志着“Agent 技能即代码”的范式开始流行。 |
| [obra/superpowers](https://github.com/obra/superpowers) | - / +712 | Agentic 技能框架与软件开发方法论，主张通过技能编排实现智能体工程化，与 skills 项目形成互补。 |
| [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | - / +1184 | Claude Code 从“vibe coding”到 Agentic 工程的最佳实践集，为 AI 原生开发工作流提供参考模板。 |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 39,332 / - | Agent 前端栈与 AG-UI 协议，支持 React/Angular/Mobile 等多端，正在定义智能体与前端界面的交互标准。 |
| [Eigenwise/atomic-agents](https://github.com/Eigenwise/atomic-agents) | 6,369 / - | 主张“原子化”构建 AI Agent，通过拆分细粒度能力实现多智能体系统的可组装与可维护。 |
| [trycua/cua](https://github.com/trycua/cua) | 36,338 / - | 面向 Computer-Use 2.0 的开源驱动与跨系统沙箱，提供训练、评测与数据生成基础设施，推动“屏幕操作智能体”落地。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [commaai/openpilot](https://github.com/commaai/openpilot) | - / +719 | 基于 AI 的机器人操作系统与驾驶辅助方案，已支持 300+ 车型，是端侧 embodied AI 的代表性开源应用。 |
| [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | - / +24 | 本地优先的 AI 会议笔记本，支持 BYOK 与 Rust/GPUI 原生实现，主打隐私与离线可用。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 85,507 / - | AI 将文档或主题转换为原生 PowerPoint 幻灯片，支持图表、动画与音频，垂直办公场景的典型 Agent 应用。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 77,555 / - | LLM 驱动的多市场股票智能分析系统，集行情、新闻、决策看板与自动推送，面向金融垂直领域。 |
| [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | - / +38 | 物理 AI 框架，用于研究、训练与部署科学计算模型，代表 AI for Science 的工程化方向。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 77,435 / - | 两小时从零训练 64M 大模型，极低门槛的 LLM 从零教学与实践框架，适合快速验证模型架构。 |
| [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | - / +677 | 由 coding agent 导演的代码生成电影与动态设计工具，探索生成式模型在创意内容制作中的工作流应用。 |
| [thinkwee/AgentsMeetRL](https://github.com/thinkwee/AgentsMeetRL) | 1,921 / - | Agentic RL 精选列表，聚焦强化学习与智能体的结合，是大模型后训练与决策优化的前沿方向。 |
| [FonaTech/Project_Chronos](https://github.com/FonaTech/Project_Chronos) | 208 / - | 零停顿 MoE 推理技术，通过 Lookahead Prediction 与异步 DMA 预取优化 SSD I/O，针对大模型推理性能瓶颈。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47,749 / - | 隐私优先、自托管的知识工作空间，支持人与 AI Agent 协作，是本地化 RAG 知识管理的代表项目。 |
| [unitycatalog/unitycatalog](https://github.com/unitycatalog/unitycatalog) | - / +68 | 开源多模态数据与 AI 目录，统一管理数据资产与模型元数据，为企业级 RAG 提供基础目录层。 |
| [pillowsofwind/Knowledge-Conflicts-Survey](https://github.com/pillowsofwind/Knowledge-Conflicts-Survey) | 163 / - | EMNLP 2024 大模型知识冲突调研官方仓库，为 RAG 系统中的知识一致性问题提供学术参考。 |

## 趋势信号分析

今日热榜最显著的信号是 **Agent 工程化范式的社区爆发**：`mattpocock/skills`、`obra/superpowers` 与 `claude-code-best-practice` 同步登榜，表明开发者正将智能体从“聊天插件”转化为可版本化、可编排的软件工程资产；`.agents` 目录作为技能仓库的概念，可能成为下一代 AI 原生开发的标准结构。推理基础设施方面，`vllm-ascend` 的出现标志着主流推理引擎开始系统性适配国产算力，硬件多样化成为大模型落地的关键变量。在前沿方向，`PhysicsNeMo` 与 `AgentsMeetRL` 分别代表“AI for Science”与“Agent + RL”首次获得显著关注，暗示社区正从通用对话模型向专业领域与决策型智能体延伸。这些趋势与近期大模型厂商推出 Agent SDK、计算机使用（Computer-Use）能力的行业动向高度关联，开源生态正在快速跟进并标准化相关工程实践。

## 社区关注热点

- **[mattpocock/skills](https://github.com/mattpocock/skills)**：今日 Trending 增长最高（+1243），值得重点观察 `.agents` 技能目录是否成为 AI 原生项目的新标准。
- **[vllm-project/vllm-ascend](https://github.com/vllm-project/vllm-ascend)**：vLLM 在昇腾上的社区插件，关注国产算力对主流推理框架的适配进度与性能表现。
- **[CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit)**：AG-UI 协议与多端 Agent 前端栈，可能定义未来智能体与用户界面的交互标准。
- **[trycua/cua](https://github.com/trycua/cua)**：Computer-Use 2.0 开源驱动与沙箱，适合关注“屏幕操作型智能体”的训练与评测基础设施。
- **[siyuan-note/siyuan](https://github.com/siyuan-note/siyuan)**：隐私优先的自托管 AI 知识工作空间，是本地化 RAG 与个人知识管理的重要参考实现。

---

## Trending top10项目

1. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1243
   真正工程师的技能。直接来自我的 .agents 目录。
2. [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) [TypeScript]
   ⭐ 0 | 今日 +677
   由代码生成的电影级发布影片与动效设计，由你的编码代理导演。
3. [openai/plugins](https://github.com/openai/plugins) [JavaScript]
   ⭐ 0 | 今日 +1136
   OpenAI 插件
4. [php/php-src](https://github.com/php/php-src) [C]
   ⭐ 0 | 今日 +24
   PHP 解释器
5. [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) [Python]
   ⭐ 0 | 今日 +718
   适用于 Gemini API、SDK 及模型/代理交互的技能
6. [commaai/openpilot](https://github.com/commaai/openpilot) [Python]
   ⭐ 0 | 今日 +719
   openpilot 是面向机器人的操作系统。目前可升级 300 多款支持车型的驾驶辅助系统。
7. [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) [HTML]
   ⭐ 0 | 今日 +1184
   从 vibe coding 到代理工程——熟能生巧，Claude 臻于完美
8. [obra/superpowers](https://github.com/obra/superpowers) [Shell]
   ⭐ 0 | 今日 +712
   一套可落地的代理技能框架与软件开发方法论
9. [unitycatalog/unitycatalog](https://github.com/unitycatalog/unitycatalog) [Java]
   ⭐ 0 | 今日 +68
   面向数据与 AI 的开放多模态目录
10. [fastrepl/anarlog](https://github.com/fastrepl/anarlog) [Rust]
   ⭐ 0 | 今日 +24
   开源、本地优先的私密会议 AI 记事本。无机器人、本地 SQLite、支持 BYOK，原生 Rust/GPUI，Granola 替代方案。
