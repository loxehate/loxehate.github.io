---
title: "AI 开源趋势日报"
published: 2026-12-01
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-01

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-01 00:00 UTC

---

# AI 开源趋势日报（2026-12-01）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“Agent 化”趋势，Claude Code 技能包、MCP 技能库及多智能体框架在 Trending 榜单中集中爆发，开发者正将 LLM 从对话工具转向可执行的软件工程与自动化 Agent。轻量级模型训练与本地推理持续受关注，minimind 两小时训练 64M 大模型的极简方案登上热榜，反映社区对低门槛模型定制的强烈需求。同时，AI 视频剪辑、CI/CD 可靠性 Agent 等垂直应用开始涌现，显示 AI 开源正从通用基础设施向具体场景落地加速渗透。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 201,886 / — | Google 机器学习框架，持续占据 AI 基础设施核心地位。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,441 / — | 模型定义与推理框架，覆盖文本、视觉、音频与多模态，是 LLM 生态的事实标准。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 105,806 / — | 主流深度学习框架，GPU 加速与动态图特性使其成为科研与工业首选。 |
| [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | — / +143 | Intel 开源 AI 推理优化工具包，今日登榜显示边缘推理优化需求回升。 |
| [cursor/plugins](https://github.com/cursor/plugins) | — / +247 | Cursor 官方插件规范与插件集，标志 AI 编辑器生态正在向插件化扩展。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,330 / — | Rust 编写的模块化 LLM 应用框架，适合构建高性能 Agent 与推理管道。 |
| [skyzh/tiny-llm](https://github.com/skyzh/tiny-llm) | 5,823 / — | 针对 Apple Silicon 的微型 LLM 推理系统，适合系统工程师学习与本地部署。 |
| [Mirrowel/LLM-API-Key-Proxy](https://github.com/Mirrowel/LLM-API-Key-Proxy) | 565 / — | 多提供商 LLM 统一网关，支持 OpenAI/Anthropic 兼容端点与负载均衡。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [obra/superpowers](https://github.com/obra/superpowers) | — / +911 | Agentic 技能框架与软件开发方法论，今日 Trending 增幅第二，反映 Agent 工作流热度。 |
| [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | — / +723 | 致力于让所有软件变为 Agent-Native，通过 CLI-Hub 实现传统软件的智能体化改造。 |
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | — / +1516 | Claude Code 安全技能包，包含 85 项技能与 681 个漏洞报告模式，专为红队与 Bug 狩猎设计。 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | — / +571 | 基于 Stitch MCP 服务器的 Agent 技能库，遵循 Agent Skills 开放标准，提升编码 Agent 能力。 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | — / +763 | AI Agent 技能，可跨 Reddit、X、YouTube 等平台调研并生成有据可查的总结。 |
| [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | — / +320 | 面向 CI/CD 可靠性的开源 Agent，自动处理构建与部署故障，将 AI 引入 DevOps。 |
| [multimindlab/multimind-sdk](https://github.com/multimindlab/multimind-sdk) | 98 / — | 统一本地与托管模型的 SDK，支持微调、Agent 工具、RAG 与企业级治理。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | — / +741 | 本地优先的 AI 视频剪辑桌面工具与 MCP 服务器，可将长视频一键剪辑为短视频，OpusClip 开源替代方案。 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | — / +794 | 面向 Agent 的 Web 知识基础设施，将互联网内容结构化接入智能体，提升 Agent 信息获取能力。 |
| [openbq-org/OpenBB](https://github.com/openbq-org/OpenBB) | 75,946 / — | 面向分析师、量化交易员与 AI Agent 的开放数据平台，结合金融数据与 AI 能力。 |
| [acon96/home-llm](https://github.com/acon96/home-llm) | 1,506 / — | Home Assistant 集成，使用本地 LLM 控制智能家居设备，落地端侧 AI 应用。 |
| [kennethleungty/Finance-LLMs](https://github.com/kennethleungty/Finance-LLMs) | 149 / — | 金融服务领域 LLM 与 AI Agent 实战用例合集，垂直场景参考价值高。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 73,665 / +681 | 两小时从零训练 64M 大模型，极简教程与代码降低 LLM 训练门槛，今日热度极高。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 109,354 / — | 逐步用 PyTorch 实现类 ChatGPT 大模型，经典的从零构建 LLM 教学与实践仓库。 |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 63,883 / — | YOLO 系列目标检测与分割框架，持续更新 YOLOv8–YOLO27，计算机视觉领域热门工具。 |
| [keras-team/keras](https://github.com/keras-team/keras) | 64,461 / — | 面向人类的深度学习 API，支持多后端，适合快速原型与模型训练。 |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | 68,402 / — | 经典 Python 机器学习库，涵盖分类、回归、聚类等基础算法。 |
| [FonaTech/Project_Chronos](https://github.com/FonaTech/Project_Chronos) | 209 / — | 基于前瞻预测与异步 DMA 预取的零停顿 MoE 推理，优化 SSD I/O 与注意力机制。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | — / +794 | 为 Agent 提供 Web 知识接入与结构化抓取，是 RAG 管线中“数据采集”环节的关键基础设施。 |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 48,825 / — | 社区驱动的文档管理系统，支持扫描、索引与归档，可扩展为本地知识库。 |
| [tesseract-ocr/tesseract](https://github.com/tesseract-ocr/tesseract) | 77,730 / — | 开源 OCR 引擎，为文档数字化与 RAG 知识库提供文字识别基础能力。 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | 178,960 / — | 社区提示词收集与共享平台，辅助 Prompt Engineering 与上下文优化。 |

## 趋势信号分析

今日热榜显示，**AI Agent 技能化与工具链化**正获得社区爆发式关注。Claude-BugHunter、superpowers、stitch-skills 等项目集中登榜，表明开发者不再满足于单一对话模型，而是追求可编排、可复用的 Agent 技能包与 MCP 标准化接口。与此同时，**轻量级模型训练与本地推理**成为另一热点，minimind 以“两小时训练 64M 大模型”登顶，配合 skyzh/tiny-llm 等 Apple Silicon 推理项目，反映社区对低成本、可本地化部署的模型定制需求强烈。在技术栈方面，Rust 语言在 LLM 应用框架（rig）中的出现，以及 Cursor 插件生态的兴起，暗示 AI 开发正向高性能运行时与 IDE 深度集成方向延伸。这些趋势与近期大模型向“工具使用”与“自主执行”能力演进的行业方向高度关联，AI 开源正从模型竞赛转向 Agent 应用与基础设施落地阶段。

## 社区关注热点

- **[Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)**：今日新增 +1516 星，是安全红队与 AI Agent 结合的典型代表，值得安全开发者重点关注。
- **[minimind](https://github.com/jingyaogong/minimind)**：极简 LLM 训练教程，适合希望快速理解大模型训练全流程的开发者。
- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)**：Agent 知识基础设施，解决智能体联网与信息检索痛点，是构建 RAG 应用的关键组件。
- **[autoclip](https://github.com/zhouxiaoka/autoclip)**：开源 AI 视频剪辑工具，展示多模态 AI 在垂直内容创作场景的落地潜力。
- **[openvino](https://github.com/openvinotoolkit/openvino)**：今日重新登榜，提示边缘侧 AI 推理优化在部署场景中的持续重要性。

---

## Trending top10项目

1. [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) [Python]
   ⭐ 0 | 今日 +1516
   面向漏洞挖掘与外部红队工作的 Claude Code 技能包——85 项技能、16 个斜杠命令、跨 24 类核心漏洞的 681 个已披露报告模式，并包含企业身份与基础设施攻击矩阵。
2. [obra/superpowers](https://github.com/obra/superpowers) [Shell]
   ⭐ 0 | 今日 +911
   好用的智能体技能框架与软件开发方法论。
3. [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) [Python]
   ⭐ 0 | 今日 +723
   "CLI-Anything：让所有软件都具备智能体原生能力" —— CLI-Hub: https://clianything.cc/
4. [jingyaogong/minimind](https://github.com/jingyaogong/minimind) [Python]
   ⭐ 0 | 今日 +681
   🧠 两小时从零训练出你的 64M 大模型。从零开始在两小时内训练你自己的 64M LLM。
5. [cursor/plugins](https://github.com/cursor/plugins) [TypeScript]
   ⭐ 0 | 今日 +247
   Cursor 插件规范与官方插件
6. [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) [TypeScript]
   ⭐ 0 | 今日 +794
   Firecrawl 是让智能体更智能的知识基础设施。它将你的智能体连接到网络，以及连接到 Alexandria（我们的万物库）。
7. [nginx/nginx](https://github.com/nginx/nginx) [C]
   ⭐ 0 | 今日 +143
   NGINX 开源版官方仓库。
8. [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) [C++]
   ⭐ 0 | 今日 +143
   OpenVINO™ 是用于优化和部署 AI 推理的开源工具包。
9. [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) [HTML]
   ⭐ 0 | 今日 +683
   面向 Claude Code、Codex、GitHub Copilot、Cursor、Factory Droid、Qoder 和 Pi 的编辑型图表设计。52 种图表类型。自包含 HTML + SVG。无阴影。无 Mermaid 垃圾。
10. [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) [Python]
   ⭐ 0 | 今日 +763
   AI 智能体技能，可在 Reddit、X、YouTube、HN、Polymarket 和网络上调研任何主题，并合成有依据的摘要。
