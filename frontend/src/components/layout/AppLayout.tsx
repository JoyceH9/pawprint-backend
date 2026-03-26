import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function AppLayout() {
  return (
    <div className="min-h-dvh bg-background">
      <main className="pb-28">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
