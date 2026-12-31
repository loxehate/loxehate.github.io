/**
 * Big Model Radar: daily digest for AI CLI tools and OpenClaw.
 *
 * Env vars:
 *   OPENAI_API_KEY      - API key for an OpenAI-compatible endpoint
 *   OPENAI_BASE_URL     - Endpoint override (default: https://api.openai.com/v1)
 *   OPENAI_MODEL        - Model name (default: gpt-4.1-mini)
 *   ANTHROPIC_API_KEY   - Backward-compatible alias for OPENAI_API_KEY
 *   ANTHROPIC_BASE_URL  - Backward-compatible alias for OPENAI_BASE_URL
 *   ANTHROPIC_MODEL     - Backward-compatible alias for OPENAI_MODEL
 *   GITHUB_TOKEN        - GitHub token for API reads
 *   DIGEST_REPO         - deprecated; issue publishing is disabled
 */

import {
  type RepoConfig,
  type GitHubItem,
  type GitHubRelease,
  fetchRecentItems,
  fetchRecentReleases,
  fetchSkillsData,
  createGitHubIssue,
} from "./github.ts";
import {
  type RepoDigest,
  buildCliPrompt,
  buildPeerPrompt,
  buildComparisonPrompt,
  buildPeersComparisonPrompt,
  buildSkillsPrompt,
  buildWebReportPrompt,
  buildTrendingPrompt,
  buildHnPrompt,
} from "./prompts.ts";
import {
  callLlm,
  saveFile,
  autoGenFooter,
  getLlmBaseUrl,
  hasLlmCredentials,
  printLlmUsageSummary,
} from "./report.ts";
import { loadWebState, saveWebState, fetchSiteContent, type WebFetchResult, type WebState } from "./web.ts";
import { fetchTrendingData, type TrendingData, type TrendingRepo } from "./trending.ts";
import { fetchHnData, type HnData } from "./hn.ts";
import { loadConfig } from "./config.ts";

// ---------------------------------------------------------------------------
// Repo config — loaded from config.yml, falls back to built-in defaults
// ---------------------------------------------------------------------------

const {
  cliRepos: CLI_REPOS,
  skillsRepo: CLAUDE_SKILLS_REPO,
  openclawReportEnabled: OPENCLAW_REPORT_ENABLED,
  openclaw: OPENCLAW,
  openclawPeers: OPENCLAW_PEERS,
} = loadConfig();

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface RepoFetch {
  cfg: RepoConfig;
  issues: GitHubItem[];
  prs: GitHubItem[];
  releases: GitHubRelease[];
}

// ---------------------------------------------------------------------------
// Phase 1: Fetch
// ---------------------------------------------------------------------------

async function fetchAllData(
  since: Date,
  webState: WebState,
): Promise<{
  fetched: RepoFetch[];
  skillsData: { prs: GitHubItem[]; issues: GitHubItem[] };
  webResults: WebFetchResult[];
  trendingData: TrendingData;
  hnData: HnData;
}> {
  const configuredRepos = OPENCLAW_REPORT_ENABLED ? [OPENCLAW, ...CLI_REPOS, ...OPENCLAW_PEERS] : CLI_REPOS;
  const seenRepos = new Set<string>();
  const allConfigs = configuredRepos.filter((config) => {
    const repo = config.repo.toLowerCase();
    if (seenRepos.has(repo)) return false;
    seenRepos.add(repo);
    return true;
  });
  console.log(`  Tracking: ${allConfigs.map((r) => r.id).join(", ")}, claude-code-skills, web, hn`);

  const [fetched, skillsData, webResults, trendingData, hnData] = await Promise.all([
    Promise.all(
      allConfigs.map(async (cfg) => {
        const [issuesRaw, prs, releases] = await Promise.all([
          fetchRecentItems(cfg, "issues", since),
          fetchRecentItems(cfg, "pulls", since),
          fetchRecentReleases(cfg.repo, since),
        ]);
        const issues = issuesRaw.filter((i) => !i.pull_request);
        console.log(
          `  [${cfg.id}] issues: ${issues.length}, prs: ${prs.length}, releases: ${releases.length}`,
        );
        return { cfg, issues, prs, releases };
      }),
    ),
    fetchSkillsData(CLAUDE_SKILLS_REPO).then((d) => {
      console.log(`  [claude-code-skills] prs: ${d.prs.length}, issues: ${d.issues.length}`);
      return d;
    }),
    Promise.all([
      fetchSiteContent("anthropic", webState).catch((err): WebFetchResult => {
        console.error(`  [web/anthropic] fetch failed: ${err}`);
        return {
          site: "anthropic",
          siteName: "Anthropic (Claude)",
          isFirstRun: false,
          newItems: [],
          totalDiscovered: 0,
        };
      }),
      fetchSiteContent("openai", webState).catch((err): WebFetchResult => {
        console.error(`  [web/openai] fetch failed: ${err}`);
        return { site: "openai", siteName: "OpenAI", isFirstRun: false, newItems: [], totalDiscovered: 0 };
      }),
    ]),
    fetchTrendingData().catch(
      (): TrendingData => ({
        trendingRepos: [],
        searchRepos: [],
        trendingFetchSuccess: false,
      }),
    ),
    fetchHnData().catch((): HnData => ({ stories: [], fetchSuccess: false })),
  ]);

  return { fetched, skillsData, webResults, trendingData, hnData };
}

