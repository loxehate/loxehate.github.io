---
title: "AI 开源趋势日报"
published: 2026-12-02
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-02

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-02 00:00 UTC

---

# AI 开源趋势日报（2026-12-02）

## 今日速览

今日 AI 开源生态呈现“Agent 技能化”与“本地小模型普惠化”双核驱动态势。Claude Code、Cursor 等 AI 编辑器的技能插件（Skill）爆发式增长，开发者正将 Agent 能力模块化、可复用；同时 minimind 等“两小时训练 64M 大模型”项目登顶热榜，反映社区对极低门槛模型训练的强烈需求。Firecrawl 等知识基础设施持续受关注，Agent 与 Web 检索的结合成为标配。整体来看，AI 开发正从“单一模型调用”向“技能编排与多模态应用”深化。

---

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 105,864 / — | 深度学习框架基石，今日持续登榜，是 AI 训练与推理的首选算力底座。 |
| [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | — / +164 | Intel 开源 AI 推理加速工具包，适合边缘与本地部署，今日热榜表现稳健。 |
| [cursor/plugins](https://github.com/cursor/plugins) | — / +228 | Cursor AI 编辑器官方插件规范与生态，标志着 AI IDE 插件体系开始成型。 |
| [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | — / +618 | 将任意软件改造为 Agent-Native 的 CLI 工具，推动传统软件接入智能体生态。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,343 / — | Rust 编写的模块化 LLM 应用构建框架，适合追求性能与类型安全的 AI 工程师。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | — / +1587 | 针对 Claude Code 的漏洞猎杀与红队技能包，今日新增星数冠军，体现安全 Agent 技能需求爆发。 |
| [obra/superpowers](https://github.com/obra/superpowers) | — / +1022 | Agentic 技能框架与软件开发方法论，主打可组合的 Agent 能力原语。 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | — / +757 | 跨平台（Reddit、X、YouTube 等）话题调研与总结的 AI Agent 技能，适合舆情与情报场景。 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | — / +465 | 基于 Stitch MCP Server 的 Agent 技能库，遵循 Agent Skills 开放标准，利于跨 Agent 互操作。 |
| [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | — / +314 | 面向 CI/CD 可靠性的开源 Agent，将 AI 引入运维与发布流水线。 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,253 / — | Agent 工程平台的事实标准，持续主导 LLM 应用编排领域。 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | 122,509 / — | 开源浏览器 Agent 基础设施，让 LLM 能直接操作网页，是 Web 自动化热门方向。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | — / +799 | 本地优先的 AI 视频剪辑桌面工具，一键将长视频剪成短视频，Opensource OpusClip 替代方案。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 147,104 / — | 基于大模型与自动化工作流一键生成高清短视频，内容创作垂直场景代表。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 124,326 / — | 面向金融研究的多智能体系统，探索 Agentic Finance 落地。 |
| [toeverything/AFFiNE](https://github.com/toeverything/AFFiNE) | — / +485 | 下一代知识库与协作平台，兼顾规划、排序与创作，虽未明确标注 AI 但属智能知识应用。 |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | — / +897 | 面向 Claude Code、Cursor 等 AI 编辑器的编辑型图表设计库，54 种图表类型，纯 HTML+SVG。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 74,275 / +699 | 两小时从零训练 64M 大模型，今日热榜黑马，极大降低了自建 LLM 的门槛。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,487 / — | 文本、视觉、音频与多模态模型的定义与推理框架，生态最广泛的模型库之一。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 109,407 / — | 手把手在 PyTorch 中从零实现类 ChatGPT 大模型，适合深度学习原理学习。 |
| [ollama/ollama](https://github.com/ollama/ollama) | 188,762 / — | 本地运行大模型的轻量工具，支持 Qwen、DeepSeek 等主流模型，AI 本地化首选。 |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 63,903 / — | YOLO 系列目标检测与分割框架，计算机视觉领域的工业级开源标准。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 214,509 / +814 | 面向 Agent 的 Web 知识基础设施，将互联网内容结构化为 Agent 可用知识，今日热榜常客。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 155,878 / — | 将代码库、文档、PDF 转为可查询知识图谱，并提供 Claude Code/Cursor 等技能集成。 |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 48,858 / — | 社区驱动的文档管理系统，支持扫描、索引与归档，适合私有知识库构建。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 159,996 / — | 用户友好的 AI 界面，支持 Ollama、OpenAI API 等，常作为本地 RAG 应用的前端壳。 |

---

## 趋势信号分析

今日热榜显示，**Agent 技能（Skill）插件**正获得社区爆发式关注，Claude-BugHunter、superpowers、stitch-skills 等项目集中登榜，说明开发者正将 LLM 能力拆解为可复用、可编排的技能模块，AI 编辑器（Claude Code、Cursor）正在成为 Agent 分发的新入口。与此同时，**极小规模模型训练**（minimind 两小时训 64M 大模型）成为新兴热点，反映社区对低成本、可本地化部署的模型定制需求急剧上升。Firecrawl 与 Graphify 的持续高热度也印证了 **RAG 与 Web 知识基础设施**已成为 Agent 应用的标配。从技术栈看，TypeScript 与 Python 占据主导，Rust（rig）开始在 LLM 应用框架中崭露头角。整体趋势与近期大模型向“工具使用”与“多模态 Agent”演进的方向高度一致。

---

## 社区关注热点

- **[Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)**：今日新增星数近 1600，是 AI 安全红队技能的风向标，值得安全与开发工具方向的开发者重点跟踪。
- **[minimind](https://github.com/jingyaogong/minimind)**：极低门槛的大模型训练项目，适合希望快速上手 LLM 预训练的个人开发者与教学场景。
- **[Firecrawl](https://github.com/firecrawl/firecrawl)**：Agent 知识基础设施，解决“Agent 如何高效读懂互联网”的核心痛点，适合构建联网智能体。
- **[autoclip](https://github.com/zhouxiaoka/autoclip)**：本地优先的 AI 视频剪辑工具，代表垂直多模态 AI 应用的开源替代趋势，适合内容创作者与独立开发者。
- **[CLI-Anything](https://github.com/HKUDS/CLI-Anything)**：致力于让传统软件变为 Agent-Native，探索 AI 与既有 CLI 生态的融合，具备基础设施潜力。

---

## Trending top10项目

1. [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) [Python]
   ⭐ 0 | 今日 +1587
   面向漏洞挖掘与外部红队工作的 Claude Code 技能包——85 项技能、16 个斜杠命令、涵盖 24 个核心漏洞类别的 681 个披露报告模式，外加企业身份与基础设施攻击矩阵。
2. [obra/superpowers](https://github.com/obra/superpowers) [Shell]
   ⭐ 0 | 今日 +1022
   好用的智能体技能框架与软件开发方法论。
3. [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) [Python]
   ⭐ 0 | 今日 +618
   “CLI-Anything：让所有软件都具备智能体原生能力”——CLI-Hub: https://clianything.cc/
4. [jingyaogong/minimind](https://github.com/jingyaogong/minimind) [Python]
   ⭐ 0 | 今日 +699
   🧠 两小时从零训练出你的 64M 大模型。从零开始在两小时内训练自己的 64M LLM。
5. [cursor/plugins](https://github.com/cursor/plugins) [TypeScript]
   ⭐ 0 | 今日 +228
   Cursor 插件规范与官方插件
6. [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) [TypeScript]
   ⭐ 0 | 今日 +814
   Firecrawl 是让智能体更智能的知识基础设施。它将智能体连接到网络，以及连接到 Alexandria（我们的万物库）。
7. [nginx/nginx](https://github.com/nginx/nginx) [C]
   ⭐ 0 | 今日 +145
   NGINX 开源版官方仓库。
8. [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) [C++]
   ⭐ 0 | 今日 +164
   OpenVINO™ 是用于优化和部署 AI 推理的开源工具包。
9. [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) [HTML]
   ⭐ 0 | 今日 +897
   面向 Claude Code、Codex、GitHub Copilot、Cursor、Factory Droid、Qoder 和 Pi 的编辑型图表设计。54 种图表类型。自包含 HTML + SVG。无阴影。无 Mermaid 垃圾。
10. [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) [Python]
   ⭐ 0 | 今日 +757
   AI 智能体技能，可在 Reddit、X、YouTube、HN、Polymarket 和网络上调研任意主题，并合成有依据的摘要。
