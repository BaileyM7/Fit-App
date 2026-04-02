import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function SignUpScreen(): React.JSX.Element {
  // TODO: Display name + email + password form
  // TODO: Call authStore.signup() on submit
  // TODO: Navigate to Login

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      {/* TODO: Sign up form */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});
