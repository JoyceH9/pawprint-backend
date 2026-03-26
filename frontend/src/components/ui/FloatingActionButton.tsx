interface FloatingActionButtonProps {
  icon: string
  onClick?: () => void
  label?: string
}

export default function FloatingActionButton({ icon, onClick, label }: FloatingActionButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200 active:scale-95 transition-transform"
    >
      <span className="material-symbols-outlined" style={{ fontSize: 28 }}>
        {icon}
      </span>
    </button>
  )
}
