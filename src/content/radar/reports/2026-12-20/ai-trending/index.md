---
title: "AI 开源趋势日报"
published: 2026-12-20
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-20

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-20 00:00 UTC

---

# AI 开源趋势日报（2026-12-20）

## 今日速览

今日 AI 开源生态呈现明显的“智能体技能化”与“端侧推理”双轮驱动态势。Trending 榜单被大量 Agent Skills、MCP 客户端及本地推理引擎占据，反映开发者正从模型探索转向可落地的 Agent 工程化。DeepSeek 系列模型的本地推理工具（如 ds4）与 Gemini 技能库同日登榜，显示多模型生态的碎片化适配正成为社区焦点。Physics-AI 与自动驾驶等垂直领域也获得关注，但整体热度仍被通用 Agent 基础设施所掩盖。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 200,272 / - | Google 旗舰机器学习框架，持续稳居 ML 基础设施首选，适合大规模训练与部署。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 106,187 / - | 动态计算图深度学习框架，当前大模型研究与工业部署的事实标准。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,031 / - | 模型定义与推理框架，覆盖文本、视觉、音频与多模态，是 Hugging Face 生态核心。 |
| [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | - / +304 | NVIDIA 物理 AI 框架，用于训练与部署物理信息神经网络，今日登榜反映科学计算 AI 升温。 |
| [antirez/ds4](https://github.com/antirez/ds4) | - / +77 | DeepSeek 4 Flash/PRO 本地推理引擎，支持 Metal/CUDA/ROCm，今日热度显著，端侧大模型推理需求旺盛。 |
| [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | - / +464 | Gemini API/SDK 与模型 Agent 交互技能库，今日新增 stars 极高，官方生态工具受追捧。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 274,585 / - | NousResearch 旗舰个人智能体，主打“随你成长”的 Agent 体验，总量领先。 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | - / +1170 | 面向工程师的 Agent 技能集，直接源于 .agents 目录，今日 Trending 增速最快之一。 |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | - / +91 | 3,823+ 可复用 AI Agent 技能，支持 Claude Code、Codex、Cursor 与 Gemini CLI，本地目录发现与计划预览。 |
| [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | - / +1319 | 由 Coding Agent 指导的电影级启动影片与动态设计代码，今日新增 stars 爆发，展示 Agent 在创意领域的新形态。 |
| [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | - / +299 | 基于 MCP 的 AI Agent 渗透测试服务器，可自主调用 150+ 网安工具，安全自动化方向受关注。 |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 39,341 / - | Agent 与生成式 UI 前端栈，支持 React/Angular/Mobile/Slack，AG-UI 协议制定者。 |
| [trycua/cua](https://github.com/trycua/cua) | 36,432 / - | 开源计算机使用 2.0 驱动与跨 OS 沙箱，用于 Agent 训练、评测与数据生成。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [commaai/openpilot](https://github.com/commaai/openpilot) | - / +382 | 面向 300+ 车型的机器人操作系统与驾驶辅助方案，自动驾驶垂直领域代表。 |
| [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | - / +595 | 本地优先 AI 记事本，私有会议笔记，支持 SQLite、BYOK 与原生 Rust/GPUI，今日新增 stars 显著。 |
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 40,694 / +78 | 个人交易 AI Agent，LLM 驱动的金融决策自动化，垂直场景落地典型。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 77,635 / - | 多市场 LLM 驱动股票智能分析系统，含行情、新闻、决策看板与自动推送。 |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 49,468 / - | 社区文档管理系统，支持扫描、索引与归档，带 AI 增强的文档处理能力。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 110,209 / - | 在 PyTorch 中从零实现类 ChatGPT 大模型，教学与源码级理解 LLM 的首选。 |
| [keras-team/keras](https://github.com/keras-team/keras) | 64,496 / - | 高层深度学习 API，人性化设计，适合快速原型与模型训练。 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | 68,600 / - | Python 经典机器学习库，涵盖监督/无监督学习，基础算法工具不可替代。 |
| [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 83,675 / - | AI 工程化从零到一教程，强调“学习、构建、交付”全链路。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [HiveForensics-AI/knolo-core](https://github.com/HiveForensics-AI/knolo-core) | - / +21 | AI Agent 知识共享开放框架，支持可验证 Knowledge Image 打包与按摘要挂载，今日登榜。 |
| [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47,751 / - | 隐私优先自托管知识工作空间，人与 AI Agent 协作，兼具笔记与知识库属性。 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | 61,783 / - | 《深入理解 AI Agent》开源配套仓库，含全书正文、PDF 与章节代码，Agent 理论与实践参考。 |

## 趋势信号分析

今日热榜显示，**Agent 技能库与本地推理引擎**正获得社区爆发式关注，mattpocock/skills、Leonxlnx/cinetic 等单日新增 stars 破千，说明开发者正从“尝试大模型”转向“构建可复用的 Agent 能力原语”。**端侧推理**成为新兴技术栈焦点，antirez/ds4 支持 Metal/CUDA/ROCm 的 DeepSeek 本地推理引擎登榜，与近期边缘设备部署需求高度相关。与此同时，google-gemini/gemini-skills 的高增速反映出多模型厂商（Google Gemini、DeepSeek）正在通过官方 SDK 与技能生态抢占开发者心智。Physics-AI（NVIDIA/physicsnemo）与自动驾驶（commaai/openpilot）等垂直领域虽未占据榜首，但持续获得关注，表明 AI 正向物理世界与专业场景深度渗透。整体来看，2026 年底的开源 AI 热点已从模型本身转移至**Agent 工程化、端侧推理与多模型适配层**。

## 社区关注热点

- **mattpocock/skills**：单日新增 stars 破千，是当前 Agent 技能化最具代表性的草根项目，适合工程师快速构建个人 .agents 目录。
- **antirez/ds4**：Redis 作者亲自下场做 DeepSeek 本地推理引擎，跨平台支持强，值得关注端侧大模型落地的最新实践。
- **HiveForensics-AI/knolo-core**：提出可验证的 Knowledge Image 概念，为 Agent 间知识共享提供可移植方案，RAG/知识管理方向的新尝试。
- **0x4m4/hexstrike-ai**：MCP Agent 自主运行 150+ 网安工具，展示了 AI Agent 在网络安全自动化渗透测试中的实战潜力。
- **NVIDIA/physicsnemo**：物理 AI 框架今日登榜，适合关注科学计算、工业仿真等非通用领域的 AI 应用趋势。

---

## Trending top10项目

1. [google/GNM](https://github.com/google/GNM) [Python]
   ⭐ 0 | 今日 +351
   参数化人体模型与感知栈开放生态，起步于 GNM Head。
2. [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) [TypeScript]
   ⭐ 0 | 今日 +1319
   由代码生成电影级发布影片与动态设计，由编码代理导演。
3. [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) [Python]
   ⭐ 0 | 今日 +91
   3,823+ 个可复用 AI 代理技能（Claude Code、Codex、Cursor、Gemini CLI）。AAS Core 增加本地目录发现、代理自主选择与计划预览。CLI、MCP 和插件。
4. [HiveForensics-AI/knolo-core](https://github.com/HiveForensics-AI/knolo-core) [JavaScript]
   ⭐ 0 | 今日 +21
   AI 代理间共享知识的开放框架。将知识打包为可移植、可验证的知识镜像，按摘要固定、通过 MCP 本地挂载并证明使用情况。本地优先、确定性，无需向量数据库。
5. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1170
   真正工程师的技能，直接来自 .agents 目录。
6. [commaai/openpilot](https://github.com/commaai/openpilot) [Python]
   ⭐ 0 | 今日 +382
   openpilot 是机器人操作系统，目前支持升级 300+ 款车型的驾驶辅助系统。
7. [fastrepl/anarlog](https://github.com/fastrepl/anarlog) [Rust]
   ⭐ 0 | 今日 +595
   开源、本地优先的私人会议 AI 记事本。无机器人、本地 SQLite、BYOK，原生 Rust/GPUI，Granola 替代品。
8. [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) [Python]
   ⭐ 0 | 今日 +304
   PhysicsNeMo 是用于研究、实现、训练和部署最先进物理 AI 模型的开源框架。
9. [antirez/ds4](https://github.com/antirez/ds4) [C]
   ⭐ 0 | 今日 +77
   适用于 Metal、CUDA 和 ROCm 的 DeepSeek 4 Flash 和 PRO 本地推理引擎。
10. [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) [Python]
   ⭐ 0 | 今日 +299
   HexStrike AI MCP Agents 是高级 MCP 服务器，让 AI 代理（Claude、GPT、Copilot 等）自主运行 150+ 网络安全工具，用于自动化渗透测试、漏洞发现、赏金自动化和安全研究。无缝连接 LLM 与现实世界进攻性安全能力。
