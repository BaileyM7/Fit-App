import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ActiveWorkoutScreen(): React.JSX.Element {
  // TODO: Step-by-step exercise flow
  // TODO: Current exercise display with set/rep tracker
  // TODO: Rest timer between sets
  // TODO: "Complete Set" button to log each set
  // TODO: "Finish Workout" button → complete session → award XP

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Active Workout</Text>
      {/* TODO: Exercise tracker */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
