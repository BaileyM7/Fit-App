import type { XPLevel } from '../types/user';

export interface LevelThreshold {
  level: number;
  name: XPLevel;
  minXp: number;
}

export const XP_LEVELS: LevelThreshold[] = [
  { level: 1, name: 'beginner', minXp: 0 },
  { level: 2, name: 'intermediate', minXp: 500 },
  { level: 3, name: 'advanced', minXp: 2000 },
  { level: 4, name: 'elite', minXp: 5000 },
  { level: 5, name: 'gerk', minXp: 10000 },
];

export const XP_AWARDS = {
  WORKOUT_COMPLETED: 50,
  SCAN_COMPLETED: 25,
  STREAK_BONUS_PER_DAY: 10,
} as const;
