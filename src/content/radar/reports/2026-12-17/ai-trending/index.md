---
title: "AI 开源趋势日报"
published: 2026-12-17
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-17

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-17 00:01 UTC

---

# AI 开源趋势日报（2026-12-17）

## 今日速览

今日 GitHub AI 开源生态呈现明显的“智能体工程化”趋势，Claude Code、Codex 等编程 Agent 成为开发者关注焦点，相关最佳实践与技能插件项目今日新增 Stars 爆发式增长。AI 视频生成与安全红队 Agent 等垂直应用也登上今日热榜，显示多模态与自动化安全方向正快速落地。在基础设施层，vLLM 登陆华为昇腾，标志着大模型推理引擎的国产适配与硬件多元化进程加速。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 200,184 / - | Google 旗舰机器学习框架，持续占据 AI 基础设施核心地位。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 169,915 / - | 模型定义与推理的事实标准库，支持文本、视觉、音频与多模态模型。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 106,050 / - | 主流深度学习框架，提供强 GPU 加速与动态计算图能力。 |
| [ollama/ollama](https://github.com/ollama/ollama) | 190,401 / - | 本地大模型运行工具，支持多模型后端，是开发者私有化部署的首选 CLI。 |
| [vllm-project/vllm-ascend](https://github.com/vllm-project/vllm-ascend) | - / +6 | vLLM 社区维护的华为昇腾硬件插件，标志着推理引擎国产适配迈出关键一步。 |
| [openai/plugins](https://github.com/openai/plugins) | - / +620 | OpenAI 官方插件生态，今日新增 Stars 暴涨，反映插件化扩展能力受到高度关注。 |
| [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | - / +753 | 从“vibe coding”到 Agentic 工程的最佳实践合集，今日热度极高。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,880 / - | Agent 工程平台，构建 LLM 应用与工作流的核心框架之一。 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,545 / - | 自主 AI Agent 团队，面向研究、内容、销售与运营等场景。 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 273,553 / - | 随用户成长的个人 AI Agent，强调长期记忆与个性化协作。 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | 323,946 / - | Agent 性能优化系统，涵盖技能、本能、记忆与安全，适配多种编程 Agent。 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | - / +1313 | 面向真实工程师的 Agent 技能库，直接源于其 .agents 目录，今日热度突出。 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | - / +2614 | 自主红队 Hacking Agent，今日新增 Stars 榜首，体现安全自动化 Agent 的爆发。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | - / +2118 | 开源 AI 视频编辑器，支持用 Claude Code、Codex 或 Studio 重制视频，今日热度最高。 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 149,440 / - | 基于 AI 大模型与自动化工作流一键生成高清短视频，垂直内容创作工具。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 126,500 / - | 面向金融研究的多智能体系统，探索 Agentic Finance 方向。 |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 49,378 / - | 社区文档管理系统，支持扫描、索引与归档，具备 AI 辅助知识管理能力。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 110,073 / - | 在 PyTorch 中从零实现类 ChatGPT 大模型，经典教学与实现项目。 |
| [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 83,409 / - | AI 工程从零学习与构建指南，涵盖训练、微调与部署全流程。 |
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 77,219 / - | 两小时从零训练 64M 参数大模型，降低大模型训练入门门槛。 |
| [keras-team/keras](https://github.com/keras-team/keras) | 64,487 / - | 面向人类的深度学习 API，支持多后端，适合快速原型与模型训练。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [langgenius/dify](https://github.com/langgenius/dify) | 163,170 / - | Agentic 工作流与 RAG 流水线协作平台，支持云端、VPC 与自建部署。 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 221,104 / - | Agent 知识基础设施，连接 Web 与 Alexandria 知识库，增强 Agent 检索能力。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 161,775 / - | 将代码库、文档、SQL 与 PDF 转换为可查询知识图谱，适配多种编程 Agent。 |
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 161,270 / - | 用户友好的 AI 界面，支持 Ollama、OpenAI API 等多种后端模型。 |
| [jamwithai/production-agentic-rag-course](https://github.com/jamwithai/production-agentic-rag-course) | - / +173 | 生产级 Agentic RAG 课程，今日登榜，反映 RAG 工程化学习需求上升。 |

## 趋势信号分析

今日热榜显示，**AI 智能体与编程 Agent 工具**获得社区爆发式关注，Claude Code、Codex 相关的最佳实践、技能库与插件项目今日新增 Stars 集中暴涨，说明开发者正从单纯对话模型转向构建可落地的 Agent 工作流。与此同时，**AI 视频生成与安全红队 Agent** 等垂直应用首次登上今日热榜前列，Hyperframes 与 Decepticon 的高增速表明多模态内容创作与自动化安全测试正进入快速迭代期。在基础设施层，vLLM-Ascend 的出现标志着大模型推理引擎开始适配国产 AI 芯片，硬件多元化成为新的技术栈方向。这些趋势与近期大模型厂商推动 Agent 能力、企业级 RAG 部署以及国产算力生态建设的行业事件高度关联。

## 社区关注热点

- **[BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon)**：今日新增 Stars 榜首，自主红队 Hacking Agent，值得安全研究与自动化渗透测试方向的开发者重点跟进。
- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)**：开源 AI 视频编辑器，支持以代码方式重制视频，今日热度极高，适合多模态创作者与 AI 工具开发者关注。
- **[vllm-project/vllm-ascend](https://github.com/vllm-project/vllm-ascend)**：vLLM 在华为昇腾上的社区插件，推理引擎国产适配的重要信号，适合国产算力与大模型部署场景的技术团队布局。
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)**：从“vibe coding”到 Agentic 工程的实践指南，今日新增 Stars 显著，适合希望提升编程 Agent 效率的开发者学习。
- **[langgenius/dify](https://github.com/langgenius/dify)**：Agentic 工作流与 RAG 平台，持续高热度，适合企业级 AI 应用快速构建与自建部署场景。

---

## Trending top10项目

1. [openai/plugins](https://github.com/openai/plugins) [JavaScript]
   ⭐ 0 | 今日 +620
   OpenAI 插件
2. [danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams) [Rust]
   ⭐ 0 | 今日 +825
   快速、原生的 Microsoft Teams 聊天客户端。
3. [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) [TypeScript]
   ⭐ 0 | 今日 +2118
   开源 AI 视频编辑器：编辑自己的素材，或使用 Claude Code、Codex 或免费 Studio 应用创建和重制任何视频。编写 HTML，渲染 MP4。由 HeyGen 提供。
4. [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) [HTML]
   ⭐ 0 | 今日 +753
   从 vibe coding 到智能体工程——熟能生巧，让 Claude 完美
5. [mattpocock/skills](https://github.com/mattpocock/skills) [Shell]
   ⭐ 0 | 今日 +1313
   真正工程师的技能。直接来自我的 .agents 目录。
6. [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) [Python]
   ⭐ 0 | 今日 +2614
   红队自主黑客代理
7. [Zaneris/passenger](https://github.com/Zaneris/passenger) [C#]
   ⭐ 0 | 今日 +523
   面向 C# 和 .NET 的开源 IDE，基于 Avalonia 构建，支持 Windows、macOS 和 Linux：Roslyn 驱动的编辑器，自带带 Hot Reload 的调试器，CPU 和内存分析器，Avalonia 和 WPF 的 XAML 工具，以及面向编码代理的 MCP 服务器。
8. [horizon-rust/horizon](https://github.com/horizon-rust/horizon) [Rust]
   ⭐ 0 | 今日 +1040
   用 Rust 重写的 Minecraft 26.3。
9. [jamwithai/production-agentic-rag-course](https://github.com/jamwithai/production-agentic-rag-course) [Python]
   ⭐ 0 | 今日 +173
10. [vllm-project/vllm-ascend](https://github.com/vllm-project/vllm-ascend) [Python]
   ⭐ 0 | 今日 +6
   社区维护的用于 Huawei Ascend 的 vLLM 硬件插件。