// ---------------------------------------------------------------------------
// Phase 2: LLM summaries
// ---------------------------------------------------------------------------

async function generateSummaries(
  fetchedCli: RepoFetch[],
  fetchedOpenclaw: RepoFetch | undefined,
  skillsData: { prs: GitHubItem[]; issues: GitHubItem[] },
  fetchedPeers: RepoFetch[],
  trendingData: TrendingData,
  dateStr: string,
  lang: "zh" | "en" = "zh",
): Promise<{
  cliDigests: RepoDigest[];
  openclawSummary: string;
  skillsSummary: string;
  peerDigests: RepoDigest[];
  trendingSummary: string;
}> {
  const noActivity = lang === "en" ? "No activity in the last 24 hours." : "过去24小时无活动。";
  const summaryFailed = lang === "en" ? "⚠️ Summary generation failed." : "⚠️ 摘要生成失败。";
  const skillsFailed = lang === "en" ? "⚠️ Skills summary generation failed." : "⚠️ Skills 摘要生成失败。";
  const trendingNoData =
    lang === "en"
      ? "⚠️ Trending data unavailable, unable to generate report."
      : "⚠️ 今日趋势数据获取失败，无法生成报告。";
  const trendingFailed = lang === "en" ? "⚠️ Trending report generation failed." : "⚠️ 趋势报告生成失败。";

  const [cliDigests, openclawSummary, skillsSummary, peerDigests, trendingSummary] = await Promise.all([
    Promise.all(
      fetchedCli.map(async ({ cfg, issues, prs, releases }): Promise<RepoDigest> => {
        const hasData = issues.length || prs.length || releases.length;
        if (!hasData) {
          console.log(`  [${cfg.id}] No activity, skipping LLM call`);
          return { config: cfg, issues, prs, releases, summary: noActivity };
        }
        console.log(`  [${cfg.id}] Calling LLM for summary...`);
        try {
          const summary = await callLlm(
            buildCliPrompt(cfg, issues, prs, releases, dateStr, lang),
            4096,
            `ai-cli${lang === "en" ? "-en" : ""}.md/${cfg.id}`,
          );
          return { config: cfg, issues, prs, releases, summary };
        } catch (err) {
          console.error(`  [${cfg.id}] LLM call failed: ${err}`);
          return { config: cfg, issues, prs, releases, summary: summaryFailed };
        }
      }),
    ),
    (async () => {
      if (!fetchedOpenclaw) return "";
      const { cfg, issues, prs, releases } = fetchedOpenclaw;
      const hasData = issues.length || prs.length || releases.length;
      if (!hasData) {
        console.log(`  [openclaw] No activity, skipping LLM call`);
        return noActivity;
      }
      console.log(`  [openclaw] Calling LLM for OpenClaw report...`);
      try {
        return await callLlm(
          buildPeerPrompt(cfg, issues, prs, releases, dateStr, 50, 30, lang),
          4096,
          `ai-agents${lang === "en" ? "-en" : ""}.md/openclaw`,
        );
      } catch (err) {
        console.error(`  [openclaw] LLM call failed: ${err}`);
        return summaryFailed;
      }
    })(),
    (async () => {
      console.log("  [claude-code-skills] Calling LLM for skills report...");
      try {
        return await callLlm(
          buildSkillsPrompt(skillsData.prs, skillsData.issues, dateStr, lang),
          4096,
          `ai-cli${lang === "en" ? "-en" : ""}.md/claude-code-skills`,
        );
      } catch (err) {
        console.error(`  [claude-code-skills] LLM call failed: ${err}`);
        return skillsFailed;
      }
    })(),
    Promise.all(
      fetchedPeers.map(async ({ cfg, issues, prs, releases }): Promise<RepoDigest> => {
        const hasData = issues.length || prs.length || releases.length;
        if (!hasData) {
          console.log(`  [${cfg.id}] No activity, skipping LLM call`);
          return { config: cfg, issues, prs, releases, summary: noActivity };
        }
        console.log(`  [${cfg.id}] Calling LLM for peer summary...`);
        try {
          return {
            config: cfg,
            issues,
            prs,
            releases,
            summary: await callLlm(
              buildPeerPrompt(cfg, issues, prs, releases, dateStr, undefined, undefined, lang),
              4096,
              `ai-agents${lang === "en" ? "-en" : ""}.md/${cfg.id}`,
            ),
          };
        } catch (err) {
          console.error(`  [${cfg.id}] LLM call failed: ${err}`);
          return { config: cfg, issues, prs, releases, summary: summaryFailed };
        }
      }),
    ),
    (async () => {
      const hasData = trendingData.trendingRepos.length > 0 || trendingData.searchRepos.length > 0;
      if (!hasData) return trendingNoData;
      console.log("  [trending] Calling LLM for trending report...");
      try {
        return await callLlm(
          buildTrendingPrompt(trendingData, dateStr, lang),
          8192,
          `ai-trending${lang === "en" ? "-en" : ""}.md`,
        );
      } catch (err) {
        console.error(`  [trending] LLM call failed: ${err}`);
        return buildTrendingFallbackReport(trendingData, lang) || trendingFailed;
      }
    })(),
  ]);

  return { cliDigests, openclawSummary, skillsSummary, peerDigests, trendingSummary };
}

