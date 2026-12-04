---
title: "AI 开源趋势日报"
published: 2026-12-04
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-04

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-04 00:00 UTC

---

# AI 开源趋势日报（2026-12-04）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“Agent 技能化”与“本地化小模型”双轮驱动态势。Claude Code 技能包、Agent 技能框架等开发者工具单日新增星标爆发，反映社区正从通用对话转向可落地的 Agent 工程化。同时，两小时训练 64M 大模型的 minimind 登榜，显示极小模型训练与本地部署持续受到关注。Firecrawl 等知识基础设施项目保持高热度，说明 RAG 与 Agent 知识连接仍是核心瓶颈。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 216,234 / +966 | 为 AI Agent 提供网页知识连接基础设施，今日热榜增速显著，是 Agent 知识获取的核心中间件。 |
| [ollama/ollama](https://github.com/ollama/ollama) | 189,018 / — | 本地大模型运行工具，支持多模型一键部署，持续占据 LLM 本地化赛道头部。 |
| [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | — / +126 | Intel 开源 AI 推理加速工具包，适合边缘与本地模型部署场景。 |
| [cursor/plugins](https://github.com/cursor/plugins) | — / +290 | Cursor 官方插件规范与生态，标志 AI 编辑器插件体系开始形成开放标准。 |
| [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | — / +585 | 将任意软件改造为 Agent 原生 CLI，降低传统工具接入智能体的门槛。 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | — / +490 | 基于 Stitch MCP 服务器的 Agent 技能库，推动 Agent 技能标准化与互通。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | — / +1422 | Claude Code 漏洞猎杀技能包，含 85 项技能与 681 个漏洞报告模式，今日单日新增星标登顶。 |
| [obra/superpowers](https://github.com/obra/superpowers) | — / +904 | Agentic 技能框架与软件开发方法论，主打 Agent 驱动的开发流程。 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | — / +689 | 跨 Reddit、X、YouTube 等 15+ 来源的 Agent 社交搜索引擎技能。 |
| [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | — / +365 | 面向 CI/CD 可靠性的开源 Agent，将 AI 引入运维自动化领域。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,361 / — | Agent 工程平台，持续是构建多智能体工作流的事实标准框架。 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | 122,700 / — | 开源浏览器 Agent 基础设施，让 AI 能直接操作浏览器完成网页任务。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | — / +694 | 本地优先的 AI 视频剪辑桌面工具，一键将长视频剪成短视频，提供 MCP 服务器。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 147,458 / — | 基于大模型与自动化工作流一键生成高清短视频，内容创作垂直场景代表。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 124,620 / — | 面向金融研究的 Agentic 系统，探索 AI 在量化交易与投研中的应用。 |
| [CherryHQ/cherry-studio](https://github.com/CherryHQ/cherry-studio) | 54,096 / — | 集模型、Agent 与生产力于一体的 AI 工作空间桌面应用。 |
| [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) | 65,415 / — | 终身个性化 AI 导师，教育垂直场景的 Agent 应用探索。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | — / +513 | 两小时从零训练 64M 大模型，极小模型快速训练方案，今日热榜新增显著。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,588 / — | 机器学习模型定义框架，覆盖文本、视觉、音频与多模态模型，生态基础设施。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 109,512 / — | 手把手在 PyTorch 中从零实现类 ChatGPT 大模型，适合学习与定制训练。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 105,941 / — | 张量与动态神经网络框架，绝大多数 AI 训练与推理的底层依赖。 |
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 201,658 / — | 通用开源机器学习框架，持续在工业界与学术界保持广泛使用。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 95,114 / — | Agent 原生数据库与 RAG 引擎，从检索增强演进为上下文基础设施。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,128 / — | AI 文档处理平台，连接非结构化数据与 LLM 的经典 RAG 框架。 |
| [langgenius/dify](https://github.com/langgenius/dify) | 162,380 / — | 一体化 Agent 工作流与 RAG 流水线平台，支持云端与自建部署。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 156,696 / — | 将代码库、文档、PDF 转为可查询知识图谱，面向 Claude Code 等编码 Agent。 |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | 121,605 / — | 为各类 Agent 提供跨会话持久化上下文，解决长期记忆与上下文压缩问题。 |

## 趋势信号分析

今日热榜显示，**Agent 技能化（Agent Skills）**正在获得社区爆发性关注。Claude-BugHunter 单日新增 1422 颗星，Superpowers、Stitch Skills 等项目紧随其后，开发者不再满足于通用对话，而是追求可直接插入编码 Agent 的垂直技能包。与此同时，**极小模型本地训练**方向出现新信号，minimind 以“两小时训练 64M 模型”登榜，反映低成本、可本地化的模型定制需求正在上升。Firecrawl 与 CLI-Anything 的高增速也印证，Agent 与外部世界的知识连接（Web、CLI、MCP）是当前工程瓶颈。从技术栈看，MCP 协议与 Agent 技能标准开始浮现，可能成为下一阶段 AI 开发的基础设施层。这些趋势与近期大模型向“工具使用”与“多模态 Agent”能力演进的行业方向高度关联。

## 社区关注热点

- **[Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)**：今日单日新增星标破千，红队与漏洞挖掘 Agent 技能包，安全领域 AI 应用值得重点跟进。
- **[minimind](https://github.com/jingyaogong/minimind)**：极低门槛的大模型从零训练方案，适合希望快速理解 LLM 训练全流程的开发者。
- **[Firecrawl](https://github.com/firecrawl/firecrawl)**：Agent 知识基础设施，持续高增速说明 Web 数据接入仍是 Agent 架构的核心痛点。
- **[CLI-Anything](https://github.com/HKUDS/CLI-Anything)**：将传统软件改造为 Agent 原生 CLI，可能加速现有工具链的智能体化改造。
- **[AutoGPT / LangChain](https://github.com/langchain-ai/langchain)**：作为 Agent 工程的长青框架，持续占据高星位，适合作为多智能体工作流的参考实现。

---

## Trending top10项目

1. [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) [Python]
   ⭐ 0 | 今日 +1422
   面向漏洞挖掘与外部红队工作的 Claude Code 技能包——85 个技能，16 个斜杠命令，涵盖 24 个核心漏洞类别的 681 个已披露报告模式，外加企业身份与基础设施攻击矩阵。
2. [obra/superpowers](https://github.com/obra/superpowers) [Shell]
   ⭐ 0 | 今日 +904
   好用的智能体技能框架与软件开发方法论。
3. [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) [Python]
   ⭐ 0 | 今日 +585
   "CLI-Anything：让所有软件都具备智能体原生能力" —— CLI-Hub: https://clianything.cc/
4. [jingyaogong/minimind](https://github.com/jingyaogong/minimind) [Python]
   ⭐ 0 | 今日 +513
   🧠 两小时从零训练出你的 64M 大模型。从零开始，两小时内训练你自己的 64M LLM。
5. [cursor/plugins](https://github.com/cursor/plugins) [TypeScript]
   ⭐ 0 | 今日 +290
   Cursor 插件规范与官方插件
6. [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) [TypeScript]
   ⭐ 0 | 今日 +966
   Firecrawl 是让智能体更智能的知识基础设施。它将你的智能体连接到网络，以及我们的“其他一切”图书馆 Alexandria。
7. [nginx/nginx](https://github.com/nginx/nginx) [C]
   ⭐ 0 | 今日 +119
   NGINX 开源版官方仓库。
8. [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) [C++]
   ⭐ 0 | 今日 +126
   OpenVINO™ 是用于优化和部署 AI 推理的开源工具包。
9. [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) [HTML]
   ⭐ 0 | 今日 +759
   面向 Claude Code、Codex、GitHub Copilot、Cursor、Factory Droid、Qoder 和 Pi 的编辑式图表设计。54 种图表类型。自包含 HTML + SVG。无阴影。无 Mermaid 垃圾。
10. [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) [Python]
   ⭐ 0 | 今日 +689
   智能体社交搜索引擎排名第一。AI 智能体技能，可跨 Reddit、X、YouTube、TikTok、HN、Polymarket 及 15+ 个来源调研任何话题。
