import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface StarRatingProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

export function StarRating({ rating, size = 16, interactive = false, onRatingChange }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={styles.container}>
      {stars.map((star) => {
        const filled = star <= Math.round(rating);
        const starChar = filled ? '★' : '☆';

        if (interactive && onRatingChange) {
          return (
            <TouchableOpacity
              key={star}
              onPress={() => onRatingChange(star)}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
            >
              <Text style={[styles.star, { fontSize: size, color: filled ? '#805100' : '#c4b89a' }]}>
                {starChar}
              </Text>
            </TouchableOpacity>
          );
        }

        return (
          <Text
            key={star}
            style={[styles.star, { fontSize: size, color: filled ? '#805100' : '#c4b89a' }]}
          >
            {starChar}
          </Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  star: {
    lineHeight: undefined,
  },
});
