// File: src/shared/components/Input.tsx
import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View, Text } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string; // NEW: Optional error message
}

export function Input({ label, error, style, ...props }: InputProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const textColor = Colors[colorScheme].text;
  
  // If there's an error, make the border red. Otherwise, use standard color.
  const borderColor = error ? '#ff3b30' : textColor + '20'; 
  
  return (
    <View style={styles.container}>
      {label && <Text style={[styles.label, { color: textColor }]}>{label}</Text>}
      
      <TextInput
        style={[styles.input, { borderColor, color: textColor }, style]}
        placeholderTextColor={textColor + '50'}
        {...props}
      />
      
      {/* NEW: Render the error message below the input if it exists */}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  input: {
    height: 50,
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  errorText: {
    color: '#ff3b30', // iOS standard red
    fontSize: 12,
    marginTop: 4,
  },
});