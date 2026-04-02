export type XPLevel = 'beginner' | 'intermediate' | 'advanced' | 'elite' | 'gerk';

export type UserTier = 'free' | 'pro';

export interface User {
  id: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  tier: UserTier;
  totalXp: number;
  level: XPLevel;
  currentStreak: number;
  longestStreak: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserStats {
  userId: string;
  totalXp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  lastWorkoutAt: string | null;
  updatedAt: string;
}
