import TopAppBar from '../components/layout/TopAppBar'
import { useVaccinations, useDeworming, useVetVisits } from '../hooks/useMedical'

const MOCK_VACCINATIONS = [
  { id: 1, pet_id: 1, vaccine_name: 'Rabies', administered_date: '2024-03-15', clinic: 'Happy Paws Clinic', next_due_date: '2025-03-15' },
  { id: 2, pet_id: 1, vaccine_name: 'DHPP (Combo)', administered_date: '2024-01-10', clinic: 'City Vet Center', next_due_date: '2025-01-10' },
  { id: 3, pet_id: 1, vaccine_name: 'Bordetella', administered_date: '2023-11-20', clinic: 'Happy Paws Clinic', next_due_date: '2024-11-20' },
]

const MOCK_DEWORMING = [
  { id: 1, pet_id: 1, medication_name: 'Heartgard Plus', administered_date: '2024-03-01', weight_at_time: 8.5, next_due_date: '2024-04-01' },
  { id: 2, pet_id: 1, medication_name: 'Bravecto', administered_date: '2024-01-15', weight_at_time: 8.2, next_due_date: '2024-04-15' },
]

const MOCK_VET_VISITS = [
  { id: 1, pet_id: 1, visit_date: '2024-03-15', reason: 'Annual Checkup & Vaccines', vet_name: 'Dr. Sarah Chen', status: 'completed', notes: 'All good! Healthy weight, excellent coat.' },
  { id: 2, pet_id: 1, visit_date: '2024-01-08', reason: 'Routine Dental Cleaning', vet_name: 'Dr. Mark Rivera', status: 'completed', notes: 'Teeth cleaned. Minor tartar removed.' },
  { id: 3, pet_id: 1, visit_date: '2024-05-20', reason: 'Follow-up Checkup', vet_name: 'Dr. Sarah Chen', status: 'upcoming', notes: '' },
]

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function isUpcoming(dateStr: string) {
  return new Date(dateStr) > new Date()
}

