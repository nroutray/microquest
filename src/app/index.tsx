import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { SPIN_DURATION_MS, SpinWheel, SpinningDice } from '@/components/spin-wheel';
import { Button, Card, Chip, ProgressBar, Screen, StatPill } from '@/components/ui-kit';
import { CategoryColors, Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { CATEGORIES, STATS, type Quest } from '@/data/quests';
import { rankForLevel } from '@/lib/progression';
import { DAILY_SPINS, useProfile, type QuestOutcome } from '@/state/store';

type Phase = 'idle' | 'scanning' | 'quest' | 'reward';

function tap(style: Haptics.ImpactFeedbackStyle) {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(style).catch(() => {});
}

function notify(type: Haptics.NotificationFeedbackType) {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(type).catch(() => {});
}

export default function SpinScreen() {
  const {
    profile,
    hydrated,
    level,
    progress,
    spinsLeft,
    completedToday,
    drawQuest,
    completeQuest,
    skipQuest,
    toggleCategory,
  } = useProfile();

  const [phase, setPhase] = useState<Phase>('idle');
  const [quest, setQuest] = useState<Quest | null>(null);
  const [outcome, setOutcome] = useState<QuestOutcome | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<ScrollView | null>(null);

  // Bring the quest actions into view so Complete/Skip are never below the fold.
  useEffect(() => {
    if (phase !== 'quest' && phase !== 'reward') return;
    const id = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 120);
    return () => clearTimeout(id);
  }, [phase]);

  // Shrink the wheel on short screens so the action buttons stay reachable.
  const { height, width } = useWindowDimensions();
  const wheelSize = Math.max(170, Math.min(260, Math.min(height * 0.3, width - 120)));

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  const handleSpin = useCallback(() => {
    if (phase === 'scanning' || spinsLeft <= 0) return;

    tap(Haptics.ImpactFeedbackStyle.Medium);
    setOutcome(null);
    setQuest(null);
    setPhase('scanning');

    const drawn = drawQuest();
    timerRef.current = setTimeout(() => {
      setQuest(drawn);
      setPhase('quest');
      tap(Haptics.ImpactFeedbackStyle.Light);
    }, SPIN_DURATION_MS);
  }, [phase, spinsLeft, drawQuest]);

  const handleComplete = useCallback(() => {
    if (!quest) return;
    const result = completeQuest(quest);
    setOutcome(result);
    setPhase('reward');
    notify(Haptics.NotificationFeedbackType.Success);
  }, [quest, completeQuest]);

  const handleSkip = useCallback(() => {
    if (!quest) return;
    skipQuest(quest);
    setQuest(null);
    setOutcome(null);
    setPhase('idle');
    tap(Haptics.ImpactFeedbackStyle.Light);
  }, [quest, skipQuest]);

  const handleContinue = useCallback(() => {
    setQuest(null);
    setOutcome(null);
    setPhase('idle');
  }, []);

  const outOfSpins = spinsLeft <= 0;
  const statLabel = (id: string) => STATS.find((s) => s.id === id)?.label ?? id;
  const statIcon = (id: string) => STATS.find((s) => s.id === id)?.icon ?? '';

  return (
    <Screen scrollRef={scrollRef}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>MICROQUEST</Text>
          <Text style={styles.rank}>
            Lv {level} · {rankForLevel(level)}
          </Text>
        </View>
        <View style={styles.streakBox}>
          <Text style={styles.streakValue}>🔥 {profile.streak}</Text>
          <Text style={styles.streakLabel}>day streak</Text>
        </View>
      </View>

      <Card>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Level {level}</Text>
          <Text style={styles.progressValue}>
            {progress.isMax ? 'MAX' : `${progress.xpToNext} XP to Lv ${level + 1}`}
          </Text>
        </View>
        <ProgressBar ratio={progress.ratio} />
        <View style={styles.pillRow}>
          <StatPill label="Spins left" value={`${spinsLeft}/${DAILY_SPINS}`} />
          <StatPill label="Done today" value={`${completedToday}`} />
          <StatPill label="Coins" value={`${profile.coins}`} valueStyle={styles.goldText} />
        </View>
      </Card>

      <View style={styles.chipRow}>
        {CATEGORIES.map((category) => (
          <Chip
            key={category.id}
            label={`${category.icon} ${category.label}`}
            color={CategoryColors[category.id]}
            active={profile.categories.includes(category.id)}
            onPress={() => toggleCategory(category.id)}
          />
        ))}
      </View>
      <Text style={styles.filterHint}>
        {profile.categories.length === 0
          ? 'All categories in play. Tap to focus on specific ones.'
          : 'Only the selected categories will appear.'}
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Spin for a quest"
        disabled={phase === 'scanning' || outOfSpins || !hydrated}
        onPress={phase === 'idle' ? handleSpin : undefined}>
        <SpinWheel size={wheelSize} spinning={phase === 'scanning'}>
          {phase === 'scanning' ? (
            <View style={styles.wheelCenter}>
              <SpinningDice />
              <Text style={styles.wheelScan}>SCANNING</Text>
            </View>
          ) : phase === 'idle' ? (
            <View style={styles.wheelCenter}>
              <Text style={styles.wheelIcon}>{outOfSpins ? '🌙' : '🎲'}</Text>
              <Text style={styles.wheelTitle}>{outOfSpins ? 'COME BACK TOMORROW' : 'TAP TO SPIN'}</Text>
              <Text style={styles.wheelHint}>
                {outOfSpins ? 'Spins refill at midnight' : `${spinsLeft} spins left today`}
              </Text>
            </View>
          ) : phase === 'quest' && quest ? (
            <View style={styles.wheelCenter}>
              <Text style={[styles.questCategory, { color: CategoryColors[quest.category] }]}>
                {CATEGORIES.find((c) => c.id === quest.category)?.label.toUpperCase()}
              </Text>
              <Text style={styles.questTitle}>{quest.title}</Text>
            </View>
          ) : outcome ? (
            <View style={styles.wheelCenter}>
              <Text style={styles.wheelIcon}>⭐</Text>
              <Text style={styles.rewardXp}>+{outcome.totalXp} XP</Text>
            </View>
          ) : null}
        </SpinWheel>
      </Pressable>

      {phase === 'idle' ? (
        <Button
          label={outOfSpins ? 'Out of spins today' : 'SPIN'}
          onPress={handleSpin}
          disabled={outOfSpins || !hydrated}
          testID="spin-button"
        />
      ) : null}

      {phase === 'quest' && quest ? (
        <Card>
          <Text style={styles.cardDetail}>{quest.detail}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaChip}>⏱ ~{Math.round(quest.seconds / 15) * 15 || 15}s</Text>
            <Text style={styles.metaChip}>+{quest.xp} XP</Text>
            <Text style={styles.metaChip}>
              {statIcon(quest.stat)} +{quest.statGain} {statLabel(quest.stat)}
            </Text>
            <Text style={styles.metaChip}>{'●'.repeat(quest.tier)} tier {quest.tier}</Text>
          </View>
          <View style={styles.actionRow}>
            <Button label="Skip" variant="secondary" onPress={handleSkip} style={styles.flexOne} testID="skip-button" />
            <Button label="Complete" onPress={handleComplete} style={styles.flexTwo} testID="complete-button" />
          </View>
        </Card>
      ) : null}

      {phase === 'reward' && outcome ? (
        <Card>
          <Text style={styles.rewardTitle}>Quest complete</Text>
          <View style={styles.rewardRows}>
            <RewardRow label="Quest XP" value={`+${outcome.baseXp}`} />
            {outcome.bonusXp > 0 ? (
              <RewardRow label={`${outcome.streak}-day streak bonus`} value={`+${outcome.bonusXp}`} highlight />
            ) : null}
            <RewardRow
              label={`${statIcon(outcome.stat)} ${statLabel(outcome.stat)}`}
              value={`+${outcome.statGain}`}
            />
            <RewardRow label="Coins" value={`+${outcome.coins}`} />
          </View>
          {outcome.leveledUp ? (
            <Text style={styles.levelUp}>🎉 Level up! You are now level {outcome.newLevel}.</Text>
          ) : null}
          <Button
            label={spinsLeft > 0 ? 'Spin again' : 'Done for today'}
            onPress={spinsLeft > 0 ? handleSpin : handleContinue}
            testID="spin-again-button"
          />
          {spinsLeft > 0 ? (
            <Button label="Back" variant="ghost" onPress={handleContinue} testID="reward-back-button" />
          ) : null}
        </Card>
      ) : null}
    </Screen>
  );
}

function RewardRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <View style={styles.rewardRow}>
      <Text style={styles.rewardLabel}>{label}</Text>
      <Text style={[styles.rewardValue, highlight && styles.goldText]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.two,
  },
  brand: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
    fontFamily: Fonts.sans,
  },
  rank: {
    color: Colors.gold,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: Fonts.sans,
  },
  streakBox: {
    alignItems: 'flex-end',
  },
  streakValue: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '800',
    fontFamily: Fonts.sans,
  },
  streakLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontFamily: Fonts.sans,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: Fonts.sans,
  },
  progressValue: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.sans,
  },
  pillRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  filterHint: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: -Spacing.two,
    fontFamily: Fonts.sans,
  },
  wheelCenter: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  wheelIcon: {
    fontSize: 34,
  },
  wheelTitle: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.2,
    textAlign: 'center',
    fontFamily: Fonts.sans,
  },
  wheelScan: {
    color: Colors.gold,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 3,
    fontFamily: Fonts.sans,
  },
  wheelHint: {
    color: Colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    fontFamily: Fonts.sans,
  },
  questCategory: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    fontFamily: Fonts.sans,
  },
  questTitle: {
    color: Colors.text,
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
    fontFamily: Fonts.sans,
  },
  cardDetail: {
    color: Colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.sans,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  metaChip: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.two,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    overflow: 'hidden',
    fontFamily: Fonts.sans,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  flexOne: {
    flex: 1,
  },
  flexTwo: {
    flex: 2,
  },
  rewardTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '800',
    fontFamily: Fonts.sans,
  },
  rewardRows: {
    gap: Spacing.one,
  },
  rewardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rewardLabel: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontFamily: Fonts.sans,
  },
  rewardValue: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: Fonts.sans,
  },
  rewardXp: {
    color: Colors.gold,
    fontSize: 24,
    fontWeight: '900',
    fontFamily: Fonts.sans,
  },
  levelUp: {
    color: Colors.gold,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: Fonts.sans,
  },
  goldText: {
    color: Colors.gold,
  },
});
