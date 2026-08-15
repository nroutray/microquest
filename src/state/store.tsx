import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import type { CategoryId, Quest, StatId } from '@/data/quests';
import {
  CATEGORY_IDS,
  STAT_IDS,
  adjustPressure,
  levelForXp,
  levelProgress,
  pickQuest,
  streakBonusXp,
  todayKey,
} from '@/lib/progression';

export const STORAGE_KEY = 'microquest.profile.v1';
export const DAILY_SPINS = 10;

export type HistoryEntry = {
  key: string;
  questId: string;
  title: string;
  category: CategoryId;
  stat: StatId;
  xp: number;
  day: string;
  at: number;
};

export type Profile = {
  schema: number;
  xp: number;
  coins: number;
  streak: number;
  bestStreak: number;
  lastQuestDay: string | null;
  stats: Record<StatId, number>;
  pressure: Record<CategoryId, number>;
  categories: CategoryId[];
  spinDay: string;
  spinsUsed: number;
  completedCount: number;
  skippedCount: number;
  recentIds: string[];
  history: HistoryEntry[];
};

export type QuestOutcome = {
  baseXp: number;
  bonusXp: number;
  totalXp: number;
  coins: number;
  stat: StatId;
  statGain: number;
  leveledUp: boolean;
  newLevel: number;
  streak: number;
  streakIncreased: boolean;
};

const SCHEMA_VERSION = 1;

function emptyStats(): Record<StatId, number> {
  return STAT_IDS.reduce(
    (acc, id) => ({ ...acc, [id]: 0 }),
    {} as Record<StatId, number>
  );
}

function basePressure(): Record<CategoryId, number> {
  return CATEGORY_IDS.reduce(
    (acc, id) => ({ ...acc, [id]: 1.2 }),
    {} as Record<CategoryId, number>
  );
}

export function createProfile(): Profile {
  return {
    schema: SCHEMA_VERSION,
    xp: 0,
    coins: 0,
    streak: 0,
    bestStreak: 0,
    lastQuestDay: null,
    stats: emptyStats(),
    pressure: basePressure(),
    categories: [],
    spinDay: todayKey(),
    spinsUsed: 0,
    completedCount: 0,
    skippedCount: 0,
    recentIds: [],
    history: [],
  };
}

/** Merge persisted data over defaults so older saves never crash the app. */
function reviveProfile(raw: unknown): Profile {
  const fresh = createProfile();
  if (!raw || typeof raw !== 'object') return fresh;
  const saved = raw as Partial<Profile>;

  return {
    ...fresh,
    ...saved,
    schema: SCHEMA_VERSION,
    stats: { ...fresh.stats, ...(saved.stats ?? {}) },
    pressure: { ...fresh.pressure, ...(saved.pressure ?? {}) },
    categories: Array.isArray(saved.categories)
      ? saved.categories.filter((c) => CATEGORY_IDS.includes(c))
      : [],
    recentIds: Array.isArray(saved.recentIds) ? saved.recentIds.slice(0, 40) : [],
    history: Array.isArray(saved.history) ? saved.history.slice(0, 200) : [],
  };
}

/** Roll the daily spin allowance over when the calendar day changes. */
function withCurrentDay(profile: Profile, day: string): Profile {
  if (profile.spinDay === day) return profile;
  return { ...profile, spinDay: day, spinsUsed: 0 };
}

