import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ProfileScreen(): React.JSX.Element {
  // TODO: User avatar and display name
  // TODO: Account tier (Free / Pro) with upgrade CTA
  // TODO: Stats summary (total XP, level, total workouts)
  // TODO: Settings (notifications, privacy)
  // TODO: Logout button

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      {/* TODO: Profile content */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
