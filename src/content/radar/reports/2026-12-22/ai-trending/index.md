---
title: "AI 开源趋势日报"
published: 2026-12-22
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-22

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-22 00:00 UTC

---

# AI 开源趋势日报（2026-12-22）

## 今日速览

今日 AI 开源生态呈现明显的“Agent 基础设施化”趋势，编码 Agent、本地语音工作站、AI 安全扫描及分布式训练文件系统等项目在 Trending 榜单爆发。DeepSeek 生态持续发力，3FS 分布式文件系统与多个 Agent 项目同日登榜，反映出大模型训练推理基础设施与智能体工程化成为社区核心关注点。本地化、私有化部署（Local-first）成为 VoiceStudio、anarlok 等项目的共同卖点。

## 各维度热门项目

### 🔧 AI 基础工具

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | - / +396 | 针对 AI 训练和推理负载设计的高性能分布式文件系统，DeepSeek 基础设施新成员，今日登榜引发关注。 |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) | - / +678 | LLM 漏洞扫描器，由 NVIDIA 维护，聚焦大模型安全红队测试，是 AI 安全工具链的重要补充。 |
| [1jehuang/jcode](https://github.com/1jehuang/jcode) | - / +442 | 用 Rust 编写的高性能编码 Agent 工具链，专为重度多智能体开发工作流构建，性能与原生并发兼备。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 151,040 / - | Agent 工程平台的事实标准，持续主导 RAG 与 Agent 开发的基础框架生态。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,325 / - | 面向 AI 应用的文档处理与检索平台，连接非结构化数据与大模型的核心基础设施。 |

### 🤖 AI 智能体/工作流

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 41,679 / +311 | 个人交易智能体，LLM 驱动的自动化交易决策，金融垂直 Agent 方向的代表项目。 |
| [scenario-labs/skills](https://github.com/scenario-labs/skills) | - / +115 | 面向 AI Agent 的生产级图像、视频、音频与 3D 技能集，支持模型选型与成本预估。 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | 326,297 / +616 | Agent 性能优化系统，涵盖技能、本能、记忆与安全，适配 Claude Code、Codex、Cursor 等主流编码 Agent。 |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | 70,803 / - | AI Agent 记忆层基础设施，提供可持久化的上下文管理，适用于生产级智能体应用。 |
| [NousResearch/homes-agent](https://github.com/NousResearch/hermes-agent) | 275,207 / - | NousResearch 推出的可成长型个人 Agent，强调长期记忆与个性化进化。 |
| [datawhalechina/hello-agents](https://github.com/datawhalechina/hello-agents) | 90,512 / - | 中文 AI Agent 零基础入门教程，涵盖智能体原理与工程实践，适合开发者快速上手。 |

### 📦 AI 应用

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | - / +1640 | 全本地化 ElevenLabs 替代方案，支持语音克隆、视频配音、转录与有声书制作，隐私优先。 |
| [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | - / +793 | 本地优先的 AI 会议笔记本，无 Bot、基于 SQLite 与 BYOK，Granola 的开源 Rust 替代品。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 78,120 / +137 | LLM 驱动的多市场股票智能分析系统，整合行情、新闻与决策看板，支持零成本定时运行。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 161,676 / - | 用户友好的 AI 界面，支持 Ollama、OpenAI API 等多种后端，本地大模型交互的热门前端壳。 |
| [CherryHQ/cherry-studio](https://github.com/CherryHQ/cherry-studio) | 54,678 / - | 集模型、Agent 与生产力于一体的 AI 工作空间，面向个人用户的桌面端一体化应用。 |

### 🧠 大模型/训练

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [google/GNM](https://github.com/google/GNM) | - / +1839 | Google 开源的参数化人体模型与感知栈生态，起步于 GNM Head，面向计算机视觉与具身智能基础模型。 |
| [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | - / +396 | 专为 AI 训练与推理负载优化的分布式文件系统，降低大模型基础设施 I/O 瓶颈。 |

### 🔍 RAG/知识库

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 163,611 / - | 将代码库、文档、SQL 与 PDF 转换为可查询的知识图谱，支持 Claude Code、Cursor 等主流编辑器。 |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 95,767 / - | Agent 原生数据库，从 RAG 引擎演进为上下文基础设施，Go 语言实现，性能突出。 |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | 89,268 / - | 面向 AI Agent 的网页抓取与提取 API，开源且免费额度友好，适合构建知识管道。 |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | 82,431 / - | 在 LLM 输入前压缩工具输出、日志与 RAG 分块，显著降低 Token 消耗，保持答案质量。 |
| [HiveForensics-AI/knolo-core](https://github.com/HiveForensics-AI/knolo-core) | - / +471 | AI Agent 之间共享知识的开放框架，支持知识镜像打包、摘要固定与挂载，构建可验证的知识网络。 |

## 趋势信号分析

今日热榜显示，AI 编码 Agent 与本地化 AI 工具正在获得社区爆发式关注，ECC、jcode、VoiceStudio 与 anarlog 均单日新增百级 Stars，反映开发者对“私有、低延迟、可自托管”的 AI 工作流需求旺盛。DeepSeek 生态的 3FS 分布式文件系统登榜，标志着大模型训练推理基础设施开始向高性能 I/O 层下沉，与近期大模型规模持续扩大的趋势直接相关。NVIDIA garak 的出现则凸显 AI 安全红队测试正从实验室走向工程化工具链。RAG 与知识管理方面，Graphify、RAGFlow 等项目持续领跑，知识图谱与 Agent 原生数据库成为新兴技术栈。整体来看，2026 年底的开源 AI 已从单一模型竞赛转向 Agent 基础设施、安全对齐与本地化应用的全栈竞争。

## 社区关注热点

- **deepseek-ai/3FS**：DeepSeek 推出的 AI 专用分布式文件系统，值得关注其对大模型训练 I/O 性能的实际提升。
- **debpalash/VoiceStudio**：全本地化语音克隆与配音工具，是 ElevenLabs 的强力开源替代方案，适合隐私敏感场景。
- **NVIDIA/garak**：NVIDIA 官方 LLM 漏洞扫描器，适合企业级大模型安全红队测试与合规检查。
- **mem0ai/mem0**：AI Agent 记忆层基础设施，解决智能体上下文持久化难题，适合构建长对话应用。
- **Graphify-Labs/graphify**：代码与文档到知识图谱的自动转换工具，适合希望将私有代码库接入 RAG 的开发团队。

---

## Trending top10项目

1. [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) [TypeScript]
   ⭐ 0 | 今日 +1926
   基于代码的电影级发布影片与动效设计，由编码代理导演。
2. [google/GNM](https://github.com/google/GNM) [Python]
   ⭐ 0 | 今日 +1839
   参数化人体模型与感知栈的开放生态，从 GNM Head 开始。
3. [openhackai/OpenHack](https://github.com/openhackai/OpenHack) [TypeScript]
   ⭐ 0 | 今日 +1134
   头号开源渗透测试框架
4. [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) [Python]
   ⭐ 0 | 今日 +1640
   VoiceStudio 是开源的全本地 ElevenLabs 替代方案，支持 646 种语言的语音克隆、语音设计、视频配音、听写、转录和有声书制作。
5. [fastrepl/anarlog](https://github.com/fastrepl/anarlog) [Rust]
   ⭐ 0 | 今日 +793
   开源、本地优先的私人会议 AI 记事本。无机器人、本地 SQLite、支持 BYOK，原生 Rust/GPUI，Granola 替代方案。
6. [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) [Python]
   ⭐ 0 | 今日 +311
   Vibe-Trading：你的个人交易代理
7. [NVIDIA/garak](https://github.com/NVIDIA/garak) [Python]
   ⭐ 0 | 今日 +678
   LLM 漏洞扫描器
8. [scenario-labs/skills](https://github.com/scenario-labs/skills) [Python]
   ⭐ 0 | 今日 +115
   从任何 AI 代理获取可投入生产的图像、视频、音频和 3D 内容：通过技能选择合适模型、花费前定价，并通过 Scenario MCP 保持角色与品牌一致，此外还有驱动 Blender、Maya、ZBrush、Unreal 和 Unity 的专家团队。
9. [affaan-m/ECC](https://github.com/affaan-m/ECC) [JavaScript]
   ⭐ 0 | 今日 +616
   代理框架性能优化系统。面向 Claude Code、Codex、Opencode、Cursor 及更多平台的技能、直觉、内存、安全与研究优先开发。
10. [1jehuang/jcode](https://github.com/1jehuang/jcode) [Rust]
   ⭐ 0 | 今日 +442
   用 Rust 编写的高性能编码代理框架，专为重型多代理开发工作流构建。