type StoreValue = {
  profile: Profile;
  hydrated: boolean;
  level: number;
  progress: ReturnType<typeof levelProgress>;
  spinsLeft: number;
  completedToday: number;
  drawQuest: () => Quest;
  completeQuest: (quest: Quest) => QuestOutcome;
  skipQuest: (quest: Quest) => void;
  toggleCategory: (category: CategoryId) => void;
  resetProgress: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(createProfile);
  const [hydrated, setHydrated] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && stored) {
          setProfile(withCurrentDay(reviveProfile(JSON.parse(stored)), todayKey()));
        }
      } catch {
        // Corrupted storage: fall back to a fresh profile rather than crashing.
      } finally {
        if (!cancelled) {
          hydratedRef.current = true;
          setHydrated(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Never write before hydration finishes, or a fresh default would clobber a save.
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile)).catch(() => {});
  }, [profile, hydrated]);

  const drawQuest = useCallback(() => {
    const day = todayKey();
    const current = withCurrentDay(profile, day);
    const quest = pickQuest({
      categories: current.categories,
      pressure: current.pressure,
      recentIds: current.recentIds,
    });

    setProfile((prev) => {
      const rolled = withCurrentDay(prev, day);
      return {
        ...rolled,
        spinsUsed: Math.min(DAILY_SPINS, rolled.spinsUsed + 1),
        recentIds: [quest.id, ...rolled.recentIds.filter((id) => id !== quest.id)].slice(0, 40),
      };
    });

    return quest;
  }, [profile]);

  const completeQuest = useCallback((quest: Quest): QuestOutcome => {
    const day = todayKey();
    let outcome: QuestOutcome = {
      baseXp: quest.xp,
      bonusXp: 0,
      totalXp: quest.xp,
      coins: 0,
      stat: quest.stat,
      statGain: quest.statGain,
      leveledUp: false,
      newLevel: 1,
      streak: 0,
      streakIncreased: false,
    };

    setProfile((prev) => {
      const rolled = withCurrentDay(prev, day);

      let streak = rolled.streak;
      let streakIncreased = false;
      if (rolled.lastQuestDay !== day) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        streak = rolled.lastQuestDay === todayKey(yesterday) ? rolled.streak + 1 : 1;
        streakIncreased = true;
      }

      const bonusXp = streakIncreased ? streakBonusXp(streak) : 0;
      const totalXp = quest.xp + bonusXp;
      const coins = Math.max(1, Math.round(quest.xp / 4));
      const beforeLevel = levelForXp(rolled.xp);
      const xp = rolled.xp + totalXp;
      const afterLevel = levelForXp(xp);

      outcome = {
        baseXp: quest.xp,
        bonusXp,
        totalXp,
        coins,
        stat: quest.stat,
        statGain: quest.statGain,
        leveledUp: afterLevel > beforeLevel,
        newLevel: afterLevel,
        streak,
        streakIncreased,
      };

      const entry: HistoryEntry = {
        key: `${quest.id}-${Date.now()}`,
        questId: quest.id,
        title: quest.title,
        category: quest.category,
        stat: quest.stat,
        xp: totalXp,
        day,
        at: Date.now(),
      };

      return {
        ...rolled,
        xp,
        coins: rolled.coins + coins,
        streak,
        bestStreak: Math.max(rolled.bestStreak, streak),
        lastQuestDay: day,
        completedCount: rolled.completedCount + 1,
        stats: {
          ...rolled.stats,
          [quest.stat]: rolled.stats[quest.stat] + quest.statGain,
        },
        pressure: {
          ...rolled.pressure,
          [quest.category]: adjustPressure(rolled.pressure[quest.category], 'complete'),
        },
        history: [entry, ...rolled.history].slice(0, 200),
      };
    });

    return outcome;
  }, []);

  const skipQuest = useCallback((quest: Quest) => {
    setProfile((prev) => ({
      ...withCurrentDay(prev, todayKey()),
      skippedCount: prev.skippedCount + 1,
      pressure: {
        ...prev.pressure,
        [quest.category]: adjustPressure(prev.pressure[quest.category], 'skip'),
      },
    }));
  }, []);

  const toggleCategory = useCallback((category: CategoryId) => {
    setProfile((prev) => {
      const active = prev.categories.includes(category);
      return {
        ...prev,
        categories: active
          ? prev.categories.filter((id) => id !== category)
          : [...prev.categories, category],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createProfile();
    setProfile(fresh);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(fresh)).catch(() => {});
  }, []);

  const value = useMemo<StoreValue>(() => {
    const day = todayKey();
    const spinsUsed = profile.spinDay === day ? profile.spinsUsed : 0;
    return {
      profile,
      hydrated,
      level: levelForXp(profile.xp),
      progress: levelProgress(profile.xp),
      spinsLeft: Math.max(0, DAILY_SPINS - spinsUsed),
      completedToday: profile.history.filter((entry) => entry.day === day).length,
      drawQuest,
      completeQuest,
      skipQuest,
      toggleCategory,
      resetProgress,
    };
  }, [profile, hydrated, drawQuest, completeQuest, skipQuest, toggleCategory, resetProgress]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useProfile(): StoreValue {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useProfile must be used inside <ProfileProvider>');
  return context;
}
