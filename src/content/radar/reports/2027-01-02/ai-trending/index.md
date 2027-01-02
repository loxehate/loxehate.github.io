---
title: "AI 开源趋势日报"
published: 2027-01-02
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2027-01-02

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2027-01-02 00:00 UTC

---

# AI 开源趋势日报（2027-01-02）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“智能体基础设施”爆发态势。Firecrawl 作为 Agent 知识基础设施单日新增超 900 星，登顶 Trending 榜首；NVIDIA 发布的 AI Agent 技能评估框架 SkillEvaluator 同样入榜，标志着 Agent 评测与治理开始受到重视。本地模型推理与微调工具保持高热度，Unsloth 与 Ollama 分别在训练加速和模型运行领域持续领跑。RAG 与向量数据库赛道持续分化，出现 PageIndex 等“无向量”检索新方向，社区正在探索超越传统向量检索的知识管理范式。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [ollama/ollama](https://github.com/ollama/ollama) | 192,152 / - | 本地运行大语言模型的标准化工具，今日持续登榜，是开发者本地部署模型的首选运行时。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,620 / - | 业界最主流的机器学习模型定义与推理框架，持续支撑文本、视觉、音频与多模态模型生态。 |
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | - / +200 | 本地运行与训练 LLMs 和扩散模型，支持 GGUF、MLX、Qwen4、DeepSeek-V4.1 等新模型，今日新增 200 星。 |
| [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | - / +45 | 一键检测数百种模型与供应商是否可在本地硬件运行，降低模型部署门槛。 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 228,321 / +909 | 面向 AI Agent 的 Web 知识基础设施，将网页内容转化为 Agent 可用知识，今日 Trending 榜单 AI 项目新增星数第一。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 151,436 / - | Agent 工程平台，提供构建 LLM 驱动应用的标准化抽象与组件，持续占据生态核心位置。 |
| [langgenius/dify](https://github.com/langgenius/dify) | 164,089 / - | 一体化 Agentic 工作流与 RAG 流水线构建平台，支持云端、VPC 与自托管部署。 |
| [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | - / +309 | 面向背景任务、AI Agent 与持久化工作流的编排引擎，今日新增 309 星，进入 Trending 榜单。 |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | - / +177 | AI Agent 技能与插件多层评估框架，包含质量门禁、安全扫描与语义重叠检测，今日新增 177 星。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,876 / - | 经典自主 AI Agent 框架，用于研究、内容生成、销售与运营等场景的多智能体协作。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 278,797 / - | 可随用户成长的个人 AI Agent，强调长期记忆与个性化演进。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [huggingface/speech-to-speech](https://github.com/huggingface/speech-to-speech) | - / +195 | 基于开源模型构建语音 Agent，端到端语音交互，今日新增 195 星。 |
| [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | - / +444 | 面向 Web 应用与 API 的 AI 渗透测试工具，自动分析源码、识别攻击向量并执行漏洞利用，今日新增 444 星。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 151,734 / - | 基于 AI 大模型与自动化工作流一键生成高清短视频，代表 AI 内容生成垂直应用。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 128,211 / - | 面向金融研究的 Agentic 框架，将多智能体范式引入量化交易与投资分析。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 162,686 / - | 用户友好的 AI 交互界面，支持 Ollama、OpenAI API 等多种后端，是本地模型的常用前端。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o) | - / +362 | 端侧多模态大模型，支持“看、听、说、思考、行动”，今日新增 362 星，登上 Trending 榜单。 |
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | - / +200 | 本地 LLM 与扩散模型训练加速工具，支持最新 Qwen4、DeepSeek-V4.1、Gemma 4 等模型。 |
| [ollama/ollama](https://github.com/ollama/ollama) | 192,152 / - | 简化大模型本地运行与管理，支持 Qwen、Gemma、DeepSeek 等主流模型家族。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,975 / - | 云原生高性能向量数据库，支持海量向量近邻搜索，是 RAG 系统的基础存储之一。 |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | 36,263 / - | Rust 编写的高性能向量搜索引擎，适合大规模 AI 应用的向量检索需求。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,431 / - | AI 文档处理与检索增强平台，连接非结构化数据与 LLM 应用。 |
| [topoteretes/cognee](https://github.com/topoteretes/cognee) | 34,362 / - | 面向 AI Agent 的记忆层，提供知识图谱与 RAG 能力，主张 97% 存储节省。 |
| [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex) | 41,446 / - | 基于推理而非向量的 RAG 文档索引，探索“无向量”检索新范式。 |
| [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) | 60,400 / - | 带 AI 驱动混合搜索的极速搜索引擎 API，适合站内语义检索场景。 |

## 趋势信号分析

今日热榜显示，AI Agent 基础设施正获得社区爆发性关注。Firecrawl 以单日 +909 星登顶 Trending，反映开发者对“Agent 知识管道”的需求急剧上升；NVIDIA 发布的 SkillEvaluator 入榜，则标志着 Agent 评测、安全扫描与质量门禁开始从实验室走向工程化。本地模型运行与微调工具（Ollama、Unsloth、MiniCPM-o）持续高热，与端侧多模态大模型发布潮相关，开发者正在构建本地优先的 AI 工作流。RAG 赛道出现分化：传统向量数据库（Milvus、Qdrant、Weaviate）保持稳定，而 PageIndex、Cognee 等“无向量”或基于知识图谱的检索方案开始登榜，暗示社区正在探索超越传统向量相似度搜索的新范式。总体而言，2027 年初的开源 AI 生态已从单一模型竞赛转向 Agent 编排、评测治理与端侧部署的系统性竞争。

## 社区关注热点

- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)**：今日 Trending AI 项目新增星数第一，是构建 Agent 知识基础设施的关键项目，值得重点关注其 Web 爬取与知识库集成能力。
- **[NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator)**：大厂下场做 Agent 技能评测，涵盖安全扫描与语义重叠检测，可能成为未来 Agent 工程化的标准工具之一。
- **[OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o)**：端侧多模态大模型，支持“看、听、说、思考、行动”，适合对隐私与延迟敏感的本地 AI 应用场景。
- **[VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex)**：主张“无向量” RAG，基于推理进行文档索引，若验证有效可能重塑检索增强技术路线。
- **[KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon)**：AI 驱动的 Web 渗透测试工具，展示了 LLM 在网络安全攻防中的实战化应用方向。

---

## Trending top10项目

1. [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker) [Rust]
   ⭐ 0 | 今日 +1564
   适用于 Windows、Linux、Hackintosh 及所有可 EFI 启动系统的 UEFI 预驱动 NVIDIA GPU 解锁工具（支持 SS+rebar+GPC/TPC 等）（Rust）：SEC2 清除器 → FWSEC/WPR2 → 签名引导程序 → 通用任意 PLM 攻击 falcgen 有效载荷。已在大多数 RTX 20/30/40 及 GTX 16 系列上验证。
2. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1051
   给真正工程师的技能。直接来自我的 .agents 目录。
3. [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) [TypeScript]
   ⭐ 0 | 今日 +909
   Firecrawl 是让你的智能体更智能的知识基础设施。它将你的智能体连接到网络，以及连接到 Alexandria（我们的其他一切资料库）。
4. [t8y2/motty](https://github.com/t8y2/motty) [Go]
   ⭐ 0 | 今日 +124
   SSH、SFTP、端口转发、VNC/RDP、AI 助手和 MCP 集于一体的原生窗口——基于 Viva 的 Go 桌面应用，无 WebView。也可通过 Docker 在浏览器中运行。
5. [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) [Rust]
   ⭐ 0 | 今日 +45
   数百种模型与提供商。一条命令即可找到可在你的硬件上运行的内容。
6. [OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o) [Python]
   ⭐ 0 | 今日 +362
   边思考边行动，同时看、听、说。
7. [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) [TypeScript]
   ⭐ 0 | 今日 +444
   Shannon 是面向 Web 应用和 API 的 AI 渗透测试工具。它分析源代码，识别攻击向量，并在漏洞进入生产环境前执行真实攻击以证明漏洞。
8. [soxoj/maigret](https://github.com/soxoj/maigret) [Python]
   ⭐ 0 | 今日 +684
   🕵️‍♂️ 从 3 万个网站按用户名收集个人档案
9. [google/osv-scanner](https://github.com/google/osv-scanner) [Go]
   ⭐ 0 | 今日 +144
   使用 Go 编写的漏洞扫描器，使用 https://osv.dev 提供的数据。
10. [LadybirdBrowser/ladybird](https://github.com/LadybirdBrowser/ladybird) [Rust]
   ⭐ 0 | 今日 +161
   真正独立的网页浏览器
