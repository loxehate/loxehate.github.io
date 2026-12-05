---
title: "AI 开源趋势日报"
published: 2026-12-05
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-05

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-05 00:00 UTC

---

# AI 开源趋势日报（2026-12-05）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“Agent 化”趋势，Trending 榜单中多个项目直接面向 AI 智能体开发，包括技能插件、编码 Agent 及金融垂直 Agent。RAG 与向量数据库领域持续高热，涌现出无向量 RAG、长期记忆层及上下文数据库等新形态。AI 基础设施正从单一模型调用向“记忆+检索+工具”的复合系统演进，开发者关注重心逐渐从模型本体转向 Agent 工程化与生态插件。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [cursor/plugins](https://github.com/cursor/plugins) | - / +279 | Cursor 官方插件规范与生态，标准化 AI 编辑器扩展开发，今日热度显著。 |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | - / +158 | 面向编码 Agent 的 Chrome DevTools MCP 服务器，让 AI Agent 能直接调用浏览器调试能力。 |
| [Infisical/infisical](https://github.com/Infisical/infisical) | - / +66 | 开源密钥与访问管理平台，明确面向 AI Agent 的凭证安全场景。 |
| [langchain4j/langchain4j](https://github.com/langchain4j/langchain4j) | 13,480 / - | Java 生态的 LLM 应用开发库，为 JVM 开发者提供统一的大模型调用 API。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,388 / - | Rust 编写的模块化 LLM 应用框架，适合构建高性能、类型安全的 AI 程序。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [mattpocock/skills](https://github.com/mattpocock/skills) | - / +694 | 面向工程师的 Agent 技能集合，源自个人 `.agents` 目录，今日 Trending 增长最快。 |
| [andrewyng/openworker](https://github.com/andrewyng/openworker) | - / +297 | Andrew Ng 发起的开源 Worker 项目，聚焦 AI Agent 自动化工作流。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,390 / - | Agent 工程平台事实标准，持续主导 LLM 应用开发框架领域。 |
| [datawhalechina/hello-agents](https://github.com/datawhalechina/hello-agents) | 88,724 / - | 中文《从零开始构建智能体》教程，适合国内开发者快速入门 Agent 原理与实践。 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | 60,800 / - | 《深入理解 AI Agent》开源配套仓库，包含全书正文、PDF 与章节代码。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | - / +215 | 面向金融研究的 Agentic Finance 系统，探索多智能体在交易决策中的应用。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 160,248 / - | 用户友好的 AI 交互界面，支持 Ollama、OpenAI 等多种后端模型。 |
| [CherryHQ/cherry-studio](https://github.com/CherryHQ/cherry-studio) | 54,138 / - | 集模型、Agent 与生产力工具于一体的 AI 工作空间桌面应用。 |
| [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) | 65,602 / - | 基于 LLM 的终身个性化辅导系统，垂直切入教育场景。 |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | 146,888 / - | 100+ 开源 AI Agent 与 RAG 应用集合，适合快速寻找垂直场景参考实现。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

今日 Trending 与主题搜索中未出现明显的模型权重或训练框架新增热门项目，社区关注重心已明显偏向模型应用层与基础设施层。

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 95,176 / - | Agent-native 数据库，从 RAG 引擎演进为 AI 上下文基础设施。 |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | 70,067 / - | AI Agent 记忆层，提供可持久化的上下文记忆基础设施，适合生产环境。 |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,810 / - | 云原生高性能向量数据库，支持大规模向量近邻搜索。 |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | 35,888 / - | 高性能向量数据库与搜索引擎，下一代 AI 检索基础设施。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,138 / - | 面向 AI 的文档处理平台，构建 RAG 应用的核心框架之一。 |
| [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex) | 40,883 / - | 无向量的基于推理的 RAG 文档索引，探索传统向量数据库之外的检索路径。 |
| [topoteretes/cognee](https://github.com/topoteretes/cognee) | 33,840 / - | 开源 AI 记忆平台，为 Agent 提供小模型驱动的长期记忆能力。 |
| [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) | 60,116 / - | 带 AI 混合搜索的极速搜索引擎 API，支持全文与向量检索。 |

## 趋势信号分析

今日热榜显示，AI 开发者工具正从“模型调用”向“Agent 工程化”大规模迁移。Trending 榜单中 `skills`、`chrome-devtools-mcp`、`TradingAgents` 等项目集中爆发，说明社区对能直接赋能 AI Agent 的插件、调试能力及垂直场景方案呈现爆发式关注。与此同时，RAG 领域出现 `PageIndex`（无向量 RAG）、`mem0`（Agent 记忆层）、`OpenViking`（上下文数据库）等新方向，检索增强正从简单的向量检索扩展为“记忆+知识+技能”的复合架构。技术栈上，MCP（Model Context Protocol）相关工具首次在今日热榜中显著出现，标志着标准化 Agent 能力接口开始受到重视。这与近期大模型向“使用工具、执行复杂任务”能力演进的行业趋势高度关联，开发者正加速构建围绕 Agent 的基础设施与生态插件。

## 社区关注热点

- **[mattpocock/skills](https://github.com/mattpocock/skills)**：今日 Trending 增长最快（+694），聚焦 Agent 技能插件，值得关注其对 Agent 能力模块化的探索。
- **[mem0ai/mem0](https://github.com/mem0ai/mem0)**：AI Agent 记忆层赛道头部项目，解决 Agent 跨会话上下文丢失问题，生产落地价值高。
- **[ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)**：大厂背书的 MCP 服务器，将浏览器调试能力开放给编码 Agent，可能成为 AI 自动化测试与开发的新标准。
- **[VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex)**：提出“无向量 RAG”，为检索增强提供替代技术路径，适合对向量存储敏感的轻量场景。
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)**：垂直金融 Agent 案例，展示多智能体在专业领域决策中的应用潜力。

---

## Trending top10项目

1. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +694
   真正工程师的技能。直接来自我的 .agents 目录。
2. [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) [C++]
   ⭐ 0 | 今日 +49
   Bitcoin Core 集成/暂存树
3. [thesysdev/openui](https://github.com/thesysdev/openui) [TypeScript]
   ⭐ 0 | 今日 +231
   生成式 UI 的开放标准
4. [andrewyng/openworker](https://github.com/andrewyng/openworker) [Python]
   ⭐ 0 | 今日 +297
5. [Universidade-Livre/ciencia-da-computacao](https://github.com/Universidade-Livre/ciencia-da-computacao)
   ⭐ 0 | 今日 +59
   🎓 计算机科学自学教育之路
6. [ravindu644/Droidspaces-OSS](https://github.com/ravindu644/Droidspaces-OSS) [Kotlin]
   ⭐ 0 | 今日 +135
   适用于 Android 和 Linux 的轻量级、类 LXC 容器运行时。原生运行完整 Linux 发行版，零性能损耗
7. [Infisical/infisical](https://github.com/Infisical/infisical) [TypeScript]
   ⭐ 0 | 今日 +66
   Infisical 是用于保护密钥、证书、访问权限和 AI 代理的开源平台。
8. [cursor/plugins](https://github.com/cursor/plugins) [TypeScript]
   ⭐ 0 | 今日 +279
   Cursor 插件规范和官方插件
9. [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) [TypeScript]
   ⭐ 0 | 今日 +158
   面向编码代理的 Chrome DevTools
10. [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) [TypeScript]
   ⭐ 0 | 今日 +215
   TradingAgents：面向代理化金融研究
