import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function LoginScreen(): React.JSX.Element {
  // TODO: Email + password form
  // TODO: Social login buttons (Google, Apple)
  // TODO: Navigate to SignUp
  // TODO: Call authStore.login() on submit

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gerk</Text>
      <Text style={styles.subtitle}>Earn every rep.</Text>
      {/* TODO: Login form */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 8 },
});
