import { usePets } from '../hooks/usePets'
import CircularProgress from '../components/ui/CircularProgress'

// Mock data for display
const MOCK_PET = {
  id: 1,
  name: 'Mochi',
  breed: 'Shiba Inu',
  age: 3,
  weight: 8.5,
  bio: 'A playful and energetic Shiba Inu who loves morning walks and belly rubs. Mochi is friendly with other dogs and adores cuddle time after a long day of adventures.',
  photo_url: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=600&auto=format',
  health_status: 'Excellent',
  owner_id: 1,
}

const MOCK_ACTIVITIES = [
  { id: 1, icon: 'directions_walk', label: 'Morning Walk', time: '7:30 AM', color: 'bg-secondary-container', textColor: 'text-on-secondary-container' },
  { id: 2, icon: 'restaurant', label: 'Fed Breakfast', time: '8:00 AM', color: 'bg-primary-container', textColor: 'text-on-primary-container' },
  { id: 3, icon: 'sports_handball', label: 'Playtime', time: '11:00 AM', color: 'bg-tertiary-container', textColor: 'text-on-tertiary-container' },
]

export default function Profile() {
  const { data: pets } = usePets()
  const pet = pets?.[0] ?? MOCK_PET

  const healthColor =
    pet.health_status === 'Excellent' ? '#3d6441' :
    pet.health_status === 'Good' ? '#35626c' : '#805100'

  return (
    <div className="min-h-dvh bg-background">
      {/* Hero Image */}
      <div className="relative w-full" style={{ aspectRatio: '4/5', maxHeight: '55vh' }}>
        <img
          src={pet.photo_url ?? 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=600&auto=format'}
          alt={pet.name}
          className="h-full w-full object-cover"
          style={{ aspectRatio: '4/5', maxHeight: '55vh' }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Top bar actions */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-12">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <span className="material-symbols-outlined text-white" style={{ fontSize: 22 }}>more_horiz</span>
          </button>
          <div className="flex items-center gap-2">
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <span className="material-symbols-outlined text-white" style={{ fontSize: 22 }}>share</span>
            </button>
          </div>
        </div>

        {/* Bottom info overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-5">
          <h1 className="text-3xl font-bold text-white font-headline mb-2">{pet.name}</h1>
          <div className="flex flex-wrap gap-2">
            {pet.age !== undefined && (
              <span className="rounded-full bg-white/25 backdrop-blur-sm px-3 py-1 text-sm text-white font-label font-medium">
                {pet.age} yrs
              </span>
            )}
            {pet.weight !== undefined && (
              <span className="rounded-full bg-white/25 backdrop-blur-sm px-3 py-1 text-sm text-white font-label font-medium">
                {pet.weight} kg
              </span>
            )}
            <span className="rounded-full bg-white/25 backdrop-blur-sm px-3 py-1 text-sm text-white font-label font-medium">
              🐾 {pet.health_status ?? 'Healthy'}
            </span>
          </div>
        </div>

        {/* Floating Edit Button */}
        <button className="absolute -bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-200 z-10">
          <span className="material-symbols-outlined text-white" style={{ fontSize: 22 }}>edit</span>
        </button>
      </div>

      {/* Content */}
      <div className="px-5 pt-8 pb-4 flex flex-col gap-4">
        {/* Stats Bento */}
        <div className="grid grid-cols-2 gap-3">
          {/* Breed Card */}
          <div className="rounded-lg bg-surface-container-low p-4 flex flex-col gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: 28 }}>pets</span>
            <p className="text-xs text-on-surface-variant font-label uppercase tracking-wide">Breed</p>
            <p className="text-base font-semibold text-on-surface font-headline leading-tight">{pet.breed ?? 'Mixed'}</p>
          </div>

          {/* Health Status Card */}
          <div className="rounded-lg bg-secondary-container p-4 flex flex-col gap-2">
            <span className="material-symbols-outlined text-on-secondary-container" style={{ fontSize: 28, fontVariationSettings: "'FILL' 1" }}>favorite</span>
            <p className="text-xs text-on-secondary-container/70 font-label uppercase tracking-wide">Health</p>
            <p className="text-base font-semibold text-on-secondary-container font-headline leading-tight">{pet.health_status ?? 'Good'}</p>
          </div>
        </div>

        {/* About Card */}
        {pet.bio && (
          <div className="rounded-lg bg-surface-container-lowest p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-on-surface font-headline mb-2">About {pet.name}</h3>
            <p className="text-sm text-on-surface-variant font-body leading-relaxed">{pet.bio}</p>
          </div>
        )}

        {/* Recent Activities */}
        <div>
          <h3 className="text-base font-semibold text-on-surface font-headline mb-3">Recent Activities</h3>
          <div className="flex flex-col gap-2">
            {MOCK_ACTIVITIES.map((a) => (
              <div key={a.id} className="flex items-center gap-3 rounded-lg bg-surface-container-low p-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${a.color}`}>
                  <span className={`material-symbols-outlined ${a.textColor}`} style={{ fontSize: 20, fontVariationSettings: "'FILL' 1" }}>
                    {a.icon}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-on-surface font-label">{a.label}</p>
                  <p className="text-xs text-on-surface-variant font-body">{a.time}</p>
                </div>
                <span className="material-symbols-outlined text-outline-variant" style={{ fontSize: 18 }}>chevron_right</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Vitality */}
        <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(204, 250, 204, 0.3)' }}>
          <h3 className="text-base font-semibold text-on-tertiary-container font-headline mb-4">Daily Vitality</h3>
          <div className="flex items-center justify-around">
            {/* Hydration */}
            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={72} size={72} strokeWidth={7} color="#35626c" trackColor="rgba(53,98,108,0.15)">
                <span className="text-lg font-bold text-secondary font-headline">72%</span>
              </CircularProgress>
              <p className="text-xs font-medium text-on-tertiary-container font-label">Hydration</p>
            </div>
            {/* Activity */}
            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={85} size={72} strokeWidth={7} color={healthColor} trackColor="rgba(61,100,65,0.15)">
                <span className="text-lg font-bold text-tertiary font-headline">85%</span>
              </CircularProgress>
              <p className="text-xs font-medium text-on-tertiary-container font-label">Activity</p>
            </div>
            {/* Nutrition */}
            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={90} size={72} strokeWidth={7} color="#805100" trackColor="rgba(128,81,0,0.15)">
                <span className="text-lg font-bold text-primary font-headline">90%</span>
              </CircularProgress>
              <p className="text-xs font-medium text-on-tertiary-container font-label">Nutrition</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
