import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useProduct, useProductReviews } from '../../src/hooks/useProducts';
import { Product, ProductReview } from '../../src/types';
import { StarRating } from '../../src/components/ui/StarRating';
import { NutritionBar } from '../../src/components/products/NutritionBar';
import { ReviewCard } from '../../src/components/products/ReviewCard';
import { ReviewForm } from '../../src/components/products/ReviewForm';

const MOCK_PRODUCT: Product = {
  id: 1, name: '爱肯拿鸡肉无谷猫粮', brand: '爱肯拿', category: 'cat_food',
  image_url: 'https://picsum.photos/seed/catfood1/800/600',
  description: '爱肯拿鸡肉无谷配方，以新鲜鸡肉为第一成分，富含天然牛磺酸，不含谷物，适合对谷物敏感的猫咪。天然成分，优质蛋白，助力猫咪健康成长。',
  weight_spec: '1.8kg / 5.4kg', price_range: '¥120–¥320',
  ingredients_raw: '新鲜鸡肉（29%）、鸡肉粉、火鸡肉粉、鸡油（天然来源）、豌豆蛋白、鸡心、鸡肝、全蛋（脱水）、碳酸钙、氯化胆碱、维生素E、硫酸锌…',
  protein_percent: 35, fat_percent: 16, fiber_percent: 4, moisture_percent: 10, ash_percent: 7,
  function_tags_list: ['护肾', '肠胃友好', '皮毛亮泽'],
  ingredient_tags_list: ['无谷', '高蛋白', '无人工添加'],
  avg_rating: 4.5, review_count: 128, created_at: '2024-01-01',
};

const MOCK_REVIEWS: ProductReview[] = [
  { id: 1, product_id: 1, user_id: 1, user_email: 'bernice@example.com', rating: 5, title: '非常好！', content: '我家猫咪超爱吃，毛发也光泽了很多，强烈推荐无谷猫粮。', created_at: '2024-03-01' },
  { id: 2, product_id: 1, user_id: 2, user_email: 'joyce@example.com', rating: 4, title: '总体不错', content: '成分很干净，我家猫偶尔会挑食，但大部分时候都吃完了。', created_at: '2024-02-15' },
];

