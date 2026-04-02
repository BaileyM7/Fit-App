import type { NavigatorScreenParams } from '@react-navigation/native';

// Auth stack screens
export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

// Main tab screens
export type MainTabParamList = {
  ScanTab: NavigatorScreenParams<ScanStackParamList>;
  WorkoutTab: NavigatorScreenParams<WorkoutStackParamList>;
  ProgressTab: undefined;
  ProfileTab: undefined;
};

// Scan stack (nested in tab)
export type ScanStackParamList = {
  ScanCamera: undefined;
  ScanResults: { scanId: string };
};

// Workout stack (nested in tab)
export type WorkoutStackParamList = {
  WorkoutPlan: undefined;
  ActiveWorkout: { planId: string };
};

// Root navigator
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
