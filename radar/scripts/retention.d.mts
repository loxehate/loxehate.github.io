export declare const DEFAULT_RETENTION_MONTHS: number;

export declare function retentionMonthsFromEnv(env?: NodeJS.ProcessEnv): number;

export declare function retentionCutoff(now?: Date, months?: number): Date;

export declare function isWithinRetention(date: string, cutoff: Date): boolean;

export declare function pruneExpiredDateDirs(
  root: string,
  cutoff: Date,
  options?: {
    dryRun?: boolean;
    assertInside?: (parent: string, child: string) => void;
  },
): string[];
