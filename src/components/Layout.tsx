import { NavLink, Outlet } from 'react-router-dom'
import { clsx } from 'clsx'
import {
  LayoutDashboard,
  GitCompare,
  Bug,
  BarChart3,
  Rocket,
  Settings as SettingsIcon,
  Info,
  Workflow,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/comparison', label: 'Pipeline Comparison', icon: GitCompare },
  { to: '/debug', label: 'Debug Dashboard', icon: Bug },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/cicd', label: 'CI/CD', icon: Rocket },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
  { to: '/about', label: 'About', icon: Info },
]

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Mobile topbar */}
      <div className="glass sticky top-0 z-40 flex items-center justify-between px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <Workflow size={18} className="text-primary-light" />
          <span className="text-sm font-semibold">Pipeline Optimizer</span>
        </div>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="focus-ring rounded-lg p-2 text-text-muted hover:bg-white/5"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="mx-auto flex max-w-[1600px]">
        {/* Sidebar */}
        <aside
          className={clsx(
            'fixed inset-y-0 left-0 z-30 w-64 shrink-0 border-r border-border bg-surface/80 backdrop-blur-xl transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="hidden items-center gap-2 px-6 py-6 lg:flex">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Workflow size={16} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">Pipeline Optimizer</p>
              <p className="text-[11px] text-text-faint leading-tight">&amp; Debug Dashboard</p>
            </div>
          </div>

          <nav className="flex flex-col gap-1 px-3 pt-6 lg:pt-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  clsx(
                    'focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/15 text-primary-light'
                      : 'text-text-muted hover:bg-white/5 hover:text-text'
                  )
                }
              >
                <item.icon size={17} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 border-t border-border p-4">
            <div className="glass rounded-xl p-3 text-xs text-text-muted">
              <p className="font-medium text-text">Backend status</p>
              <p className="mt-1 text-text-faint">Express API on :4000, proxied via Vite.</p>
            </div>
          </div>
        </aside>

        {mobileOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/60 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Main content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
