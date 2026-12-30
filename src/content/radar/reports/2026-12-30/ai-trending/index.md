---
title: "AI 开源趋势日报"
published: 2026-12-30
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-30

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-30 00:00 UTC

---

# AI 开源趋势日报（2026-12-30）

## 今日速览

今日 AI 开源生态以 **AI 智能体（Agent）** 为绝对核心，从红队渗透、社交媒体自动化到个人助理，涌现大量垂直场景 Agent 项目。RAG 与知识管理方向持续活跃，向量数据库、无向量检索及上下文压缩等基础设施获得关注。AI 编程与终端 Agent 成为开发者工具链的新热点，多个项目主打“零 API 费用”及本地运行，降低个人开发者门槛。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 151,334 / — | Agent 工程平台的事实标准，持续定义 LLM 应用开发范式，今日依然位列 RAG 主题搜索前列。 |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 39,462 / — | Agent 前端栈与 AG-UI 协议提供者，帮助开发者快速构建生成式 UI 与 Agent 交互界面。 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | — / +1,134 | 面向工程师的 Agent 技能集合，直接从 `.agents` 目录出发，强调 CLI 与本地化工作流。 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | — / +561 | 编码 Agent 的设计词汇表，用于代码审计与 AI 垃圾内容拦截，提升生成代码质量。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 162,470 / — | 用户友好的自托管 AI 界面，支持 Ollama、OpenAI 等多种后端，是本地大模型交互的热门壳。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 277,495 / +390 | 可随用户成长的个人 Agent，今日 Trending 与主题搜索双榜在列，社区关注度极高。 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 130,214 / +1,676 | 赋予 AI Agent 浏览整个互联网的能力（Twitter、Reddit、YouTube 等），今日新增 Stars 暴涨。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | — / +2,508 | 自主红队渗透 Agent，今日 Trending 新增 Stars 最高，体现安全领域 Agent 化趋势。 |
| [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | — / +1,877 | 基于 OpenClaw 的开源微信桌面/CLI 客户端，内置 AI Agent 能力，今日热度显著。 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 46,983 / — | 构建有韧性的多 Agent 工作流，LangChain 生态中专注编排与状态管理的核心库。 |
| [codewhale-hq/Codewhale](https://github.com/codewhale-hq/Codewhale) | 41,314 / — | 面向终端、Web 与桌面的开源 Agent，支持多环境操作，适合本地自动化场景。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | — / +2,086 | 将请求转化为 2D 游戏美术（角色、动作、地图），支持在浏览器运行生成的游戏，今日新增 Stars 破两千。 |
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | — / +1,197 | 基于 AI 的个人新闻雷达，降低信息噪声，适合信息过载场景。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 87,663 / — | 将文档或主题转换为原生 PowerPoint 文稿，支持图表、动画与音频，办公自动化典型代表。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 78,949 / — | LLM 驱动的多市场股票智能分析系统，含行情、新闻与决策看板，支持零成本定时运行。 |
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 44,853 / — | 个人交易 Agent，面向量化与投资决策的垂直场景。 |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | 149,921 / — | 100+ AI Agent、技能与 RAG 应用的开源合集，适合快速寻找垂直场景参考。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

今日榜单中未出现明确的模型权重或训练框架类项目，建议关注后续更新。

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 96,653 / +280 | Agent 原生数据库与 RAG 引擎，已从检索增强演进为上下文基础设施，今日 Trending 与主题搜索双榜在列。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 166,488 / — | 将代码库、文档、SQL 与 PDF 转化为可查询的知识图谱，支持 Claude Code、Cursor 等主流编程 Agent。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,417 / — | 面向 AI 应用的文档处理平台，连接非结构化数据与 LLM 的经典 RAG 框架。 |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,969 / — | 高性能云原生向量数据库，支撑大规模向量近邻搜索，是 RAG 基础设施的核心组件之一。 |
| [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex) | 41,443 / — | 基于推理的无向量 RAG 文档索引，探索传统向量数据库之外的检索新路径。 |

## 趋势信号分析

今日热榜显示，**AI 智能体（Agent）正获得社区爆发性关注**，从安全红队（Decepticon）到社交媒体自动化（Agent-Reach），再到个人助理（Hermes-Agent），Agent 已成为开发者最活跃的创作方向。同时，**AI 编程与终端工具链**成为新兴技术栈，CopilotKit、impeccable 及 skills 等项目聚焦于 Agent 与开发者工作流的深度融合，AG-UI 协议等前沿标准开始浮现。RAG 领域则从传统向量检索向**知识图谱（Graphify）与无向量检索（PageIndex）**延伸，上下文压缩（headroom）与持久化记忆（claude-mem）等细分方向也受到关注。这些趋势与近期大模型向“具备工具使用与长上下文能力”演进的行业事件高度关联，开发者正从单一模型调用转向构建完整的 Agent 系统与基础设施。

## 社区关注热点

- **NousResearch/hermes-agent**：双榜在列且总量 Stars 极高，代表个人成长型 Agent 的社区标杆，值得持续跟踪其演进路线。
- **Panniantong/Agent-Reach**：今日新增 Stars +1,676，主打“零 API 费用”浏览整个互联网，适合需要低成本网页数据采集的开发者。
- **BitterSecurity/Decepticon**：今日新增 Stars +2,508 登顶 Trending，显示自主安全 Agent 已成为红队与蓝队工具链的新焦点。
- **infiniflow/ragflow**：Agent 原生数据库定位独特，今日新增 +280，适合构建需要强上下文管理的 RAG 应用。
- **Graphify-Labs/graphify**：将代码与文档转化为知识图谱并兼容主流编程 Agent，为 AI 辅助编程提供了新的知识检索维度。

---

## Trending top10项目

1. [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) [Python]
   ⭐ 0 | 今日 +2086
   将请求转化为2D游戏艺术的Agent技能：角色、动作、地图，以及现在可在浏览器中运行的完整游戏。
2. [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) [Python]
   ⭐ 0 | 今日 +2508
   面向红队的自主黑客Agent
3. [Thysrael/Horizon](https://github.com/Thysrael/Horizon) [Python]
   ⭐ 0 | 今日 +1197
   📡 你的个人AI新闻雷达。少噪音，更多信号。
4. [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) [Rust]
   ⭐ 0 | 今日 +1877
   开源微信客户端替代品，支持桌面端、CLI、API及AI Agent（OpenClaw）
5. [shinyobjectz/raea](https://github.com/shinyobjectz/raea) [TypeScript]
   ⭐ 0 | 今日 +295
   渲染任何东西引擎：告诉AI要生成什么。视频、动态图形、3D和游戏，以React和TypeScript呈现，在本地GPU渲染。Rust + Bevy，支持macOS、Linux和Windows。
6. [infiniflow/ragflow](https://github.com/infiniflow/ragflow) [Go]
   ⭐ 0 | 今日 +280
   RAGFlow是一个Agent原生数据库：从检索增强生成（RAG）引擎演进而来的上下文基础设施。
7. [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) [Python]
   ⭐ 0 | 今日 +1676
   让你的AI Agent拥有观察整个互联网的眼睛。读取和搜索Twitter、Reddit、YouTube、GitHub、Bilibili、小红书——一个CLI，零API费用。
8. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1134
   给真正工程师的技能。直接来自我的.agents目录。
9. [pbakaus/impeccable](https://github.com/pbakaus/impeccable) [Rust]
   ⭐ 0 | 今日 +561
   你的编程Agent的设计词汇。用精致与大胆来引导，用批评与审计来审查，在交付前拦截AI生成的低质量内容。
10. [HeyPuter/everything](https://github.com/HeyPuter/everything) [JavaScript]
   ⭐ 0 | 今日 +692
   我们正在从零开始重建并开源世界上的软件。
