---
title: "AI 开源趋势日报"
published: 2026-12-13
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-13

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-13 00:00 UTC

---

# AI 开源趋势日报（2026-12-13）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“Agent 基础设施化”趋势，上榜项目以 AI 编码 Agent 上下文管理、模型路由、安全审计技能等开发者工具为主，单日新增 Stars 普遍破千。模型路由与 Agent 编排框架获得社区爆发式关注，反映出开发者正从单一模型调用转向多模型协同与成本优化。安全领域出现首个 AI 自主渗透测试系统，显示 LLM 在攻防自动化中的应用正进入实战阶段。

## 各维度热门项目

### 🔧 AI 基础工具

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | - / +1,274 | 为编码 Agent 隔离工具输出，通过沙箱与 SQLite 全文检索将上下文体积降低 99%，今日热榜增速最快的 AI 开发工具。 |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | - / +1,416 | Cloudflare 推出的多阶段安全审计 Coding Agent 技能，输出可机器读取的审计结果，标志着大厂开始将 Agent 能力以“技能”形式模块化。 |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 210,586 / +1,109 | 让 AI Agent 思考如“最懒的资深开发者”，主张少写代码、少消耗 Token，契合当前对高效代码生成的需求。 |
| [weave-os/router](https://github.com/weave-os/router) | - / +293 | 面向 Agentic 系统的模型路由器，<50ms 路由并声称可切换端点降低 40-70% 成本，是多模型协同的关键基础设施。 |
| [ollama/ollama](https://github.com/ollama/ollama) | 189,995 / - | 本地运行大模型的标准工具，持续支持 Qwen、DeepSeek、gpt-oss 等新模型，是开发者本地部署 LLM 的首选。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,760 / - | 业界最主流的模型定义与推理框架，覆盖文本、视觉、音频与多模态模型，AI 应用开发的基础层。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,715 / - | Agent 工程平台，提供构建 LLM 应用的标准化组件与生态，仍是 Agent 开发的核心基础设施。 |

### 🤖 AI 智能体/工作流

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [langbot-app/LangBot](https://github.com/langbot-app/LangBot) | - / +927 | 支持 Discord、Slack、飞书、钉钉等多平台的 AI Agent 工作流，主打知识库编排与插件系统，适合企业级聊天机器人场景。 |
| [CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot) | - / +229 | 开源自托管 AI 机器人替代方案，兼容任意 Agent、模型与工具栈，强调生产级可定制性。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 271,122 / +342 | “会成长的 Agent”，主打个性化与长期记忆，今日同时登上热榜与主题搜索，社区关注度高。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,475 / - | 经典的自主 AI Agent 框架，提供研究、内容、销售与运维等多角色 AI 专家团队，支持自托管。 |
| [langgenius/dify](https://github.com/langgenius/dify) | 162,922 / - | 一体化 Agentic 工作流与 RAG 平台，支持云端、VPC 与自托管部署，适合团队协作构建 AI 应用。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 126,189 / - | 面向金融研究的多智能体框架，探索 Agent 在量化交易与投资分析中的垂直应用。 |

### 📦 AI 应用

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | - / +1,090 | AI 自主渗透测试系统，自托管、模型无关、证据支持，是社区延续的开源安全 Agent 项目，今日热度显著。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 148,950 / - | 基于大模型与自动化工作流一键生成高清短视频，代表 AI 内容生成在垂直场景的落地。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 160,917 / - | 用户友好的 AI 界面，支持 Ollama、OpenAI API 等多种后端，是本地模型交互的热门前端壳。 |

### 🧠 大模型/训练

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 105,947 / - | 深度学习框架基础设施，持续主导 AI 训练与推理生态。 |
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 201,297 / - | Google 开源机器学习框架，适合生产级模型训练与部署。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 109,896 / - | 逐步用 PyTorch 从零实现类 ChatGPT 大模型，适合深入理解 LLM 原理的开发者。 |

### 🔍 RAG/知识库

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 219,769 / - | 面向 Agent 的网络知识基础设施，将网页内容转化为 Agent 可用知识，支撑 RAG 与智能体联网。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 160,279 / - | 将代码库、文档、PDF 等转化为可查询的知识图谱，并提供 Claude Code/Cursor 等技能，属于代码知识管理新方向。 |

## 趋势信号分析

今日热榜显示，**AI 编码 Agent 的上下文优化与模型路由**正获得社区爆发式关注，context-mode 与 weave-os/router 单日新增 Stars 均破千，反映开发者正从“单模型调用”转向“多模型协同与上下文精细化管理”，以降低 Token 成本并提升代码生成质量。**安全领域**出现 ARTEX 与 Cloudflare Security Audit Skill 两个 AI 自动化审计项目，标志着 LLM 在攻防自动化中从概念验证迈向可落地的工具化。技术栈方面，GPU 加速 UI 框架 gpui 虽非 AI 项目，但其 Rust + GPU 技术栈暗示未来 AI 原生应用界面可能向高性能客户端演进。与近期大模型发布（如 gpt-oss、Qwen 系列）的关联在于，ollama 等本地推理工具持续适配新模型，而模型路由器则直接响应多模型共存带来的调度与成本挑战。

## 社区关注热点

- **weave-os/router**：模型路由是 Agent 系统降本增效的关键，<50ms 响应与 40-70% 成本削减声称值得生产环境验证。
- **BaaRai/ARTEX**：开源自主渗透测试系统，模型无关且证据支持，是 AI 安全工具化的代表性项目。
- **mksglu/context-mode**：今日热榜增速最快的 AI 开发工具，解决 Agent 上下文污染问题，适合所有使用 Coding Agent 的团队。
- **langbot-app/LangBot**：覆盖主流即时通讯平台的 Agent 工作流，适合希望快速构建企业级聊天机器人的开发者。
- **firecrawl/firecrawl**：Agent 联网知识基础设施，为 RAG 与智能体提供网页数据管道，是构建联网 AI 应用的重要组件。

---

## Trending top10项目

1. [mksglu/context-mode](https://github.com/mksglu/context-mode) [JavaScript]
   ⭐ 0 | 今日 +1274
   免费本地插件，将工具输出隔离在编码 Agent 上下文窗口之外。支持沙箱和 SQLite FTS5 搜索，上下文字节数减少 99%。兼容 Claude Code、Codex、Pi、OMP、OpenCode、Gemini CLI、Copilot CLI 等 11 个 Agent。零遥测。
2. [zed-industries/gpui](https://github.com/zed-industries/gpui) [Rust]
   ⭐ 0 | 今日 +649
   面向 Rust 的 GPU 加速开源 UI 框架，结合即时模式与保留模式。🚀
3. [langbot-app/LangBot](https://github.com/langbot-app/LangBot) [Python]
   ⭐ 0 | 今日 +927
   让 AI 在聊天中工作的 AI Agent / 工作流、Agent、知识库编排、插件系统 / 支持 Discord、Slack、LINE、Telegram、微信（企业微信、企微智能机器人、公众号）、飞书、钉钉、QQ、WhatsApp、Matrix 等机器人 / 可集成 ChatGPT(GPT)、DeepSeek、Dify、n8n、Langflow、Coze、Claude、Gemini、GLM、Ollama、SiliconFlow、Kimi、openclaw、hermes agent、Multica 等
4. [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) [Go]
   ⭐ 0 | 今日 +1090
   ARTEX：AI 自主渗透测试系统。支持自托管、模型无关、证据支持的发现。Autumn-27/ARTEX 的社区延续版，AGPL-3.0。
5. [PathOfBuildingCommunity/PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) [Lua]
   ⭐ 0 | 今日 +108
6. [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) [JavaScript]
   ⭐ 0 | 今日 +1416
   面向编码 Agent 的多阶段安全审计技能，提供独立验证的机器可读发现。
7. [koala73/worldmonitor](https://github.com/koala73/worldmonitor) [TypeScript]
   ⭐ 0 | 今日 +607
   开源实时全球情报仪表盘、REST API 和 MCP 服务器，涵盖地缘政治、冲突、航运咽喉要道、市场和国家风险。
8. [CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot) [TypeScript]
   ⭐ 0 | 今日 +229
   封闭式 AI 机器人的开源、可自托管替代方案。生产就绪、完全可定制，可接入任何技术栈：任意 Agent、任意模型、任意工具。
9. [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) [Python]
   ⭐ 0 | 今日 +342
   与你共同成长的 Agent
10. [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) [JavaScript]
   ⭐ 0 | 今日 +1109
   让你的 AI Agent 像房间里最懒的资深开发者一样思考。最好的代码是你从未写过的代码。
