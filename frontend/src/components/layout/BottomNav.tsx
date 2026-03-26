import { useLocation, Link } from 'react-router-dom'

const NAV_ITEMS = [
  { path: '/profile', icon: 'pets', label: 'Profile' },
  { path: '/logs', icon: 'calendar_today', label: 'Logs' },
  { path: '/medical', icon: 'medical_services', label: 'Medical' },
  { path: '/alerts', icon: 'notifications', label: 'Alerts' },
]

export default function BottomNav() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl safe-bottom">
      <div className="flex items-center justify-around py-2">
        {NAV_ITEMS.map((item) => {
          const active = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center gap-0.5 px-4 py-1 min-w-[4rem]"
            >
              <div
                className={`flex h-8 w-16 items-center justify-center rounded-full transition-colors ${
                  active ? 'bg-secondary-container' : ''
                }`}
              >
                <span
                  className={`material-symbols-outlined transition-all ${
                    active
                      ? 'text-on-secondary-container material-symbols-filled'
                      : 'text-on-surface-variant'
                  }`}
                  style={{
                    fontSize: 24,
                    fontVariationSettings: active
                      ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
                      : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
                  }}
                >
                  {item.icon}
                </span>
              </div>
              <span
                className={`text-xs font-label transition-colors ${
                  active ? 'text-on-secondary-container font-medium' : 'text-on-surface-variant'
                }`}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
