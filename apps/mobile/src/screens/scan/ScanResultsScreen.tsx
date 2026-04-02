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
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { ScanStackParamList } from '../../navigation/types';
import type { MuscleRegion } from '@gerk/shared';
import { useScan } from '../../hooks/useScan';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

type ResultsRoute = RouteProp<ScanStackParamList, 'ScanResults'>;
type ResultsNav = NativeStackNavigationProp<ScanStackParamList, 'ScanResults'>;

const MUSCLE_LABELS: Record<MuscleRegion, string> = {
  chest: 'Chest',
  back: 'Back',
  shoulders: 'Shoulders',
  arms: 'Arms',
  core: 'Core',
  legs: 'Legs',
};

function RatingBar({ rating, isFocus }: { rating: number; isFocus: boolean }) {
  return (
    <View style={ratingStyles.container}>
      {[1, 2, 3, 4, 5].map((i) => (
        <View
          key={i}
          style={[
            ratingStyles.bar,
            i <= rating
              ? isFocus
                ? ratingStyles.barFilledFocus
                : ratingStyles.barFilled
              : ratingStyles.barEmpty,
          ]}
        />
      ))}
    </View>
  );
}

const ratingStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 3,
    marginTop: spacing.xs,
  },
  bar: {
    height: 6,
    flex: 1,
    borderRadius: 3,
  },
  barFilled: {
    backgroundColor: colors.success,
  },
  barFilledFocus: {
    backgroundColor: colors.primary,
  },
  barEmpty: {
    backgroundColor: colors.surfaceLight,
  },
});

export function ScanResultsScreen(): React.JSX.Element {
  const route = useRoute<ResultsRoute>();
  const navigation = useNavigation<ResultsNav>();
  const { currentScan, isProcessing, isCompleted, isFailed, error, fetchScanById } =
    useScan();

  const { scanId } = route.params;

  useEffect(() => {
    if (scanId && scanId !== 'pending') {
      fetchScanById(scanId);
    }
  }, [scanId, fetchScanById]);

  // Loading / processing state
  if (isProcessing || (!isCompleted && !isFailed && !error)) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.processingText}>Analyzing your scan...</Text>
          <Text style={styles.processingSubtext}>
            Our AI is assessing your physique
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error / failed state
  if (isFailed || error) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <Text style={styles.errorIcon}>!</Text>
          <Text style={styles.errorText}>Scan Failed</Text>
          <Text style={styles.errorSubtext}>
            {error || 'Something went wrong. Please try again.'}
          </Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const results = currentScan?.results;
  if (!results) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  const confidencePercent = Math.round(results.confidence * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <Text style={styles.header}>Scan Results</Text>

        {/* Body Fat Estimate */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Estimated Body Fat</Text>
          <Text style={styles.bodyFatValue}>
            {results.overallBodyFatEstimate}
          </Text>
          <View style={styles.confidenceRow}>
            <Text style={styles.confidenceText}>
              Confidence: {confidencePercent}%
            </Text>
            <View style={styles.confidenceBar}>
              <View
                style={[
                  styles.confidenceFill,
                  { width: `${confidencePercent}%` },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Focus Areas */}
        {results.focusAreas.length > 0 && (
          <View style={styles.focusSection}>
            <Text style={styles.sectionTitle}>Focus Areas</Text>
            <View style={styles.focusPills}>
              {results.focusAreas.map((area) => (
                <View key={area} style={styles.focusPill}>
                  <Text style={styles.focusPillText}>
                    {MUSCLE_LABELS[area]}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Muscle Group Grid */}
        <Text style={styles.sectionTitle}>Muscle Assessment</Text>
        <View style={styles.muscleGrid}>
          {(Object.keys(results.muscleGroups) as MuscleRegion[]).map(
            (region) => {
              const assessment = results.muscleGroups[region];
              const isFocus = results.focusAreas.includes(region);
              return (
                <View
                  key={region}
                  style={[styles.muscleCard, isFocus && styles.muscleCardFocus]}
                >
                  <Text style={styles.muscleName}>
                    {MUSCLE_LABELS[region]}
                  </Text>
                  <RatingBar rating={assessment.rating} isFocus={isFocus} />
                  <Text style={styles.muscleNote}>{assessment.note}</Text>
                  {isFocus && (
                    <Text style={styles.focusBadge}>FOCUS</Text>
                  )}
                </View>
              );
            },
          )}
        </View>

        {/* Generate Plan CTA */}
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.8}
          onPress={() => {
            // Navigate back or to workout tab — plan generation is handled there
            navigation.goBack();
          }}
        >
          <Text style={styles.ctaText}>Generate Workout Plan</Text>
        </TouchableOpacity>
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
    paddingHorizontal: spacing.lg,
  },
  header: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  processingText: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.lg,
  },
  processingSubtext: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  errorIcon: {
    fontSize: 48,
    fontWeight: '700',
    color: colors.error,
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: colors.error,
    textAlign: 'center',
    lineHeight: 58,
    marginBottom: spacing.md,
  },
  errorText: {
    ...typography.h3,
    color: colors.error,
  },
  errorSubtext: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  retryButton: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
  retryText: {
    ...typography.button,
    color: colors.text,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  cardLabel: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  bodyFatValue: {
    ...typography.h1,
    color: colors.primary,
    fontSize: 40,
    marginBottom: spacing.md,
  },
  confidenceRow: {
    gap: spacing.sm,
  },
  confidenceText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  confidenceBar: {
    height: 6,
    backgroundColor: colors.surfaceLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  focusSection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  focusPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  focusPill: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  focusPillText: {
    ...typography.label,
    color: colors.white,
  },
  muscleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  muscleCard: {
    width: '47%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.surfaceLight,
  },
  muscleCardFocus: {
    borderColor: colors.primary,
  },
  muscleName: {
    ...typography.label,
    color: colors.text,
  },
  muscleNote: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  focusBadge: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  ctaButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    height: 52,
    justifyContent: 'center',
  },
  ctaText: {
    ...typography.button,
    color: colors.white,
  },
});
