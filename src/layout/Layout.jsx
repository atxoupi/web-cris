import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-16" /> {/* navbar placeholder until Task 5 */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