// ---------------------------------------------------------------------------
// Report content builders
// ---------------------------------------------------------------------------

function buildCliReportContent(
  cliDigests: RepoDigest[],
  skillsSummary: string,
  comparison: string,
  utcStr: string,
  dateStr: string,
  footer: string,
  lang: "zh" | "en" = "zh",
): string {
  const repoLinks =
    cliDigests.map((d) => `- [${d.config.name}](https://github.com/${d.config.repo})`).join("\n") +
    `\n- [Claude Code Skills](https://github.com/${CLAUDE_SKILLS_REPO})`;

  const t =
    lang === "en"
      ? {
          title: `# AI CLI Tools Community Digest ${dateStr}\n\n`,
          meta: `> Generated: ${utcStr} UTC | Tools covered: ${cliDigests.length}\n\n`,
          skillsHeading: `## Claude Code Skills Highlights`,
          skillsSource: `Source`,
          comparison: `## Cross-Tool Comparison\n\n`,
          detail: `## Per-Tool Reports\n\n`,
        }
      : {
          title: `# AI CLI 工具社区动态日报 ${dateStr}\n\n`,
          meta: `> 生成时间: ${utcStr} UTC | 覆盖工具: ${cliDigests.length} 个\n\n`,
          skillsHeading: `## Claude Code Skills 社区热点`,
          skillsSource: `数据来源`,
          comparison: `## 横向对比\n\n`,
          detail: `## 各工具详细报告\n\n`,
        };

  const skillsSection =
    `${t.skillsHeading}\n\n` +
    `> ${t.skillsSource}: [anthropics/skills](https://github.com/${CLAUDE_SKILLS_REPO})\n\n` +
    `${skillsSummary}\n\n---\n\n`;

  const toolSections = cliDigests
    .map((d) => {
      const skills = d.config.id === "claude-code" ? skillsSection : "";
      return [
        `:::details{title="${d.config.name}" repo="${d.config.repo}"}`,
        ``,
        skills + d.summary,
        ``,
        `:::`,
      ].join("\n");
    })
    .join("\n\n");

  return (
    t.title +
    t.meta +
    `${repoLinks}\n\n` +
    `---\n\n` +
    t.comparison +
    comparison +
    `\n\n---\n\n` +
    t.detail +
    toolSections +
    footer
  );
}

function buildOpenclawReportContent(
  fetchedOpenclaw: RepoFetch,
  peerDigests: RepoDigest[],
  openclawSummary: string,
  peersComparison: string,
  utcStr: string,
  dateStr: string,
  footer: string,
  lang: "zh" | "en" = "zh",
): string {
  const { issues, prs } = fetchedOpenclaw;

  const peersRepoLinks =
    `- [OpenClaw](https://github.com/${OPENCLAW.repo})\n` +
    OPENCLAW_PEERS.map((p) => `- [${p.name}](https://github.com/${p.repo})`).join("\n");

  const peerDetailSections = peerDigests
    .map((d) =>
      [`:::details{title="${d.config.name}" repo="${d.config.repo}"}`, ``, d.summary, ``, `:::`].join("\n"),
    )
    .join("\n\n");

  const t =
    lang === "en"
      ? {
          title: `# OpenClaw Ecosystem Digest ${dateStr}\n\n`,
          meta: `> Issues: ${issues.length} | PRs: ${prs.length} | Projects covered: ${1 + OPENCLAW_PEERS.length} | Generated: ${utcStr} UTC\n\n`,
          deepDive: `## OpenClaw Deep Dive\n\n`,
          comparison: `## Cross-Ecosystem Comparison\n\n`,
          peers: `## Peer Project Reports\n\n`,
        }
      : {
          title: `# OpenClaw 生态日报 ${dateStr}\n\n`,
          meta: `> Issues: ${issues.length} | PRs: ${prs.length} | 覆盖项目: ${1 + OPENCLAW_PEERS.length} 个 | 生成时间: ${utcStr} UTC\n\n`,
          deepDive: `## OpenClaw 项目深度报告\n\n`,
          comparison: `## 横向生态对比\n\n`,
          peers: `## 同赛道项目详细报告\n\n`,
        };

  return (
    t.title +
    t.meta +
    `${peersRepoLinks}\n\n` +
    `---\n\n` +
    t.deepDive +
    openclawSummary +
    `\n\n---\n\n` +
    t.comparison +
    peersComparison +
    `\n\n---\n\n` +
    t.peers +
    peerDetailSections +
    footer
  );
}

