import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface FilterBarProps {
  selectedCategory: string;
  selectedBrand: string;
  selectedFunctionTag: string;
  selectedIngredientTag: string;
  onFilterChange: (filters: {
    category?: string;
    brand?: string;
    functionTag?: string;
    ingredientTag?: string;
  }) => void;
  brands?: string[];
  functionTags?: string[];
  ingredientTags?: string[];
}

export function FilterBar({
  selectedCategory,
  selectedBrand,
  selectedFunctionTag,
  selectedIngredientTag,
  onFilterChange,
  brands = [],
  functionTags = [],
  ingredientTags = [],
}: FilterBarProps) {
  const categories = [
    { value: 'cat_food', label: '猫粮' },
    { value: 'cat_treats', label: '猫零食' },
  ];

  return (
    <View style={styles.container}>
      {/* Category toggle row */}
      <View style={styles.categoryRow}>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.value;
          if (isActive) {
            return (
              <LinearGradient
                key={cat.value}
                colors={['#fec96a', '#feb246', '#f09d20']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.categoryPillActive}
              >
                <TouchableOpacity
                  style={styles.categoryPillInner}
                  onPress={() => onFilterChange({ category: cat.value })}
                  activeOpacity={0.85}
                >
                  <Text style={styles.categoryTextActive}>{cat.label}</Text>
                </TouchableOpacity>
              </LinearGradient>
            );
          }
          return (
            <TouchableOpacity
              key={cat.value}
              style={styles.categoryPillInactive}
              onPress={() => onFilterChange({ category: cat.value })}
              activeOpacity={0.7}
            >
              <Text style={styles.categoryTextInactive}>{cat.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Brand chips row */}
      {brands.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}
          style={styles.chipsScroll}
        >
          {brands.map((brand) => {
            const isActive = selectedBrand === brand;
            return (
              <TouchableOpacity
                key={brand}
                style={[styles.chip, isActive ? styles.chipActive : styles.chipInactive]}
                onPress={() => onFilterChange({ brand: isActive ? '' : brand })}
                activeOpacity={0.7}
              >
                <Text style={[styles.chipText, isActive ? styles.chipTextActive : styles.chipTextInactive]}>
                  {brand}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}

      {/* Function tags row */}
      {functionTags.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}
          style={styles.chipsScroll}
        >
          {functionTags.map((tag) => {
            const isActive = selectedFunctionTag === tag;
            return (
              <TouchableOpacity
                key={tag}
                style={[styles.chip, isActive ? styles.chipActive : styles.chipInactive]}
                onPress={() => onFilterChange({ functionTag: isActive ? '' : tag })}
                activeOpacity={0.7}
              >
                <Text style={[styles.chipText, isActive ? styles.chipTextActive : styles.chipTextInactive]}>
                  {tag}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryPillActive: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  categoryPillInner: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTextActive: {
    fontSize: 14,
    color: '#805100',
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  categoryPillInactive: {
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#ede8e2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTextInactive: {
    fontSize: 14,
    color: '#302e2b',
    fontFamily: 'BeVietnamPro_400Regular',
  },
  chipsScroll: {
    flexShrink: 0,
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 16,
  },
  chip: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipActive: {
    backgroundColor: '#ccfacc',
  },
  chipInactive: {
    backgroundColor: '#ede8e2',
  },
  chipText: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
  },
  chipTextActive: {
    color: '#39613f',
  },
  chipTextInactive: {
    color: '#5e5b57',
  },
});
