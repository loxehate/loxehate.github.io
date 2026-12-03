---
title: "AI 开源趋势日报"
published: 2026-12-03
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-03

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-03 00:00 UTC

---

# AI 开源趋势日报（2026-12-03）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“Agent 化”爆发态势，Claude Code 技能包、MCP 技能库及多智能体社会化搜索引擎等项目单日新增 stars 破千，开发者正加速将通用软件改造为 Agent-Native。大模型轻量化训练与本地推理持续受热，minimind 两小时训练 64M 大模型登上热榜，体现社区对低门槛模型定制的强烈需求。AI 基础设施层方面，Firecrawl 作为面向智能体的 Web 知识基础设施获得高关注，OpenVINO 等推理引擎稳步增长，显示端侧与边缘 AI 部署仍是重要赛道。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 201,743 / - | Google 旗舰机器学习框架，持续稳居 ML 基础设施核心位置。 |
| [huggingface/transformers](https://github.com/huggingface/huggingface/transformers) | 169,547 / - | 文本、视觉、音频与多模态模型的事实标准定义框架，生态最广泛的 Transformer 实现。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 105,913 / - | 张量计算与动态神经网络框架，GPU 加速深度学习的首选底座。 |
| [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | - / +157 | 英特尔开源 AI 推理优化与部署工具包，今日热榜上榜，端侧推理需求回升。 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | - / +839 | 面向 AI Agent 的 Web 知识基础设施，将互联网内容转化为 Agent 可用数据，单日新增 stars 破 800。 |
| [cursor/plugins](https://github.com/cursor/plugins) | - / +232 | Cursor 官方插件规范与插件集，AI 编辑器生态扩展的重要入口。 |
| [Mirrowel/LLM-API-Key-Proxy](https://github.com/Mirrowel/LLM-API-Key-Proxy) | 565 / - | 通用 LLM 网关，支持 OpenAI/Anthropic 兼容端点与多供应商负载均衡，适合多模型切换场景。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | - / +1595 | Claude Code 漏洞挖掘与红队技能包，含 85 项技能与 681 个漏洞报告模式，今日热榜增速第一。 |
| [obra/superpowers](https://github.com/obra/superpowers) | - / +973 | Agentic 技能框架与软件开发方法论，助力构建智能化开发工作流。 |
| [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | - / +577 | 主张“让所有软件变成 Agent-Native”的 CLI 中心，推动传统命令行工具向智能体化改造。 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | - / +693 | 基于 AI Agent 的社交搜索引擎，覆盖 Reddit、X、YouTube 等 15+ 信源，单日新增近 700 星。 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | - / +400 | 适配 Stitch MCP 服务器的 Agent 技能库，遵循 Agent Skills 开放标准，利于编码 Agent 互操作。 |
| [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | - / +302 | 面向 CI/CD 可靠性的开源 AI Agent，将智能体引入运维与发布流水线。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,362 / - | Rust 编写的模块化可扩展 LLM 应用框架，适合构建生产级 Agent 系统。 |
| [zi-yue-1129/DATAGEN](https://github.com/zi-yue-1129/DATAGEN) | 1,822 / - | AI 驱动的多智能体研究助手，自动化假设生成、数据分析与报告撰写。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | - / +790 | 本地优先的 AI 视频剪辑桌面工具与 MCP 服务，一键将长视频转短视频，开源 OpusClip 替代方案。 |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | - / +809 | 面向 Claude Code、Codex、Cursor 等 AI 编辑器的编辑图表设计集，支持 54 种图表类型，纯 HTML+SVG。 |
| [acon96/home-llm](https://github.com/acon96/home-llm) | 1,509 / - | Home Assistant 本地 LLM 集成，用大模型控制智能家居设备，边缘 AI 应用代表。 |
| [openbq-org/OpenBB](https://github.com/openbq-org/OpenBB) | 76,000 / - | 面向分析师与量化交易员的开放数据平台，支持 AI Agent 接入，金融垂直场景应用。 |
| [yingpengma/Awesome-Story-Generation](https://github.com/yingpengma/Awesome-Story-Generation) | 680 / - | LLM 时代故事生成与叙事创作的论文与资源集合，创意写作垂直领域参考。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | - / +557 | 两小时从零训练出 64M 参数大模型，极低门槛的 LLM 从零教学与实践项目，今日热榜亮点。 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,661 / - | LLM 评测平台，覆盖 OpenAI、Anthropic、Qwen、DeepSeek 等主流模型与 100+ 数据集。 |
| [skyzh/tiny-llm](https://github.com/skyzh/tiny-llm) | 5,832 / - | 针对 Apple Silicon 构建的微型 LLM 推理系统，适合系统工程师学习 vLLM 类架构。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 109,473 / - | 在 PyTorch 中逐步从零实现类 ChatGPT 大模型，经典的 LLM 架构教学代码库。 |
| [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 81,455 / - | AI 工程化从零学习指南，涵盖构建、部署与交付全流程，适合工程师入门。 |
| [FonaTech/Project_Chronos](https://github.com/FonaTech/Project_Chronos) | 209 / - | 零停顿 MoE 推理优化，通过前瞻预测与异步 DMA 预取提升 SSD I/O 性能，大模型推理加速方向。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | - / +839 | 为 Agent 提供 Web 知识连接能力，可视作轻量级 RAG 数据采集层，今日热度极高。 |
| [toeverything/AFFiNE](https://github.com/toeverything/AFFiNE) | - / +463 | 下一代知识库，融合规划、排序与创作，私有优先，虽未明确标注 AI 但属智能知识管理范畴。 |

## 趋势信号分析

今日热榜中，**AI 智能体技能框架与 MCP 技能库**获得社区爆发式关注，Claude-BugHunter、superpowers、stitch-skills 等项目单日新增 stars 均破 400，表明开发者正从单一模型调用转向构建标准化、可组合的 Agent 技能体系。**“Agent-Native”**成为新兴关键词，CLI-Anything 主张改造传统软件，Cursor 插件生态持续扩张，AI 正深度嵌入开发者工具链。大模型轻量化训练方面，minimind 以“两小时训练 64M 模型”登榜，反映社区对低成本、可解释的小型模型定制需求旺盛。在基础设施层，Firecrawl 作为面向 Agent 的 Web 知识基础设施单日新增 839 星，OpenVINO 稳步增长，显示端侧推理与智能体数据采集是当前两大热点。新兴技术栈中，Rust 编写的 LLM 框架 rig（9,362 星）持续受关注，MCP（Model Context Protocol）相关技能库首次大规模登上热榜，与近期大模型厂商推动 Agent 标准化、模型上下文互操作的行业趋势高度关联。

## 社区关注热点

- **Claude-BugHunter**：单日新增 1595 星，红队与漏洞挖掘 Agent 技能包，安全领域 AI 应用值得重点跟踪。
- **Firecrawl**：面向 Agent 的 Web 知识基础设施，单日新增 839 星，是构建 RAG 与联网 Agent 的关键入口。
- **minimind**：极低门槛的大模型从零训练项目，适合希望快速理解 LLM 训练全流程的开发者。
- **CLI-Anything / superpowers**：推动传统软件与开发流程向 Agent-Native 转型，代表了 AI 工具链的下一代范式。
- **rig**：Rust 编写的模块化 LLM 框架，适合构建高性能、生产级多智能体系统，技术栈新颖。

---

## Trending top10项目

1. [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) [Python]
   ⭐ 0 | 今日 +1595
   面向漏洞挖掘与外部红队工作的 Claude Code 技能包——85 项技能、16 个斜杠命令、跨 24 个核心漏洞类别策划的 681 个披露报告模式，外加企业身份与基础设施攻击矩阵。
2. [obra/superpowers](https://github.com/obra/superpowers) [Shell]
   ⭐ 0 | 今日 +973
   好用的智能体技能框架与软件开发方法论。
3. [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) [Python]
   ⭐ 0 | 今日 +577
   “CLI-Anything：让所有软件都具备智能体原生能力” —— CLI-Hub: https://clianything.cc/
4. [jingyaogong/minimind](https://github.com/jingyaogong/minimind) [Python]
   ⭐ 0 | 今日 +557
   🧠 两小时从零训练出你的 64M 大模型。从零开始在 2 小时内训练自己的 64M LLM。
5. [cursor/plugins](https://github.com/cursor/plugins) [TypeScript]
   ⭐ 0 | 今日 +232
   Cursor 插件规范与官方插件
6. [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) [TypeScript]
   ⭐ 0 | 今日 +839
   Firecrawl 是让智能体更智能的知识基础设施。它将您的智能体连接到网络，以及连接到 Alexandria（我们的万物库）。
7. [nginx/nginx](https://github.com/nginx/nginx) [C]
   ⭐ 0 | 今日 +132
   NGINX 开源版官方仓库。
8. [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) [C++]
   ⭐ 0 | 今日 +157
   OpenVINO™ 是用于优化和部署 AI 推理的开源工具包。
9. [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) [HTML]
   ⭐ 0 | 今日 +809
   面向 Claude Code、Codex、GitHub Copilot、Cursor、Factory Droid、Qoder 和 Pi 的编辑图表设计。54 种图表类型。自包含 HTML + SVG。无阴影。无 Mermaid 垃圾。
10. [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) [Python]
   ⭐ 0 | 今日 +693
   智能体社交搜索引擎排名第一。AI 智能体技能，可在 Reddit、X、YouTube、TikTok、HN、Polymarket 及 15+ 个来源中调研任何话题。
