import type { ProductListItem } from '../../types'
import StarRating from '../ui/StarRating'
import TagChip from '../ui/TagChip'

interface ProductCardProps {
  product: ProductListItem
  onClick: () => void
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const allTags = [...product.function_tags_list, ...product.ingredient_tags_list].slice(0, 3)

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col overflow-hidden rounded-lg bg-surface-container-low text-left transition-colors hover:bg-surface-container active:scale-[0.98]"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl">🐾</div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="text-xs font-semibold tracking-wide text-primary">{product.brand}</p>
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-on-surface font-headline">
          {product.name}
        </h3>

        {/* Tags */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {allTags.map((tag) => (
              <TagChip key={tag} label={tag} color="tertiary" active />
            ))}
          </div>
        )}

        {/* Rating */}
        <div className="mt-auto flex items-center gap-1.5 pt-1">
          <StarRating value={product.avg_rating} size="sm" />
          <span className="text-xs text-on-surface-variant">
            {product.avg_rating.toFixed(1)} ({product.review_count})
          </span>
        </div>
      </div>
    </button>
  )
}