export default function Medical() {
  const { data: vaccinations } = useVaccinations(1)
  const { data: deworming } = useDeworming(1)
  const { data: vetVisits } = useVetVisits(1)

  const vaxList = vaccinations ?? MOCK_VACCINATIONS
  const dewormList = deworming ?? MOCK_DEWORMING
  const visitList = vetVisits ?? MOCK_VET_VISITS

  const nextVax = vaxList
    .filter((v) => v.next_due_date)
    .sort((a, b) => new Date(a.next_due_date!).getTime() - new Date(b.next_due_date!).getTime())[0]

  const nextDeworm = dewormList
    .filter((d) => d.next_due_date)
    .sort((a, b) => new Date(a.next_due_date!).getTime() - new Date(b.next_due_date!).getTime())[0]

  return (
    <div className="min-h-dvh bg-background">
      <TopAppBar
        title="Medical Records"
        subtitle="Mochi's health history"
        actions={
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 20 }}>add</span>
          </button>
        }
      />

      <div className="px-5 pt-2 pb-4 flex flex-col gap-4">
        {/* Bento Summary */}
        <div className="grid grid-cols-2 gap-3">
          {/* Vaccines */}
          <div className="rounded-lg bg-tertiary-container p-4 flex flex-col gap-2">
            <span className="material-symbols-outlined text-on-tertiary-container" style={{ fontSize: 28, fontVariationSettings: "'FILL' 1" }}>vaccines</span>
            <p className="text-xs font-semibold text-on-tertiary-container font-label uppercase tracking-wide">Vaccines</p>
            <p className="text-2xl font-bold text-on-tertiary-container font-headline">{vaxList.length}</p>
            {nextVax && (
              <p className="text-xs text-on-tertiary-container/70 font-body">
                Next: {formatDate(nextVax.next_due_date!)}
              </p>
            )}
          </div>

          {/* Deworming */}
          <div className="rounded-lg bg-secondary-container p-4 flex flex-col gap-2">
            <span className="material-symbols-outlined text-on-secondary-container" style={{ fontSize: 28, fontVariationSettings: "'FILL' 1" }}>medication</span>
            <p className="text-xs font-semibold text-on-secondary-container font-label uppercase tracking-wide">Deworming</p>
            <p className="text-2xl font-bold text-on-secondary-container font-headline">{dewormList.length}</p>
            {nextDeworm && (
              <p className="text-xs text-on-secondary-container/70 font-body">
                Next: {formatDate(nextDeworm.next_due_date!)}
              </p>
            )}
          </div>
        </div>

        {/* Recent Vaccinations */}
        <div>
          <h3 className="text-base font-semibold text-on-surface font-headline mb-3">Recent Vaccinations</h3>
          <div className="flex flex-col gap-2">
            {vaxList.map((v) => (
              <div key={v.id} className="rounded-lg bg-surface-container-low p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tertiary-container">
                      <span className="material-symbols-outlined text-on-tertiary-container" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>vaccines</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-on-surface font-label">{v.vaccine_name}</p>
                      <p className="text-xs text-on-surface-variant font-body">{v.clinic}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-on-surface-variant font-label">{formatDate(v.administered_date)}</p>
                    {v.next_due_date && (
                      <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-label font-medium ${
                        isUpcoming(v.next_due_date) ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-error-container/20 text-error'
                      }`}>
                        Due {formatDate(v.next_due_date)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deworming History */}
        <div>
          <h3 className="text-base font-semibold text-on-surface font-headline mb-3">Deworming History</h3>
          <div className="flex flex-col gap-2">
            {dewormList.map((d) => (
              <div key={d.id} className="rounded-lg bg-surface-container-low p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-container">
                  <span className="material-symbols-outlined text-on-secondary-container" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>medication</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-on-surface font-label">{d.medication_name}</p>
                  <p className="text-xs text-on-surface-variant font-body">{formatDate(d.administered_date)} • {d.weight_at_time} kg</p>
                </div>
                {d.next_due_date && (
                  <span className="text-xs text-on-secondary-container bg-secondary-container rounded-full px-2 py-0.5 font-label font-medium">
                    +{formatDate(d.next_due_date)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Vet Visits Timeline */}
        <div>
          <h3 className="text-base font-semibold text-on-surface font-headline mb-3">Vet Visits</h3>
          <div className="flex flex-col gap-0">
            {visitList.map((visit, idx) => {
              const isLast = idx === visitList.length - 1
              const upcoming = visit.status === 'upcoming'
              return (
                <div key={visit.id} className="flex gap-3">
                  {/* Timeline dot + line */}
                  <div className="flex flex-col items-center" style={{ minWidth: 32 }}>
                    <div className={`mt-3 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                      upcoming ? 'border-primary bg-background' : 'border-tertiary bg-tertiary'
                    }`}>
                      {!upcoming && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </div>
                    {!isLast && <div className="flex-1 w-px bg-outline-variant/40 my-1" style={{ minHeight: 20 }} />}
                  </div>
                  {/* Card */}
                  <div className="flex-1 mb-3">
                    <div className={`rounded-lg p-3 ${upcoming ? 'bg-primary-container/30 border-2 border-dashed border-primary/30' : 'bg-surface-container-low'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-on-surface font-label">{visit.reason}</p>
                          <p className="text-xs text-on-surface-variant font-body">{visit.vet_name}</p>
                          {visit.notes && (
                            <p className="text-xs text-on-surface-variant/80 font-body mt-1">{visit.notes}</p>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs text-on-surface-variant font-label">{formatDate(visit.visit_date)}</p>
                          <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-label font-medium ${
                            upcoming ? 'bg-primary-container text-on-primary-container' : 'bg-tertiary-container text-on-tertiary-container'
                          }`}>
                            {upcoming ? 'Upcoming' : 'Done'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
