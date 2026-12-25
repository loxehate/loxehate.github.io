---
title: "AI 开源趋势日报"
published: 2026-12-25
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-25

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-25 00:00 UTC

---

# AI 开源趋势日报（2026-12-25）

## 今日速览

今日 AI 开源生态呈现明显的“AI 编码与智能体基础设施”爆发态势。NVIDIA 发布的 NOCA 计算机使用代理、Anthropic 的沙箱运行时与 Pydantic 的 Monty AI 代码沙箱，标志着本地代理执行环境成为社区新焦点。与此同时，Orca、pi、t3code 等多机器人编排与 AI 编辑器控制工具在 Trending 榜单集中登榜，反映开发者正从单一模型调用转向多 Agent 工作流编排。RAG 与知识库方向保持高活跃度，RAGFlow、Crawl4AI 等项目持续获得关注。整体来看，端侧 Agent 基础设施与 AI 原生开发工具是今日最大趋势。

## 各维度热门项目

### 🔧 AI 基础工具

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [ollama/ollama](https://github.com/ollama/ollama) | 191,295 / - | 本地大模型运行框架，支持多种主流模型，是当前端侧模型部署的事实标准。 |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | - / +75 | 轻量级 AI 网关，支持 100+ LLM API 统一调用，具备成本追踪与负载均衡，适合多模型切换场景。 |
| [anthropics/skills](https://github.com/anthropics/skills) | - / +414 | Anthropic 官方 Agent 技能库，为 Claude 等模型提供标准化能力扩展，官方背书值得关注。 |
| [google/skills](https://github.com/google/skills) | - / +267 | Google 官方 Agent 技能集，面向 Google 产品与技术栈，体现云厂商对 Agent 生态的布局。 |
| [earendil-works/pi](https://github.com/earendil-works/pi) | - / +422 | 统一 LLM API 与 Agent 循环工具包，提供 TUI 和编码 Agent CLI，降低自研 Agent 门槛。 |
| [pydantic/monty](https://github.com/pydantic/monty) | - / +118 | 用 Rust 编写的安全 Python 沙箱，专为 AI 生成代码设计，解决代理执行代码的安全隔离问题。 |
| [anthropics/sandbox-runtime](https://github.com/anthropics/sandbox-runtime) | - / +435 | 轻量级操作系统级沙箱，无需容器即可限制文件与网络访问，适合 AI 代理安全执行环境。 |

### 🤖 AI 智能体/工作流

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | - / +1669 | NVIDIA 开源计算机使用代理与 CLI，支持桌面、浏览器和终端工作流，今日 Trending 涨幅最高。 |
| [stablyai/orca](https://github.com/stablyai/orca) | - / +3035 | 基于自有订阅运行机器人舰队（Claude Code、Grok、Codex 等），支持桌面、移动端与远程运行，今日涨幅第二。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,716 / - | 老牌自主 Agent 框架，提供研究、内容、销售与运营等多角色 AI 专家团队，持续迭代中。 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 46,753 / - | LangChain 官方多智能体编排库，用于构建有状态、可循环的 Agent 工作流，工业级可靠性。 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | 124,284 / - | 专为 AI Agent 设计的隐身浏览器基础设施，在 Stealth Bench V2 中通过率 90.5%，适合 Web 自动化场景。 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 123,430 / - | 赋予 AI Agent 互联网“眼睛”，支持 Twitter、Reddit、YouTube 等平台读取与搜索，零 API 费用。 |

### 📦 AI 应用

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | - / +450 | 单图片实时人脸替换与一键视频 Deepfake，今日 Trending 涨幅显著，生成式媒体应用热度持续。 |
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | - / +361 | AI 驱动的个人新闻雷达，生成中英双语每日简报，适合信息过载场景的个性化内容聚合。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 150,703 / - | 基于 AI 大模型与自动化工作流一键生成高清短视频，内容创作自动化的代表性项目。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 86,736 / - | 将文档或主题转换为原生 PowerPoint 文稿，支持图表、动画与音频，办公自动化垂直应用。 |
| [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) | 69,073 / - | 终身个性化 AI 家教，开源教育大模型应用，体现垂直领域知识增强方向。 |

### 🧠 大模型/训练

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,242 / - | 机器学习模型定义框架，覆盖文本、视觉、音频与多模态模型，生态最成熟的模型库之一。 |
| [google-gemini/demolab](https://github.com/google-gemini/demolab) | - / +560 | Google Gemini 模型演示技能、提示词与脚本集合，便于复现官方 Demo，适合快速上手 Gemini 能力。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 275,977 / - | 可成长的 AI Agent，标注 LLM 主题，代表社区对自进化模型与代理的探索。 |

### 🔍 RAG/知识库

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 95,860 / - | Agent 原生数据库与 RAG 引擎，从检索增强演进为上下文基础设施，适合企业级知识库。 |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | 89,383 / - | 面向 AI Agent 的网页抓取与提取 API，提供免费额度与完全开源自托管方案，是 Agent 数据采集利器。 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,379 / - | 文档处理平台与 RAG 框架，连接非结构化数据与 LLM，社区活跃度长期居高。 |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,950 / - | 云原生高性能向量数据库，支持可扩展向量近邻搜索，是 RAG 系统的底层存储首选之一。 |

## 趋势信号分析

今日热榜显示，**AI 智能体基础设施与安全执行环境**获得社区爆发式关注。NVIDIA NOCA、Orca、pi 等项目集中登榜，表明开发者正从单模型对话转向多 Agent 协同与跨平台自动化；Anthropic 沙箱运行时与 Pydantic Monty 的出现，则凸显“代理代码执行安全”成为刚需。RAG 方向保持稳健，RAGFlow、Crawl4AI 等项目持续活跃，知识库正从简单检索演进为 Agent 原生上下文基础设施。新兴技术栈方面，以 Rust 编写的本地 AI 工具（如 Monty、anarlog）开始涌现，性能与安全成为差异化竞争点。与近期大模型发布的关联上，Google Gemini Demo Lab 与 Anthropic Skills 等官方项目同步上榜，反映模型厂商正通过开源技能库与示例代码绑定开发者生态，强化平台锁定效应。

## 社区关注热点

- **NVIDIA/NOCA**：今日 Trending 涨幅最高（+1669），NVIDIA 官方下场做计算机使用代理，标志着端侧 Agent 进入厂商竞争阶段，值得重点跟进。
- **stablyai/orca**：单日新增 +3035 星，支持多 AI 编码器舰队管理，反映开发者对多模型、多设备 Agent 编排的强烈需求。
- **pydantic/monty + anthropics/sandbox-runtime**：两款 AI 代码沙箱同步受关注，说明 Agent 自主执行代码的安全隔离已成为社区共识，适合构建可信代理环境。
- **infiniflow/ragflow**：持续位居 RAG 热门，其“Agent 原生数据库”定位提示 RAG 正从检索工具向上下文基础设施演进，适合企业知识库落地。
- **hacksider/Deep-Live-Cam**：生成式媒体应用今日热度高涨，单图片 Deepfake 技术门槛进一步降低，开发者需关注合规与滥用风险。

---

## Trending top10项目

1. [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) [Python]
   ⭐ 0 | 今日 +1251
   跨平台专业UI/UX设计智能AI技能
2. [google-gemini/demolab](https://github.com/google-gemini/demolab) [JavaScript]
   ⭐ 0 | 今日 +560
   用于构建和复现Gemini模型演示的技能、提示词和脚本
3. [google/skills](https://github.com/google/skills) [Python]
   ⭐ 0 | 今日 +267
   Google产品和技术的Agent技能
4. [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) [Python]
   ⭐ 0 | 今日 +1669
   NVIDIA开放计算代理(NOCA)：用于隔离目标机器上桌面、浏览器和终端工作流的计算机使用代理和CLI
5. [earendil-works/pi](https://github.com/earendil-works/pi) [TypeScript]
   ⭐ 0 | 今日 +422
   AI代理工具包：统一LLM API、代理循环、TUI和编码代理CLI
6. [stablyai/orca](https://github.com/stablyai/orca) [TypeScript]
   ⭐ 0 | 今日 +3035
   Orca让你使用自己的订阅（如Claude Code、Grok、Agy、Codex）运行机器人舰队。支持桌面、移动端和远程运行时。
7. [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) [Python]
   ⭐ 0 | 今日 +986
   将任何网站逆向工程为类型化API客户端。支持Claude Code、Codex、Cursor和OpenCode。
8. [f/prompts.chat](https://github.com/f/prompts.chat) [MDX]
   ⭐ 0 | 今日 +127
   原名Awesome ChatGPT Prompts。分享、发现和收集社区提示词。免费开源，可在组织内自托管，完全私密。
9. [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) [Python]
   ⭐ 0 | 今日 +450
   仅需单张图片即可实现实时人脸交换和一键视频深度伪造。
10. [alibaba/open-code-review](https://github.com/alibaba/open-code-review) [Go]
   ⭐ 0 | 今日 +444
   安全、快速、高效，经阿里巴巴规模验证。混合架构代码审查工具：确定性流水线+LLM代理，精确行级注释，内置多语言规则集（NPE、线程安全、XSS、SQL注入），兼容OpenAI和Anthropic。
