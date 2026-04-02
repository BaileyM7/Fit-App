import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { ScanStackParamList } from '../../navigation/types';
import type { ScanType } from '@gerk/shared';
import { useScan } from '../../hooks/useScan';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

type ScanCameraNav = NativeStackNavigationProp<ScanStackParamList, 'ScanCamera'>;

export function ScanCameraScreen(): React.JSX.Element {
  const navigation = useNavigation<ScanCameraNav>();
  const { startScan, isLoading } = useScan();

  const [scanType, setScanType] = useState<ScanType>('front');

  const handleTakePhoto = async () => {
    // Phase 2: Replace with actual camera capture
    // For now, simulate picking an image
    const simulatedUri = 'file://simulated-scan-photo.jpg';
    try {
      await startScan(simulatedUri, scanType);
      // After upload, navigate to results
      // The scan store will have the currentScan with its ID
      Alert.alert(
        'Scan Uploaded',
        'Your scan is being processed. Navigating to results...',
        [
          {
            text: 'View Results',
            onPress: () => {
              // In real usage, currentScan.id would be used
              navigation.navigate('ScanResults', { scanId: 'pending' });
            },
          },
        ],
      );
    } catch {
      Alert.alert('Error', 'Failed to upload scan. Please try again.');
    }
  };

  const handleGallery = () => {
    // Phase 2: Implement image picker from gallery
    Alert.alert(
      'Coming Soon',
      'Gallery picker will be available in a future update.',
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <Text style={styles.header}>Body Scan</Text>

        {/* Camera Preview Placeholder */}
        <View style={styles.cameraPreview}>
          <View style={styles.cameraPlaceholder}>
            <Text style={styles.cameraIcon}>📷</Text>
            <Text style={styles.cameraText}>Camera Preview</Text>
            <Text style={styles.cameraSubtext}>
              Phase 2: Live camera feed
            </Text>
          </View>
        </View>

        {/* Instructions */}
        <Text style={styles.instructions}>
          Stand in good lighting, arms slightly away from body
        </Text>

        {/* Front / Side Toggle */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              scanType === 'front' && styles.toggleActive,
            ]}
            onPress={() => setScanType('front')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.toggleText,
                scanType === 'front' && styles.toggleTextActive,
              ]}
            >
              Front
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              scanType === 'side' && styles.toggleActive,
            ]}
            onPress={() => setScanType('side')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.toggleText,
                scanType === 'side' && styles.toggleTextActive,
              ]}
            >
              Side
            </Text>
          </TouchableOpacity>
        </View>

        {/* Take Photo Button */}
        <TouchableOpacity
          style={[styles.captureButton, isLoading && styles.captureDisabled]}
          onPress={handleTakePhoto}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <View style={styles.captureInner} />
        </TouchableOpacity>

        {/* Gallery Link */}
        <TouchableOpacity onPress={handleGallery} style={styles.galleryLink}>
          <Text style={styles.galleryText}>Choose from Gallery</Text>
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
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  header: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.md,
  },
  cameraPreview: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  cameraPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.surfaceLight,
    borderStyle: 'dashed',
    borderRadius: borderRadius.xl,
    margin: spacing.xs,
  },
  cameraIcon: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  cameraText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  cameraSubtext: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  instructions: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    padding: spacing.xs,
    marginBottom: spacing.lg,
  },
  toggleButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.full,
  },
  toggleActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    ...typography.label,
    color: colors.textSecondary,
  },
  toggleTextActive: {
    color: colors.white,
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  captureDisabled: {
    opacity: 0.5,
  },
  captureInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
  },
  galleryLink: {
    paddingVertical: spacing.sm,
  },
  galleryText: {
    ...typography.bodySmall,
    color: colors.primary,
  },
});
