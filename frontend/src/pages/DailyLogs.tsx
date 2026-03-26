import { useState } from 'react'
import CircularProgress from '../components/ui/CircularProgress'
import FloatingActionButton from '../components/ui/FloatingActionButton'
import TopAppBar from '../components/layout/TopAppBar'
import { useLogs } from '../hooks/useLogs'

const MOCK_LOG = {
  id: 1,
  pet_id: 1,
  date: new Date().toISOString().split('T')[0] ?? '',
  hydration_percent: 72,
  activity_percent: 85,
  notes: 'Great day! Mochi was very energetic this morning.',
  photo_url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&auto=format',
  activities: [
    { id: 1, log_id: 1, type: 'walk', description: 'Morning walk at the park — 2.3 km', time: '07:30' },
    { id: 2, log_id: 1, type: 'meal', description: 'Breakfast: 200g dry food + water', time: '08:00' },
    { id: 3, log_id: 1, type: 'play', description: 'Fetch in the backyard — 20 min', time: '11:00' },
    { id: 4, log_id: 1, type: 'meal', description: 'Lunch: wet food + treat', time: '13:00' },
    { id: 5, log_id: 1, type: 'rest', description: 'Afternoon nap', time: '14:00' },
  ],
}

const ACTIVITY_ICONS: Record<string, { icon: string; color: string; text: string }> = {
  walk: { icon: 'directions_walk', color: 'bg-secondary-container', text: 'text-on-secondary-container' },
  meal: { icon: 'restaurant', color: 'bg-primary-container', text: 'text-on-primary-container' },
  play: { icon: 'sports_handball', color: 'bg-tertiary-container', text: 'text-on-tertiary-container' },
  rest: { icon: 'bed', color: 'bg-surface-container-high', text: 'text-on-surface-variant' },
}

export default function DailyLogs() {
  const { data: logs } = useLogs(1)
  const log = logs?.[0] ?? MOCK_LOG
  const [showAdd, setShowAdd] = useState(false)

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  const hydration = log.hydration_percent ?? 72
  const activity = log.activity_percent ?? 85

  return (
    <div className="min-h-dvh bg-background">
      <TopAppBar
        title="Daily Logs"
        subtitle={today}
        actions={
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 20 }}>tune</span>
          </button>
        }
      />

      <div className="px-5 pt-2 pb-4 flex flex-col gap-4">
        {/* Bento Stats */}
        <div className="grid grid-cols-2 gap-3">
          {/* Hydration */}
          <div className="rounded-lg bg-secondary-container p-4 flex flex-col items-center gap-3">
            <p className="self-start text-xs font-semibold text-on-secondary-container font-label uppercase tracking-widest">Hydration</p>
            <CircularProgress value={hydration} size={80} strokeWidth={8} color="#2a5862" trackColor="rgba(42,88,98,0.15)">
              <span className="text-lg font-bold text-on-secondary-container font-headline">{hydration}%</span>
            </CircularProgress>
            <p className="text-xs text-on-secondary-container/70 font-body">
              {hydration >= 80 ? 'Well hydrated 💧' : 'Needs more water'}
            </p>
          </div>

          {/* Activity */}
          <div className="rounded-lg bg-tertiary-container p-4 flex flex-col items-center gap-3">
            <p className="self-start text-xs font-semibold text-on-tertiary-container font-label uppercase tracking-widest">Activity</p>
            <CircularProgress value={activity} size={80} strokeWidth={8} color="#39613f" trackColor="rgba(57,97,63,0.15)">
              <span className="text-lg font-bold text-on-tertiary-container font-headline">{activity}%</span>
            </CircularProgress>
            <p className="text-xs text-on-tertiary-container/70 font-body">
              {activity >= 70 ? 'Very active 🏃' : 'Light activity'}
            </p>
          </div>
        </div>

        {/* Activity Timeline */}
        <div>
          <h3 className="text-base font-semibold text-on-surface font-headline mb-3">Today's Timeline</h3>
          <div className="relative flex flex-col gap-0">
            {log.activities.map((act, idx) => {
              const style = ACTIVITY_ICONS[act.type] ?? ACTIVITY_ICONS['rest']!
              const isLast = idx === log.activities.length - 1
              return (
                <div key={act.id} className="flex gap-3">
                  {/* Time column */}
                  <div className="flex flex-col items-center" style={{ minWidth: 52 }}>
                    <p className="text-xs text-on-surface-variant font-label font-medium pt-3">{act.time}</p>
                    {!isLast && <div className="flex-1 w-px bg-outline-variant/40 my-1" style={{ minHeight: 24 }} />}
                  </div>
                  {/* Card */}
                  <div className="flex-1 mb-2">
                    <div className={`rounded-lg ${style.color} p-3 flex items-center gap-3`}>
                      <span className={`material-symbols-outlined ${style.text}`} style={{ fontSize: 20, fontVariationSettings: "'FILL' 1" }}>
                        {style.icon}
                      </span>
                      <p className="text-sm text-on-surface font-body">{act.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Daily Snapshot */}
        {log.notes && (
          <div className="rounded-lg bg-surface-container-lowest p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-on-surface font-headline mb-1">Daily Snapshot</h3>
                <p className="text-sm text-on-surface-variant font-body leading-relaxed">{log.notes}</p>
              </div>
              {log.photo_url && (
                <img
                  src={log.photo_url}
                  alt="Today's snapshot"
                  className="h-16 w-16 rounded-xl object-cover shrink-0"
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* FAB */}
      <FloatingActionButton
        icon="add"
        label="Add activity"
        onClick={() => setShowAdd(!showAdd)}
      />

      {/* Simple add overlay hint */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-end"
          onClick={() => setShowAdd(false)}
        >
          <div
            className="w-full bg-background rounded-t-xl p-6 pb-10"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-on-surface font-headline mb-4">Log an Activity</h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(ACTIVITY_ICONS).map(([type, s]) => (
                <button
                  key={type}
                  onClick={() => setShowAdd(false)}
                  className={`flex items-center gap-3 rounded-lg ${s.color} p-4 active:scale-95 transition-transform`}
                >
                  <span className={`material-symbols-outlined ${s.text}`} style={{ fontSize: 24, fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
                  <span className={`text-sm font-semibold font-label ${s.text} capitalize`}>{type}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
