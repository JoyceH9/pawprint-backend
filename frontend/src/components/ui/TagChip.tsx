interface TagChipProps {
  label: string
  color?: 'primary' | 'secondary' | 'tertiary'
  active?: boolean
  onClick?: () => void
}

const COLOR_MAP = {
  primary: {
    active: 'bg-primary-container text-on-primary-container',
    inactive: 'bg-surface-container text-on-surface-variant',
  },
  secondary: {
    active: 'bg-secondary-container text-on-secondary-container',
    inactive: 'bg-surface-container text-on-surface-variant',
  },
  tertiary: {
    active: 'bg-tertiary-container text-on-tertiary-container',
    inactive: 'bg-surface-container text-on-surface-variant',
  },
}

export default function TagChip({
  label,
  color = 'tertiary',
  active = false,
  onClick,
}: TagChipProps) {
  const cls = active ? COLOR_MAP[color].active : COLOR_MAP[color].inactive
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium transition-colors ${cls} ${onClick ? 'cursor-pointer hover:opacity-80' : ''}`}
    >
      {label}
    </Tag>
  )
}