const NUTRITION_ITEMS = [
  { key: 'protein_percent' as const, label: '粗蛋白', color: '#feb246' },
  { key: 'fat_percent' as const, label: '粗脂肪', color: '#7dd3fc' },
  { key: 'fiber_percent' as const, label: '粗纤维', color: '#6ee7b7' },
  { key: 'moisture_percent' as const, label: '水分', color: '#93c5fd' },
  { key: 'ash_percent' as const, label: '灰分', color: '#d1cbc6' },
];

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [ingredientsOpen, setIngredientsOpen] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const { data: product, isLoading } = useProduct(Number(id));
  const { data: reviews } = useProductReviews(Number(id));

  const p: Product = product ?? MOCK_PRODUCT;
  const displayReviews: ProductReview[] = reviews ?? MOCK_REVIEWS;

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#805100" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      {/* Back button */}
      <View style={styles.backRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
      </View>

      {/* Hero image */}
      <Image
        source={{ uri: p.image_url ?? 'https://picsum.photos/seed/default/800/600' }}
        style={styles.heroImage}
        contentFit="cover"
      />

      <View style={styles.content}>
        {/* Brand + name */}
        <Text style={styles.brand}>{p.brand}</Text>
        <Text style={styles.name}>{p.name}</Text>

        {/* Spec + price badges */}
        <View style={styles.badgesRow}>
          {p.weight_spec && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{p.weight_spec}</Text>
            </View>
          )}
          {p.price_range && (
            <View style={[styles.badge, styles.priceBadge]}>
              <Text style={[styles.badgeText, styles.priceBadgeText]}>{p.price_range}</Text>
            </View>
          )}
        </View>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <StarRating rating={p.avg_rating} size={18} />
          <Text style={styles.ratingText}>{p.avg_rating.toFixed(1)} ({p.review_count} 条评价)</Text>
        </View>

        {/* Tags */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsScroll}>
          <View style={styles.tags}>
            {[...p.function_tags_list, ...p.ingredient_tags_list].map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Description */}
        {p.description && (
          <Text style={styles.description}>{p.description}</Text>
        )}

        {/* Ingredient analysis section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔬 成分分析</Text>

          {/* Nutrition bars */}
          <View style={styles.nutritionList}>
            {NUTRITION_ITEMS.map((item) => {
              const val = p[item.key];
              if (val === undefined || val === null) return null;
              return (
                <NutritionBar key={item.key} label={item.label} value={val} color={item.color} />
              );
            })}
          </View>

          {/* Raw ingredients collapsible */}
          {p.ingredients_raw && (
            <View style={styles.ingredientsContainer}>
              <TouchableOpacity
                style={styles.ingredientsToggle}
                onPress={() => setIngredientsOpen((v) => !v)}
                activeOpacity={0.7}
              >
                <Text style={styles.ingredientsToggleText}>
                  {ingredientsOpen ? '▲ 收起原料表' : '▼ 查看原料表'}
                </Text>
              </TouchableOpacity>
              {ingredientsOpen && (
                <Text style={styles.ingredientsText}>{p.ingredients_raw}</Text>
              )}
            </View>
          )}
        </View>

        {/* Reviews section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ 用户评价</Text>

          {/* Summary */}
          <View style={styles.reviewSummary}>
            <Text style={styles.avgRating}>{p.avg_rating.toFixed(1)}</Text>
            <View style={styles.reviewSummaryRight}>
              <StarRating rating={p.avg_rating} size={20} />
              <Text style={styles.reviewCount}>{p.review_count} 条评价</Text>
            </View>
          </View>

          {/* Review cards */}
          {displayReviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}

          {/* Write review */}
          {!showReviewForm ? (
            <TouchableOpacity
              style={styles.writeReviewBtn}
              onPress={() => setShowReviewForm(true)}
              activeOpacity={0.85}
            >
              <Text style={styles.writeReviewText}>✏️ 写评论</Text>
            </TouchableOpacity>
          ) : (
            <ReviewForm
              productId={p.id}
              onSuccess={() => setShowReviewForm(false)}
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#fbf5f0' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fbf5f0' },
  backRow: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 56 : 16,
    paddingBottom: 8,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backIcon: { fontSize: 18, color: '#805100' },
  backText: { fontSize: 14, fontWeight: '600', color: '#805100', fontFamily: 'NunitoSans_600SemiBold' },
  heroImage: { width: '100%', height: 240 },
  content: { padding: 20, gap: 16 },
  brand: { fontSize: 12, fontWeight: '700', color: '#805100', letterSpacing: 1, textTransform: 'uppercase', fontFamily: 'NunitoSans_700Bold' },
  name: { fontSize: 26, fontWeight: '800', color: '#302e2b', lineHeight: 34, fontFamily: 'Nunito_800ExtraBold' },
  badgesRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  badge: { backgroundColor: '#ece8e2', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  badgeText: { fontSize: 12, color: '#5e5b57', fontFamily: 'NunitoSans_400Regular' },
  priceBadge: { backgroundColor: 'rgba(254,178,70,0.2)' },
  priceBadgeText: { color: '#805100', fontWeight: '600', fontFamily: 'NunitoSans_600SemiBold' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  ratingText: { fontSize: 13, color: '#5e5b57', fontFamily: 'NunitoSans_400Regular' },
  tagsScroll: { marginHorizontal: -4 },
  tags: { flexDirection: 'row', gap: 6, paddingHorizontal: 4 },
  tag: { backgroundColor: '#ccfacc', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  tagText: { fontSize: 12, color: '#39613f', fontWeight: '500', fontFamily: 'NunitoSans_600SemiBold' },
  description: { fontSize: 14, color: '#5e5b57', lineHeight: 22, fontFamily: 'NunitoSans_400Regular' },
  section: { backgroundColor: '#f6f0ea', borderRadius: 16, padding: 16, gap: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#302e2b', fontFamily: 'Nunito_700Bold' },
  nutritionList: { gap: 10 },
  ingredientsContainer: { gap: 8 },
  ingredientsToggle: {},
  ingredientsToggleText: { fontSize: 13, fontWeight: '600', color: '#805100', fontFamily: 'NunitoSans_600SemiBold' },
  ingredientsText: { fontSize: 12, color: '#5e5b57', lineHeight: 20, borderLeftWidth: 2, borderLeftColor: '#e2dcd6', paddingLeft: 10, fontFamily: 'NunitoSans_400Regular' },
  reviewSummary: { flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: '#ffffff', borderRadius: 12, padding: 16 },
  avgRating: { fontSize: 40, fontWeight: '800', color: '#302e2b', fontFamily: 'Nunito_800ExtraBold' },
  reviewSummaryRight: { gap: 4 },
  reviewCount: { fontSize: 12, color: '#5e5b57', fontFamily: 'NunitoSans_400Regular' },
  writeReviewBtn: {
    backgroundColor: '#feb246', borderRadius: 30, paddingVertical: 14,
    alignItems: 'center', shadowColor: '#805100', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4,
  },
  writeReviewText: { fontSize: 15, fontWeight: '700', color: '#ffffff', fontFamily: 'Nunito_700Bold' },
});
