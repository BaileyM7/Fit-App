import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ProgressDashboardScreen(): React.JSX.Element {
  // TODO: XP bar with current level and progress to next
  // TODO: Streak counter with flame icon
  // TODO: XP timeline chart (daily/weekly)
  // TODO: Muscle group progress over time (from scan history)
  // TODO: Before/after scan comparison

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Progress</Text>
      {/* TODO: Dashboard widgets */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
