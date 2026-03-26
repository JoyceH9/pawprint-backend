import { useState } from 'react'

interface StarRatingProps {
  value: number
  onChange?: (v: number) => void
  max?: number
  size?: 'sm' | 'md' | 'lg'
  showNumber?: boolean
}

const SIZE_MAP = { sm: 'text-base', md: 'text-xl', lg: 'text-3xl' }

export default function StarRating({
  value,
  onChange,
  max = 5,
  size = 'md',
  showNumber = false,
}: StarRatingProps) {
  const [hover, setHover] = useState<number | null>(null)

  const display = hover ?? value
  const interactive = !!onChange

  return (
    <span className="inline-flex items-center gap-1">
      {Array.from({ length: max }, (_, i) => {
        const filled = i < display
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onChange?.(i + 1)}
            onMouseEnter={() => interactive && setHover(i + 1)}
            onMouseLeave={() => interactive && setHover(null)}
            className={`leading-none transition-transform ${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} ${SIZE_MAP[size]}`}
            style={{ color: filled ? '#feb246' : '#b1aca8', background: 'none', border: 'none', padding: 0 }}
          >
            {filled ? '★' : '☆'}
          </button>
        )
      })}
      {showNumber && (
        <span className="ml-1 text-sm font-semibold text-on-surface-variant">
          {value.toFixed(1)}
        </span>
      )}
    </span>
  )
}
