---
title: "AI 开源趋势日报"
published: 2026-12-09
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-09

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-09 00:00 UTC

---

# AI 开源趋势日报（2026-12-09）

## 今日速览

今日 AI 开源生态呈现明显的“智能体基础设施”爆发态势。MCP（Model Context Protocol）与浏览器自动化成为核心关注点，Chrome DevTools 官方推出 coding agents 支持，OpenCLI 与 OpenUI 分别在“网页即 CLI”和“生成式 UI 标准”方向获得高增量星标。本地推理与模型训练工具持续活跃，Magnitude、Basalt 与 Unsloth 针对不同硬件平台优化推理/训练链路。AI Agent 正从单一对话向多智能体编排、安全红队和垂直场景（交易、PPT、股票分析）快速延伸。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | - / +398 | Chrome DevTools 官方推出的 coding agents 支持，让 AI 编程助手能直接调试浏览器，MCP 生态获背书。 |
| [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | - / +1409 | 跨 GPU/RAM/SSD 的开源推理引擎，让大模型能在普通 Mac 和 PC 上运行，降低本地部署门槛。 |
| [jesdga95/basalt](https://github.com/jesdga95/basalt) | - / +618 | 针对 NVIDIA Blackwell 架构优化的本地推理引擎，紧跟新一代 GPU 硬件发布节奏。 |
| [jackwener/OpenCLI](https://github.com/jackwener/OpenCLI) | - / +575 | 将任意网站转为 CLI 并自动化登录 Chrome，内置 170+ 站点适配器，为 AI Agent 提供浏览器操作原语。 |
| [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 82,367 / +219 | AI 工程从零教程，涵盖学习、构建、交付全流程，今日持续登榜反映社区对工程化落地的需求。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,762 / - | 机器学习模型定义框架，支持文本、视觉、音频与多模态模型，持续是 ML 开发的基础设施。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 106,051 / - | 张量与动态神经网络框架，GPU 加速深度学习的事实标准。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [RinDig/icm-architect](https://github.com/RinDig/icm-architect) | - / +1709 | 将任意流程、想法或问题设计为 ICM 工作区（文件夹结构即 Agent 架构），今日 Trending 增量最高。 |
| [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | - / +129 | 原生 Agent 调度框架，支持多智能体 swarm、自主工作流与对话式 AI 系统。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | - / +714 | 面向红队的自主黑客 Agent，展示 AI Agent 在网络安全攻防场景的落地。 |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 39,202 / - | Agent 与生成式 UI 前端栈，支持 React/Angular/Mobile/Slack，推动 AG-UI 协议标准化。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 269,346 / - | 随用户成长的 AI Agent，主题搜索活跃项目，代表个人智能体方向。 |
| [codewhale-hq/Codewhale](https://github.com/codewhale-hq/Codewhale) | 41,230 / - | Rust 编写的开源代码 Agent，支持终端/网页/桌面、多 Agent 舰队、MCP 与插件。 |
| [zhayujie/CowAgent](https://github.com/zhayujie/CowAgent) | 48,282 / - | 开源个人 AI 助手与 Agent 调度器，支持多模型、多智能体与记忆知识自演进。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [thesysdev/openui](https://github.com/thesysdev/openui) | - / +1187 | 生成式 UI 开放标准，定义 AI 驱动界面的交互规范，今日增量显著。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 83,301 / - | AI 将文档或主题转为原生 PowerPoint 幻灯片，支持图表、动画与音频，垂直办公场景。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 76,883 / - | LLM 驱动多市场股票智能分析系统，集行情、新闻、决策看板与自动推送。 |
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 39,848 / - | 个人交易 Agent，将 AI 能力延伸至金融交易决策场景。 |
| [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | 87,417 / - | AI 求职 Agent，扫描招聘看板、匹配简历并生成 ATS 友好材料。 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 118,751 / - | 赋予 AI Agent 浏览全网能力（Twitter/Reddit/YouTube 等），零 API 费用 CLI 工具。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | - / +465 | 本地 UI 运行与训练 LLMs 和扩散模型，支持 GGUF、MLX、Qwen4、DeepSeek-V4.1 等新模型。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 109,729 / - | 逐步用 PyTorch 从零实现类 ChatGPT 大模型，适合底层原理学习。 |
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 201,458 / - | 面向所有人的开源机器学习框架，覆盖训练与部署全链路。 |
| [keras-team/keras](https://github.com/keras-team/keras) | 64,475 / - | 面向人类的深度学习 API，简化神经网络构建。 |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 64,093 / - | YOLO 系列目标检测与分割框架，计算机视觉领域高频使用。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47,604 / - | 隐私优先、自托管的知识工作空间，支持人与 AI Agent 协作，适合个人知识库与 RAG 场景。 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | 179,560 / - | 社区 Prompt 分享与收集平台，可自托管，辅助 LLM 提示词工程与检索增强。 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | 68,536 / - | Python 机器学习库，提供经典算法与检索相关工具，适合轻量 RAG 向量化前处理。 |

## 趋势信号分析

今日热榜显示，AI 基础设施正从“模型层”向“交互层与编排层”下沉。MCP 与浏览器自动化（OpenCLI、chrome-devtools-mcp）获得爆发式关注，表明社区正在构建 AI Agent 与现有数字环境的标准化连接层；OpenUI 的高增量则暗示生成式 UI 标准化成为新兴方向。本地推理工具（Magnitude、Basalt、Unsloth）围绕 Apple Silicon、NVIDIA Blackwell 及消费级硬件展开优化，与大模型向边缘与个人设备下沉的趋势高度关联。AI Agent 已渗透至红队安全（Decepticon）、金融交易（Vibe-Trading）与办公自动化（PPT-Master）等垂直领域，呈现“专用 Agent”爆发态势。整体来看，今日登榜项目多围绕 Agent 基础设施、本地推理与生成式 UI，未出现全新技术栈，但标准协议（MCP、AG-UI）与硬件适配成为社区共识焦点。

## 社区关注热点

- **[ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)**：Chrome 官方入局 MCP，为 AI 编程 Agent 提供原生浏览器调试能力，值得关注其对前端开发工作流的重塑。
- **[magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)**：跨设备推理引擎，让大模型在消费级电脑上可运行，是降低本地 AI 门槛的关键工具。
- **[RinDig/icm-architect](https://github.com/RinDig/icm-architect)**：今日 Trending 增量冠军，以“文件夹即架构”的思路重构 Agent 工作空间，值得观察其工程化落地。
- **[thesysdev/openui](https://github.com/thesysdev/openui)**：生成式 UI 开放标准，可能成为未来 AI 原生应用界面开发的基础协议。
- **[unslothai/unsloth](https://github.com/unslothai/unsloth)**：支持多种新模型（Qwen4、DeepSeek-V4.1 等）的本地训练与运行 UI，适合个人开发者快速微调与部署。

---

## Trending top10项目

1. [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) [TypeScript]
   ⭐ 0 | 今日 +398
   Chrome DevTools 面向编码代理
2. [helm/helm](https://github.com/helm/helm) [Go]
   ⭐ 0 | 今日 +23
   Kubernetes 包管理器
3. [RinDig/icm-architect](https://github.com/RinDig/icm-architect) [Python]
   ⭐ 0 | 今日 +1709
   代理技能：将任何流程、想法或问题设计为 ICM 工作区（文件夹结构作为代理架构），或将现有文件夹重构为其中之一
4. [ruvnet/ruflo](https://github.com/ruvnet/ruflo) [TypeScript]
   ⭐ 0 | 今日 +129
   🌊 原始代理框架。部署智能多代理群，协调自主工作流，构建对话式 AI 系统。具备自适应记忆、自学习智能、联邦、向量 RAG 集成，以及原生 Claude Code / Codex / Hermes 等众多集成
5. [prettier/prettier](https://github.com/prettier/prettier) [JavaScript]
   ⭐ 0 | 今日 +19
   Prettier 是一款固执己见的代码格式化工具。
6. [fluxcd/flux2](https://github.com/fluxcd/flux2) [Go]
   ⭐ 0 | 今日 +13
   面向 Kubernetes 的开放可扩展持续交付解决方案。由 GitOps Toolkit 驱动。
7. [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) [Python]
   ⭐ 0 | 今日 +219
   学习 AI 工程！学习它。构建它。为他人交付它。
8. [thesysdev/openui](https://github.com/thesysdev/openui) [TypeScript]
   ⭐ 0 | 今日 +1187
   生成式 UI 的开放标准
9. [elastic/elasticsearch](https://github.com/elastic/elasticsearch) [Java]
   ⭐ 0 | 今日 +18
   免费开源、分布式、RESTful 搜索引擎
10. [nodejs/node](https://github.com/nodejs/node) [JavaScript]
   ⭐ 0 | 今日 +45
   Node.js JavaScript 运行时 ✨🐢🚀✨
