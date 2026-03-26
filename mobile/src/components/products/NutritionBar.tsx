import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

interface NutritionBarProps {
  label: string;
  value: number;
  color: string;
  maxValue?: number;
}

export function NutritionBar({ label, value, color, maxValue = 100 }: NutritionBarProps) {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: Math.min(value / maxValue, 1),
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [value, maxValue]);

  return (
    <View style={styles.container}>
      <Text style={styles.label} numberOfLines={1}>{label}</Text>
      <View style={styles.barContainer}>
        <View style={styles.barBackground}>
          <Animated.View
            style={[
              styles.barFill,
              {
                backgroundColor: color,
                width: animatedWidth.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
      </View>
      <Text style={styles.value}>{value}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  label: {
    width: 70,
    fontSize: 12,
    color: '#5e5b57',
    fontFamily: 'BeVietnamPro_400Regular',
  },
  barContainer: {
    flex: 1,
  },
  barBackground: {
    height: 8,
    backgroundColor: '#e2dcd6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    borderRadius: 4,
  },
  value: {
    width: 40,
    fontSize: 12,
    color: '#302e2b',
    fontFamily: 'BeVietnamPro_500Medium',
    textAlign: 'right',
  },
});
