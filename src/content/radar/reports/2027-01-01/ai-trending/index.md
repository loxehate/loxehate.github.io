---
title: "AI 开源趋势日报"
published: 2027-01-01
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2027-01-01

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2027-01-01 00:01 UTC

---

# AI 开源趋势日报（2027-01-01）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“智能体基础设施”爆发态势，Agent 技能库、网页爬取与知识摄入工具占据 Trending 榜单前列。文档解析（MinerU）、Web 知识连接（Firecrawl）与多模态模型（MiniCPM-o）同步受到关注，反映开发者正从单一模型调用转向构建完整的 Agent 工作流。长周期自主 Agent（Deer-Flow）与 AI 安全测试（Shannon）等垂直方向也出现增长，显示社区开始关注 Agent 的可控性与边界能力。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 200,499 / — | Google 官方机器学习框架，持续作为深度学习训练与推理的基础设施，今日在 ML 主题搜索中保持高活跃。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,564 / — | 业界标准的 Transformer 模型库，支持文本、视觉、音频与多模态模型，是大模型微调与推理的首选 SDK。 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | — / +1,189 | 面向 AI Agent 的 Web 知识基础设施，将网页内容转换为 LLM 可读格式，今日 Trending 新增 stars 破千，反映 Agent 对实时网络数据的强烈需求。 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | — / +968 | 将 PDF 与 Office 文档转换为 LLM 就绪的 Markdown/JSON，解决 RAG 与 Agent 工作流中的非结构化文档摄入难题。 |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 39,482 / — | Agent 前端技术栈与生成式 UI 框架，支持 React、Angular 等，并推动 AG-UI 协议，降低 Agent 与前端集成门槛。 |
| [codewhale-hq/Codewhale](https://github.com/codewhale-hq/Codewhale) | 41,316 / — | 面向终端、Web 与桌面的开源 AI Agent，以 Rust 构建，强调本地化与跨平台自动化能力。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 278,576 / — | NousResearch 推出的可成长型 AI Agent，总星数近 28 万，体现社区对具备记忆与进化能力的个人智能体的高度关注。 |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | — / +376 | 字节开源的长周期 SuperAgent 框架，集成沙箱、记忆、工具与子智能体，适合研究、编程与创作等复杂任务。 |
| [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | — / +35 | 面向 AI Agent 与耐久工作流的后台任务编排引擎，Go 语言实现，适合构建可靠的多步骤 Agent 自动化流程。 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | — / +1,489 | 面向工程师的 Agent 技能库，直接源于作者 .agents 目录，今日新增 stars 近 1.5 千，显示模块化 Agent 技能共享成为趋势。 |
| [HKUDS/nanobot](https://github.com/HKUDS/nanobot) | 51,154 / — | 轻量级开源个人 AI Agent，适合快速构建个人助手与自动化工作流，门槛低且易于扩展。 |
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | — / +1,260 | 将自然语言请求转换为 2D 游戏美术（角色、动作、地图）的 Agent 技能，今日新增 stars 破千，体现 Agent 在游戏内容生产中的应用潜力。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | — / +207 | AI Web 应用与 API 渗透测试工具，能分析源码、识别攻击向量并执行真实漏洞利用，代表 AI 安全测试方向登榜。 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 131,769 / — | 赋予 AI Agent 浏览整个互联网的能力（Twitter、Reddit、YouTube 等），零 API 费用 CLI 工具，适合社交媒体情报采集。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 87,944 / — | 将文档或主题转换为原生 PowerPoint 幻灯片，支持图表、动画与音频，是文档转演示文稿的垂直 AI 应用。 |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | 79,226 / — | LLM 驱动的多市场股票智能分析系统，集成行情、新闻与决策看板，支持零成本定时运行，代表金融垂直 Agent。 |
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 45,083 / — | 个人交易 AI Agent，面向量化与投资决策场景，体现 Agent 在金融交易领域的细分应用。 |
| [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | 48,280 / — | macOS 语音 + 屏幕 Agent，可与任意模型配合使用，作为 OpenAI Skydive 的开源替代方案，强调本地桌面自动化。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o) | — / +213 | 端侧多模态大模型，支持“看、听、说、思考、行动”，今日 Trending 新增 213 星，反映轻量多模态模型受关注。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 106,602 / — | 主流深度学习框架，提供强 GPU 加速的张量计算与动态神经网络，是大模型训练与研究的基础设施。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 110,851 / — | 逐步用 PyTorch 从零实现类 ChatGPT 大模型，适合学习 LLM 内部机制与训练原理。 |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 64,666 / — | YOLO 系列目标检测与分割框架（YOLOv8–YOLO27），计算机视觉领域的主流开源模型库。 |
| [keras-team/keras](https://github.com/keras-team/keras) | 64,503 / — | 面向人类的深度学习 API，基于 TensorFlow/JAX/PyTorch，适合快速原型开发与模型训练。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日新增） | 一句话说明 |
|------|----------------------|-----------|
| [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47,926 / — | 隐私优先、自托管的知识工作空间，支持人与 AI Agent 协作，适合构建个人知识库与 RAG 应用。 |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 50,181 / — | 社区支持的开源文档管理系统，支持扫描、索引与归档，可作为本地 RAG 知识库的文档摄入前端。 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | 181,894 / — | 社区提示词集合（原 Awesome ChatGPT Prompts），支持自托管，为 LLM 应用提供提示词工程素材。 |

## 趋势信号分析

今日热榜显示，AI Agent 的“知识摄入与工具编排”层正获得社区爆发式关注，Firecrawl（+1,189 星）与 MinerU（+968 星）双双登顶 Trending，反映开发者正从单一模型调用转向构建完整的 Agent 数据管线。Agent 技能库与模块化能力（如 mattpocock/skills、+1,489 星）成为新兴方向，暗示“可插拔的 Agent 技能”可能是下一阶段的范式。端侧多模态模型 MiniCPM-o（+213 星）与 AI 安全测试工具 Shannon（+207 星）首次登榜，分别关联轻量多模态模型下沉与 LLM 应用安全测试需求。与近期大模型向多模态、长上下文及自主 Agent 演进的行业趋势高度一致，社区正加速补齐 Agent 与现实世界交互所需的基础设施。

## 社区关注热点

- **Firecrawl**：Agent 时代的 Web 知识基础设施，今日新增 stars 破千，值得重点关注其对 Agent 实时联网能力的提升。
- **MinerU**：解决 PDF/Office 文档转 LLM 就绪格式的痛点，是 RAG 与 Agent 工作流中文档摄入环节的关键工具。
- **Deer-Flow**：字节开源的长周期 SuperAgent 框架，集成沙箱、记忆与子智能体，适合研究复杂自主任务的开发者。
- **Shannon**：AI Web/API 渗透测试工具，代表 AI 安全红队方向开始在开源社区获得关注。
- **MiniCPM-o**：端侧多模态大模型，支持看、听、说、思考与行动，适合边缘设备与本地多模态应用场景。

---

## Trending top10项目

1. [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) [Python]
   ⭐ 0 | 今日 +1260
   将请求转化为2D游戏艺术的Agent技能：角色、动作、地图，以及现在可在浏览器中运行的完整游戏。
2. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1489
   给真正工程师的技能。直接来自我的.agents目录。
3. [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) [TypeScript]
   ⭐ 0 | 今日 +207
   Shannon是面向Web应用和API的AI渗透测试工具。它分析源代码，识别攻击向量，并在漏洞进入生产环境前执行真实漏洞利用以证明漏洞。
4. [opendatalab/MinerU](https://github.com/opendatalab/MinerU) [Python]
   ⭐ 0 | 今日 +968
   将PDF和Office文档等复杂文档转换为适合LLM的Markdown/JSON，用于你的Agent工作流。
5. [soxoj/maigret](https://github.com/soxoj/maigret) [Python]
   ⭐ 0 | 今日 +152
   🕵️‍♂️ 从30K个网站按用户名收集个人档案
6. [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) [TypeScript]
   ⭐ 0 | 今日 +1189
   Firecrawl是让你的Agent更智能的知识基础设施。它将你的Agent连接到网络，以及我们的其他一切资料库Alexandria。
7. [shinyobjectz/raea](https://github.com/shinyobjectz/raea) [TypeScript]
   ⭐ 0 | 今日 +318
   渲染任何东西引擎：告诉你的AI要制作什么。使用TypeScript、Solid和Three.js制作视频、动态图形、3D和游戏，在你自己的GPU上渲染。支持macOS、Linux和Windows。
8. [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) [Go]
   ⭐ 0 | 今日 +35
   🪓 用于后台任务、AI Agent和持久工作流的编排引擎
9. [bytedance/deer-flow](https://github.com/bytedance/deer-flow) [Python]
   ⭐ 0 | 今日 +376
   开源的长时程SuperAgent框架，用于研究、编码和创作。借助沙箱、内存、工具、技能、子Agent和消息网关，它处理从几分钟到几小时不等的不同层级任务。
10. [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker) [Rust]
   ⭐ 0 | 今日 +1774
   面向Windows、Linux、黑苹果及所有可EFI启动系统的UEFI预驱动NVIDIA GPU解锁器（SS+rebar+GPC/TPC等）（Rust）：SEC2清理器 -> FWSEC/WPR2 -> 签名启动器 -> 通用任意PLM攻击falcgen载荷。已在大多数RTX 20/30/40及GTX 16系列上验证。
