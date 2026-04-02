import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useXP } from '../../hooks/useXP';
import type { XPEventType } from '@gerk/shared';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const EVENT_LABELS: Record<XPEventType, string> = {
  workout_completed: 'Workout Completed',
  streak_bonus: 'Streak Bonus',
  scan_completed: 'Scan Completed',
  level_up: 'Level Up',
  manual_adjustment: 'Adjustment',
};

export function ProgressDashboardScreen(): React.JSX.Element {
  const {
    stats,
    events,
    isLoading,
    currentLevel,
    nextLevel,
    xpToNextLevel,
    progressPercent,
    fetchStats,
    fetchEvents,
  } = useXP();

  useEffect(() => {
    fetchStats();
    fetchEvents();
  }, [fetchStats, fetchEvents]);

  if (isLoading && !stats) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  const levelName = currentLevel?.name ?? 'beginner';
  const displayLevel = levelName.charAt(0).toUpperCase() + levelName.slice(1);
  const progressWidth = Math.min(Math.max(progressPercent, 0), 1) * 100;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.header}>Progress</Text>

        {/* XP Progress Bar */}
        <View style={styles.xpCard}>
          <View style={styles.xpHeader}>
            <Text style={styles.levelName}>{displayLevel}</Text>
            <Text style={styles.levelNumber}>
              Lv. {currentLevel?.level ?? 1}
            </Text>
          </View>
          <View style={styles.xpBarContainer}>
            <View style={styles.xpBarBg}>
              <View
                style={[styles.xpBarFill, { width: `${progressWidth}%` }]}
              />
            </View>
          </View>
          <Text style={styles.xpToNext}>
            {nextLevel
              ? `${xpToNextLevel} XP to next level`
              : 'Max level reached'}
          </Text>
        </View>

        {/* Streak Counter */}
        <View style={styles.streakCard}>
          <Text style={styles.streakEmoji}>🔥</Text>
          <View style={styles.streakInfo}>
            <Text style={styles.streakCount}>
              {stats?.currentStreak ?? 0} day streak
            </Text>
            <Text style={styles.streakBest}>
              Best: {stats?.longestStreak ?? 0} days
            </Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats?.totalXp ?? 0}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {events.filter((e) => e.eventType === 'workout_completed').length}
            </Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {currentLevel?.level ?? 1}
            </Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {events.length === 0 ? (
          <View style={styles.emptyActivity}>
            <Text style={styles.emptyText}>
              No activity yet. Complete a workout to earn XP!
            </Text>
          </View>
        ) : (
          events.slice(0, 10).map((event) => (
            <View key={event.id} style={styles.activityItem}>
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityType}>
                  {EVENT_LABELS[event.eventType]}
                </Text>
                <Text style={styles.activityDate}>
                  {new Date(event.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <Text style={styles.activityXp}>+{event.amount} XP</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  xpCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelName: {
    ...typography.h3,
    color: colors.primary,
  },
  levelNumber: {
    ...typography.label,
    color: colors.textSecondary,
  },
  xpBarContainer: {
    marginBottom: spacing.sm,
  },
  xpBarBg: {
    height: 10,
    backgroundColor: colors.surfaceLight,
    borderRadius: 5,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  xpToNext: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  streakCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  streakEmoji: {
    fontSize: 40,
  },
  streakInfo: {
    flex: 1,
  },
  streakCount: {
    ...typography.h3,
    color: colors.text,
  },
  streakBest: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
  },
  statValue: {
    ...typography.h2,
    color: colors.primary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  emptyActivity: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  activityContent: {
    flex: 1,
  },
  activityType: {
    ...typography.label,
    color: colors.text,
  },
  activityDate: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  activityXp: {
    ...typography.label,
    color: colors.primary,
  },
});
