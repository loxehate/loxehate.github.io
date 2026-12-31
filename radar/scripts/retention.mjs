import fs from "node:fs";
import path from "node:path";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const DEFAULT_RETENTION_MONTHS = 3;

export function retentionMonthsFromEnv(env = process.env) {
  const raw = env.RADAR_RETENTION_MONTHS;
  if (raw === undefined || raw === "") return DEFAULT_RETENTION_MONTHS;
  const months = Number(raw);
  if (!Number.isInteger(months) || months < 1 || months > 120) {
    throw new Error(`RADAR_RETENTION_MONTHS must be an integer between 1 and 120, got: ${raw}`);
  }
  return months;
}

/**
 * First day of the earliest calendar month kept (inclusive, UTC).
 * With 3 months on 2026-12-31 the cutoff is 2026-10-01.
 */
export function retentionCutoff(now = new Date(), months = retentionMonthsFromEnv()) {
  if (!Number.isInteger(months) || months < 1) {
    throw new Error(`Retention months must be >= 1, got: ${months}`);
  }
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (months - 1), 1));
}

export function isWithinRetention(date, cutoff) {
  return DATE_PATTERN.test(date) && date >= cutoff.toISOString().slice(0, 10);
}

/**
 * Remove expired YYYY-MM-DD directories directly under `root`.
 * Only exact date directories strictly inside `root` are eligible.
 */
export function pruneExpiredDateDirs(root, cutoff, { dryRun = false, assertInside } = {}) {
  if (!cutoff || Number.isNaN(cutoff.getTime()) || cutoff.getUTCFullYear() < 2000) {
    throw new Error(`Refusing to prune with an invalid retention cutoff: ${cutoff}`);
  }
  const cutoffDate = cutoff.toISOString().slice(0, 10);
  const removed = [];
  if (!root || !fs.existsSync(root)) return removed;

  for (const name of fs.readdirSync(root).sort()) {
    if (!DATE_PATTERN.test(name) || name >= cutoffDate) continue;
    const target = path.join(root, name);
    if (!fs.statSync(target).isDirectory()) continue;
    if (assertInside) assertInside(root, target);
    if (!dryRun) fs.rmSync(target, { recursive: true, force: true });
    removed.push(target);
  }
  return removed;
}
