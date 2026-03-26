import React from 'react'

interface SoftInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: string
}

export default function SoftInput({ label, error, icon, className = '', ...props }: SoftInputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-on-surface-variant font-label">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" style={{ fontSize: 20 }}>
            {icon}
          </span>
        )}
        <input
          {...props}
          className={`w-full rounded-xl bg-surface-container-highest px-4 py-3 text-on-surface placeholder-on-surface-variant/60 outline-none border-2 border-transparent focus:border-primary transition-colors font-body text-base ${
            icon ? 'pl-10' : ''
          } ${error ? 'border-error' : ''} ${className}`}
        />
      </div>
      {error && <span className="text-xs text-error font-label">{error}</span>}
    </div>
  )
}
