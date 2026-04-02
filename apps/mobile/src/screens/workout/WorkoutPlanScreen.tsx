import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function WorkoutPlanScreen(): React.JSX.Element {
  // TODO: Display active workout plan with exercises
  // TODO: Each exercise shows: name, sets x reps, rest time
  // TODO: "Start Workout" button → navigate to ActiveWorkout
  // TODO: Handle no active plan state → prompt to scan first

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Plan</Text>
      {/* TODO: Exercise list */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
