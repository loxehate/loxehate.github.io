---
title: "AI 开源趋势日报"
published: 2026-12-31
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-31

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-31 00:00 UTC

---

# AI 开源趋势日报（2026-12-31）

## 今日速览

今日 AI 开源生态呈现明显的“智能体技能化”与“基础设施一体化”双轨趋势。Cursor 插件规范、Agent 技能库、红队自动化 Agent 等项目在 Trending 榜单爆发，反映开发者正将 LLM 能力下沉至 IDE、终端与浏览器等具体交互层。RAG 与文档解析工具（RAGFlow、MinerU）持续受关注，知识基础设施成为 Agent 落地的关键瓶颈。同时，AI 安全与越狱研究（Jailbreaks、Decepticon）意外登榜，显示社区对模型对齐与红队测试的关注度显著提升。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [ollama/ollama](https://github.com/ollama/ollama) | 191,973 / - | 本地大模型运行引擎，支持多模型家族，是开发者本地部署与推理的首选工具。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,534 / - | 业界标准的模型定义与推理框架，覆盖文本、视觉、音频与多模态模型，持续是 AI 开发基础设施核心。 |
| [cursor/plugins](https://github.com/cursor/plugins) | - / +2,574 | Cursor 官方插件规范与生态，今日新增 stars 激增，标志 AI 编辑器插件体系进入快速扩张期。 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | - / +1,065 | 面向 coding Agent 的设计词汇与审计框架，用于捕获“AI 垃圾代码”，提升 AI 生成代码质量。 |
| [obra/superpowers](https://github.com/obra/superpowers) | - / +541 | Agentic 技能框架与软件开发方法论，为 AI 驱动的工程工作流提供结构化支撑。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [langgenius/dify](https://github.com/langgenius/dify) | 164,001 / - | 一体化 Agentic 工作流与 RAG 平台，支持云端/VPC/自托管，是团队构建 AI 应用的协作工作空间。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 151,371 / - | Agent 工程平台，持续演进为 LLM 应用开发的基础编排框架。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,832 / - | 经典自主 Agent 框架，提供 AI 专家团队用于研究、内容、销售与运营场景。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 278,200 / +776 | 可自我成长的个人 Agent，今日 Trending 登榜，体现社区对长期记忆与自我进化 Agent 的强烈需求。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | - / +2,052 | 面向红队的自主黑客 Agent，今日新增 stars 破 2000，显示自动化安全测试工具受到高度关注。 |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 39,474 / - | Agent 前端栈与生成式 UI 框架，支持 React、Angular、Slack 等，推动 AG-UI 协议落地。 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | - / +1,689 | 面向工程师的 Agent 技能库，直接源于 .agents 目录，体现“技能化”分发模式的兴起。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | - / +2,326 | 将请求转化为 2D 游戏艺术（角色、动作、地图、可玩游戏）的 Agent 技能，今日新增 stars 爆发。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 151,513 / - | 基于大模型与自动化工作流一键生成高清短视频，代表 AI 内容生成的垂直应用方向。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 87,800 / - | 将文档或主题转换为原生 PowerPoint 幻灯片，支持图表、动画与音频，面向办公自动化场景。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 79,104 / - | LLM 驱动的多市场股票智能分析系统，集成行情、新闻与决策看板，支持零成本定时运行。 |
| [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | - / +1,024 | 面向微信的 AI Agent 项目（当前暂停更新），反映即时通讯平台 Agent 化的尝试。 |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | - / +313 | 面向 Claude Code 与 AI Agent 的营销技能库，涵盖 CRO、文案、SEO 与增长工程。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | - / +495 | Tokenizer-Free 多语言 TTS 模型，支持创意声音设计与真实克隆，今日登榜体现语音生成模型的关注度。 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | 181,855 / - | 社区 Prompt 分享与收集平台，原 Awesome ChatGPT Prompts，持续是大模型提示词工程的重要资源。 |
| [togg53192-cmd/jailbreaks](https://github.com/togg53192-cmd/jailbreaks) | - / +1,164 | LLM 越狱列表，今日新增 stars 破 1000，反映社区对模型安全边界与对齐测试的持续关注。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | - / +635 | Agent-native 数据库与 RAG 引擎，已成长为上下文基础设施，今日新增 stars 稳定增长。 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 226,364 / +515 | 面向 Agent 的 Web 知识基础设施，连接代理与互联网及 Alexandria 知识库，使 Agent 更智能。 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | - / +403 | 将 PDF 与 Office 文档转换为 LLM 就绪的 Markdown/JSON，是 Agentic 工作流中的关键文档解析环节。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 167,170 / - | 将代码库、文档、SQL 与 PDF 转换为可查询知识图谱，为 Claude Code、Cursor 等提供 /graphify 技能。 |
| [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47,913 / - | 隐私优先、自托管的知识工作空间，支持人与 AI Agent 协作，代表个人知识管理与 AI 的融合。 |

## 趋势信号分析

今日热榜显示，**Agent 技能化与模块化**获得社区爆发式关注。Cursor 插件、Claude Code/Codex 技能库、Decepticon 自动化红队 Agent 等项目集中登榜，表明开发者正将 LLM 能力拆解为可插拔的“技能”，嵌入 IDE、终端与浏览器等具体工具链，而非仅构建独立聊天界面。**AI 基础设施一体化**成为另一主线，RAGFlow、Firecrawl 与 MinerU 等项目共同指向同一命题：Agent 需要可靠的知识获取与文档解析能力才能落地，检索增强与知识基础设施正成为瓶颈。

值得注意的新兴方向包括 **AI 安全与对齐测试**——Jailbreaks 与 Decepticon 双双进入 Trending，可能与近期大模型发布后的红队测试需求上升相关，社区开始更积极地探索模型边界与防御机制。此外，**语音生成模型**（VoxCPM）与 **AI 游戏内容生成**（agent-sprite-forge）首次获得显著关注，反映多模态生成正从文本/图像向语音与交互式内容拓展。

## 社区关注热点

- **[dify](https://github.com/langgenius/dify)**：企业级 Agentic 工作流与 RAG 平台，适合团队快速构建与协作部署 AI 应用。
- **[ollama](https://github.com/ollama/ollama)**：本地大模型运行的事实标准，适合希望在自有硬件上部署模型的开发者。
- **[cursor/plugins](https://github.com/cursor/plugins)**：AI 编辑器插件生态今日爆发，关注其插件规范可把握 AI 编程工具的下一波扩展方向。
- **[Decepticon](https://github.com/BitterSecurity/Decepticon)**：自主红队 Agent，适合安全研究人员关注自动化渗透测试与模型对抗测试的新范式。
- **[MinerU](https://github.com/opendatalab/MinerU)**：文档转 LLM 就绪格式的关键工具，是构建 RAG 与 Agent 知识库的前置环节，值得持续跟踪。

---

## Trending top10项目

1. [cursor/plugins](https://github.com/cursor/plugins) [TypeScript]
   ⭐ 0 | 今日 +2574
   Cursor 插件规范与官方插件
2. [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) [Python]
   ⭐ 0 | 今日 +2326
   将请求转化为 2D 游戏美术的 Agent 技能：角色、动作、地图，以及现在可在浏览器中运行的完整游戏。
3. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1689
   面向真正工程师的技能。直接来自我的 .agents 目录。
4. [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) [Python]
   ⭐ 0 | 今日 +495
   VoxCPM2：用于多语言语音生成、创意声音设计和逼真克隆的无分词器 TTS。
5. [pbakaus/impeccable](https://github.com/pbakaus/impeccable) [Rust]
   ⭐ 0 | 今日 +1065
   你的编码 Agent 的设计词汇表。用精致与大胆引导，用评审与审计检查，在发布前拦截 AI 垃圾内容。
6. [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) [Python]
   ⭐ 0 | 今日 +2052
   面向红队的自主黑客 Agent
7. [infiniflow/ragflow](https://github.com/infiniflow/ragflow) [Go]
   ⭐ 0 | 今日 +635
   RAGFlow 是 Agent 原生数据库：从检索增强生成（RAG）引擎发展而来的上下文基础设施。
8. [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) [HTML]
   ⭐ 0 | 今日 +1024
   已暂停。更新：thisnick.me/updates
9. [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) [JavaScript]
   ⭐ 0 | 今日 +313
   面向 Claude Code 和 AI Agent 的营销技能。CRO、文案撰写、SEO、分析与增长工程。
10. [opendatalab/MinerU](https://github.com/opendatalab/MinerU) [Python]
   ⭐ 0 | 今日 +403
   将 PDF 和 Office 等复杂文档转换为适用于 Agentic 工作流的 LLM 就绪 Markdown/JSON。
