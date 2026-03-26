import TagChip from '../ui/TagChip'

interface FilterBarProps {
  category: 'cat_food' | 'cat_treats' | undefined
  functionTag: string | undefined
  ingredientTag: string | undefined
  functionTags: string[]
  ingredientTags: string[]
  onCategoryChange: (c: 'cat_food' | 'cat_treats' | undefined) => void
  onFunctionTagChange: (t: string | undefined) => void
  onIngredientTagChange: (t: string | undefined) => void
}

export default function FilterBar({
  category,
  functionTag,
  ingredientTag,
  functionTags,
  ingredientTags,
  onCategoryChange,
  onFunctionTagChange,
  onIngredientTagChange,
}: FilterBarProps) {
  return (
    <div className="space-y-3">
      {/* Category pills */}
      <div className="flex gap-2">
        {(
          [
            { value: undefined, label: '全部' },
            { value: 'cat_food' as const, label: '🐱 猫粮' },
            { value: 'cat_treats' as const, label: '🍖 猫零食' },
          ] as { value: 'cat_food' | 'cat_treats' | undefined; label: string }[]
        ).map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => onCategoryChange(opt.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
              category === opt.value
                ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-white shadow-md'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Function tags */}
      {functionTags.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {functionTags.map((tag) => (
            <TagChip
              key={tag}
              label={tag}
              color="secondary"
              active={functionTag === tag}
              onClick={() => onFunctionTagChange(functionTag === tag ? undefined : tag)}
            />
          ))}
        </div>
      )}

      {/* Ingredient tags */}
      {ingredientTags.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {ingredientTags.map((tag) => (
            <TagChip
              key={tag}
              label={tag}
              color="tertiary"
              active={ingredientTag === tag}
              onClick={() => onIngredientTagChange(ingredientTag === tag ? undefined : tag)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
