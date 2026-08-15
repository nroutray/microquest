import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, Card, EmptyState, ProgressBar, Screen, ScreenTitle, StatPill } from '@/components/ui-kit';
import { CategoryColors, Colors, Fonts, Spacing, StatColors } from '@/constants/theme';
import { CATEGORIES, STATS } from '@/data/quests';
import { nextStreakMilestone, rankForLevel } from '@/lib/progression';
import { useProfile } from '@/state/store';

export default function ProfileScreen() {
  const { profile, level, progress, completedToday, resetProgress } = useProfile();
  const [confirmingReset, setConfirmingReset] = useState(false);

  const totalStats = STATS.reduce((sum, stat) => sum + profile.stats[stat.id], 0);
  const maxStat = Math.max(1, ...STATS.map((stat) => profile.stats[stat.id]));
  const attempts = profile.completedCount + profile.skippedCount;
  const completionRate = attempts > 0 ? Math.round((profile.completedCount / attempts) * 100) : 0;
  const milestone = nextStreakMilestone(profile.streak);

  return (
    <Screen>
      <ScreenTitle title="Life Avatar" subtitle={`${rankForLevel(level)} · Level ${level}`} />

      <Card>
        <View style={styles.levelRow}>
          <Text style={styles.levelBadge}>{level}</Text>
          <View style={styles.levelInfo}>
            <Text style={styles.levelTitle}>{rankForLevel(level)}</Text>
            <Text style={styles.levelSub}>
              {progress.isMax
                ? 'Maximum level reached'
                : `${progress.xpIntoLevel} / ${progress.xpForLevel} XP this level`}
            </Text>
          </View>
        </View>
        <ProgressBar ratio={progress.ratio} />
        <Text style={styles.levelHint}>
          {progress.isMax ? 'Nothing left to climb.' : `${progress.xpToNext} XP to level ${level + 1}`}
        </Text>
      </Card>

      <View style={styles.pillRow}>
        <StatPill label="Total XP" value={`${profile.xp}`} valueStyle={styles.gold} />
        <StatPill label="Streak" value={`${profile.streak}`} />
        <StatPill label="Best" value={`${profile.bestStreak}`} />
      </View>
      <View style={styles.pillRow}>
        <StatPill label="Completed" value={`${profile.completedCount}`} />
        <StatPill label="Today" value={`${completedToday}`} />
        <StatPill label="Finish rate" value={`${completionRate}%`} />
      </View>

      <Card>
        <Text style={styles.cardTitle}>Attributes</Text>
        {STATS.map((stat) => {
          const value = profile.stats[stat.id];
          return (
            <View key={stat.id} style={styles.statBlock}>
              <View style={styles.statHeader}>
                <Text style={styles.statLabel}>
                  {stat.icon} {stat.label}
                </Text>
                <Text style={styles.statValue}>{value}</Text>
              </View>
              <ProgressBar ratio={value / maxStat} color={StatColors[stat.id]} height={6} />
            </View>
          );
        })}
        <Text style={styles.cardHint}>{totalStats} attribute points earned in total.</Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Streak</Text>
        <Text style={styles.streakBig}>
          🔥 {profile.streak} {profile.streak === 1 ? 'day' : 'days'}
        </Text>
        <ProgressBar ratio={milestone > 0 ? profile.streak / milestone : 0} />
        <Text style={styles.cardHint}>
          {milestone - profile.streak} more day{milestone - profile.streak === 1 ? '' : 's'} to the{' '}
          {milestone}-day milestone. Every 7 days is +25 XP, every 30 days is +150 XP.
        </Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Difficulty tuning</Text>
        <Text style={styles.cardHint}>
          MicroQuest adapts to you. Completing quests raises difficulty slowly; skipping lowers it
          quickly, so you never get asked for something you already rejected.
        </Text>
        {CATEGORIES.map((category) => {
          const pressure = profile.pressure[category.id];
          const ratio = (pressure - 1) / 2;
          const label = pressure < 1.5 ? 'Easy' : pressure < 2.3 ? 'Moderate' : 'Hard';
          return (
            <View key={category.id} style={styles.statBlock}>
              <View style={styles.statHeader}>
                <Text style={styles.statLabel}>
                  {category.icon} {category.label}
                </Text>
                <Text style={styles.statValue}>{label}</Text>
              </View>
              <ProgressBar ratio={ratio} color={CategoryColors[category.id]} height={6} />
            </View>
          );
        })}
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Recent quests</Text>
        {profile.history.length === 0 ? (
          <EmptyState title="No quests yet" body="Spin the wheel and your history will appear here." />
        ) : (
          profile.history.slice(0, 15).map((entry) => (
            <View key={entry.key} style={styles.historyRow}>
              <View style={styles.historyText}>
                <Text style={styles.historyTitle} numberOfLines={1}>
                  {entry.title}
                </Text>
                <Text style={[styles.historyCategory, { color: CategoryColors[entry.category] }]}>
                  {CATEGORIES.find((c) => c.id === entry.category)?.label}
                </Text>
              </View>
              <Text style={styles.historyXp}>+{entry.xp} XP</Text>
            </View>
          ))
        )}
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Testing</Text>
        {confirmingReset ? (
          <>
            <Text style={styles.cardHint}>
              This erases your level, XP, streak, attributes and quest history, and restores all
              daily spins. This cannot be undone.
            </Text>
            <Button
              label="Yes, reset everything"
              variant="danger"
              testID="reset-confirm"
              onPress={() => {
                resetProgress();
                setConfirmingReset(false);
              }}
            />
            <Button label="Cancel" variant="ghost" onPress={() => setConfirmingReset(false)} />
          </>
        ) : (
          <>
            <Text style={styles.cardHint}>
              Reset your profile to a fresh level 1 state and refill today&apos;s spins.
            </Text>
            <Button
              label="Reset test progress"
              variant="secondary"
              testID="reset-start"
              onPress={() => setConfirmingReset(true)}
            />
          </>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  levelBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 2,
    borderColor: Colors.gold,
    color: Colors.gold,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 48,
    fontFamily: Fonts.sans,
  },
  levelInfo: {
    flex: 1,
    gap: 2,
  },
  levelTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '800',
    fontFamily: Fonts.sans,
  },
  levelSub: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: Fonts.sans,
  },
  levelHint: {
    color: Colors.textMuted,
    fontSize: 12,
    fontFamily: Fonts.sans,
  },
  pillRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  cardTitle: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '800',
    fontFamily: Fonts.sans,
  },
  cardHint: {
    color: Colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    fontFamily: Fonts.sans,
  },
  statBlock: {
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    fontFamily: Fonts.sans,
  },
  statValue: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: '800',
    fontFamily: Fonts.sans,
  },
  streakBig: {
    color: Colors.text,
    fontSize: 24,
    fontWeight: '900',
    fontFamily: Fonts.sans,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  historyText: {
    flex: 1,
  },
  historyTitle: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Fonts.sans,
  },
  historyCategory: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: Fonts.sans,
  },
  historyXp: {
    color: Colors.gold,
    fontSize: 13,
    fontWeight: '800',
    fontFamily: Fonts.sans,
  },
  gold: {
    color: Colors.gold,
  },
});
