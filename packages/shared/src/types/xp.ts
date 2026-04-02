export type XPEventType =
  | 'workout_completed'
  | 'streak_bonus'
  | 'scan_completed'
  | 'level_up'
  | 'manual_adjustment';

export interface XPEvent {
  id: string;
  userId: string;
  sessionId: string | null;
  eventType: XPEventType;
  amount: number;
  verified: boolean;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}