// ---------------------------------------------------------------------------
// Report savers (LLM call + file save + optional GitHub issue)
// ---------------------------------------------------------------------------

async function saveWebReport(
  webResults: WebFetchResult[],
  webState: WebState,
  utcStr: string,
  dateStr: string,
  digestRepo: string,
  footer: string,
  lang: "zh" | "en" = "zh",
): Promise<void> {
  const hasNewContent = webResults.some((r) => r.newItems.length > 0);

  if (hasNewContent) {
    console.log(`  [web/${lang}] Calling LLM for web content report...`);
    try {
      const webSummary = await callLlm(
        buildWebReportPrompt(webResults, dateStr, lang),
        8192,
        `ai-web${lang === "en" ? "-en" : ""}.md`,
      );
      const isFirstRun = webResults.some((r) => r.isFirstRun);
      const totalNew = webResults.reduce((sum, r) => sum + r.newItems.length, 0);

      const anthropicNew = webResults.find((r) => r.site === "anthropic")?.newItems.length ?? 0;
      const anthropicTotal = webResults.find((r) => r.site === "anthropic")?.totalDiscovered ?? 0;
      const openaiNew = webResults.find((r) => r.site === "openai")?.newItems.length ?? 0;
      const openaiTotal = webResults.find((r) => r.site === "openai")?.totalDiscovered ?? 0;

      const fileName = lang === "en" ? "ai-web-en.md" : "ai-web.md";

      const t =
        lang === "en"
          ? {
              mode: isFirstRun ? "First full crawl" : "Today's update",
              title: `# Official AI Content Report ${dateStr}\n\n`,
              meta: `> ${isFirstRun ? "First full crawl" : "Today's update"} | New content: ${totalNew} articles | Generated: ${utcStr} UTC\n\n`,
              sources:
                `Sources:\n` +
                `- Anthropic: [anthropic.com](https://www.anthropic.com) — ${anthropicNew} new articles (sitemap total: ${anthropicTotal})\n` +
                `- OpenAI: [openai.com](https://openai.com) — ${openaiNew} new articles (sitemap total: ${openaiTotal})\n\n`,
            }
          : {
              mode: isFirstRun ? "首次全量" : "今日更新",
              title: `# AI 官方内容追踪报告 ${dateStr}\n\n`,
              meta: `> ${isFirstRun ? "首次全量" : "今日更新"} | 新增内容: ${totalNew} 篇 | 生成时间: ${utcStr} UTC\n\n`,
              sources:
                `数据来源:\n` +
                `- Anthropic: [anthropic.com](https://www.anthropic.com) — 新增 ${anthropicNew} 篇（sitemap 共 ${anthropicTotal} 条）\n` +
                `- OpenAI: [openai.com](https://openai.com) — 新增 ${openaiNew} 篇（sitemap 共 ${openaiTotal} 条）\n\n`,
            };

      const webContent = t.title + t.meta + t.sources + `---\n\n` + webSummary + footer;

      console.log(`  Saved ${saveFile(webContent, dateStr, fileName)}`);

      if (digestRepo) {
        const webTitle =
          lang === "en"
            ? `🌐 Official AI Content Report ${dateStr}${isFirstRun ? " (First Crawl)" : ""}`
            : `🌐 AI 官方内容追踪报告 ${dateStr}${isFirstRun ? "（首次全量）" : ""}`;
        const webLabel = lang === "en" ? "web-en" : "web";
        const webUrl = await createGitHubIssue(webTitle, webContent, webLabel);
        console.log(`  Created web issue (${lang}): ${webUrl}`);
      }
    } catch (err) {
      console.error(`  [web/${lang}] Report generation failed: ${err}`);
    }
  } else {
    console.log(`  [web/${lang}] No new content detected, skipping report.`);
  }

  if (lang === "zh") {
    saveWebState(webState);
    console.log("  [web] State saved.");
  }
}

