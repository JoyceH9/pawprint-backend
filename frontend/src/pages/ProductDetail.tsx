import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProduct } from '../hooks/useProducts'
import type { Product } from '../types'
import TagChip from '../components/ui/TagChip'
import StarRating from '../components/ui/StarRating'
import NutritionChart from '../components/products/NutritionChart'
import ReviewSection from '../components/products/ReviewSection'

const MOCK_PRODUCT: Product = {
  id: 1, name: '爱肯拿鸡肉无谷猫粮', brand: '爱肯拿', category: 'cat_food',
  image_url: 'https://picsum.photos/seed/catfood1/800/600',
  description: '爱肯拿鸡肉无谷配方，以新鲜鸡肉为第一成分，富含天然牛磺酸，不含谷物，适合对谷物敏感的猫咪。天然成分，优质蛋白，助力猫咪健康成长。',
  weight_spec: '1.8kg / 5.4kg',
  price_range: '¥120–¥320',
  ingredients_raw: '新鲜鸡肉（29%）、鸡肉粉、火鸡肉粉、鸡油（天然来源）、豌豆蛋白、鸡心、鸡肝、全蛋（脱水）、碳酸钙、氯化胆碱、维生素E、硫酸锌…',
  protein_percent: 35, fat_percent: 16, fiber_percent: 4, moisture_percent: 10, ash_percent: 7,
  function_tags_list: ['护肾', '肠胃友好', '皮毛亮泽'],
  ingredient_tags_list: ['无谷', '高蛋白', '无人工添加'],
  avg_rating: 4.5, review_count: 128, created_at: '2024-01-01',
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: product, isLoading } = useProduct(id!)
  const [ingredientsOpen, setIngredientsOpen] = useState(false)

  const p: Product = product ?? MOCK_PRODUCT

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4 pb-8">
        <div className="aspect-[4/3] bg-surface-container" />
        <div className="px-6 space-y-3">
          <div className="h-4 w-24 rounded bg-surface-container" />
          <div className="h-8 w-2/3 rounded bg-surface-container" />
          <div className="h-4 w-full rounded bg-surface-container" />
        </div>
      </div>
    )
  }

  return (
    <div className="pb-16">
      {/* Back button */}
      <div className="sticky top-16 z-10 flex items-center gap-2 bg-background/80 backdrop-blur px-4 py-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-sm font-semibold text-primary hover:opacity-80"
        >
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>arrow_back</span>
          返回
        </button>
      </div>

      {/* Hero image */}
      <div className="aspect-[4/3] overflow-hidden bg-surface-container">
        {p.image_url ? (
          <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-6xl">🐾</div>
        )}
      </div>

      <div className="px-6 pt-5 space-y-6">
        {/* Title & brand */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">{p.brand}</p>
          <h1 className="mt-1 text-2xl font-extrabold font-headline leading-tight text-on-surface">
            {p.name}
          </h1>

          {/* Spec + price badges */}
          <div className="mt-2 flex flex-wrap gap-2">
            {p.weight_spec && (
              <span className="rounded-full bg-surface-container-high px-3 py-1 text-xs font-medium text-on-surface-variant">
                {p.weight_spec}
              </span>
            )}
            {p.price_range && (
              <span className="rounded-full bg-primary-container/30 px-3 py-1 text-xs font-semibold text-on-primary-container">
                {p.price_range}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-2">
            <StarRating value={p.avg_rating} size="md" showNumber />
            <span className="text-xs text-on-surface-variant">({p.review_count} 条评价)</span>
          </div>
        </div>

        {/* Tags */}
        {(p.function_tags_list.length > 0 || p.ingredient_tags_list.length > 0) && (
          <div className="space-y-2">
            {p.function_tags_list.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {p.function_tags_list.map((t) => (
                  <TagChip key={t} label={t} color="secondary" active />
                ))}
              </div>
            )}
            {p.ingredient_tags_list.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {p.ingredient_tags_list.map((t) => (
                  <TagChip key={t} label={t} color="tertiary" active />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Description */}
        {p.description && (
          <p className="text-sm text-on-surface-variant leading-relaxed">{p.description}</p>
        )}

        {/* Ingredient analysis */}
        <section className="space-y-4 rounded-lg bg-surface-container-low p-5">
          <h2 className="text-lg font-bold font-headline text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary" style={{ fontSize: 20 }}>
              science
            </span>
            成分分析
          </h2>

          {/* Nutrition chart */}
          <NutritionChart
            protein={p.protein_percent}
            fat={p.fat_percent}
            fiber={p.fiber_percent}
            moisture={p.moisture_percent}
            ash={p.ash_percent}
          />

          {/* Raw ingredients collapsible */}
          {p.ingredients_raw && (
            <div>
              <button
                type="button"
                onClick={() => setIngredientsOpen((v) => !v)}
                className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                  {ingredientsOpen ? 'expand_less' : 'expand_more'}
                </span>
                {ingredientsOpen ? '收起原料表' : '查看原料表'}
              </button>
              {ingredientsOpen && (
                <p className="mt-2 text-xs text-on-surface-variant leading-relaxed border-l-2 border-surface-container-high pl-3">
                  {p.ingredients_raw}
                </p>
              )}
            </div>
          )}
        </section>

        {/* Reviews */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold font-headline text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: 20 }}>
              rate_review
            </span>
            用户评价
          </h2>
          <ReviewSection productId={id!} />
        </section>
      </div>
    </div>
  )
}
