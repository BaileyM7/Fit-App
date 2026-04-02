import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { WorkoutStackParamList } from '../../navigation/types';
import type { PlanExercise, MuscleRegion } from '@gerk/shared';
import { useWorkout } from '../../hooks/useWorkout';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

type WorkoutPlanNav = NativeStackNavigationProp<WorkoutStackParamList, 'WorkoutPlan'>;

const MUSCLE_LABELS: Record<MuscleRegion, string> = {
  chest: 'Chest',
  back: 'Back',
  shoulders: 'Shoulders',
  arms: 'Arms',
  core: 'Core',
  legs: 'Legs',
};

function ExerciseCard({ exercise }: { exercise: PlanExercise }) {
  return (
    <View style={cardStyles.card}>
      <View style={cardStyles.header}>
        <Text style={cardStyles.name}>{exercise.name}</Text>
        <Text style={cardStyles.order}>#{exercise.orderIndex + 1}</Text>
      </View>
      <View style={cardStyles.details}>
        <View style={cardStyles.detail}>
          <Text style={cardStyles.detailValue}>
            {exercise.sets} x {exercise.reps}
          </Text>
          <Text style={cardStyles.detailLabel}>Sets x Reps</Text>
        </View>
        <View style={cardStyles.detail}>
          <Text style={cardStyles.detailValue}>{exercise.restSeconds}s</Text>
          <Text style={cardStyles.detailLabel}>Rest</Text>
        </View>
      </View>
      {exercise.notes ? (
        <Text style={cardStyles.notes}>{exercise.notes}</Text>
      ) : null}
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.surfaceLight,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    ...typography.h3,
    color: colors.text,
    flex: 1,
  },
  order: {
    ...typography.caption,
    color: colors.textMuted,
  },
  details: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  detail: {
    alignItems: 'center',
  },
  detailValue: {
    ...typography.label,
    color: colors.primary,
    fontSize: 16,
  },
  detailLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  notes: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
});

export function WorkoutPlanScreen(): React.JSX.Element {
  const navigation = useNavigation<WorkoutPlanNav>();
  const { activePlan, hasActivePlan, isLoading, fetchPlans } = useWorkout();

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  // Empty state
  if (!hasActivePlan || !activePlan) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <Text style={styles.emptyIcon}>💪</Text>
          <Text style={styles.emptyTitle}>No Active Plan</Text>
          <Text style={styles.emptySubtext}>
            Complete a body scan to get your personalized plan
          </Text>
          <TouchableOpacity
            style={styles.scanButton}
            activeOpacity={0.8}
            onPress={() => {
              // Navigate to scan tab
              // This depends on the parent navigator structure
            }}
          >
            <Text style={styles.scanButtonText}>Scan Now</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const exercises = [...activePlan.exercises].sort(
    (a, b) => a.orderIndex - b.orderIndex,
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Plan Header */}
        <Text style={styles.title}>{activePlan.title}</Text>

        {/* Focus Area Tags */}
        <View style={styles.focusPills}>
          {activePlan.focusAreas.map((area) => (
            <View key={area} style={styles.focusPill}>
              <Text style={styles.focusPillText}>{MUSCLE_LABELS[area]}</Text>
            </View>
          ))}
        </View>

        {/* Exercise Count */}
        <Text style={styles.exerciseCount}>
          {exercises.length} exercise{exercises.length !== 1 ? 's' : ''}
        </Text>

        {/* Exercise List */}
        {exercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </ScrollView>

      {/* Start Workout Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.startButton}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate('ActiveWorkout', { planId: activePlan.id })
          }
        >
          <Text style={styles.startButtonText}>Start Workout</Text>
        </TouchableOpacity>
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
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.md,
  },
  focusPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  focusPill: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  focusPillText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  exerciseCount: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  scanButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  scanButtonText: {
    ...typography.button,
    color: colors.white,
  },
  bottomBar: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceLight,
    backgroundColor: colors.background,
  },
  startButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    height: 52,
    justifyContent: 'center',
  },
  startButtonText: {
    ...typography.button,
    color: colors.white,
  },
});
