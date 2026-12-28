---
title: "AI 开源趋势日报"
published: 2026-12-28
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-28

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-28 00:00 UTC

---

# AI 开源趋势日报（2026-12-28）

## 今日速览

今日 AI 开源生态呈现明显的 **Agent 落地** 与 **多模态数据预处理** 双核驱动态势。Trending 榜单中，AI Agent 相关项目占据半壁江山，从网页浏览（Agent-Reach）、移动端部署（lusor）到游戏资产生成（agent-sprite-forge），智能体正从对话延伸至执行层。与此同时，MinerU 等文档解析工具走高，反映出 RAG 工程化对高质量非结构化数据转换的迫切需求。大模型侧，Gemini 与 Whisper 等经典模型的 Demo 与推理工具持续获得关注，显示社区对多模态模型实用化的持续探索。

---

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [ollama/ollama](https://github.com/ollama/ollama) | 191,625 / - | 本地运行大语言模型的轻量级框架，支持多种主流模型，是开发者私有化部署模型的首选工具。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,420 / - | 业界最广泛的模型定义与推理框架，覆盖文本、视觉、音频与多模态模型，持续是 AI 开发的基础设施。 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | - / +963 | 将 PDF 与 Office 文档转换为 LLM 就绪的 Markdown/JSON，解决 RAG 流程中非结构化数据预处理的痛点，今日 Trending 增速亮眼。 |
| [NVIDIA/warp](https://github.com/NVIDIA/warp) | - / +230 | GPU 加速的 Python 仿真与机器学习框架，面向机器人与物理仿真场景，体现 AI 与物理世界交互的工程化需求。 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,724 / - | 支持 100+ 数据集的 LLM 评测平台，为模型能力量化提供标准化工具链。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | - / +1913 | 赋予 AI Agent 浏览全网的能力，支持 Twitter、Reddit、YouTube 等平台读取与搜索，零 API 费用，今日 Trending 增速最高。 |
| [langgenius/dify](https://github.com/langgenius/dify) | 163,833 / - | 一体化 Agentic 工作流与 RAG 构建平台，支持云端与自托管，适合团队协作开发 AI 应用。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,775 / - | 经典自主 Agent 框架，提供 AI 专家团队用于研究、内容与运营场景，持续受社区关注。 |
| [lusor-ai/lusor](https://github.com/lusor-ai/lusor) | - / +58 | 将真实 iPhone 与 Android 设备云端化，大规模部署移动端 AI Agent，探索移动端自动化新范式。 |
| [agegr/pi-web](https://github.com/agegr/pi-web) | - / +200 | Pi 编码 Agent 的 Web 界面，降低代码 Agent 的使用门槛，体现 Agent 可视化交互趋势。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | - / +1579 | AI 驱动的个人新闻雷达，生成中英文每日简报，今日 Trending 关注度最高，体现垂直信息服务需求。 |
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | - / +770 | 将请求转化为 2D 游戏美术（角色、动作、地图），支持在浏览器运行生成的游戏，Agent 与游戏开发的结合尝试。 |
| [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | - / +675 | 基于 Claude Code 与 Codex 的 LinkedIn 写作与分析技能集，展示大模型在社交媒体运营的垂直应用。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 151,065 / - | 基于大模型与自动化工作流一键生成高清短视频，内容创作领域的 AI 应用代表。 |
| [google-gemini/demolab](https://github.com/google-gemini/demolab) | - / +504 | Gemini 模型 Demo 的技能、提示词与脚本集合，帮助开发者复现与学习多模态大模型能力。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [openai/whisper](https://github.com/openai/whisper) | - / +204 | 基于大规模弱监督的鲁棒语音识别模型，今日持续登榜，说明开源语音模型仍有稳定需求。 |
| [galilai-group/stable-pretraining](https://github.com/galilai-group/stable-pretraining) | 417 / - | 面向基础模型与世界模型的可靠、最小化、可扩展预训练库，探索下一代模型训练范式。 |
| [Li-Jinsong/DAEDAL](https://github.com/Li-Jinsong/DAEDAL) | 175 / - | ICLR 2026 官方仓库，提出无训练可变长度去噪扩散大语言模型，属于前沿模型架构探索。 |
| [AIDASLab/Awesome-Diffusion-LLM](https://github.com/AIDASLab/Awesome-Diffusion-LLM) | 113 / - | 大语言扩散模型论文综合列表，追踪扩散式 LLM 这一新兴方向。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 224,616 / - | 面向 AI Agent 的网络知识基础设施，连接网页与 Alexandria 知识库，使 Agent 更智能。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 165,592 / - | 将代码库、文档、SQL 与 PDF 转换为可查询知识图谱，支持 Claude Code、Cursor 等主流编程 Agent。 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | 181,667 / - | 社区驱动的提示词分享与管理平台，支持自托管，属于轻量级知识管理工具。 |
| [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 124,802 / - | 开源的工作场景 Agent 管理应用，帮助团队集中管理与协作 AI Agent。 |

---

## 趋势信号分析

今日热榜显示，**AI Agent 的工具链与执行能力**正获得社区爆发式关注，Agent-Reach、lusor、pi-web 等项目集中体现了“让 Agent 能够看见、操作并执行”的需求，从单一对话向端到端自动化延伸。与此同时，MinerU 与 Graphify 的走高表明，**非结构化数据到 LLM 就绪格式的转换**已成为 RAG 工程化的瓶颈，文档解析与知识图谱构建成为刚需。在技术栈方面，Rust 语言（rig）与 GPU 加速框架（warp）开始在 AI 基础设施中占据一席之地，提示开发者正在探索更高性能的推理与仿真栈。与近期大模型发布的关联上，Gemini Demolab 与 Whisper 的持续热度，反映出多模态模型（语音、视觉、文本）的实用化落地仍是开发者关注焦点，而扩散式 LLM（DAEDAL、Awesome-Diffusion-LLM）等前沿架构则开始在小众社区萌芽。

---

## 社区关注热点

- **[Agent-Reach](https://github.com/Panniantong/Agent-Reach)**：今日 Trending 增速最高，零 API 费用让 Agent 读取全网社交平台，适合构建舆情监测与自动化研究工具。
- **[MinerU](https://github.com/opendatalab/MinerU)**：PDF 转 LLM-ready Markdown 的实用工具，直接解决 RAG 管线中数据清洗的痛点，值得 RAG 开发者密切跟进。
- **[lusor](https://github.com/lusor-ai/lusor)**：云端真实移动设备部署 Agent，探索移动端自动化新范式，对移动端 AI 应用开发者具有参考价值。
- **[Graphify](https://github.com/Graphify-Labs/graphify)**：将代码与文档转为知识图谱并对接主流编程 Agent，体现“代码即知识”的工程化趋势。
- **[DAEDAL](https://github.com/Li-Jinsong/DAEDAL)**：ICLR 2026 的扩散大语言模型研究，属于前沿模型架构方向，适合关注大模型技术演进的开发者。

---

## Trending top10项目

1. [Thysrael/Horizon](https://github.com/Thysrael/Horizon) [Python]
   ⭐ 0 | 今日 +1579
   📡 你的 AI 新闻雷达。生成中英文每日简报。| 用 AI 构建专属新闻雷达
2. [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) [Python]
   ⭐ 0 | 今日 +770
   将请求转化为 2D 游戏美术的 Agent 技能：角色、动作、地图，以及现在可在浏览器中运行的完整游戏。
3. [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) [Python]
   ⭐ 0 | 今日 +1913
   让你的 AI Agent 看见整个互联网。读取并搜索 Twitter、Reddit、YouTube、GitHub、Bilibili、小红书——一个 CLI，零 API 费用。
4. [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) [Python]
   ⭐ 0 | 今日 +675
   面向 LinkedIn 的 Claude 技能。12 个 Claude Code 和 Codex 技能，可从终端撰写像人类写的 LinkedIn 帖子、制作引人注目的评论、分析动态并建立发布节奏。由 Creative Content Crafts 提供内容工程。MIT。
5. [google/or-tools](https://github.com/google/or-tools) [C++]
   ⭐ 0 | 今日 +649
   Google 的运筹学工具：
6. [opendatalab/MinerU](https://github.com/opendatalab/MinerU) [Python]
   ⭐ 0 | 今日 +963
   将 PDF 和 Office 等复杂文档转换为适合 LLM 的 Markdown/JSON，用于 Agentic 工作流。
7. [google-gemini/demolab](https://github.com/google-gemini/demolab) [JavaScript]
   ⭐ 0 | 今日 +504
   用于构建和复现 Gemini 模型演示的技能、提示词和脚本。
8. [openai/whisper](https://github.com/openai/whisper) [Python]
   ⭐ 0 | 今日 +204
   基于大规模弱监督的强健语音识别
9. [yushui2022/Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser) [Python]
   ⭐ 0 | 今日 +227
   基于修补版 Chromium 的开源反指纹浏览器——提供隔离配置文件、代理和本地运行时，供 AI Agent（Claude、GPT/Codex、Antigravity 和 MCP）使用。
10. [HeyPuter/everything](https://github.com/HeyPuter/everything) [JavaScript]
   ⭐ 0 | 今日 +1529
   我们正在从零开始重建并开源世界上的软件。
