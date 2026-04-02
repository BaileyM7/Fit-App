import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ScanCameraScreen(): React.JSX.Element {
  // TODO: Camera viewfinder with body outline overlay
  // TODO: Front/side toggle
  // TODO: Capture button → upload to API
  // TODO: Gallery picker fallback
  // TODO: Navigate to ScanResults on success

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Body Scan</Text>
      <Text style={styles.hint}>Take a front or side photo for AI analysis</Text>
      {/* TODO: Camera component */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
  hint: { fontSize: 14, color: '#666', marginTop: 8 },
});
