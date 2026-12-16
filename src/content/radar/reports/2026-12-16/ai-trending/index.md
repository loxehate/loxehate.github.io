---
title: "AI 开源趋势日报"
published: 2026-12-16
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-16

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-16 00:00 UTC

---

# AI 开源趋势日报（2026-12-16）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“智能体基础设施”爆发态势，Decepticon、hermes-agent、superpowers 等 Agent 框架与技能体系在 Trending 榜单集中登顶，单日新增 stars 普遍超过 500。AI 视频编辑工具 hyperframes 以 3193 今日新增 stars 成为增速最快项目，反映多模态内容生成工具正进入开源爆发期。同时，Kronos 等垂直领域基础模型（金融）和 context-mode、headroom 等 LLM 上下文压缩工具受到关注，社区正从模型层向 Agent 工程化、记忆层与上下文优化层深度下沉。

---

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 200,153 / - | Google 旗舰机器学习框架，持续占据 ML 基础设施核心地位。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 106,014 / - | 主流深度学习框架，GPU 加速与动态计算图生态最成熟的选择之一。 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | 68,529 / - | Python 机器学习经典库，适合传统 ML 算法快速原型开发。 |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | 89,038 / - | 专为 AI Agent 设计的开源网页抓取与提取 API，解决 Agent 网络数据获取痛点。 |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | 82,136 / - | LLM 上下文压缩工具，对 coding agent 输出与 RAG chunks 进行 token 级优化。 |
| [openai/plugins](https://github.com/openai/plugins) | - / +106 | OpenAI 官方插件生态，定义 LLM 与外部工具交互的标准接口。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,830 / - | Agent 工程平台事实标准，支持链式调用、多智能体协作与工具集成。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | - / +1685 | 面向红队的自主黑客 Agent，今日 Trending 增速最强的安全类 AI 项目。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | - / +672 | 可随用户成长的个人 AI Agent，强调长期记忆与个性化演进。 |
| [obra/superpowers](https://github.com/obra/superpowers) | - / +588 | Agentic 技能框架与软件开发方法论，主打“技能即代码”的工程化范式。 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | - / +953 | 基于 .agents 目录的工程师技能体系，将 Agent 能力模块化为可复用技能。 |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | 70,537 / - | AI Agent 记忆层基础设施，提供跨会话持久化上下文，适合生产环境部署。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | - / +3193 | 开源 AI 视频编辑器，支持用 Claude Code/Codex 编写 HTML 渲染 MP4，今日增速冠军。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 161,166 / - | 用户友好的 AI 界面，兼容 Ollama、OpenAI API 等多种后端模型。 |
| [anything-llm](https://github.com/Mintplex-Labs/anything-llm) | 69,280 / - | 本地优先的 AI 工作空间，整合模型、Agent 与知识库，主打“拥有自己的智能”。 |
| [CherryHQ/cherry-studio](https://github.com/CherryHQ/cherry-studio) | 54,454 / - | 模型、Agent 与生产力工具的一体化 AI 工作台，TypeScript 构建。 |
| [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) | 67,649 / - | 基于 LLM 的终身个性化辅导系统，垂直教育场景的 AI 应用代表。 |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 49,354 / - | 社区驱动的文档管理系统，支持扫描、索引与 AI 增强归档。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,875 / - | 文本、视觉、音频与多模态 SOTA 模型定义框架，生态最广泛的模型库。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 110,030 / - | 从零在 PyTorch 中实现类 ChatGPT 大模型的教程式代码，适合深度学习原理。 |
| [shiyu-coder/Kronos](https://github.com/shiyu-coder/Kronos) | - / +76 | 金融市场语言基础模型，探索垂直领域（金融时序）的 Foundation Model 范式。 |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 64,279 / - | YOLO 系列目标检测与分割模型，计算机视觉工业界首选开源模型库。 |
| [tesseract-ocr/tesseract](https://github.com/tesseract-ocr/tesseract) | 77,931 / - | 开源 OCR 引擎，经典计算机视觉与文本识别基础设施。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 161,386 / - | 将代码库、文档、SQL 与 PDF 转化为可查询知识图谱，支持 Claude Code/Cursor 等 IDE 集成。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,830 / - | 兼具 Agent 与 RAG 能力的文档处理与检索增强生成平台。 |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 95,566 / - | Agent-native 数据库，从 RAG 引擎演进为上下文基础设施。 |
| [datawhalechina/hello-agents](https://github.com/datawhalechina/hello-agents) | 90,002 / - | 中文智能体从零构建教程，涵盖 Agent 原理与 RAG 实践。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,270 / - | 面向 AI Agent 的文档处理平台，连接非结构化数据与 LLM 应用。 |

---

## 趋势信号分析

今日热榜显示，**AI 智能体基础设施**正获得社区爆发式关注，Decepticon、hermes-agent、superpowers 与 skills 等项目集中登上 Trending，单日新增 stars 均超过 500，表明开发者正从单一模型调用转向构建可编排、可记忆、可自动化的 Agent 工作流。与此同时，**上下文优化与记忆层**成为新兴技术栈，context-mode、headroom 与 mem0 等项目聚焦于减少冗余 token、压缩工具输出并实现跨会话持久化上下文，直接回应了大模型应用在长上下文场景下的成本与性能瓶颈。多模态内容生成方面，hyperframes 以 3193 今日新增 stars 登顶，显示 AI 视频编辑与代码驱动内容生成（HTML 到 MP4）开始受到开发者追捧。Kronos 作为金融领域基础模型入榜，则印证了垂直行业 Foundation Model 正从通用大模型中分化出来。这些趋势与近期大模型向“Agent 化”“工具使用”和“长记忆”方向演进的行业事件高度关联，开源社区正在补齐模型层之上的工程化中间件。

---

## 社区关注热点

- **[BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon)**：今日 Trending 增速最强的安全类 AI Agent，红队自动化渗透测试方向值得安全研究人员重点跟进。
- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)**：单日新增 3193 星的开源 AI 视频编辑器，支持代码驱动视频生成，多模态创作工具的新范式。
- **[mem0ai/mem0](https://github.com/mem0ai/mem0)**：AI Agent 记忆层基础设施，解决跨会话上下文丢失问题，适合构建有状态的生产级 Agent 应用。
- **[shiyu-coder/Kronos](https://github.com/shiyu-coder/Kronos)**：金融市场语言基础模型，垂直领域 Foundation Model 的早期探索，适合量化与金融 AI 方向开发者关注。
- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)**：将代码库与文档转化为可查询知识图谱，已集成 Claude Code、Cursor 等主流 AI IDE，RAG 与代码理解的交叉方向。

---

## Trending top10项目

1. [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) [Python]
   ⭐ 0 | 今日 +1685
   红队自主黑客代理
2. [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) [TypeScript]
   ⭐ 0 | 今日 +3193
   开源 AI 视频编辑器，支持编辑素材或使用 Claude Code、Codex、Studio 创建/重制视频，编写 HTML 并渲染 MP4。
3. [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) [Python]
   ⭐ 0 | 今日 +672
   与你共同成长的智能体
4. [horizon-rust/horizon](https://github.com/horizon-rust/horizon) [Rust]
   ⭐ 0 | 今日 +1216
   用 Rust 重写的 Minecraft 26.3
5. [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) [TypeScript]
   ⭐ 0 | 今日 +2654
   跨平台成人内容聚合客户端，支持图集、视频、音声、小说、游戏资源，聚合搜索、排行榜、阅读播放、订阅追更、离线下载与隐私保护。
6. [obra/superpowers](https://github.com/obra/superpowers) [Shell]
   ⭐ 0 | 今日 +588
   可落地的智能体技能框架与开发方法论
7. [mksglu/context-mode](https://github.com/mksglu/context-mode) [JavaScript]
   ⭐ 0 | 今日 +968
   免费本地插件，将工具输出隔离在代理上下文窗口之外，支持沙箱与 SQLite FTS5 搜索，上下文字节减少 99%，兼容多种代理，零遥测。
8. [shiyu-coder/Kronos](https://github.com/shiyu-coder/Kronos) [Python]
   ⭐ 0 | 今日 +76
   Kronos：金融市场语言基础模型
9. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +953
   面向真正工程师的技能，来自 .agents 目录。
10. [danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams) [Rust]
   ⭐ 0 | 今日 +621
   快速、原生的 Microsoft Teams 聊天客户端。
