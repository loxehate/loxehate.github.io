---
title: "AI 开源趋势日报"
published: 2026-12-07
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-07

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-07 00:00 UTC

---

# AI 开源趋势日报（2026-12-07）

## 今日速览

今日 AI 开源生态呈现明显的“端侧推理与 Agent 基础设施双轮驱动”格局。Strata、omlx、basalt 等本地推理引擎在 Trending 榜单爆发，显示消费级硬件运行大模型的需求持续升温；Chrome DevTools MCP、icm-architect、Decepticon 等编码与安全 Agent 项目涌现，标志着 AI 智能体正从通用对话向专业垂直场景深度渗透。与此同时，Unsloth 等模型训练工具与 Dify、LangChain 等工作流平台保持高活跃度，开发者正在加速构建从模型微调到 Agent 部署的完整开源栈。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [Niko1221/Strata](https://github.com/Niko1221/Strata) | - / +1,170 | 一键安装的消费级硬件 AI 推理引擎，支持 Intel/AMD/Nvidia/Apple 全平台，今日 Trending 增速最快。 |
| [jundot/omlx](https://github.com/jundot/omlx) | - / +306 | 针对 Apple Silicon 优化的 LLM 推理服务器，支持连续批处理与 SSD 缓存，从 macOS 菜单栏管理。 |
| [jesdga95/basalt](https://github.com/jesdga95/basalt) | - / +304 | 针对 NVIDIA Blackwell 架构优化的本地推理引擎，体现新 GPU 架构的软件栈适配需求。 |
| [ollama/ollama](https://github.com/ollama/ollama) | 189,387 / - | 跨平台大模型运行工具，支持 Qwen、DeepSeek、Gemma 等主流模型，是本地模型部署的事实标准。 |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | - / +405 | 面向编码 Agent 的 Chrome DevTools MCP 服务器，将浏览器调试能力暴露给 AI 编程助手。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [RinDig/icm-architect](https://github.com/RinDig/icm-architect) | - / +2,723 | 将任意流程或问题设计为 ICM 工作区（文件夹即 Agent 架构），今日 Trending 增速第二，Agent 架构化思路引发关注。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | - / +73 | 面向红队的自主黑客 Agent，展示 AI Agent 在网络安全攻防场景的落地。 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | 317,703 / - | 面向 Claude Code、Codex、Cursor 等的 Agent 性能优化系统，涵盖技能、本能、记忆与安全。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 268,775 / - | 可随用户成长的个人 AI Agent，强调长期记忆与个性化演进。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,316 / - | 经典自主 Agent 平台，提供研究、内容、销售与运维等多角色 AI 专家团队。 |
| [langgenius/dify](https://github.com/langgenius/dify) | 162,527 / - | 一体化 Agentic 工作流与 RAG 平台，支持云端/VPC/自托管部署，企业级协作能力突出。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,451 / - | Agent 工程平台，持续主导 LLM 应用开发的编排与集成生态。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [thesysdev/openui](https://github.com/thesysdev/openui) | - / +1,056 | 生成式 UI 开放标准，定义 AI 驱动界面的交互规范，今日 Trending 关注度极高。 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | 179,367 / - | 社区提示词库，支持组织级自托管，是提示词工程的重要知识沉淀。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 160,379 / - | 用户友好的 AI 界面，兼容 Ollama 与 OpenAI API，是本地模型的首选前端壳。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 148,000 / - | 基于大模型与自动化工作流的一键高清短视频生成工具，面向内容创作者垂直场景。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 125,621 / - | 面向金融研究的 Agentic 框架，探索多智能体在交易决策中的应用。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | - / +476 | 本地 LLM 与扩散模型训练/运行 UI，支持 GGUF、MLX、Qwen4、DeepSeek-V4.1 等新模型，今日热门训练工具。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,701 / - | 机器学习模型定义框架，覆盖文本、视觉、音频与多模态模型的推理与训练。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,399 / - | Rust 编写的模块化 LLM 应用构建框架，强调类型安全与可扩展性。 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,676 / - | LLM 评测平台，覆盖 100+ 数据集与多家模型厂商，是模型能力对比的重要基础设施。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 217,586 / - | Agent 知识基础设施，将网页内容结构化并接入 Alexandria 知识库，增强 Agent 联网能力。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 157,810 / - | 将代码库、文档、SQL 与 PDF 转换为可查询的知识图谱，支持 Claude Code、Cursor 等编程工具。 |

## 趋势信号分析

今日热榜显示，**端侧推理引擎**获得社区爆发性关注，Strata、omlx、basalt 集中登榜，反映开发者正加速将大模型下沉至消费级硬件，降低对云端 API 的依赖。**AI Agent 基础设施**是另一大增长极，Chrome DevTools MCP 首次将浏览器调试能力暴露给编码 Agent，icm-architect 提出“文件夹即架构”的 Agent 组织方式，Decepticon 则将 Agent 延伸至红队安全领域，表明 Agent 正从通用对话向专业垂直场景深度渗透。技术栈方面，MCP（Model Context Protocol）与生成式 UI（openui）等新范式首次获得显著关注，可能与近期多模态模型及操作系统级 AI 集成的行业事件相关。整体来看，开源社区正在构建从“模型运行 → 训练微调 → Agent 编排 → 垂直应用”的完整本地化栈。

## 社区关注热点

- **[Niko1221/Strata](https://github.com/Niko1221/Strata)**：今日 Trending 增速最快，全平台一键部署大模型，值得关注其对消费级硬件推理的普惠化影响。
- **[RinDig/icm-architect](https://github.com/RinDig/icm-architect)**：以文件夹结构重新定义 Agent 架构，为 Agent 工作流组织提供了新思路。
- **[unslothai/unsloth](https://github.com/unslothai/unsloth)**：支持 Qwen4、DeepSeek-V4.1 等最新模型的本地训练 UI，适合希望在本地快速微调模型的开发者。
- **[thesysdev/openui](https://github.com/thesysdev/openui)**：生成式 UI 开放标准，可能成为未来 AI 原生应用界面设计的重要参考。
- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)**：为 Agent 提供结构化网页知识接入，是增强 Agent 联网与检索能力的关键基础设施。

---

## Trending top10项目

1. [Niko1221/Strata](https://github.com/Niko1221/Strata) [C++]
   ⭐ 0 | 今日 +1170
   大型 AI 模型，适用于任何消费级硬件：Windows / Linux / Mac 一键安装。Strata 推理引擎支持所有 Intel、AMD、Nvidia 和 Apple 硬件。
2. [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) [C++]
   ⭐ 0 | 今日 +276
   Bitcoin Core 集成/暂存树
3. [andrewyng/openworker](https://github.com/andrewyng/openworker) [Python]
   ⭐ 0 | 今日 +427
4. [jundot/omlx](https://github.com/jundot/omlx) [Python]
   ⭐ 0 | 今日 +306
   针对 Apple Silicon 的 LLM 推理服务器，支持连续批处理和 SSD 缓存，可从 macOS 菜单栏管理
5. [jesdga95/basalt](https://github.com/jesdga95/basalt) [C++]
   ⭐ 0 | 今日 +304
   针对 NVIDIA Blackwell 优化的本地推理引擎
6. [Infisical/infisical](https://github.com/Infisical/infisical) [TypeScript]
   ⭐ 0 | 今日 +702
   Infisical 是用于保护密钥、证书、访问权限和 AI 代理的开源平台。
7. [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) [TypeScript]
   ⭐ 0 | 今日 +405
   面向编码代理的 Chrome DevTools
8. [RinDig/icm-architect](https://github.com/RinDig/icm-architect) [Python]
   ⭐ 0 | 今日 +2723
   代理技能：将任何流程、想法或问题设计为 ICM 工作区（文件夹结构作为代理架构），或将现有文件夹重组为其中之一
9. [unslothai/unsloth](https://github.com/unslothai/unsloth) [Python]
   ⭐ 0 | 今日 +476
   用于本地运行和训练 LLM 及扩散模型的 UI。支持 GGUF、MLX、Qwen4、DeepSeek-V4.1、MiniMax-H3、Gemma 4、FLUX 等。
10. [thesysdev/openui](https://github.com/thesysdev/openui) [TypeScript]
   ⭐ 0 | 今日 +1056
   生成式 UI 的开放标准
