import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

interface PillBadgeProps {
  label: string;
  backgroundColor?: string;
  textColor?: string;
  style?: object;
}

export function PillBadge({
  label,
  backgroundColor = 'rgba(255, 255, 255, 0.3)',
  textColor = '#ffffff',
  style,
}: PillBadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor }, style]}>
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_500Medium',
  },
});
