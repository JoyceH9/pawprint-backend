import React from 'react'

interface TopAppBarProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}

export default function TopAppBar({ title, subtitle, actions }: TopAppBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl px-5 pt-12 pb-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-on-surface font-headline">{title}</h1>
          {subtitle && (
            <p className="text-sm text-on-surface-variant font-body mt-0.5">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </header>
  )
}
