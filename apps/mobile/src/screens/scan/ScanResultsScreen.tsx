import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ScanResultsScreen(): React.JSX.Element {
  // TODO: Display body composition results from AI analysis
  // TODO: Muscle group ratings (1-5) with visual indicators
  // TODO: Highlighted weak/focus areas
  // TODO: "Generate Workout Plan" CTA button
  // TODO: Poll for results if scan is still 'processing'

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan Results</Text>
      {/* TODO: Body composition display */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
