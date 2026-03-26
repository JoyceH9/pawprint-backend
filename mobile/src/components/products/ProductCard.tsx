import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { ProductListItem } from '../../types';
import { StarRating } from '../ui/StarRating';

interface ProductCardProps {
  product: ProductListItem;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const allTags = [...product.function_tags_list, ...product.ingredient_tags_list];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image
        source={{ uri: product.image_url || 'https://picsum.photos/seed/default/400/300' }}
        style={styles.image}
        contentFit="cover"
      />
      <View style={styles.content}>
        <Text style={styles.brand} numberOfLines={1}>{product.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>

        {allTags.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tagsScroll}
            contentContainerStyle={styles.tagsContainer}
          >
            {allTags.slice(0, 4).map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </ScrollView>
        )}

        <View style={styles.footer}>
          <StarRating rating={product.avg_rating} size={14} />
          <Text style={styles.reviewCount}>({product.review_count})</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#f6f0ea',
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  content: {
    padding: 12,
    gap: 4,
  },
  brand: {
    fontSize: 11,
    color: '#805100',
    fontFamily: 'BeVietnamPro_500Medium',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 13,
    color: '#302e2b',
    fontFamily: 'BeVietnamPro_600SemiBold',
    lineHeight: 18,
    marginTop: 2,
  },
  tagsScroll: {
    marginTop: 6,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  tag: {
    backgroundColor: '#ccfacc',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 10,
    color: '#39613f',
    fontFamily: 'BeVietnamPro_500Medium',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  reviewCount: {
    fontSize: 11,
    color: '#5e5b57',
    fontFamily: 'BeVietnamPro_400Regular',
  },
});