function buildTrendingFallbackReport(data: TrendingData, lang: "zh" | "en" = "zh"): string {
  const trending = data.trendingRepos.slice(0, 10);
  const searched = data.searchRepos.slice(0, 15);

  if (trending.length === 0 && searched.length === 0) return "";

  if (lang === "en") {
    const lines = [
      "⚠️ LLM summary generation failed. Below is the collected source data.",
      "",
      "## GitHub Trending",
      ...trending.map(
        (repo, index) =>
          `${index + 1}. [${repo.fullName}](${repo.url})${repo.language ? ` [${repo.language}]` : ""} — ⭐ ${repo.totalStars.toLocaleString()}${repo.todayStars ? ` (+${repo.todayStars} today)` : ""}${repo.description ? `\n   ${repo.description}` : ""}`,
      ),
      "",
      "## GitHub AI Search",
      ...searched.map(
        (repo, index) =>
          `${index + 1}. [${repo.fullName}](${repo.url})${repo.language ? ` [${repo.language}]` : ""} — ⭐ ${repo.stargazersCount.toLocaleString()} [topic:${repo.searchQuery}]${repo.description ? `\n   ${repo.description}` : ""}`,
      ),
    ];
    return lines.join("\n");
  }

  const lines = [
    "⚠️ LLM 摘要生成失败。以下为本次已采集到的原始趋势数据。",
    "",
    "## GitHub Trending",
    ...trending.map(
      (repo, index) =>
        `${index + 1}. [${repo.fullName}](${repo.url})${repo.language ? ` [${repo.language}]` : ""} — ⭐ ${repo.totalStars.toLocaleString()}${repo.todayStars ? `（今日 +${repo.todayStars}）` : ""}${repo.description ? `\n   ${repo.description}` : ""}`,
    ),
    "",
    "## GitHub AI 搜索",
    ...searched.map(
      (repo, index) =>
        `${index + 1}. [${repo.fullName}](${repo.url})${repo.language ? ` [${repo.language}]` : ""} — ⭐ ${repo.stargazersCount.toLocaleString()} [topic:${repo.searchQuery}]${repo.description ? `\n   ${repo.description}` : ""}`,
    ),
  ];
  return lines.join("\n");
}

function parseJsonObject(raw: string): Record<string, string> | null {
  const trimmed = raw.trim();
  const candidates = [trimmed];
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenced?.[1]) candidates.push(fenced[1].trim());

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as Record<string, unknown>;
      const asStrings = Object.fromEntries(
        Object.entries(parsed)
          .filter((entry): entry is [string, unknown] => typeof entry[0] === "string")
          .map(([key, value]) => [key, typeof value === "string" ? value.trim() : ""]),
      );
      return asStrings;
    } catch {
      continue;
    }
  }
  return null;
}

async function translateTrendingTopDescriptionsToZh(repos: TrendingRepo[]): Promise<Record<string, string>> {
  const withDescription = repos.filter((repo) => repo.description.trim().length > 0);
  if (withDescription.length === 0) return {};

  const source = withDescription
    .map((repo, index) => `${index + 1}. ${repo.fullName}: ${repo.description}`)
    .join("\n");

  const prompt =
    "Translate each repository description below into concise Simplified Chinese.\n" +
    "Return ONLY valid JSON object with repo fullName as key and translated text as value.\n\n" +
    source;

  try {
    const raw = await callLlm(prompt, 4096, "ai-trending.md/top10-translation");
    const parsed = parseJsonObject(raw);
    if (!parsed) throw new Error("Translator returned non-JSON content");
    return parsed;
  } catch (err) {
    console.error(`  [trending/zh] Top10 description translation failed: ${err}`);
    return {};
  }
}

async function buildTrendingTopSection(data: TrendingData, lang: "zh" | "en" = "zh"): Promise<string> {
  const topTrending = data.trendingRepos.slice(0, 10);
  if (topTrending.length === 0) return "";
  const translatedDescriptions = lang === "zh" ? await translateTrendingTopDescriptionsToZh(topTrending) : {};

  const title = lang === "en" ? "## Trending Top 10 Projects" : "## Trending top10项目";
  const lines = topTrending.map((repo, index) => {
    const stats =
      lang === "en"
        ? `⭐ ${repo.totalStars.toLocaleString()}${repo.todayStars ? ` | +${repo.todayStars} today` : ""}${repo.forks ? ` | Forks ${repo.forks.toLocaleString()}` : ""}`
        : `⭐ ${repo.totalStars.toLocaleString()}${repo.todayStars ? ` | 今日 +${repo.todayStars}` : ""}${repo.forks ? ` | Forks ${repo.forks.toLocaleString()}` : ""}`;
    return [
      `${index + 1}. [${repo.fullName}](${repo.url})${repo.language ? ` [${repo.language}]` : ""}`,
      `   ${stats}`,
      ...(repo.description
        ? [
            `   ${lang === "zh" ? translatedDescriptions[repo.fullName] || repo.description : repo.description}`,
          ]
        : []),
    ].join("\n");
  });

  return [title, "", ...lines].join("\n");
}

