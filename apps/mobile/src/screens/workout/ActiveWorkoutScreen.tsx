import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { WorkoutStackParamList } from '../../navigation/types';
import { useWorkout } from '../../hooks/useWorkout';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

type ActiveRoute = RouteProp<WorkoutStackParamList, 'ActiveWorkout'>;
type ActiveNav = NativeStackNavigationProp<WorkoutStackParamList, 'ActiveWorkout'>;

export function ActiveWorkoutScreen(): React.JSX.Element {
  const route = useRoute<ActiveRoute>();
  const navigation = useNavigation<ActiveNav>();
  const { activePlan, currentSession, startSession, completeSession } =
    useWorkout();

  const { planId } = route.params;

  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Start session on mount
  useEffect(() => {
    if (!currentSession) {
      startSession(planId).catch(() => {
        Alert.alert('Error', 'Failed to start workout session.');
      });
    }
  }, [planId, currentSession, startSession]);

  const exercises = activePlan?.exercises
    ? [...activePlan.exercises].sort((a, b) => a.orderIndex - b.orderIndex)
    : [];

  const currentExercise = exercises[exerciseIndex];
  const isLastExercise = exerciseIndex === exercises.length - 1;
  const isLastSet = currentExercise ? currentSet >= currentExercise.sets : false;

  // Rest timer
  useEffect(() => {
    if (isResting && restTime > 0) {
      timerRef.current = setInterval(() => {
        setRestTime((prev) => {
          if (prev <= 1) {
            setIsResting(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isResting, restTime]);

  const handleCompleteSet = useCallback(() => {
    if (!currentExercise) return;

    if (isLastSet) {
      // Move to next exercise or finish
      if (isLastExercise) {
        // Workout complete
        return;
      }
      setExerciseIndex((prev) => prev + 1);
      setCurrentSet(1);
    } else {
      // Start rest timer, then next set
      setIsResting(true);
      setRestTime(currentExercise.restSeconds);
      setCurrentSet((prev) => prev + 1);
    }
  }, [currentExercise, isLastSet, isLastExercise]);

  const handleNextExercise = useCallback(() => {
    if (isLastExercise) return;
    setExerciseIndex((prev) => prev + 1);
    setCurrentSet(1);
    setIsResting(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [isLastExercise]);

  const handleFinishWorkout = useCallback(() => {
    if (!currentSession) return;
    Alert.alert('Finish Workout', 'Are you sure you want to end this workout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Finish',
        style: 'destructive',
        onPress: async () => {
          try {
            await completeSession(currentSession.id);
            navigation.goBack();
          } catch {
            Alert.alert('Error', 'Failed to complete session.');
          }
        },
      },
    ]);
  }, [currentSession, completeSession, navigation]);

  // No exercises fallback
  if (exercises.length === 0 || !currentExercise) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <Text style={styles.emptyText}>No exercises in this plan.</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Progress Header */}
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>
            Exercise {exerciseIndex + 1} of {exercises.length}
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${((exerciseIndex + 1) / exercises.length) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* Current Exercise */}
        <Text style={styles.exerciseName}>{currentExercise.name}</Text>

        {/* Set Tracker */}
        <View style={styles.setTracker}>
          <Text style={styles.setText}>
            Set {currentSet} of {currentExercise.sets}
          </Text>
          <View style={styles.dots}>
            {Array.from({ length: currentExercise.sets }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i < currentSet ? styles.dotCompleted : styles.dotPending,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Rep Counter */}
        <View style={styles.repContainer}>
          <Text style={styles.repCount}>{currentExercise.reps}</Text>
          <Text style={styles.repLabel}>REPS</Text>
        </View>

        {/* Rest Timer */}
        {isResting && (
          <View style={styles.restContainer}>
            <View style={styles.restCircle}>
              <Text style={styles.restTime}>{formatTime(restTime)}</Text>
              <Text style={styles.restLabel}>REST</Text>
            </View>
          </View>
        )}

        {/* Exercise Instructions */}
        {currentExercise.notes ? (
          <View style={styles.instructionCard}>
            <Text style={styles.instructionLabel}>Instructions</Text>
            <Text style={styles.instructionText}>{currentExercise.notes}</Text>
          </View>
        ) : null}
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomBar}>
        {!isResting && (
          <TouchableOpacity
            style={styles.completeSetButton}
            onPress={handleCompleteSet}
            activeOpacity={0.8}
          >
            <Text style={styles.completeSetText}>
              {isLastSet ? 'Complete Final Set' : 'Complete Set'}
            </Text>
          </TouchableOpacity>
        )}

        <View style={styles.bottomActions}>
          {!isLastExercise && isLastSet && (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleNextExercise}
              activeOpacity={0.8}
            >
              <Text style={styles.nextButtonText}>Next Exercise</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.finishButton}
            onPress={handleFinishWorkout}
            activeOpacity={0.8}
          >
            <Text style={styles.finishButtonText}>
              {isLastExercise && isLastSet ? 'Finish Workout' : 'End Early'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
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
    paddingHorizontal: spacing.lg,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  backButton: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  backButtonText: {
    ...typography.button,
    color: colors.text,
  },
  progressHeader: {
    marginBottom: spacing.xl,
  },
  progressLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.surfaceLight,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  exerciseName: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  setTracker: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  setText: {
    ...typography.h3,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  dots: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dotCompleted: {
    backgroundColor: colors.primary,
  },
  dotPending: {
    backgroundColor: colors.surfaceLight,
  },
  repContainer: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.xl,
    marginBottom: spacing.lg,
  },
  repCount: {
    fontSize: 64,
    fontWeight: '900',
    color: colors.primary,
    lineHeight: 72,
  },
  repLabel: {
    ...typography.label,
    color: colors.textSecondary,
    letterSpacing: 2,
    marginTop: spacing.xs,
  },
  restContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  restCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 4,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  restTime: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.primary,
  },
  restLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    letterSpacing: 2,
    marginTop: spacing.xs,
  },
  instructionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.surfaceLight,
  },
  instructionLabel: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  instructionText: {
    ...typography.body,
    color: colors.text,
  },
  bottomBar: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceLight,
    backgroundColor: colors.background,
    gap: spacing.md,
  },
  completeSetButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    height: 52,
    justifyContent: 'center',
  },
  completeSetText: {
    ...typography.button,
    color: colors.white,
  },
  bottomActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  nextButton: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  nextButtonText: {
    ...typography.button,
    color: colors.primary,
  },
  finishButton: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.surfaceLight,
  },
  finishButtonText: {
    ...typography.button,
    color: colors.textSecondary,
  },
});
