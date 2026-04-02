// File: src/shared/components/Button.tsx
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

// Standardized props for all buttons in the app
interface ButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
}

export function Button({ title, loading = false, style, disabled, ...props }: ButtonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: Colors[colorScheme].tint }, // Uses active tint color from constants
        style,
        (disabled || loading) && styles.disabled, // Merges styles when disabled or loading
      ]}
      disabled={disabled || loading}
      activeOpacity={0.7} // Visual feedback on tap (similar to SwiftUI's pressed style)
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#fff" /> // Shows spinner instead of text when loading
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabled: {
    opacity: 0.5, // Gray out effect
  },
});