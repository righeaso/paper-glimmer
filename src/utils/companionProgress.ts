import type {FoxTamingStage} from '../types/diary';

export type CompanionKey = 'prince' | 'rose' | 'fox';
export type CompanionStage = 1 | 2 | 3;

export const COMPANION_KEYS: readonly CompanionKey[] = [
  'prince',
  'rose',
  'fox',
] as const;

export const COMPANION_THRESHOLDS = {
  princeDiaries: 3,
  foxConnections: 2,
  roseReactions: 10,
  stage2Diaries: 6,
  stage3Diaries: 12,
} as const;

export const FOX_TAMING_THRESHOLDS = {
  stage1: 1,
  stage2: 3,
  stage3: 6,
} as const;

export interface CompanionProgressStats {
  isLoggedIn: boolean;
  diaryCount: number;
  connectionUserCount: number;
  reactionCount: number;
}

export function getCompanionStage(diaryCount: number): CompanionStage {
  const safeCount = Math.max(0, diaryCount);
  if (safeCount >= COMPANION_THRESHOLDS.stage3Diaries) return 3;
  if (safeCount >= COMPANION_THRESHOLDS.stage2Diaries) return 2;
  return 1;
}

export function getFoxTamingStage(interactionCount: number): FoxTamingStage {
  const safeCount = Math.max(0, interactionCount);
  if (safeCount >= FOX_TAMING_THRESHOLDS.stage3) return 3;
  if (safeCount >= FOX_TAMING_THRESHOLDS.stage2) return 2;
  if (safeCount >= FOX_TAMING_THRESHOLDS.stage1) return 1;
  return 0;
}

export function isCompanionUnlocked(
  key: CompanionKey,
  stats: CompanionProgressStats,
): boolean {
  if (!stats.isLoggedIn) {
    return false;
  }
  switch (key) {
    case 'prince':
      return stats.diaryCount >= COMPANION_THRESHOLDS.princeDiaries;
    case 'fox':
      return stats.connectionUserCount >= COMPANION_THRESHOLDS.foxConnections;
    case 'rose':
      return stats.reactionCount >= COMPANION_THRESHOLDS.roseReactions;
  }
}

export function getUnlockedCompanions(
  stats: CompanionProgressStats,
): CompanionKey[] {
  if (!stats.isLoggedIn) {
    return [];
  }
  return COMPANION_KEYS.filter((key) => isCompanionUnlocked(key, stats));
}

export function getRemainingDiariesForNextStage(diaryCount: number): number {
  const safeCount = Math.max(0, diaryCount);
  if (safeCount >= COMPANION_THRESHOLDS.stage3Diaries) return 0;
  if (safeCount >= COMPANION_THRESHOLDS.stage2Diaries) {
    return COMPANION_THRESHOLDS.stage3Diaries - safeCount;
  }
  return COMPANION_THRESHOLDS.stage2Diaries - safeCount;
}

