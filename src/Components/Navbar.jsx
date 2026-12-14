import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { CheckSquare, Home, Info, ListTodo, Menu, X } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Ana Sayfa', icon: Home, end: true },
  { to: '/tasks', label: 'Görev & Alışkanlıklar', icon: ListTodo, end: false },
  { to: '/about', label: 'Hakkında', icon: Info, end: true },
]

export default function Navbar({ pendingCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const linkClasses = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2.5 text-slate-900">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">RutinPlan</span>
            <span className="hidden text-xs text-slate-500 sm:block">
              Görev &amp; Alışkanlık Takibi
            </span>
          </div>
        </NavLink>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Ana menü">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClasses}>
              <Icon className="h-4 w-4" />
              <span>{label}</span>
              {to === '/tasks' && pendingCount > 0 && (
                <span className="ml-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                  {pendingCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden"
          aria-label="Menüyü aç veya kapat"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden" aria-label="Mobil menü">
          <div className="flex flex-col gap-1.5">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={linkClasses}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                {to === '/tasks' && pendingCount > 0 && (
                  <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                    {pendingCount}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
