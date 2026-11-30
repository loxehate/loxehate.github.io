---
title: "AI 开源趋势日报"
published: 2026-11-30
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-11-30

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-11-30 00:00 UTC

---

# AI 开源趋势日报（2026-11-30）

## 今日速览

今日 AI 开源生态呈现明显的“Agent 技能化”与“本地化小模型”双轮驱动态势。Trending 榜单被大量面向 Claude Code、Cursor 等编程 Agent 的技能包（Skill）与框架占据，单日新增 stars 普遍超过 300，反映开发者正在快速构建围绕主流 AI 编辑器的插件生态。与此同时，极低门槛的大模型训练项目（如 minimind）与本地优先的 AI 应用（如 AutoClip）获得显著关注，显示社区对“个人算力可触达”的 AI 工具需求持续升温。向量数据库与 RAG 赛道依然是长期热力区，多个头部项目在主题搜索中保持高活跃度。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | - / +101 | 英特尔开源 AI 推理优化与部署工具包，今日持续登榜，反映边缘推理工具链需求稳定。 |
| [cursor/plugins](https://github.com/cursor/plugins) | - / +175 | Cursor 官方插件规范与插件集，今日受关注，标志 AI 编辑器插件生态开始形成标准。 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | - / +655 | 面向 AI Agent 的网页搜索与抓取基础设施，单一 API 聚合 550+ 数据源，增强 Agent 知识获取能力。 |
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 201,841 / - | Google 机器学习框架，工业级 AI 基础设施的长期基石。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 105,753 / - | 主流深度学习框架，持续支撑大模型训练与研究。 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | 68,381 / - | Python 机器学习经典库，适合传统 ML 与快速原型开发。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | - / +1221 | 基于 Claude Code 的漏洞挖掘与红队技能包，今日新增 stars 榜首，体现安全领域 Agent 化趋势。 |
| [obra/superpowers](https://github.com/obra/superpowers) | - / +826 | Agentic 技能框架与软件开发方法论，助力构建可编排的 AI 工作流。 |
| [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | - / +622 | 致力于让所有软件变为 Agent-Native，提供 CLI-Hub，降低传统工具接入 Agent 的门槛。 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | - / +552 | AI Agent 跨平台调研技能，可综合 Reddit、X、YouTube 等信源生成可靠摘要。 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | - / +332 | 适配 Stitch MCP 服务器的 Agent 技能库，遵循 Agent Skills 开放标准，利于多 Agent 互操作。 |
| [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | - / +309 | 面向 CI/CD 可靠性的开源 AI Agent，将智能体引入运维与发布流程。 |
| [langchain4j/langchain4j](https://github.com/langchain4j/langchain4j) | 13,455 / - | Java 生态 LLM 应用开发框架，为 JVM 开发者提供统一的大模型接口。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | - / +557 | 开源本地优先 AI 视频剪辑桌面工具，一键将长视频剪成短视频，提供 MCP 服务，无需订阅。 |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 48,794 / - | 社区驱动的文档管理系统，支持扫描、索引与归档，适合个人知识库场景。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | - / +353 | 两小时从零训练 64M 参数大模型，极低门槛的 LLM 从零教学与实践项目，今日登榜。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,383 / - | 业界标准模型定义框架，覆盖文本、视觉、音频与多模态模型的推理与训练。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 109,290 / - | 逐步实现类 ChatGPT 大模型的 PyTorch 教程，适合深入理解 LLM 内部机制。 |
| [keras-team/keras](https://github.com/keras-team/keras) | 64,458 / - | 高阶深度学习 API，以易用性著称，适合快速构建与实验神经网络。 |
| [tesseract-ocr/tesseract](https://github.com/tesseract-ocr/tesseract) | 77,714 / - | 开源 OCR 引擎，在文本识别与文档数字化领域长期活跃。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) | 68,758 / - | 本地优先 Agent 体验平台，整合 LLM 与知识库，适合私有化部署。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,073 / - | 面向 AI 应用的文档处理与数据连接框架，是构建 RAG 管线的核心组件之一。 |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,756 / - | 云原生高性能向量数据库，支持大规模向量近邻搜索，适合生产级 RAG。 |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | 35,764 / - | 高性能向量搜索引擎，提供结构化过滤与向量检索的结合能力。 |
| [topoteretes/cognee](https://github.com/topoteretes/cognee) | 33,719 / - | 开源 AI 记忆平台，为 Agent 提供基于小模型的持久长期记忆。 |
| [lancedb/lancedb](https://github.com/lancedb/lancedb) | 12,001 / - | 嵌入式多模态检索库，面向开发者，主打“搜索更多，管理更少”。 |

## 趋势信号分析

今日热榜最显著的信号是 **AI Agent 技能化（Skillization）爆发**。Claude-BugHunter、superpowers、CLI-Anything、stitch-skills 等项目集中登榜，且单日新增 stars 均超过 300，表明开发者正在大规模构建围绕 Claude Code、Cursor 等 AI 编辑器的技能包与插件，Agent 正从“聊天助手”向“可编排的软件工程能力”演进。与此同时，**极小参数模型训练**（minimind，64M 参数、两小时训练）与 **本地优先 AI 应用**（AutoClip、AnythingLLM）获得关注，反映社区对可在个人设备上运行、无需云端订阅的 AI 工具有强烈需求。RAG/向量数据库赛道（Milvus、Qdrant、LanceDB 等）在主题搜索中保持高活跃，但今日 Trending 中未出现新向量数据库，说明该方向已进入深化与集成阶段而非新品涌现阶段。整体来看，今日趋势与近期大模型厂商推动编程 Agent 能力、MCP 协议普及等行业事件高度相关，开发者正在快速填补“模型能力到实际工程落地”之间的中间件层。

## 社区关注热点

- **[Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)**：今日新增 stars 榜首，安全红队 Agent 化方向值得关注，适合探索 LLM 在漏洞挖掘中的实战价值。
- **[minimind](https://github.com/jingyaogong/minimind)**：极低门槛的大模型从零训练项目，适合希望快速理解 LLM 训练全流程的开发者与学生。
- **[firecrawl](https://github.com/firecrawl/firecrawl)**：面向 Agent 的统一搜索抓取 API，解决 Agent 获取外部知识的“最后一公里”问题，适合构建知识密集型 Agent 应用。
- **[CLI-Anything](https://github.com/HKUDS/CLI-Anything)**：致力于让传统 CLI 软件变为 Agent-Native，有助于将现有工具链接入 AI 工作流，降低 Agent 接入成本。
- **[AutoClip](https://github.com/zhouxiaoka/autoclip)**：本地优先的 AI 视频剪辑工具，展示了垂直场景下“去订阅化”开源 AI 应用的可行性，适合内容创作者与独立开发者。

---

## Trending top10项目

1. [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) [Python]
   ⭐ 0 | 今日 +1221
   面向漏洞挖掘与外部红队工作的 Claude Code 技能包——85 项技能、16 个斜杠命令、跨 24 个核心漏洞类别的 681 个披露报告模式，外加企业身份与基础设施攻击矩阵。
2. [obra/superpowers](https://github.com/obra/superpowers) [Shell]
   ⭐ 0 | 今日 +826
   好用的智能体技能框架与软件开发方法论。
3. [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) [Python]
   ⭐ 0 | 今日 +622
   "CLI-Anything：让所有软件都具备智能体原生能力"——CLI-Hub: https://clianything.cc/
4. [jingyaogong/minimind](https://github.com/jingyaogong/minimind) [Python]
   ⭐ 0 | 今日 +353
   🧠 两小时从零训练出你的 64M 大模型。从零开始，两小时内训练自己的 64M LLM。
5. [cursor/plugins](https://github.com/cursor/plugins) [TypeScript]
   ⭐ 0 | 今日 +175
   Cursor 插件规范与官方插件
6. [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) [TypeScript]
   ⭐ 0 | 今日 +655
   让智能体更智能的知识基础设施。通过一个 API 搜索、抓取并访问 550+ 个数据提供商。
7. [nginx/nginx](https://github.com/nginx/nginx) [C]
   ⭐ 0 | 今日 +94
   官方 NGINX 开源仓库。
8. [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) [C++]
   ⭐ 0 | 今日 +101
   OpenVINO™ 是用于优化和部署 AI 推理的开源工具包。
9. [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) [HTML]
   ⭐ 0 | 今日 +530
   面向 Claude Code、Codex、GitHub Copilot、Cursor、Factory Droid、Qoder 和 Pi 的编辑图表设计。52 种图表类型。自包含 HTML + SVG。无阴影。无 Mermaid 垃圾。
10. [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) [Python]
   ⭐ 0 | 今日 +552
   AI 智能体技能，可在 Reddit、X、YouTube、HN、Polymarket 和网络上调研任何主题，然后合成有依据的摘要。
