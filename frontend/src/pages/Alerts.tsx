import { useState } from 'react'
import TopAppBar from '../components/layout/TopAppBar'
import ToggleSwitch from '../components/ui/ToggleSwitch'
import { useReminders } from '../hooks/useReminders'
import { useAuth } from '../contexts/AuthContext'

const MOCK_REMINDERS = [
  {
    id: 1, pet_id: 1, title: 'Morning Walk', description: 'Take Mochi for her morning walk',
    reminder_type: 'activity', scheduled_time: '07:30', recurrence: 'daily', is_enabled: true,
  },
  {
    id: 2, pet_id: 1, title: 'Flea & Tick Treatment', description: 'Apply monthly Bravecto treatment',
    reminder_type: 'medication', scheduled_time: '2024-04-15T09:00', recurrence: 'monthly', is_enabled: true,
  },
  {
    id: 3, pet_id: 1, title: 'Rabies Booster', description: 'Annual vaccine due',
    reminder_type: 'vaccine', scheduled_time: '2025-03-15T10:00', recurrence: 'yearly', is_enabled: false,
  },
  {
    id: 4, pet_id: 1, title: 'Vet Checkup', description: 'Follow-up with Dr. Sarah Chen',
    reminder_type: 'vet', scheduled_time: '2024-05-20T14:00', recurrence: 'once', is_enabled: true,
  },
]

const REMINDER_ICONS: Record<string, { icon: string; color: string; text: string }> = {
  activity: { icon: 'directions_walk', color: 'bg-secondary-container', text: 'text-on-secondary-container' },
  medication: { icon: 'medication', color: 'bg-primary-container', text: 'text-on-primary-container' },
  vaccine: { icon: 'vaccines', color: 'bg-tertiary-container', text: 'text-on-tertiary-container' },
  vet: { icon: 'medical_services', color: 'bg-surface-container-high', text: 'text-on-surface-variant' },
}

const SETTINGS_ITEMS = [
  { icon: 'notifications', label: 'Push Notifications', value: 'Enabled' },
  { icon: 'language', label: 'Language', value: 'English' },
  { icon: 'dark_mode', label: 'Appearance', value: 'Light' },
  { icon: 'privacy_tip', label: 'Privacy & Data', value: '' },
  { icon: 'help', label: 'Help & Support', value: '' },
]

export default function Alerts() {
  const { user, logout } = useAuth()
  const { data: reminders } = useReminders(1)
  const list = reminders ?? MOCK_REMINDERS
  const [enabledMap, setEnabledMap] = useState<Record<number, boolean>>(
    Object.fromEntries(list.map((r) => [r.id, r.is_enabled]))
  )

  const heroReminder = list[0]!

  const toggle = (id: number) => {
    setEnabledMap((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-dvh bg-background">
      <TopAppBar
        title="Care Schedule"
        subtitle="Stay on top of Mochi's needs"
        actions={
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 20 }}>add</span>
          </button>
        }
      />

      <div className="px-5 pt-2 pb-4 flex flex-col gap-4">
        {/* Hero Reminder Card */}
        <div className="rounded-lg overflow-hidden" style={{ background: 'linear-gradient(135deg, #ccfacc 0%, #beebbf 100%)' }}>
          <div className="p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <span className="text-xs font-semibold text-on-tertiary-container font-label uppercase tracking-widest">Next Reminder</span>
                <h3 className="mt-1 text-xl font-bold text-on-tertiary-container font-headline">{heroReminder.title}</h3>
                {heroReminder.description && (
                  <p className="mt-1 text-sm text-on-tertiary-container/80 font-body">{heroReminder.description}</p>
                )}
                <div className="mt-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-on-tertiary-container" style={{ fontSize: 16 }}>schedule</span>
                  <span className="text-sm font-medium text-on-tertiary-container font-label">{heroReminder.scheduled_time}</span>
                  <span className="rounded-full bg-white/40 px-2 py-0.5 text-xs font-label text-on-tertiary-container capitalize">{heroReminder.recurrence}</span>
                </div>
              </div>
              <ToggleSwitch
                checked={enabledMap[heroReminder.id] ?? heroReminder.is_enabled}
                onChange={() => toggle(heroReminder.id)}
                label="Toggle reminder"
              />
            </div>
          </div>
        </div>

        {/* Other Reminders Grid */}
        <div>
          <h3 className="text-base font-semibold text-on-surface font-headline mb-3">All Reminders</h3>
          <div className="grid grid-cols-2 gap-3">
            {list.slice(1).map((r) => {
              const style = REMINDER_ICONS[r.reminder_type] ?? REMINDER_ICONS['vet']!
              const enabled = enabledMap[r.id] ?? r.is_enabled
              return (
                <div key={r.id} className={`rounded-lg ${style.color} p-4 flex flex-col gap-2 ${enabled ? '' : 'opacity-50'}`}>
                  <div className="flex items-start justify-between">
                    <span className={`material-symbols-outlined ${style.text}`} style={{ fontSize: 22, fontVariationSettings: "'FILL' 1" }}>
                      {style.icon}
                    </span>
                    <ToggleSwitch checked={enabled} onChange={() => toggle(r.id)} />
                  </div>
                  <p className={`text-sm font-semibold font-label ${style.text} leading-tight`}>{r.title}</p>
                  <p className={`text-xs ${style.text} opacity-70 font-body leading-tight`}>{r.description}</p>
                  <p className={`text-xs font-medium font-label ${style.text} opacity-80 capitalize`}>{r.recurrence}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Settings */}
        <div>
          <h3 className="text-base font-semibold text-on-surface font-headline mb-3">Settings</h3>

          {/* User Profile Row */}
          <div className="rounded-lg bg-surface-container-low p-4 flex items-center gap-3 mb-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-500">
              <span className="material-symbols-outlined text-white" style={{ fontSize: 24, fontVariationSettings: "'FILL' 1" }}>person</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-on-surface font-label">{user?.email ?? 'pet.owner@example.com'}</p>
              <p className="text-xs text-on-surface-variant font-body">PawPrint Member</p>
            </div>
            <span className="material-symbols-outlined text-outline-variant" style={{ fontSize: 20 }}>chevron_right</span>
          </div>

          {/* Settings List */}
          <div className="rounded-lg bg-surface-container-low overflow-hidden">
            {SETTINGS_ITEMS.map((item, idx) => (
              <button
                key={item.label}
                className={`flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-surface-container-high transition-colors ${
                  idx < SETTINGS_ITEMS.length - 1 ? 'border-b border-outline-variant/20' : ''
                }`}
              >
                <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 20 }}>{item.icon}</span>
                <span className="flex-1 text-sm text-on-surface font-body">{item.label}</span>
                {item.value && <span className="text-xs text-on-surface-variant font-label">{item.value}</span>}
                <span className="material-symbols-outlined text-outline-variant" style={{ fontSize: 18 }}>chevron_right</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sign Out */}
        <button
          onClick={logout}
          className="flex items-center justify-center gap-2 rounded-full border-2 border-error/30 py-3 text-error font-semibold font-label active:scale-[0.98] transition-transform"
        >
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>logout</span>
          Sign Out
        </button>
      </div>
    </div>
  )
}
