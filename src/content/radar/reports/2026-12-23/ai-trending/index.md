---
title: "AI 开源趋势日报"
published: 2026-12-23
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-23

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-23 00:00 UTC

---

# AI 开源趋势日报（2026-12-23）

## 今日速览

今日 AI 开源生态呈现明显的“智能体基础设施爆发”态势。NVIDIA 连续发布面向桌面与终端工作流的计算机使用代理 NOCA 以及 LLM 漏洞扫描器 garak，显示大厂正在加速构建 AI Agent 的安全与操作层。DeepSeek 的高性能分布式文件系统 3FS 登榜，反映 AI 训练与推理对底层 I/O 基础设施的迫切需求。与此同时，AI 编码代理、RAG 向量数据库及本地优先 AI 应用持续获得社区爆发式关注，开发者正从单一模型调用转向完整的 Agent 工作流构建。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话 |
|------|----------------------|--------|
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 200,322 / — | Google 旗舰机器学习框架，持续占据 ML 基础设施核心地位。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 106,266 / — | 主流深度学习框架，强 GPU 加速与动态计算图，是 AI 研发的事实标准。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,168 / — | 模型定义与推理框架，覆盖文本、视觉、音频与多模态，生态最丰富的 LLM 工具链之一。 |
| [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | — / +568 | 针对 AI 训练和推理负载优化的高性能分布式文件系统，解决大模型 I/O 瓶颈。 |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) | — / +1025 | LLM 漏洞扫描器，为大模型安全红队测试提供自动化工具，今日关注度显著。 |
| [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | — / +63 | 混合架构代码审查工具，结合确定性流水线与 LLM Agent，实现精准行级评论。 |
| [google-research/harness2](https://github.com/google-research/harness2) | — / +510 | Google Research 旗下 AI 相关项目，今日获得显著星标增长，具体细节待进一步披露。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话 |
|------|----------------------|--------|
| [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | — / +2518 | 面向桌面、浏览器与终端工作流的计算机使用代理与 CLI，今日 Trending 冠军，Agent 操作层新标杆。 |
| [google/skills](https://github.com/google/skills) | — / +117 | Google 产品与技术的 Agent 技能集，标志大厂开始向标准化 Agent 能力输出迈进。 |
| [MengTo/Skills](https://github.com/MengTo/Skills) | — / +920 | 面向设计师与构建者的 AI 编码代理技能，适配 Codex、Claude、Cursor 等工具。 |
| [1jehuang/jcode](https://github.com/1jehuang/jcode) | — / +338 | 用 Rust 编写的高性能代码代理，专为重度多智能体开发工作流构建。 |
| [earendil-works/pi](https://github.com/earendil-works/pi) | — / +321 | 统一 LLM API、Agent 循环与 TUI 的 AI Agent 工具包，包含编码 Agent CLI。 |
| [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | — / +324 | 将任意网站反向工程为类型化 API 客户端，与 Claude Code、Codex 等 AI 编码代理协作。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话 |
|------|----------------------|--------|
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | — / +838 | 个人交易智能体，将 AI Agent 应用于金融交易垂直场景。 |
| [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | — / +802 | 本地优先 AI 记事本，专注私密会议，支持 BYOK 与原生 Rust/GPUI，Granola 的开源替代方案。 |
| [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | — / +417 | 单图片实时人脸交换与一键视频 Deepfake，AI 生成内容工具的代表。 |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | — / +432 | 提供跨平台专业 UI/UX 设计智能的 AI 技能，面向设计领域垂直应用。 |
| [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | — / +1949 | 由编码代理导演的电影启动电影与运动设计，AI 创意内容生成新方向。 |
| [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | — / +127 | UI 动态 Agent，提供 43+ 精心制作的过渡效果，适配前端工作流。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话 |
|------|----------------------|--------|
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 110,393 / — | 在 PyTorch 中从零实现类 ChatGPT 大模型，逐步教学，适合深入理解 LLM 原理。 |
| [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 83,914 / — | AI 工程从零开始，涵盖学习、构建与交付，适合工程师快速入门大模型工程化。 |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 64,475 / — | YOLO 系列目标检测与分割框架，支持 YOLOv8–YOLO27，计算机视觉模型训练首选。 |
| [google/GNM](https://github.com/google/GNM) | — / +2312 | 参数化人体模型与感知栈，起步于 GNM Head，探索生成式人体建模与感知。 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | 68,689 / — | Python 机器学习基础库，经典算法与工具链，适合传统 ML 与预处理场景。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话 |
|------|----------------------|--------|
| [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) | 69,519 / — | 本地优先 Agent 体验，集成 RAG 与 LLM，让用户自主掌控智能知识库。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,364 / — | 文档处理平台与 AI 检索增强框架，构建 RAG 应用的核心组件。 |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,931 / — | 云原生高性能向量数据库，支持可扩展向量近邻搜索，AI 知识库基础设施。 |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | 36,145 / — | 高性能大规模向量数据库与搜索引擎，支持结构化过滤与向量搜索结合。 |
| [lancedb/lancedb](https://github.com/lancedb/lancedb) | 12,123 / — | 面向多模态 AI 的开发者友好型嵌入式检索库，主打“搜索更多，管理更少”。 |
| [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | 43,971 / — | AI Agent 自演进上下文数据库，统一 Agent 记忆、RAG 知识与技能。 |

## 趋势信号分析

今日热榜显示，**AI 智能体基础设施与操作层**正在获得社区爆发式关注。NVIDIA 的 NOCA 以 +2518 今日星标登顶，garak 亦获 +1025，表明大厂正在补齐 Agent 的桌面操作、终端交互与安全红队能力，AI 正从“聊天机器人”向“数字员工”延伸。**AI 基础设施层**也出现新信号，DeepSeek 的 3FS 分布式文件系统登榜，反映大模型训练与推理对高性能 I/O 的瓶颈日益凸显，存储与文件系统正成为 AI 栈的关键一环。

在技术栈方面，**Rust 语言在 AI 工具链中的渗透加速**，jcode、anarlog、lancedb 等项目均采用 Rust，追求高性能与本地优先；**本地优先（Local-first）与隐私 AI**成为应用端新趋势，anarlog、anything-llm 等强调数据本地化与 BYOK。与近期大模型发布及行业事件的关联上，AI 编码代理（Cursor、Codex、Claude Code）的普及直接带动了 reverse-api-engineer、MengTo/Skills 等周边工具的热度，而多模态生成（Deep-Live-Cam、cinetic）则呼应了视频生成与 Deepfake 检测的行业关注。

## 社区关注热点

- **[NVIDIA/NOCA](https://github.com/NVIDIA/NOCA)**：今日 Trending 冠军，桌面与终端 AI Agent 的操作层尝试，值得关注其对“计算机使用”范式的定义。
- **[deepseek-ai/3FS](https://github.com/deepseek-ai/3FS)**：专为 AI 负载设计的分布式文件系统，可能成为大模型训练集群的基础设施新选择。
- **[NVIDIA/garak](https://github.com/NVIDIA/garak)**：LLM 漏洞扫描器，随着大模型广泛部署，AI 安全红队工具需求快速上升。
- **[run-llama/llama_index](https://github.com/run-llama/llama_index)** 与 **[milvus-io/milvus](https://github.com/milvus-io/milvus)**：RAG 与向量数据库的组合，是构建企业级 AI 知识库的标准技术栈。
- **[fastrepl/anarlog](https://github.com/fastrepl/anarlog)**：本地优先 AI 记事本，代表了隐私优先的 AI 应用方向，适合关注本地 LLM 部署的开发者。

---

## Trending top10项目

1. [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) [Python]
   ⭐ 0 | 今日 +2518
   NVIDIA Open Computer Agent (NOCA)：面向隔离目标机器的桌面、浏览器和终端工作流的计算机使用代理与 CLI。
2. [google/GNM](https://github.com/google/GNM) [Python]
   ⭐ 0 | 今日 +2312
   参数化人体模型与感知栈的开放生态系统，起点为 GNM Head。
3. [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) [C++]
   ⭐ 0 | 今日 +568
   高性能分布式文件系统，旨在解决 AI 训练和推理工作负载的挑战。
4. [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) [Python]
   ⭐ 0 | 今日 +324
   将任意网站逆向工程为类型化 API 客户端。支持 Claude Code、Codex、Cursor 和 OpenCode。
5. [google/skills](https://github.com/google/skills) [Python]
   ⭐ 0 | 今日 +117
   Google 产品与技术的 Agent 技能
6. [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) [Python]
   ⭐ 0 | 今日 +838
   Vibe-Trading：你的个人交易代理
7. [NVIDIA/garak](https://github.com/NVIDIA/garak) [Python]
   ⭐ 0 | 今日 +1025
   LLM 漏洞扫描器
8. [google-research/harness2](https://github.com/google-research/harness2) [Python]
   ⭐ 0 | 今日 +510
9. [alibaba/open-code-review](https://github.com/alibaba/open-code-review) [Go]
   ⭐ 0 | 今日 +63
   安全、快速、高效，经阿里巴巴规模验证。混合架构代码审查工具：确定性流水线 + LLM Agent，精确行级注释，内置多语言规则集（NPE、线程安全、XSS、SQL 注入），兼容 OpenAI 与 Anthropic。
10. [openhackai/OpenHack](https://github.com/openhackai/OpenHack) [TypeScript]
   ⭐ 0 | 今日 +1089
   头号开源渗透测试框架
