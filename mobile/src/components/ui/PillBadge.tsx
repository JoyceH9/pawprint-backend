import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

interface PillBadgeProps {
  label: string;
  style?: ViewStyle;
}

export function PillBadge({ label, style }: PillBadgeProps) {
  return (
    <View style={[styles.pill, style]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: '#f6f0ea',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#e2dcd6',
  },
  label: {
    fontSize: 12,
    color: '#5e5b57',
    fontFamily: 'BeVietnamPro_400Regular',
  },
});
