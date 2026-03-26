interface NutritionChartProps {
  protein?: number
  fat?: number
  fiber?: number
  moisture?: number
  ash?: number
}

const NUTRIENTS = [
  { key: 'protein', label: '粗蛋白', color: 'bg-amber-400' },
  { key: 'fat', label: '粗脂肪', color: 'bg-sky-400' },
  { key: 'fiber', label: '粗纤维', color: 'bg-emerald-400' },
  { key: 'moisture', label: '水分', color: 'bg-blue-300' },
  { key: 'ash', label: '灰分', color: 'bg-stone-400' },
] as const

export default function NutritionChart(props: NutritionChartProps) {
  const rows = NUTRIENTS.map((n) => ({ ...n, value: props[n.key] })).filter(
    (r): r is typeof r & { value: number } => r.value !== undefined
  )

  if (rows.length === 0) return null

  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.key} className="flex items-center gap-3">
          <span className="w-14 shrink-0 text-right text-xs font-medium text-on-surface-variant">
            {r.label}
          </span>
          <div className="flex-1 overflow-hidden rounded-full bg-surface-container-high h-2.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ${r.color}`}
              style={{ width: `${Math.min(r.value, 100)}%` }}
            />
          </div>
          <span className="w-10 shrink-0 text-xs font-semibold text-on-surface">
            {r.value.toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  )
}
