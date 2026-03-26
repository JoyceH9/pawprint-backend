import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProducts, useProductMeta } from '../hooks/useProducts'
import type { ProductListItem } from '../types'
import ProductCard from '../components/products/ProductCard'
import FilterBar from '../components/products/FilterBar'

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
    function_tags_list: ['护肾', '低磷'], ingredient_tags_list: ['处方粮', '低蛋白'],
  },
  {
    id: 3, name: '冻干鸡肉猫咪零食', brand: '麦富迪', category: 'cat_treats',
    image_url: 'https://picsum.photos/seed/cattreats1/400/300',
    avg_rating: 4.8, review_count: 256,
    function_tags_list: ['补充营养', '奖励训练'], ingredient_tags_list: ['纯肉', '无添加', '冻干'],
  },
  {
    id: 4, name: '洁牙棒猫咪磨牙零食', brand: '伯纳天纯', category: 'cat_treats',
    image_url: 'https://picsum.photos/seed/cattreats2/400/300',
    avg_rating: 3.9, review_count: 45,
    function_tags_list: ['口腔护理', '磨牙'], ingredient_tags_list: ['低盐', '无糖'],
  },
  {
    id: 5, name: '希尔斯c/d泌尿护理处方粮', brand: '希尔斯', category: 'cat_food',
    image_url: 'https://picsum.photos/seed/catfood3/400/300',
    avg_rating: 4.6, review_count: 312,
    function_tags_list: ['泌尿护理', '低镁'], ingredient_tags_list: ['处方粮'],
  },
  {
    id: 6, name: '汪喵星球冻干生骨肉零食', brand: '汪喵星球', category: 'cat_treats',
    image_url: 'https://picsum.photos/seed/cattreats3/400/300',
    avg_rating: 4.7, review_count: 189,
    function_tags_list: ['补充营养', '天然'], ingredient_tags_list: ['纯肉', '冻干', '无添加'],
  },
]

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-lg bg-surface-container-low animate-pulse">
      <div className="aspect-[4/3] bg-surface-container" />
      <div className="p-3 space-y-2">
        <div className="h-3 w-16 rounded bg-surface-container" />
        <div className="h-4 w-full rounded bg-surface-container" />
        <div className="h-3 w-3/4 rounded bg-surface-container" />
        <div className="h-3 w-20 rounded bg-surface-container" />
      </div>
    </div>
  )
}

export default function Products() {
  const navigate = useNavigate()
  const [category, setCategory] = useState<'cat_food' | 'cat_treats' | undefined>(undefined)
  const [functionTag, setFunctionTag] = useState<string | undefined>(undefined)
  const [ingredientTag, setIngredientTag] = useState<string | undefined>(undefined)
  const [searchInput, setSearchInput] = useState('')
  const [q, setQ] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => setQ(searchInput), 500)
    return () => clearTimeout(debounceRef.current)
  }, [searchInput])

  const { data: products, isLoading } = useProducts({
    category,
    function_tag: functionTag,
    ingredient_tag: ingredientTag,
    q: q || undefined,
  })

  const { data: functionTags = [] } = useProductMeta(category, 'function')
  const { data: ingredientTags = [] } = useProductMeta(category, 'ingredient')

  // Fall back to mock data when API is unavailable
  const displayProducts: ProductListItem[] = products ?? MOCK_PRODUCTS.filter((p) => {
    if (category && p.category !== category) return false
    if (functionTag && !p.function_tags_list.includes(functionTag)) return false
    if (ingredientTag && !p.ingredient_tags_list.includes(ingredientTag)) return false
    if (q) {
      const lower = q.toLowerCase()
      if (!p.name.toLowerCase().includes(lower) && !p.brand.toLowerCase().includes(lower)) return false
    }
    return true
  })

  const mockFunctionTags = [...new Set(MOCK_PRODUCTS.flatMap((p) => p.function_tags_list))]
  const mockIngredientTags = [...new Set(MOCK_PRODUCTS.flatMap((p) => p.ingredient_tags_list))]

  return (
    <div className="pb-8 space-y-5">
      {/* Header */}
      <div className="px-6 pt-2">
        <h1 className="text-3xl font-extrabold font-headline text-on-surface tracking-tight">
          产品分析
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">为你的猫咪找到最适合的食品</p>
      </div>

      {/* Search */}
      <div className="px-6">
        <div className="flex items-center gap-2 rounded-lg bg-surface-container-highest px-3 py-2.5">
          <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 20 }}>
            search
          </span>
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="搜索产品名称或品牌…"
            className="flex-1 bg-transparent text-sm text-on-surface placeholder-on-surface-variant/60 outline-none"
          />
          {searchInput && (
            <button type="button" onClick={() => setSearchInput('')} className="text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter */}
      <div className="px-6">
        <FilterBar
          category={category}
          functionTag={functionTag}
          ingredientTag={ingredientTag}
          functionTags={functionTags.length > 0 ? functionTags : mockFunctionTags}
          ingredientTags={ingredientTags.length > 0 ? ingredientTags : mockIngredientTags}
          onCategoryChange={setCategory}
          onFunctionTagChange={setFunctionTag}
          onIngredientTagChange={setIngredientTag}
        />
      </div>

      {/* Grid */}
      <div className="px-6">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : displayProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl">🐾</span>
            <p className="mt-4 font-semibold text-on-surface">没有找到相关产品</p>
            <p className="mt-1 text-sm text-on-surface-variant">换个关键词试试？</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {displayProducts.map((p) => (
              <ProductCard key={p.id} product={p} onClick={() => navigate(`/products/${p.id}`)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
