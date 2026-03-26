import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useProducts } from '../../src/hooks/useProducts';
import { ProductListItem } from '../../src/types';
import { ProductCard } from '../../src/components/products/ProductCard';
import { FilterBar } from '../../src/components/products/FilterBar';

const MOCK_PRODUCTS: ProductListItem[] = [
  {
    id: 1, name: '爱肯拿鸡肉无谷猫粮', brand: '爱肯拿', category: 'cat_food',
    image_url: 'https://picsum.photos/seed/catfood1/400/300',
    avg_rating: 4.5, review_count: 128,
    function_tags_list: ['护肾', '肠胃友好'], ingredient_tags_list: ['无谷', '高蛋白'],
  },
  {
    id: 2, name: '皇家肾脏处方粮 RF23', brand: '皇家', category: 'cat_food',
    image_url: 'https://picsum.photos/seed/catfood2/400/300',
    avg_rating: 4.2, review_count: 89,
    function_tags_list: ['护肾', '低磷'], ingredient_tags_list: ['处方粮'],
  },
  {
    id: 3, name: '冻干鸡肉猫咪零食', brand: '麦富迪', category: 'cat_treats',
    image_url: 'https://picsum.photos/seed/cattreats1/400/300',
    avg_rating: 4.8, review_count: 256,
    function_tags_list: ['补充营养'], ingredient_tags_list: ['纯肉', '无添加', '冻干'],
  },
  {
    id: 4, name: '洁牙棒猫咪磨牙零食', brand: '伯纳天纯', category: 'cat_treats',
    image_url: 'https://picsum.photos/seed/cattreats2/400/300',
    avg_rating: 3.9, review_count: 45,
    function_tags_list: ['口腔护理'], ingredient_tags_list: ['低盐', '无糖'],
  },
  {
    id: 5, name: '希尔斯c/d泌尿护理处方粮', brand: '希尔斯', category: 'cat_food',
    image_url: 'https://picsum.photos/seed/catfood3/400/300',
    avg_rating: 4.6, review_count: 312,
    function_tags_list: ['泌尿护理', '低镁'], ingredient_tags_list: ['处方粮'],
  },
  {
    id: 6, name: '汪喵星球冻干生骨肉', brand: '汪喵星球', category: 'cat_treats',
    image_url: 'https://picsum.photos/seed/cattreats3/400/300',
    avg_rating: 4.7, review_count: 189,
    function_tags_list: ['补充营养', '天然'], ingredient_tags_list: ['纯肉', '冻干'],
  },
];

export default function ProductsScreen() {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');
  const [q, setQ] = useState('');
  const [filters, setFilters] = useState<{
    category?: string;
    brand?: string;
    functionTag?: string;
    ingredientTag?: string;
  }>({});

  const { data: products, isLoading } = useProducts({
    category: filters.category,
    brand: filters.brand,
    function_tag: filters.functionTag,
    ingredient_tag: filters.ingredientTag,
    q: q || undefined,
  });

  const displayProducts: ProductListItem[] = products ?? MOCK_PRODUCTS.filter((p) => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.functionTag && !p.function_tags_list.includes(filters.functionTag)) return false;
    if (filters.ingredientTag && !p.ingredient_tags_list.includes(filters.ingredientTag)) return false;
    if (q) {
      const lower = q.toLowerCase();
      if (!p.name.toLowerCase().includes(lower) && !p.brand.toLowerCase().includes(lower)) return false;
    }
    return true;
  });

  const mockFunctionTags = [...new Set(MOCK_PRODUCTS.flatMap((p) => p.function_tags_list))];
  const mockIngredientTags = [...new Set(MOCK_PRODUCTS.flatMap((p) => p.ingredient_tags_list))];
  const mockBrands = [...new Set(MOCK_PRODUCTS.map((p) => p.brand))];

  const handleSearch = useCallback((text: string) => {
    setSearchText(text);
    const timer = setTimeout(() => setQ(text), 500);
    return () => clearTimeout(timer);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: ProductListItem }) => (
      <View style={styles.cardWrapper}>
        <ProductCard product={item} onPress={() => router.push(`/product/${item.id}` as never)} />
      </View>
    ),
    [router]
  );

  const ListHeader = (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>产品分析</Text>
        <Text style={styles.subtitle}>为你的猫咪找到最适合的食品</Text>
      </View>
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          value={searchText}
          onChangeText={handleSearch}
          placeholder="搜索产品名称或品牌…"
          placeholderTextColor="#9c9790"
          style={styles.searchInput}
          returnKeyType="search"
          onSubmitEditing={() => setQ(searchText)}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => { setSearchText(''); setQ(''); }}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
      <FilterBar
        selectedCategory={filters.category ?? ''}
        selectedBrand={filters.brand ?? ''}
        selectedFunctionTag={filters.functionTag ?? ''}
        selectedIngredientTag={filters.ingredientTag ?? ''}
        onFilterChange={setFilters}
        brands={mockBrands}
        functionTags={mockFunctionTags}
        ingredientTags={mockIngredientTags}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={displayProducts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={
          isLoading ? null : (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>🐾</Text>
              <Text style={styles.emptyText}>没有找到相关产品</Text>
              <Text style={styles.emptySubtext}>换个关键词试试？</Text>
            </View>
          )
        }
        ListFooterComponent={
          isLoading ? (
            <View style={styles.loader}>
              <ActivityIndicator color="#805100" />
            </View>
          ) : null
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fbf5f0' },
  header: { paddingHorizontal: 16, paddingTop: Platform.OS === 'android' ? 16 : 4, gap: 16, paddingBottom: 8 },
  titleRow: { gap: 2 },
  title: { fontSize: 32, fontWeight: '800', color: '#302e2b', fontFamily: 'Nunito_800ExtraBold' },
  subtitle: { fontSize: 14, color: '#5e5b57', fontFamily: 'NunitoSans_400Regular' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#ece8e2', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10,
  },
  searchIcon: { fontSize: 16 },
  searchInput: { flex: 1, fontSize: 14, color: '#302e2b', fontFamily: 'NunitoSans_400Regular' },
  clearBtn: { fontSize: 14, color: '#5e5b57', paddingLeft: 4 },
  list: { paddingBottom: 120 },
  row: { paddingHorizontal: 16, gap: 12, marginBottom: 12 },
  cardWrapper: { flex: 1 },
  empty: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyEmoji: { fontSize: 48 },
  emptyText: { fontSize: 16, fontWeight: '600', color: '#302e2b', fontFamily: 'Nunito_700Bold' },
  emptySubtext: { fontSize: 13, color: '#5e5b57', fontFamily: 'NunitoSans_400Regular' },
  loader: { padding: 20, alignItems: 'center' },
});
