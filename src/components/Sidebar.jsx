import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  MessageSquareWarning,
  PackageSearch,
  BookOpen,
  UserRound,
  Images,
  LogOut,
  FlaskConical,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { isDemoMode, clearDemoSession } from '../demoData'
import Logo from './Logo'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/dashboard/notices-events', label: 'Notices & Events', icon: CalendarDays },
  { to: '/dashboard/complaints', label: 'Complaints', icon: MessageSquareWarning },
  { to: '/dashboard/lost-found', label: 'Lost & Found', icon: PackageSearch },
  { to: '/dashboard/gallery', label: 'Gallery', icon: Images },
  { to: '/dashboard/study-hub', label: 'Study Hub', icon: BookOpen },
]

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate()
  useTheme()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const demo = isDemoMode()

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    clearDemoSession()
    navigate('/')
    onClose()
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/35 z-40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-60 bg-sidebar border-r border-line z-50 flex flex-col transition-transform duration-200 ease-ui md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-2.5 px-4 h-16 border-b border-line shrink-0">
          <Logo size={26} />
          <span className="text-[16px] font-semibold tracking-tight text-ink leading-none">
            NexCampus
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto flex flex-col">
          <p className="px-2.5 mb-2 text-xs font-normal text-ink-3">Workspace</p>
          <div className="flex flex-col gap-0.5">
            {NAV_ITEMS.filter(item => user.email || item.to !== '/dashboard').map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                onClick={onClose}
                className={({ isActive }) =>
                  `relative flex items-center gap-2.5 h-9 px-2.5 rounded-lg text-[14px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-raised text-ink'
                      : 'text-ink-2 hover:bg-raised/60 hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span
                        className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span className="w-4 h-4 flex items-center justify-center shrink-0">
                      <item.icon
                        size={16}
                        strokeWidth={1.5}
                        className={isActive ? 'text-accent-text' : 'text-ink-3'}
                      />
                    </span>
                    <span className="truncate">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <p className="px-2.5 mt-6 mb-2 text-xs font-normal text-ink-3">Account</p>
          <div className="flex flex-col gap-0.5">
            <NavLink
              to="/dashboard/profile"
              onClick={onClose}
              className={({ isActive }) =>
                `relative flex items-center gap-2.5 h-9 px-2.5 rounded-lg text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-raised text-ink'
                    : 'text-ink-2 hover:bg-raised/60 hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span className="w-4 h-4 flex items-center justify-center shrink-0">
                    <UserRound
                      size={16}
                      strokeWidth={1.5}
                      className={isActive ? 'text-accent-text' : 'text-ink-3'}
                    />
                  </span>
                  <span className="truncate">Profile</span>
                </>
              )}
            </NavLink>
          </div>
        </nav>

        <div className="p-3 border-t border-line space-y-1 shrink-0">
          {demo && (
            <div className="flex items-center gap-2 h-8 px-2.5 rounded-lg text-xs font-medium bg-accent-soft text-accent-text">
              <FlaskConical size={14} strokeWidth={1.5} className="shrink-0" />
              <span className="truncate">Demo mode · local data</span>
            </div>
          )}

          <div className="flex items-center gap-2.5 px-2.5 py-2">
            <div className="w-7 h-7 rounded-md bg-raised border border-line flex items-center justify-center text-xs font-medium text-ink shrink-0">
              {user.name?.[0] || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-ink truncate leading-tight">
                {user.name || 'Guest'}
              </p>
              <p className="text-xs text-ink-3 truncate leading-tight mt-0.5">
                {user.role || 'Visitor'}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 h-9 px-2.5 rounded-lg text-[14px] font-medium text-ink-2 hover:bg-raised hover:text-bad btn-press cursor-pointer"
          >
            <span className="w-4 h-4 flex items-center justify-center shrink-0">
              <LogOut size={16} strokeWidth={1.5} />
            </span>
            <span>Sign out</span>
          </button>
        </div>
      </aside>
    </>
  )
}
