---
title: "AI 开源趋势日报"
published: 2026-12-15
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-15

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-15 00:00 UTC

---

# AI 开源趋势日报（2026-12-15）

## 今日速览

AI 编程 Agent 工具今日爆发，context-mode、openai/skills、free-claude-code 等登上 Trending 榜单，反映开发者对轻量化、低成本 AI 编程助手的强烈需求。AI 视频编辑（hyperframes）与 AI 渗透测试（shannon）等垂直应用获得显著关注，显示 AI 工具正从通用对话向专业场景渗透。主题搜索中，Ollama、LangChain、Dify 等基础设施持续占据高星位，Agent 框架与 RAG 工具成为社区核心关注点。Rust 语言在 AI 工具链（llmfit、rig）中逐步崭露头角，提示高性能推理与本地部署成为新趋势。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [ollama/ollama](https://github.com/ollama/ollama) | 190,170 / — | 本地运行多种大模型的推理引擎，AI 本地开发的事实标准，主题搜索持续高热。 |
| [openai/skills](https://github.com/openai/skills) | — / +95 | OpenAI 官方 Codex 技能目录，标准化 AI 编程 Agent 能力，今日 Trending 新增显著。 |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | — / +1527 | 为编程 Agent 隔离工具输出，大幅减少上下文占用，今日 Trending 榜单黑马。 |
| [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | — / +547 | 一键匹配可在本地硬件上运行的模型与提供商，降低模型部署门槛。 |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | — / +61 | OpenAI API 官方示例与最佳实践指南，持续获得开发者关注。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 272,280 / +671 | 随用户成长的 AI Agent，今日同时登上 Trending 与主题搜索，社区热度极高。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,803 / — | Agent 工程平台，持续主导 AI 应用开发框架赛道。 |
| [langgenius/dify](https://github.com/langgenius/dify) | 163,070 / — | 一体化 Agentic 工作流与 RAG 平台，支持云端与自研部署。 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | 123,478 / — | 专为 AI Agent 设计的隐身浏览器基础设施，在 Stealth Bench 中表现领先。 |
| [zi-yue-1129/DATAGEN](https://github.com/zi-yue-1129/DATAGEN) | 1,822 / — | AI 驱动的多智能体研究助手，自动化假设生成、数据分析与报告撰写。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | — / +1514 | 开源 AI 视频编辑器，支持用 Claude Code、Codex 等重制视频，今日 Trending 夺冠。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 149,194 / — | 基于大模型与自动化工作流一键生成高清短视频，垂直内容创作工具。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 126,352 / — | 面向金融研究的 Agentic 框架，探索 AI 在交易决策中的应用。 |
| [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | — / +673 | AI Web 应用与 API 渗透测试工具，通过真实漏洞利用验证安全风险。 |
| [Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code) | — / +496 | 终端/IDE/手机端免费调用 Claude Code、Codex 等多种 AI 编程助手。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,822 / — | 文本、视觉、音频与多模态模型的定义与推理框架，生态核心基础设施。 |
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 76,957 / — | 两小时从零训练 64M 参数大模型，降低模型训练实验门槛。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,456 / — | 用 Rust 构建模块化、可扩展的 LLM 应用，代表高性能 AI 技术栈新方向。 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,692 / — | 支持 100+ 数据集的 LLM 评测平台，覆盖主流模型与基准。 |
| [datamllab/OpenEBFM](https://github.com/datamllab/OpenEBFM) | 623 / — | 开源能量基础模型训练与扩展代码，探索非 Transformer 模型架构。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 220,416 / — | 为 AI Agent 连接互联网知识的基础设施，使 Agent 更智能。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 160,970 / — | 将代码库、文档、PDF 转为可查询知识图谱，支持多种编程 Agent。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 161,081 / — | 用户友好的 AI 界面，支持 Ollama、OpenAI API 等，适合自研知识助手。 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | 180,041 / — | 社区驱动的 Prompt 分享与收集平台，可自研部署用于组织知识管理。 |

## 趋势信号分析

今日热榜显示，**AI 编程 Agent 周边工具**正在获得社区爆发式关注，context-mode（+1527）、openai/skills（+95）、free-claude-code（+496）集中登榜，核心诉求是降低上下文开销与使用成本，使 AI 编程助手更轻量、更易本地化部署。与此同时，**垂直领域 AI 应用**首次大规模登上 Trending，AI 视频编辑（hyperframes、+1514）与 AI 安全测试（shannon、+673）表明 AI 工具正从通用对话向专业场景快速下沉。

技术栈方面，**Rust 语言在 AI 工具链中崭露头角**，llmfit（+547）与 rig（9,456 总量）分别代表本地模型匹配与高性能 Agent 构建，暗示社区对推理效率与类型安全的关注度提升。与近期大模型发布及代理（Agent）产业化趋势高度相关，开发者正从单纯模型调用转向构建完整的 Agent 工作流与本地推理栈。

## 社区关注热点

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)**：Agent 赛道总量与今日新增双高，值得重点跟踪其“随用户成长”的机制是否可复制。
- **[mksglu/context-mode](https://github.com/mksglu/context-mode)**：今日 Trending 增幅最大的 AI 开发工具，解决 Agent 上下文污染痛点，适合编程 Agent 开发者尝试。
- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)**：AI 视频编辑今日 Trending 夺冠，标志生成式视频工具进入开源自托管阶段。
- **[ollama/ollama](https://github.com/ollama/ollama)**：本地模型运行的事实标准，主题搜索持续高热，是本地 AI 开发的必备基础设施。
- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)**：Agent 知识基础设施，总量超 22 万星，适合构建联网的智能 Agent 应用。

---

## Trending top10项目

1. [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) [TypeScript]
   ⭐ 0 | 今日 +1514
   开源 AI 视频编辑器：编辑自己的素材，或使用 Claude Code、Codex 或免费 Studio 应用创建和重制任何视频。编写 HTML，渲染 MP4。由 HeyGen 提供。
2. [mksglu/context-mode](https://github.com/mksglu/context-mode) [JavaScript]
   ⭐ 0 | 今日 +1527
   免费本地插件，将工具输出隔离在编码代理上下文窗口之外。支持沙箱和 SQLite FTS5 搜索，上下文字节数减少 99%。兼容 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 等 4 个以上代理。零遥测。
3. [abhinavxd/libredesk](https://github.com/abhinavxd/libredesk) [Go]
   ⭐ 0 | 今日 +768
   开源单二进制文件自托管客户支持平台。Intercom、Zendesk、Chatwoot 的轻量级替代方案。
4. [horizon-rust/horizon](https://github.com/horizon-rust/horizon) [Rust]
   ⭐ 0 | 今日 +85
   用 Rust 重写的 Minecraft 26.3。
5. [openai/skills](https://github.com/openai/skills) [Python]
   ⭐ 0 | 今日 +95
   Codex 技能目录
6. [Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code) [Python]
   ⭐ 0 | 今日 +496
   从终端、应用、IDE 或手机免费使用 Claude Code、Codex、Antigravity、VSCode、Pi 和 OpenCode（以及其他 6 个框架，13 亿+ 免费 Token），现在还可通过原生浏览器会话从浏览器使用（多框架 + 多模型，类似 OpenClaw，支持语音 + 友好服务条款）。
7. [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) [TypeScript]
   ⭐ 0 | 今日 +3377
   跨平台成人内容聚合客户端，支持图集、视频、音声、小说和游戏资源；统一搜索、排行榜、阅读播放、订阅追更、离线下载和隐私保护。
8. [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) [Rust]
   ⭐ 0 | 今日 +547
   数百种模型和提供商。一条命令即可查找可在你的硬件上运行的内容。
9. [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) [TypeScript]
   ⭐ 0 | 今日 +673
   Shannon 是面向 Web 应用和 API 的 AI 渗透测试工具。它分析源代码，识别攻击向量，并在漏洞到达生产环境前执行真实漏洞利用以证明其存在。
10. [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) [Python]
   ⭐ 0 | 今日 +671
   与你共同成长的代理。