function buildHnFallbackReport(data: HnData, lang: "zh" | "en" = "zh"): string {
  const stories = data.stories.slice(0, 15);
  if (stories.length === 0) return "";

  if (lang === "en") {
    return [
      "⚠️ LLM summary generation failed. Below are the collected Hacker News stories.",
      "",
      "## Collected Stories",
      ...stories.map(
        (story, index) =>
          `${index + 1}. [${story.title}](${story.url}) ([HN](${story.hnUrl})) — ${story.points} points, ${story.comments} comments, by ${story.author}`,
      ),
    ].join("\n");
  }

  return [
    "⚠️ LLM 摘要生成失败。以下为本次已采集到的 Hacker News 原始条目。",
    "",
    "## 已采集条目",
    ...stories.map(
      (story, index) =>
        `${index + 1}. [${story.title}](${story.url})（[HN 讨论](${story.hnUrl})）— ${story.points} 分，${story.comments} 条评论，作者 ${story.author}`,
    ),
  ].join("\n");
}

async function saveTrendingReport(
  trendingData: TrendingData,
  trendingSummary: string,
  utcStr: string,
  dateStr: string,
  digestRepo: string,
  footer: string,
  lang: "zh" | "en" = "zh",
): Promise<void> {
  const hasData = trendingData.trendingRepos.length > 0 || trendingData.searchRepos.length > 0;
  if (!hasData) {
    console.log(`  [trending/${lang}] No data available, skipping report.`);
    return;
  }

  const fileName = lang === "en" ? "ai-trending-en.md" : "ai-trending.md";
  const header =
    lang === "en"
      ? `# AI Open Source Trends ${dateStr}\n\n> Sources: GitHub Trending + GitHub Search API | Generated: ${utcStr} UTC\n\n---\n\n`
      : `# AI 开源趋势日报 ${dateStr}\n\n> 数据来源: GitHub Trending + GitHub Search API | 生成时间: ${utcStr} UTC\n\n---\n\n`;

  const trendingTopSection = await buildTrendingTopSection(trendingData, lang);
  const trendingContent =
    header + trendingSummary + (trendingTopSection ? `\n\n---\n\n${trendingTopSection}` : "") + footer;

  console.log(`  Saved ${saveFile(trendingContent, dateStr, fileName)}`);

  if (digestRepo) {
    const trendingTitle =
      lang === "en" ? `📈 AI Open Source Trends ${dateStr}` : `📈 AI 开源趋势日报 ${dateStr}`;
    const trendingLabel = lang === "en" ? "trending-en" : "trending";
    const trendingUrl = await createGitHubIssue(trendingTitle, trendingContent, trendingLabel);
    console.log(`  Created trending issue (${lang}): ${trendingUrl}`);
  }
}

