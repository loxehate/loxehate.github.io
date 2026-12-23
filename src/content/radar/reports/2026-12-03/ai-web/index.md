---
title: "AI 官方内容追踪报告"
published: 2026-12-03
report: "ai-web"
tags:
  - radar
---
# AI 官方内容追踪报告 2026-12-03

> 今日更新 | 新增内容: 414 篇 | 生成时间: 2026-12-03 00:00 UTC

数据来源:
- Anthropic: [anthropic.com](https://www.anthropic.com) — 新增 25 篇（sitemap 共 507 条）
- OpenAI: [openai.com](https://openai.com) — 新增 389 篇（sitemap 共 1156 条）

---

# AI 官方内容追踪报告（2026-12-03）

**数据来源**：Anthropic（claude.com / anthropic.com）与 OpenAI（openai.com）官网增量抓取  
**抓取日期**：2026-12-03  
**内容时效**：聚焦标记为 2026-12-02 的增量更新；OpenAI 绝大多数条目因抓取限制仅保留标题与链接，无法提取正文，报告中已标注。

---

## 1. 今日速览

- **Anthropic 今日发布 25 篇增量内容**，集中在模型迭代（Fable 5、Opus 5、Sonnet 5、Haiku 4.5 等）、垂直行业落地（生命科学、金融服务、医疗、中小企业、非营利机构）、安全治理（企业级前沿防护 EFS、网络安全使命 Cyber Mission、越狱严重度框架）以及社会影响研究（Claude 用户幸福感研究、Claude Corps 公益奖学金）。  
- **OpenAI 今日抓取到 389 篇条目**，但 99% 以上正文无法提取，仅从标题可见其发布节奏极为密集，涵盖 GPT-5/6 系列、O3/O4 Mini、Codex 升级、Sora 2、ChatGPT 广告体系、数据本地化（欧洲/亚洲）、Workspace Agents、Rosalind 生物防御等多个方向。  
- **核心对比**：Anthropic 呈现“少而精”的深度披露模式，伴随详细技术附录与系统卡；OpenAI 呈现“广而多”的铺量模式，标题密集但正文缺失，难以判断真实增量与重复抓取的比例。  
- **战略信号**：两家公司均在加速向“Agentic AI + 垂直行业”转型，Anthropic 更强调模型可解释性、安全分层与公益使命；OpenAI 则在广告变现、企业工作空间、数据主权合规上动作频频。

---

## 2. Anthropic / Claude 内容精选

以下按内容分类整理，日期标注为页面标记的增量更新日期（2026-12-02），括号内为文章原始发布日期（部分为历史内容重新抓取或页面更新）。

### News（产品与模型发布）

| 标题 | 原始发布日期 | 链接 | 核心提炼 |
|------|-------------|------|----------|
| Redeploying Claude Fable 5 | Jun 30, 2026 | [anthropic.com/news/redeploying-fable-5](https://www.anthropic.com/news/redeploying-fable-5) | 美国出口管制于 6 月 12 日暂时限制 Fable 5 与 Mythos 5 访问，6 月 30 日管制解除后全面恢复。Fable 5 于 7 月 1 日起面向全球用户开放，Pro/Max/Team/企业计划用户在 7 月 7 日前可享最高 50% 周额度；Mythos 5 经政府批准面向部分美国机构开放。体现 Anthropic 在前沿模型发布中将合规与地缘政治限制作为首要考量。 |
| Fable 5’s cyber safeguards and our jailbreak framework | Jul 2, 2026 | [anthropic.com/news/fable-safeguards-jailbreak-framework](https://www.anthropic.com/news/fable-safeguards-jailbreak-framework) | 披露 Fable 5 的网络安全分类器（safety classifiers）拦截危险网络用途的具体范围，并联合 Glasswing 伙伴发布 AI 越狱严重度框架早期草案。这是 Anthropic 首次系统性公开“模型级网络防御”机制，试图在行业内建立越狱危害分级标准。 |
| Introducing Claude Opus 5 | Jul 24, 2026 | [anthropic.com/news/claude-opus-5](https://www.anthropic.com/news/claude-opus-5) | Opus 5 定位为“接近 Fable 5 前沿智能但价格减半”的日常模型，成为 Claude Max 默认模型和 Pro 最强模型。在 Frontier-Bench 和 GDPval-AA 上达到新 SOTA，但网络安全任务仍落后于 Mythos 5。引入“努力设置”（effort setting）让客户在智能与 token 成本间权衡。 |
| Introducing Claude Sonnet 5 | Jun 30, 2026 | [anthropic.com/news/claude-sonnet-5](https://www.anthropic.com/news/claude-sonnet-5) | 定位为“最具代理能力的 Sonnet 模型”，可自主规划、使用浏览器与终端，性能接近 Opus 4.8 但价格更低。安全评估显示不良行为率低于 Sonnet 4.6。标志着 Anthropic 将代理能力下放至中端模型，降低开发者构建自主 Agent 的门槛。 |
| Introducing Claude Opus 4.6 | Feb 5, 2026 | [anthropic.com/news/claude-opus-4-6](https://www.anthropic.com/news/claude-opus-4-6) | Opus 4.6 改进编码规划、长代理任务持久性、大型代码库可靠性及自我调试能力。首次为 Opus 系列引入 1M Token 上下文窗口（Beta）。在 Terminal-Bench 2.0 和 Humanity’s Last Exam 上表现领先。 |
| Introducing Claude Opus 4.5 | Nov 24, 2025 | [anthropic.com/news/claude-opus-4-5](https://www.anthropic.com/news/claude-opus-4-5) | 自称“编码、Agent 和计算机使用领域世界最佳模型”，定价 $5/$25 百万 Token。随同发布 Claude 开发者平台更新、Claude Code 新功能及 Excel/Chrome/桌面集成。 |
| Introducing Claude Sonnet 4.5 | Sep 29, 2025 | [anthropic.com/news/claude-sonnet-4-5](https://www.anthropic.com/news/claude-sonnet-4-5) | 发布 Claude Agent SDK、Claude Code 检查点（checkpoints）、原生 VS Code 扩展、API 上下文编辑与记忆工具。将代码执行与文件生成（电子表格、幻灯片、文档）直接带入对话。 |
| Introducing Sonnet 4.6 | Feb 17, 2026 | [anthropic.com/news/claude-sonnet-4-6](https://www.anthropic.com/news/claude-sonnet-4-6) | 全面升级编码、计算机使用、长上下文推理、Agent 规划能力，1M Token 上下文窗口进入 Beta。成为 Free/Pro 计划在 claude.ai 和 Claude Cowork 的默认模型，定价保持 $3/$15 不变。 |
| Introducing Claude Opus 4.8 | May 28, 2026 | [anthropic.com/news/claude-opus-4-8](https://www.anthropic.com/news/claude-opus-4-8) | 在 Opus 4.7 基础上提升基准表现，同价发布。新增任务“努力”控制、Claude Code“动态工作流”及 2.5× 速度 Fast Mode（成本降至之前的 1/3）。 |
| Introducing Claude Opus 4.7 | Apr 16, 2026 | [anthropic.com/news/claude-opus-4-7](https://www.anthropic.com/news/claude-opus-4-7) | 在高级软件工程和最困难编码任务上显著提升，视觉分辨率提高，可自行验证输出。明确区分于 Mythos Preview（更强但发布受限）。 |
| Introducing Claude Haiku 4.5 | Oct 15, 2025 | [anthropic.com/news/claude-haiku-4-5](https://www.anthropic.com/news/claude-haiku-4-5) | 小型模型以 1/3 成本、2 倍速度达到 Sonnet 4 级别编码性能，部分任务（如计算机使用）甚至超越 Sonnet 4。面向实时低延迟场景（客服、配对编程）。 |
| Introducing Claude Design by Anthropic Labs | Apr 17, 2026 | [anthropic.com/news/claude-design-anthropic-labs](https://www.anthropic.com/news/claude-design-anthropic-labs) | Anthropic Labs 首个面向设计与视觉内容的产品，由 Claude Opus 4.7 视觉模型驱动，支持原型、幻灯片、一页文档生成，并可自动应用团队设计系统。Pro/Max/Team/Enterprise 研究预览开放。 |
| Claude Fable 5 and Claude Mythos 5 | Jun 9, 2026 | [anthropic.com/news/claude-fable-5-mythos-5](https://www.anthropic.com/news/claude-fable-5-mythos-5) | Fable 5 为 Mythos 级模型，经安全加固后面向一般用户开放；Mythos 5 通过“可信访问计划”有限发布。Fable 5 在软件工程、知识工作、视觉、科学研究等领域创下 Anthropic 自有模型新高。 |

### Research（研究与社会影响）

| 标题 | 原始发布日期 | 链接 | 核心提炼 |
|------|-------------|------|----------|
| Wellbeing and AI use: a study of 2,000 Claude users | Dec 2, 2026 | [anthropic.com/research/wellbeing-ai-use](https://www.anthropic.com/research/wellbeing-ai-use) | 对 2,000 名 Claude 用户的幸福感研究发现：AI 使用的“意图性”（刻意 vs 强迫）比使用时长更与幸福感相关；使用方式（而非使用量）更能预测幸福感。这是 Anthropic 社会影响团队（Societal Impacts）在 AI 对人类福祉影响上的早期实证工作。 |
| Finding logic bugs without general-purpose bug oracles | Dec 2, 2026 | [anthropic.com/research/finding-logic-bugs](https://www.anthropic.com/research/finding-logic-bugs) | Frontier Red Team 发布 21 个历史逻辑漏洞基准，评估 LLM 在无通用漏洞预言机（bug oracle）情况下发现逻辑漏洞的能力。结果显示，基于 LLM 的代理式代码审查等简单技术效果最好，暗示近期模型已能在无人工指导下识别逻辑漏洞。 |
| How scientists use Claude to accelerate research | Jan 15, 2026 | [anthropic.com/research/accelerating-scientific-research](https://www.anthropic.com/research/accelerating-scientific-research) | 展示 Biomni（生物医学通用 Agent）、Cheeseman Lab（基因敲除实验解释自动化）、Lundberg Lab（AI 导向假设生成）三个案例。Claude for Life Sciences 连接数百种工具与数据库，推动 Claude 从文献综述等单点任务向全流程科学协作演进。 |

### 行业与公益产品

| 标题 | 原始发布日期 | 链接 | 核心提炼 |
|------|-------------|------|----------|
| Claude for Life Sciences | Oct 20, 2025 | [anthropic.com/news/claude-for-life-sciences](https://www.anthropic.com/news/claude-for-life-sciences) | 通过连接器（connectors）和技能（skills）将 Claude 接入科学工具链，覆盖从早期发现到转化商业化的全流程。配合 AI for Science 计划向全球研究者提供免费 API 额度。 |
| Advancing Claude in healthcare and the life sciences | Jan 11, 2026 | [anthropic.com/news/healthcare-life-sciences](https://www.anthropic.com/news/healthcare-life-sciences) | 推出 Claude for Healthcare（HIPAA 就绪，面向提供方、付款方及健康科技公司），并扩展生命科学能力（临床试验管理、监管运营）。强调个人健康数据导航工具。 |
| Agents for financial services | May 5, 2026 | [anthropic.com/news/finance-agents](https://www.anthropic.com/news/finance-agents) | 发布 10 个金融服务 Agent 模板（Pitchbook 构建、KYC 筛选、月末结账），以 Claude Cowork/Claude Code 插件和 Managed Agents Cookbook 形式交付。新增 Excel/PowerPoint/Word/Outlook 加-in，上下文跨应用自动传递。 |
| Advancing Claude for Financial Services | Oct 27, 2025 | [anthropic.com/news/advancing-claude-for-financial-services](https://www.anthropic.com/news/advancing-claude-for-financial-services) | 推出 Claude for Excel Beta（侧边栏直接操作工作簿，具备变更透明度），连接实时市场数据与投资组合分析，新增 DCF 模型构建等 Agent 技能。在 Vals AI Finance Agent 基准上达 55.3% 准确率。 |
| Introducing Claude Corps | Jun 11, 2026 | [anthropic.com/news/claude-corps](https://www.anthropic.com/news/claude-corps) | 面向早期职业人士的全国奖学金计划，承诺 1.5 亿美元，培训 1,000 名 Fellow 全职入驻美国非营利机构一年，推动 AI 公益普惠。与 AI 对劳动力市场影响的政策框架同步发布。 |
| Introducing Claude for Nonprofits | Dec 2, 2025 | [anthropic.com/news/claude-for-nonprofits](https://www.anthropic.com/news/claude-for-nonprofits) | 联合 GivingTuesday 推出非营利机构折扣计划（Team/Enterprise 计划），提供 AI 素养培训。案例包括癫痫基金会（服务 340 万美国人）、国际救援委员会等。 |
| Introducing Claude for Small Business | May 13, 2026 | [anthropic.com/news/claude-for-small-business](https://www.anthropic.com/news/claude-for-small-business) | 面向小企业的一键安装包，集成 QuickBooks、PayPal、HubSpot、Canva、DocuSign、Google Workspace、Microsoft 365，支持工资计划、月末结账、销售活动等工作流。 |

### 安全与基础设施

| 标题 | 原始发布日期 | 链接 | 核心提炼 |
|------|-------------|------|----------|
| Introducing the Anthropic Cyber Mission | Oct 8, 2026 | [anthropic.com/news/anthropic-cyber-mission](https://www.anthropic.com/news/anthropic-cyber-mission) | 长期安全承诺，启动关键基础设施防御计划（CIDP）和开源扫描器 OSS Scanner（免费为开源项目提供前沿模型安全扫描）。面向电网、水务、交通运营技术及政府系统提供前沿模型、现场工程师与威胁研究。 |
| Developing Enterprise Frontier Safeguards with our customers | Sep 1, 2026 | [anthropic.com/news/enterprise-frontier-safeguards](https://www.anthropic.com/news/enterprise-frontier-safeguards) | 推出企业级前沿防护（EFS），结合零数据保留（ZDR）与前沿模型滥用检测。数据存储在客户控制的云基础设施中，而非 Anthropic。与 100 多家客户及 AWS/GCP/Azure 合作，支持 Claude Code、Claude Enterprise、Bedrock 等平台。 |

---

## 3. OpenAI 内容精选

**重要说明**：OpenAI 今日抓取的 389 篇条目中，绝大多数正文显示“（无法提取文本内容）”，仅保留标题与链接。以下按标题语义进行分类整理，未标注日期的均为 2026-12-02 抓取标记。

### Release / Product（产品发布）

| 标题 | 链接 | 备注 |
|------|------|------|
| Introducing O3 And O4 Mini | [openai.com/index/introducing-o3-and-o4-mini/](https://openai.com/index/introducing-o3-and-o4-mini/) | 推理模型新成员，正文缺失 |
| Introducing Gpt 5 For Developers | [openai.com/index/introducing-gpt-5-for-developers/](https://openai.com/index/introducing-gpt-5-for-developers/) | 面向开发者的 GPT-5，正文缺失 |
| Introducing Upgrades To Codex | [openai.com/index/introducing-upgrades-to-codex/](https://openai.com/index/introducing-upgrades-to-codex/) | Codex 升级，正文缺失 |
| Introducing Chatgpt Search | [openai.com/index/introducing-chatgpt-search/](https://openai.com/index/introducing-chatgpt-search/) | ChatGPT 搜索功能，正文缺失 |
| Introducing Gpt 6 Cyber | [openai.com/index/introducing-gpt-6-cyber/](https://openai.com/index/introducing-gpt-6-cyber/) | 网络安全专项模型，正文缺失 |
| Gpt 6 Astra | [openai.com/index/gpt-6-astra/](https://openai.com/index/gpt-6-astra/) | Astra 系列模型，正文缺失 |
| Introducing Chatgpt Financial Services | [openai.com/index/introducing-chatgpt-financial-services/](https://openai.com/index/introducing-chatgpt-financial-services/) | 金融服务垂直产品，正文缺失 |
| Introducing Gpt Live | [openai.com/index/introducing-gpt-live/](https://openai.com/index/introducing-gpt-live/) | 实时交互模型，正文缺失 |
| Gpt 6 For Everyone | [openai.com/index/gpt-6-for-everyone/](https://openai.com/index/gpt-6-for-everyone/) | 大众化普惠计划，正文缺失 |
| Introducing New Capabilities To Gpt Rosalind | [openai.com/index/introducing-new-capabilities-to-gpt-rosalind/](https://openai.com/index/introducing-new-capabilities-to-gpt-rosalind/) | Rosalind（生物防御/科学）新能力，正文缺失 |
| Introducing Chatgpt Pulse | [openai.com/index/introducing-chatgpt-pulse/](https://openai.com/index/introducing-chatgpt-pulse/) | 新产品/功能，正文缺失 |
| Introducing Openai Frontier | [openai.com/index/introducing-openai-frontier/](https://openai.com/index/introducing-openai-frontier/) | 前沿模型品牌/计划，正文缺失 |
| Introducing Gpt Oss | [openai.com/index/introducing-gpt-oss/](https://openai.com/index/introducing-gpt-oss/) | 开源模型计划，正文缺失 |
| Introducing Gpt 4 5 | [openai.com/index/introducing-gpt-4-5/](https://openai.com/index/introducing-gpt-4-5/) | GPT-4.5，正文缺失 |
| Introducing Gpt Realtime | [openai.com/index/introducing-gpt-realtime/](https://openai.com/index/introducing-gpt-realtime/) | 实时模型，正文缺失 |
| Introducing Prism | [openai.com/index/introducing-prism/](https://openai.com/index/introducing-prism/) | 新产品/品牌，正文缺失 |
| Introducing Openai Presence | [openai.com/index/introducing-openai-presence/](https://openai.com/index/introducing-openai-presence/) | 状态/在线功能，正文缺失 |
| Introducing Our Next Generation Audio Models | [openai.com/index/introducing-our-next-generation-audio-models/](https://openai.com/index/introducing-our-next-generation-audio-models/) | 新一代音频模型，正文缺失 |
| Introducing Workspace Agents In Chatgpt | [openai.com/index/introducing-workspace-agents-in-chatgpt/](https://openai.com/index/introducing-workspace-agents-in-chatgpt/) | 工作空间 Agent，正文缺失 |
| Introducing Gpt 6 Sol And Luna | [openai.com/index/introducing-gpt-6-sol-and-luna/](https://openai.com/index/introducing-gpt-6-sol-and-luna/) | Sol/Luna 双模型，正文缺失 |
| New Chatgpt Images Is Here | [openai.com/index/new-chatgpt-images-is-here/](https://openai.com/index/new-chatgpt-images-is-here/) | 图像生成更新，正文缺失 |
| Introducing Businesses Chatgpt | [openai.com/index/introducing-businesses-chatgpt/](https://openai.com/index/introducing-businesses-chatgpt/) | 企业版 ChatGPT，正文缺失 |
| Openai For Healthcare | [openai.com/index/openai-for-healthcare/](https://openai.com/index/openai-for-healthcare/) | 医疗垂直产品，正文缺失 |
| Openai On Aws | [openai.com/index/openai-on-aws/](https://openai.com/index/openai-on-aws/) | AWS 合作，正文缺失 |
| Openai Frontier Models And Codex Are Now Available On Aws | [openai.com/index/openai-frontier-models-and-codex-are-now-available-on-aws/](https://openai.com/index/openai-frontier-models-and-codex-are-now-available-on-aws/) | 前沿模型与 Codex 上架 AWS，正文缺失 |
| Introducing The Agents Api | [openai.com/index/introducing-the-agents-api/](https://openai.com/index/introducing-the-agents-api/) | Agent API，正文缺失 |
| Openai Api | [openai.com/index/openai-api/](https://openai.com/index/openai-api/) | API 更新，正文缺失 |
| Personal Finance Chatgpt | [openai.com/index/personal-finance-chatgpt/](https://openai.com/index/personal-finance-chatgpt/) | 个人理财，正文缺失 |
| Premium Seats Chatgpt Business | [openai.com/index/premium-seats-chatgpt-business/](https://openai.com/index/premium-seats-chatgpt-business/) | 企业高级座位，正文缺失 |
| Previewing Gpt 5 6 Sol | [openai.com/index/previewing-gpt-5-6-sol/](https://openai.com/index/previewing-gpt-5-6-sol/) | 预览版，正文缺失 |
| Powering Product Discovery In Chatgpt | [openai.com/index/powering-product-discovery-in-chatgpt/](https://openai.com/index/powering-product-discovery-in-chatgpt/) | 产品发现，正文缺失 |
| Sora 2 | [openai.com/index/sora-2/](https://openai.com/index/sora-2/) | 视频生成模型第二代，正文缺失 |
| Start Using Chatgpt Instantly | [openai
