import { useXPStore } from '../stores/xpStore';
import { XP_LEVELS } from '@gerk/shared';

export function useXP() {
  const { stats, events, isLoading, error, fetchStats, fetchEvents, fetchTimeline } =
    useXPStore();

  const currentLevel = XP_LEVELS.find((l) => l.level === (stats?.level ?? 1));
  const nextLevel = XP_LEVELS.find((l) => l.level === (stats?.level ?? 1) + 1);

  const xpToNextLevel = nextLevel ? nextLevel.minXp - (stats?.totalXp ?? 0) : 0;
  const progressPercent = nextLevel
    ? ((stats?.totalXp ?? 0) - (currentLevel?.minXp ?? 0)) /
      (nextLevel.minXp - (currentLevel?.minXp ?? 0))
    : 1;

  return {
    stats,
    events,
    isLoading,
    error,
    currentLevel,
    nextLevel,
    xpToNextLevel,
    progressPercent,
    fetchStats,
    fetchEvents,
    fetchTimeline,
  };
}
