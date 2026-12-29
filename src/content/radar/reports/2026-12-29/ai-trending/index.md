---
title: "AI 开源趋势日报"
published: 2026-12-29
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-29

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-29 00:00 UTC

---

# AI 开源趋势日报（2026-12-29）

## 今日速览

今日 AI 开源生态呈现明显的“智能体基础设施”爆发态势。Trending 榜单被大量面向 AI Agent 的浏览器、社交媒体接入和移动设备部署工具占据，体现开发者正将 LLM 从聊天界面推向真实数字环境。文档解析（MinerU）与网页索引（Agent-Reach、Crawl4AI）成为 RAG 流程中的高频刚需，而自主安全 Agent（Decepticon）则显示垂直场景智能体开始获得关注。整体来看，端侧部署、多模态内容生成与知识基础设施是今日的三大热点。

## 各维度热门项目

### 🔧 AI 基础工具

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [ollama/ollama](https://github.com/ollama/ollama) | 191,751 / — | 轻量级本地大模型运行引擎，支持多种主流模型，是本地 AI 推理的事实标准工具。 |
| [NVIDIA/warp](https://github.com/NVIDIA/warp) | — / +680 | NVIDIA 推出的 GPU 加速 Python 框架，面向仿真、机器人与机器学习，今日登榜显示物理 AI 与仿真训练受关注。 |
| [lusor-ai/lusor](https://github.com/lusor-ai/lusor) | — / +920 | 面向 AI Agent 的云端真实移动设备部署平台，支持大规模 iPhone/Android 实机运行，填补移动端 Agent 基础设施空白。 |
| [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | — / +841 | 开源微信桌面客户端替代方案，提供 CLI、API 及 AI Agent 接入能力，将微信生态接入自动化工作流。 |
| [yushui2022/Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) | — / +532 | 基于 Chromium 的反指纹浏览器，专为 AI Agent 设计，提供隔离环境、代理与本地运行时，适合自动化网页交互。 |

### 🤖 AI 智能体/工作流

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | — / +2232 | 今日 Trending 增长冠军，赋予 AI Agent 浏览全网的能力（Twitter、Reddit、YouTube 等），零 API 费用，CLI 即可使用。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | — / +1546 | 面向红队的自主黑客 Agent，展示 LLM 在网络安全攻防自动化中的落地潜力。 |
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | — / +1492 | 将请求转化为 2D 游戏美术（角色、动作、地图）的 Agent 技能，可直接在浏览器运行生成的游戏。 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 46,925 / — | LangChain 官方多智能体编排框架，用于构建有状态、可循环的 Agent 工作流，是 Agent 工程的核心基础设施。 |
| [langgenius/dify](https://github.com/langgenius/dify) | 163,881 / — | 一体化 Agentic 工作流与 RAG 平台，支持云端/VPC/自建部署，适合团队协作构建 AI 应用。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,799 / — | 老牌自主 AI Agent 平台，提供研究、内容、销售与运维等多角色智能体，持续受社区关注。 |

### 📦 AI 应用

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | — / +1853 | 基于 AI 的个人新闻雷达，通过过滤噪音提取高价值信息，今日 Trending 增长显著。 |
| [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | — / +910 | 面向 LinkedIn 的 Claude 技能集，涵盖发帖、评论与分析，体现垂直社交媒体 AI 应用趋势。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 151,175 / — | 基于大模型与自动化工作流的一键高清短视频生成工具，面向内容创作者与自媒体场景。 |
| [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) | 69,689 / — | 终身个性化 AI 家教系统，探索教育垂直领域的长期记忆与自适应教学。 |
| [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat) | 48,706 / — | 自托管的开源 AI 聊天平台，统一接入 OpenAI、Claude、Gemini、DeepSeek 及本地模型，支持 Agent 与 MCP。 |

### 🧠 大模型/训练

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,470 / — | 业界领先的模型定义与推理框架，覆盖文本、视觉、音频与多模态模型，持续是 LLM 开发核心依赖。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 276,972 / — | Nous Research 的自成长 AI Agent，结合模型能力与 Agent 记忆机制，体现模型与智能体的深度融合。 |

### 🔍 RAG/知识库

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | — / +1071 | 将 PDF、Office 等复杂文档转换为 LLM 就绪的 Markdown/JSON，是 Agentic 工作流中的文档预处理关键工具。 |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 96,254 / — | Agent 原生数据库与 RAG 引擎，从检索增强演进为上下文基础设施，适合企业级知识库构建。 |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | 89,538 / — | 面向 AI Agent 的开源网页抓取与提取 API，提供免费额度，是 Agent 联网知识获取的基础设施。 |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | 82,711 / — | 在 LLM 接收前压缩工具输出、日志与 RAG 分块，显著降低 Token 消耗，适合编码 Agent 与 JSON 场景。 |
| [HKUDS/LightRAG](https://github.com/HKUDS/LightRAG) | 41,352 / — | EMNLP2025 出品的轻量级快速 RAG 框架，主打简单与高效，适合快速构建检索增强应用。 |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,964 / — | 云原生高性能向量数据库，支撑大规模向量近邻搜索，是 RAG 系统的底层存储标准之一。 |

## 趋势信号分析

今日热榜显示，**面向 AI Agent 的环境交互工具**正在获得社区爆发式关注。Agent-Reach（+2232）、Moltskin-Browser（+532）与 lusor（+920）分别聚焦网页浏览、反指纹环境与移动端真机部署，标志着开发者正将 LLM 从“聊天机器人”推向能够操作真实数字环境的自主智能体。文档解析工具 MinerU（+1071）与网页抓取 Crawl4AI 的高活跃度，则反映出 RAG 流程中“非结构化数据到 LLM 就绪格式”的转换正成为基础设施级刚需。

新兴技术栈方面，**本地/端侧模型运行与多模态内容生成**首次集中登榜。NVIDIA Warp 的 GPU 加速仿真框架（+680）与 agent-sprite-forge 的 2D 游戏美术生成（+1492），分别指向物理 AI 训练与游戏/创意内容的 AI 化。与近期大模型发布的关联在于，随着 GPT-oss、Qwen、DeepSeek 等模型能力增强，社区正加速构建围绕模型的“手脚”（浏览器、社交媒体接入、移动设备）与“大脑辅助”（RAG、上下文压缩、文档解析），形成完整的 Agent 工程化栈。

## 社区关注热点

- **Panniantong/Agent-Reach**：今日增长冠军，零 API 费用即可让 Agent 浏览全网，适合需要大规模网页数据采集的自动化场景。
- **opendatalab/MinerU**：PDF 到 LLM 就绪 Markdown 的转换工具，是构建 Agentic RAG 流程的关键前置环节，值得文档处理方向开发者关注。
- **lusor-ai/lusor**：首个将真实 iPhone/Android 设备云端化并面向 Agent 开放的平台，移动端自动化是下一个 Agent 落地阵地。
- **BitterSecurity/Decepticon**：自主红队 Agent，展示 LLM 在网络安全攻防中的实战化潜力，安全领域开发者应重点跟进。
- **NVIDIA/warp**：GPU 加速仿真与机器学习框架，物理 AI 与具身智能训练的基础设施正在形成，适合机器人与仿真方向技术人员布局。

---

## Trending top10项目

1. [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) [Python]
   ⭐ 0 | 今日 +1492
   将请求转化为2D游戏艺术的Agent技能：角色、动作、地图，以及现在可在浏览器中游玩的完整游戏。
2. [Thysrael/Horizon](https://github.com/Thysrael/Horizon) [Python]
   ⭐ 0 | 今日 +1853
   📡 你的个人AI新闻雷达。少噪音，多信号。| 用 AI 构建你专属的新闻雷达
3. [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) [Rust]
   ⭐ 0 | 今日 +841
   桌面、CLI、API及AI代理（OpenClaw）的开源微信客户端替代方案 · 开源微信客户端
4. [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) [Python]
   ⭐ 0 | 今日 +1546
   面向红队的自主黑客代理
5. [NVIDIA/warp](https://github.com/NVIDIA/warp) [Python]
   ⭐ 0 | 今日 +680
   用于GPU加速仿真、机器人技术和机器学习的Python框架。
6. [lusor-ai/lusor](https://github.com/lusor-ai/lusor) [TypeScript]
   ⭐ 0 | 今日 +920
   将代理带到移动端。大规模在云端部署真实iPhone和Android设备。
7. [google/or-tools](https://github.com/google/or-tools) [C++]
   ⭐ 0 | 今日 +605
   Google的运筹学工具：
8. [yushui2022/Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) [Python]
   ⭐ 0 | 今日 +532
   基于修补版Chromium的开源反指纹浏览器——隔离配置文件、代理及面向AI代理（Claude、GPT/Codex、Antigravity和MCP）的本地运行时。
9. [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) [Python]
   ⭐ 0 | 今日 +2232
   让你的AI代理拥有洞察整个互联网的眼睛。读取并搜索Twitter、Reddit、YouTube、GitHub、Bilibili、小红书——一个CLI，零API费用。
10. [opendatalab/MinerU](https://github.com/opendatalab/MinerU) [Python]
   ⭐ 0 | 今日 +1071
   将PDF和Office等复杂文档转换为LLM就绪的Markdown/JSON，用于你的Agent工作流。
