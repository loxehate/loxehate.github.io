---
title: "AI 开源趋势日报"
published: 2026-12-26
report: "ai-trending"
tags:
  - radar
---
# AI 开源趋势日报 2026-12-26

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-12-26 00:00 UTC

---

# AI 开源趋势日报（2026-12-26）

## 今日速览

今日 AI 开源生态呈现明显的“端侧 Agent 化”与“AI 基础设施双向下沉”趋势。Trending 榜单被大量轻量级 Agent 工具占据，dsh-Go、t3code、dsh-TUI 等项目聚焦于将 Claude Code、Codex、DeepSeek 等模型能力下沉到手机与终端，形成“口袋里的 AI 开发助手”。与此同时，LiteLLM、MLflow、Monty 等基础设施项目持续获得关注，反映出企业对统一 LLM 网关、AI 工程平台及安全沙箱的刚性需求。生成式 UI（OpenUI）与垂直 AI 应用（Horizon 新闻雷达、UI/UX 设计技能）也显示出模型能力向具体场景快速落地的加速态势。

## 各维度热门项目

### 🔧 AI 基础工具（框架、SDK、推理引擎、开发工具、CLI）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | 0 / +271 | Rust 核心的 AI Gateway，支持 100+ LLM API 统一调用、成本追踪与负载均衡，是今日多模型接入的热门选型。 |
| [mlflow/mlflow](https://github.com/mlflow/mlflow) | 0 / +69 | 开源 AI 工程平台，覆盖 Agent、LLM 与 ML 模型的调试、评估、监控与优化，适合生产环境团队。 |
| [pydantic/monty](https://github.com/pydantic/monty) | 0 / +294 | 用 Rust 编写的安全 Python 沙箱，专为 AI 生成代码的隔离执行设计，解决 AI 编程工具的安全执行痛点。 |
| [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 0 / +469 | 阿里巴巴经过规模验证的代码评测工具，采用确定性流水线 + LLM Agent 混合架构，提供精确行级评审。 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 170,292 / - | 业界标准的模型定义与推理框架，支持文本、视觉、音频与多模态模型，持续是大模型应用开发的基础设施。 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | 106,365 / - | 张量计算与动态神经网络框架，GPU 加速能力强大，是深度学习研究与工业落地的核心底座。 |

### 🤖 AI 智能体/工作流（Agent 框架、自动化、多智能体）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 0 / +2375 | 将 DeepSeek、Claude Code、Codex 等 Agent 装进手机本机运行，并支持远程控制电脑，今日 Trending 增星最爆的 AI 项目。 |
| [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | 0 / +1281 | 从任何电脑或手机远程控制 Claude Code、Codex 等 AI 编程工具，打破设备端限制。 |
| [ccch1mneyyy/dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | 0 / +83 | DSH 生态的官方 TUI 插件，高性能低开销，一键 npm 安装，提升终端侧 Agent 交互体验。 |
| [Eigenwise/atomic-agents](https://github.com/Eigenwise/atomic-agents) | 6,375 / - | 原子化构建 AI Agent 的框架，主打模块化与可组合性，适合构建复杂多智能体工作流。 |
| [0xPlaygrounds/rig](https://github.com/0xPlaygrounds/rig) | 9,549 / - | 用 Rust 构建模块化、可扩展的 LLM 应用，侧重类型安全与高并发 Agent 编排。 |

### 📦 AI 应用（具体应用产品、垂直场景解决方案）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 0 / +950 | AI 驱动的个人新闻雷达，生成中英文每日简报，体现垂直信息检索与摘要场景的 AI 化。 |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 0 / +1962 | 提供跨平台专业 UI/UX 设计智能的 AI 技能，今日增星突破千大关，显示设计垂直领域的 AI 需求升温。 |
| [google-gemini/demolab](https://github.com/google-gemini/demolab) | 0 / +870 | Google Gemini 模型 Demo 的技能、提示词与脚本集合，适合快速复现与学习多模态模型能力。 |
| [thesysdev/openui](https://github.com/thesysdev/openui) | 0 / +354 | 生成式 UI 开放标准，探索用自然语言驱动界面生成的新范式，属于前端与 AI 融合的前沿尝试。 |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 64,545 / - | YOLO 系列目标检测与分割框架，支持检测、分割、分类、姿态估计等计算机视觉垂直场景。 |

### 🧠 大模型/训练（模型权重、训练框架、微调工具）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | 7,721 / - | LLM 评测平台，覆盖 OpenAI、Anthropic、Gemini、Qwen、GLM、DeepSeek 等主流模型及 100+ 数据集。 |
| [galilai-group/stable-pretraining](https://github.com/galilai-group/stable-pretraining) | 416 / - | 可靠、极简且可扩展的基础模型与世界模型预训练库，适合研究预训练稳定性与可扩展性。 |
| [Li-Jinsong/DAEDAL](https://github.com/Li-Jinsong/DAEDAL) | 175 / - | ICLR 2026 官方仓库，提出无需固定长度的扩散大语言模型去噪方法，代表扩散 LLM 新方向。 |
| [keras-team/keras](https://github.com/keras-team/keras) | 64,508 / - | 面向人类的深度学习 API，支持多后端，降低构建与训练神经网络的门槛。 |
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | 200,285 / - | 面向所有人的开源机器学习框架，生态完整，适合从研究到生产的全流程 ML 工作。 |

### 🔍 RAG/知识库（向量数据库、检索增强、知识管理）

| 项目 | Stars（总量/今日） | 一句话说明 |
|------|-------------------|-----------|
| [f/prompts.chat](https://github.com/f/prompts.chat) | 181,523 / - | 社区驱动的提示词收集与共享平台，支持自托管，适合构建企业级提示词知识库。 |
| [roboflow/supervision](https://github.com/roboflow/supervision) | 52,312 / - | 可复用的计算机视觉工具集，常用于构建视觉检索与知识管理流水线的前处理与后处理环节。 |

> 注：Trending 榜单中的 dsh-Go、dsh-TUI、t3code 等项目虽未在主题搜索列表中出现，但今日增星极高且明确围绕 LLM Agent，已计入分类。

## 趋势信号分析

今日热榜最突出的信号是**端侧 Agent 工具的爆发式关注**。dsh-Go（+2375）、t3code（+1281）、dsh-TUI（+83）集中体现了开发者希望将 Claude Code、Codex、DeepSeek 等模型能力从桌面 IDE 下沉到手机与终端，实现“随时随地远程操控电脑”的工作流。这与近期大模型厂商推出原生 Agent 功能（如 Claude Code、Codex）的节奏高度契合，说明社区正在从“聊天机器人”转向“可执行操作的 AI 助手”。

在基础设施层，LiteLLM、MLflow、Monty 的持续热度表明，**统一 LLM 网关、AI 工程平台及代码安全沙箱**已成为企业落地大模型的刚需。OpenUI 的出现则暗示**生成式 UI**开始作为新兴交互范式登榜，虽然尚处早期，但已吸引前端与 AI 开发者的双重关注。

总体来看，今日并未出现全新的模型架构或训练框架，而是以“工具化、端侧化、场景化”为主，反映出 AI 开源生态正从模型竞赛阶段进入工程落地与用户体验深水区。

## 社区关注热点

- **[ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go)**：今日 Trending 增星冠军，手机本机运行多模型 Agent 并远程控制电脑，值得关注其端侧部署方案与安全模型。
- **[BerriAI/litellm](https://github.com/BerriAI/litellm)**：Rust 核心的 AI Gateway，支持 100+ LLM API 统一调用，适合正在构建多模型接入层的团队参考。
- **[pydantic/monty](https://github.com/pydantic/monty)**：AI 生成代码的安全沙箱，解决 AI 编程工具在本地执行不可信代码时的隔离问题，对 Cursor/Codex 类工具的插件生态有直接价值。
- **[Thysrael/Horizon](https://github.com/Thysrael/Horizon)**：AI 个人新闻雷达，中英文每日简报，是垂直信息检索与 LLM 摘要结合的典型应用，可作为个人知识管理场景的参考模板。
- **[open-compass/opencompass](https://github.com/open-compass/opencompass)**：覆盖主流模型与 100+ 数据集的 LLM 评测平台，适合需要模型横向对标与能力基准的研发团队持续跟踪。

---

## Trending top10项目

1. [Thysrael/Horizon](https://github.com/Thysrael/Horizon) [Python]
   ⭐ 0 | 今日 +950
   📡 你的 AI 驱动新闻雷达。生成中英文每日简报。| 用 AI 构建专属新闻雷达
2. [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) [Dart]
   ⭐ 0 | 今日 +2375
   dsh-go — 将 DeepSeek、Claude Code、Codex、Antigravity 等 Agent 装进口袋：手机本机运行，亦可远程控制电脑。
3. [google-gemini/demolab](https://github.com/google-gemini/demolab) [JavaScript]
   ⭐ 0 | 今日 +870
   用于构建和复现 Gemini 模型演示的技能、提示词和脚本。
4. [alibaba/open-code-review](https://github.com/alibaba/open-code-review) [Go]
   ⭐ 0 | 今日 +469
   安全、快速、高效，经阿里巴巴规模验证。混合架构代码审查工具：确定性流水线 + LLM Agent，精确行级注释，内置多语言规则集（NPE、线程安全、XSS、SQL 注入），兼容 OpenAI 与 Anthropic。
5. [mlflow/mlflow](https://github.com/mlflow/mlflow) [Python]
   ⭐ 0 | 今日 +69
   面向 Agent、LLM 和 ML 模型的开源 AI 工程平台。MLflow 让各规模团队在控制成本、管理模型与数据访问的同时，调试、评估、监控并优化生产级 AI 应用。
6. [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) [Python]
   ⭐ 0 | 今日 +1962
   提供跨平台专业 UI/UX 构建设计智能的 AI 技能。
7. [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) [Python]
   ⭐ 0 | 今日 +1504
   将任意网站逆向工程为类型化 API 客户端。支持 Claude Code、Codex、Cursor 和 OpenCode。
8. [Gamer92000/echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) [C]
   ⭐ 0 | 今日 +281
   将 Amazon Echo（Echo Dot 3、Echo Dot 2、Echo 2）转变为本地 Home Assistant 语音卫星。保留 Amazon 麦克风处理和唤醒词引擎，用小型 C 守护进程替换 Alexa，支持 ESPHome 或 Wyoming。通过 Music Assistant 实现多房间音乐，支持蓝牙音箱和代理，无需云端。
9. [ccch1mneyyy/dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) [TypeScript]
   ⭐ 0 | 今日 +83
   DSH 官方首推 TUI 插件：高性能低占用，可爱像素鲸鱼，流畅鼠标交互，npm 一键安装。
10. [pydantic/monty](https://github.com/pydantic/monty) [Rust]
   ⭐ 0 | 今日 +294
   用 Rust 编写的安全 Python 沙箱，用于运行 AI 生成的代码。
