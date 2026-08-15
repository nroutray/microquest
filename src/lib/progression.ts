import type { CategoryId, Quest, StatId } from '@/data/quests';
import { QUESTS } from '@/data/quests';

/** Cumulative XP required to reach each level. Index 0 is unused. */
export const LEVEL_THRESHOLDS: number[] = (() => {
  const thresholds = [0, 0];
  let required = 100;
  for (let level = 2; level <= 60; level += 1) {
    thresholds[level] = thresholds[level - 1] + required;
    required = Math.round((required + 30) * 1.06);
  }
  return thresholds;
})();

export const MAX_LEVEL = LEVEL_THRESHOLDS.length - 1;

export function levelForXp(xp: number): number {
  let level = 1;
  while (level < MAX_LEVEL && xp >= LEVEL_THRESHOLDS[level + 1]) {
    level += 1;
  }
  return level;
}

export type LevelProgress = {
  level: number;
  levelStartXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpForLevel: number;
  xpToNext: number;
  ratio: number;
  isMax: boolean;
};

export function levelProgress(xp: number): LevelProgress {
  const level = levelForXp(xp);
  const isMax = level >= MAX_LEVEL;
  const levelStartXp = LEVEL_THRESHOLDS[level];
  const nextLevelXp = isMax ? levelStartXp : LEVEL_THRESHOLDS[level + 1];
  const xpForLevel = Math.max(1, nextLevelXp - levelStartXp);
  const xpIntoLevel = Math.max(0, xp - levelStartXp);
  return {
    level,
    levelStartXp,
    nextLevelXp,
    xpIntoLevel,
    xpForLevel,
    xpToNext: isMax ? 0 : Math.max(0, nextLevelXp - xp),
    ratio: isMax ? 1 : Math.min(1, xpIntoLevel / xpForLevel),
    isMax,
  };
}

export const RANKS: { minLevel: number; title: string }[] = [
  { minLevel: 1, title: 'Novice' },
  { minLevel: 3, title: 'Apprentice' },
  { minLevel: 6, title: 'Challenger' },
  { minLevel: 10, title: 'Adventurer' },
  { minLevel: 15, title: 'Veteran' },
  { minLevel: 22, title: 'Champion' },
  { minLevel: 30, title: 'Master' },
  { minLevel: 42, title: 'Legend' },
];

export function rankForLevel(level: number): string {
  let title = RANKS[0].title;
  for (const rank of RANKS) {
    if (level >= rank.minLevel) title = rank.title;
  }
  return title;
}

// ---------------------------------------------------------------------------
// Dates
// ---------------------------------------------------------------------------

/** Local calendar day as YYYY-MM-DD (never UTC — streaks must follow the user's day). */
export function todayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function dayKeyOffset(days: number, from: Date = new Date()): string {
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return todayKey(date);
}

export function daysBetweenKeys(fromKey: string, toKey: string): number {
  const from = new Date(`${fromKey}T00:00:00`);
  const to = new Date(`${toKey}T00:00:00`);
  return Math.round((to.getTime() - from.getTime()) / 86_400_000);
}

// ---------------------------------------------------------------------------
// Streaks and bonuses
// ---------------------------------------------------------------------------

export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];

export function streakBonusXp(streak: number): number {
  if (streak > 0 && streak % 30 === 0) return 150;
  if (streak > 0 && streak % 7 === 0) return 25;
  if (streak === 3) return 10;
  return 0;
}

export function nextStreakMilestone(streak: number): number {
  return STREAK_MILESTONES.find((m) => m > streak) ?? streak + 30;
}

// ---------------------------------------------------------------------------
// Adaptive quest selection
// ---------------------------------------------------------------------------

/**
 * Per-category difficulty pressure, 1.0 (easiest) to 3.0 (hardest).
 * Completing raises it slowly; skipping drops it faster so the app never
 * keeps asking for something the user has already rejected.
 */
export const MIN_PRESSURE = 1;
export const MAX_PRESSURE = 3;
export const COMPLETE_STEP = 0.12;
export const SKIP_STEP = 0.35;

export function adjustPressure(current: number, outcome: 'complete' | 'skip'): number {
  const next = outcome === 'complete' ? current + COMPLETE_STEP : current - SKIP_STEP;
  return Math.min(MAX_PRESSURE, Math.max(MIN_PRESSURE, Number(next.toFixed(3))));
}

export type PickOptions = {
  categories: CategoryId[];
  pressure: Record<CategoryId, number>;
  /** Quest ids to avoid repeating, most recent first. */
  recentIds: string[];
  random?: () => number;
};

/**
 * Weighted random pick. Quests near the category's current difficulty pressure
 * are far more likely, and recently seen quests are heavily damped so the wheel
 * keeps feeling fresh.
 */
export function pickQuest({
  categories,
  pressure,
  recentIds,
  random = Math.random,
}: PickOptions): Quest {
  const active = categories.length > 0 ? categories : (Object.keys(pressure) as CategoryId[]);
  const pool = QUESTS.filter((quest) => active.includes(quest.category));
  const candidates = pool.length > 0 ? pool : QUESTS;

  const recentWindow = recentIds.slice(0, 12);

  const weighted = candidates.map((quest) => {
    const target = pressure[quest.category] ?? 1;
    const distance = Math.abs(quest.tier - target);
    let weight = 1 / (1 + distance * distance * 2.5);

    const recentIndex = recentWindow.indexOf(quest.id);
    if (recentIndex >= 0) {
      weight *= 0.04 + 0.06 * recentIndex;
    }
    return { quest, weight: Math.max(weight, 0.0001) };
  });

  const total = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = random() * total;
  for (const entry of weighted) {
    roll -= entry.weight;
    if (roll <= 0) return entry.quest;
  }
  return weighted[weighted.length - 1].quest;
}

export const STAT_IDS: StatId[] = ['strength', 'wellness', 'discipline', 'knowledge', 'career'];
export const CATEGORY_IDS: CategoryId[] = [
  'fitness',
  'fatloss',
  'productivity',
  'developer',
  'career',
];