async function saveHnReport(
  hnData: HnData,
  utcStr: string,
  dateStr: string,
  digestRepo: string,
  footer: string,
  lang: "zh" | "en" = "zh",
): Promise<void> {
  if (!hnData.fetchSuccess) {
    console.log(`  [hn/${lang}] No data available, skipping report.`);
    return;
  }

  console.log(`  [hn/${lang}] Calling LLM for HN report...`);
  try {
    const hnSummary = await callLlm(
      buildHnPrompt(hnData, dateStr, lang),
      8192,
      `ai-hn${lang === "en" ? "-en" : ""}.md`,
    ).catch((err): string => {
      console.error(` [hn/${lang}] LLM call failed: ${err}`);
      return (
        buildHnFallbackReport(hnData, lang) ||
        (lang === "en" ? "⚠️ Summary generation failed." : "⚠️ 摘要生成失败。")
      );
    });
    const fileName = lang === "en" ? "ai-hn-en.md" : "ai-hn.md";
    const header =
      lang === "en"
        ? `# Hacker News AI Community Digest ${dateStr}\n\n` +
          `> Source: [Hacker News](https://news.ycombinator.com/) | ` +
          `${hnData.stories.length} stories | Generated: ${utcStr} UTC\n\n` +
          `---\n\n`
        : `# Hacker News AI 社区动态日报 ${dateStr}\n\n` +
          `> 数据来源: [Hacker News](https://news.ycombinator.com/) | ` +
          `共 ${hnData.stories.length} 条 | 生成时间: ${utcStr} UTC\n\n` +
          `---\n\n`;

    const hnContent = header + hnSummary + footer;

    console.log(`  Saved ${saveFile(hnContent, dateStr, fileName)}`);

    if (digestRepo) {
      const hnTitle =
        lang === "en" ? `📰 Hacker News AI Digest ${dateStr}` : `📰 Hacker News AI 社区动态日报 ${dateStr}`;
      const hnLabel = lang === "en" ? "hn-en" : "hn";
      const hnUrl = await createGitHubIssue(hnTitle, hnContent, hnLabel);
      console.log(`  Created HN issue (${lang}): ${hnUrl}`);
    }
  } catch (err) {
    console.error(`  [hn/${lang}] Report generation failed: ${err}`);
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  requireEnv("GITHUB_TOKEN");
  if (!hasLlmCredentials()) {
    throw new Error("Missing required environment variable: OPENAI_API_KEY");
  }

  const now = new Date();
  const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const dateStr = new Date(now.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const utcStr = now.toISOString().slice(0, 16).replace("T", " ");
  const digestRepo = process.env["DIGEST_REPO"] ?? "";

  console.log(`[${now.toISOString()}] Starting digest | endpoint: ${getLlmBaseUrl()}`);

  const langs = (process.env["REPORT_LANGS"] ?? "zh")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s === "zh" || s === "en");
  const enabledLangs = langs.length > 0 ? langs : ["zh"];
  const genZh = enabledLangs.includes("zh");
  const genEn = enabledLangs.includes("en");
  console.log(`  Languages: ${enabledLangs.join(", ")}`);

  // 1. Fetch all data in parallel
  const webState = loadWebState();
  const { fetched, skillsData, webResults, trendingData, hnData } = await fetchAllData(since, webState);

  const cliRepos = new Set(CLI_REPOS.map((repo) => repo.repo.toLowerCase()));
  const peerRepos = new Set(OPENCLAW_PEERS.map((repo) => repo.repo.toLowerCase()));
  const fetchedCli = fetched.filter((item) => cliRepos.has(item.cfg.repo.toLowerCase()));
  const fetchedOpenclaw = OPENCLAW_REPORT_ENABLED
    ? fetched.find((item) => item.cfg.repo.toLowerCase() === OPENCLAW.repo.toLowerCase())
    : undefined;
  const fetchedPeers = OPENCLAW_REPORT_ENABLED
    ? fetched.filter((item) => peerRepos.has(item.cfg.repo.toLowerCase()))
    : [];

  // 2. Generate per-repo LLM summaries per language
  let zhSummaries: Awaited<ReturnType<typeof generateSummaries>> | undefined;
  let enSummaries: Awaited<ReturnType<typeof generateSummaries>> | undefined;
  await Promise.all([
    genZh
      ? generateSummaries(
          fetchedCli,
          fetchedOpenclaw,
          skillsData,
          fetchedPeers,
          trendingData,
          dateStr,
          "zh",
        ).then((r) => (zhSummaries = r))
      : Promise.resolve(),
    genEn
      ? generateSummaries(
          fetchedCli,
          fetchedOpenclaw,
          skillsData,
          fetchedPeers,
          trendingData,
          dateStr,
          "en",
        ).then((r) => (enSummaries = r))
      : Promise.resolve(),
  ]);

  // 3. Generate cross-repo comparisons per language
  let comparison = "";
  let peersComparison = "";
  let enComparison = "";
  let enPeersComparison = "";
  if (genZh && zhSummaries) {
    const openclawDigest: RepoDigest | undefined = fetchedOpenclaw
      ? {
          config: OPENCLAW,
          issues: fetchedOpenclaw.issues,
          prs: fetchedOpenclaw.prs,
          releases: fetchedOpenclaw.releases,
          summary: zhSummaries.openclawSummary,
        }
      : undefined;
    [comparison, peersComparison] = await Promise.all([
      callLlm(
        buildComparisonPrompt(zhSummaries.cliDigests, dateStr, "zh"),
        4096,
        "ai-cli.md/comparison",
      ).catch((err): string => {
        console.error(`  [cli/comparison] LLM call failed after retries: ${err}`);
        return "⚠️ 今日横向对比生成失败，各仓库详细摘要仍可正常查看。";
      }),
      OPENCLAW_REPORT_ENABLED && openclawDigest
        ? callLlm(
            buildPeersComparisonPrompt(openclawDigest, zhSummaries.peerDigests, dateStr, "zh"),
            4096,
            "ai-agents.md/comparison",
          ).catch((err): string => {
            console.error(`  [openclaw/comparison] LLM call failed after retries: ${err}`);
            return "⚠️ 今日生态横向对比生成失败，各项目详细摘要仍可正常查看。";
          })
        : Promise.resolve(""),
    ]);
  }
  if (genEn && enSummaries) {
    const enOpenclawDigest: RepoDigest | undefined = fetchedOpenclaw
      ? {
          config: OPENCLAW,
          issues: fetchedOpenclaw.issues,
          prs: fetchedOpenclaw.prs,
          releases: fetchedOpenclaw.releases,
          summary: enSummaries.openclawSummary,
        }
      : undefined;
    [enComparison, enPeersComparison] = await Promise.all([
      callLlm(
        buildComparisonPrompt(enSummaries.cliDigests, dateStr, "en"),
        4096,
        "ai-cli-en.md/comparison",
      ).catch((err): string => {
        console.error(`  [cli/comparison-en] LLM call failed after retries: ${err}`);
        return "⚠️ Today's cross-tool comparison could not be generated. Per-repository summaries remain available.";
      }),
      OPENCLAW_REPORT_ENABLED && enOpenclawDigest
        ? callLlm(
            buildPeersComparisonPrompt(enOpenclawDigest, enSummaries.peerDigests, dateStr, "en"),
            4096,
            "ai-agents-en.md/comparison",
          ).catch((err): string => {
            console.error(`  [openclaw/comparison-en] LLM call failed after retries: ${err}`);
            return "⚠️ Today's ecosystem comparison could not be generated. Per-project summaries remain available.";
          })
        : Promise.resolve(""),
    ]);
  }

  const footer = autoGenFooter("zh");
  const enFooter = autoGenFooter("en");

  // 4. Build + save all reports
  if (genZh && zhSummaries) {
    const digestContent = buildCliReportContent(
      zhSummaries.cliDigests,
      zhSummaries.skillsSummary,
      comparison,
      utcStr,
      dateStr,
      footer,
      "zh",
    );
    console.log(`  Saved ${saveFile(digestContent, dateStr, "ai-cli.md")}`);
    if (digestRepo) {
      const cliUrl = await createGitHubIssue(
        `📊 AI CLI 工具社区动态日报 ${dateStr}`,
        digestContent,
        "digest",
      );
      console.log(`  Created CLI issue (zh): ${cliUrl}`);
    }
    if (OPENCLAW_REPORT_ENABLED && fetchedOpenclaw) {
      const openclawContent = buildOpenclawReportContent(
        fetchedOpenclaw,
        zhSummaries.peerDigests,
        zhSummaries.openclawSummary,
        peersComparison,
        utcStr,
        dateStr,
        footer,
        "zh",
      );
      console.log(`  Saved ${saveFile(openclawContent, dateStr, "ai-agents.md")}`);
      if (digestRepo) {
        const openclawUrl = await createGitHubIssue(
          `🦞 OpenClaw 生态日报 ${dateStr}`,
          openclawContent,
          "openclaw",
        );
        console.log(`  Created OpenClaw issue (zh): ${openclawUrl}`);
      }
    }
  }
  if (genEn && enSummaries) {
    const enDigestContent = buildCliReportContent(
      enSummaries.cliDigests,
      enSummaries.skillsSummary,
      enComparison,
      utcStr,
      dateStr,
      enFooter,
      "en",
    );
    console.log(`  Saved ${saveFile(enDigestContent, dateStr, "ai-cli-en.md")}`);
    if (digestRepo) {
      const cliEnUrl = await createGitHubIssue(
        `📊 AI CLI Tools Digest ${dateStr}`,
        enDigestContent,
        "digest-en",
      );
      console.log(`  Created CLI issue (en): ${cliEnUrl}`);
    }
    if (OPENCLAW_REPORT_ENABLED && fetchedOpenclaw) {
      const enOpenclawContent = buildOpenclawReportContent(
        fetchedOpenclaw,
        enSummaries.peerDigests,
        enSummaries.openclawSummary,
        enPeersComparison,
        utcStr,
        dateStr,
        enFooter,
        "en",
      );
      console.log(`  Saved ${saveFile(enOpenclawContent, dateStr, "ai-agents-en.md")}`);
      if (digestRepo) {
        const openclawEnUrl = await createGitHubIssue(
          `🦞 OpenClaw Ecosystem Digest ${dateStr}`,
          enOpenclawContent,
          "openclaw-en",
        );
        console.log(`  Created OpenClaw issue (en): ${openclawEnUrl}`);
      }
    }
  }

  // Web report: zh saves state, en skips state save
  if (genZh) await saveWebReport(webResults, webState, utcStr, dateStr, digestRepo, footer, "zh");
  if (genEn) await saveWebReport(webResults, webState, utcStr, dateStr, digestRepo, enFooter, "en");

  await Promise.all([
    genZh && zhSummaries
      ? saveTrendingReport(
          trendingData,
          zhSummaries.trendingSummary,
          utcStr,
          dateStr,
          digestRepo,
          footer,
          "zh",
        )
      : Promise.resolve(),
    genEn && enSummaries
      ? saveTrendingReport(
          trendingData,
          enSummaries.trendingSummary,
          utcStr,
          dateStr,
          digestRepo,
          enFooter,
          "en",
        )
      : Promise.resolve(),
    genZh ? saveHnReport(hnData, utcStr, dateStr, digestRepo, footer, "zh") : Promise.resolve(),
    genEn ? saveHnReport(hnData, utcStr, dateStr, digestRepo, enFooter, "en") : Promise.resolve(),
  ]);

  printLlmUsageSummary();
  console.log("Done!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
