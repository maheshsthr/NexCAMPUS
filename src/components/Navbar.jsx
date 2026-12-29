import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import Logo from './Logo'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'workflow', label: 'How it works' },
]

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { dark, toggle } = useTheme()

  useEffect(() => {
    setOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  function handleNavClick(id) {
    setOpen(false)
    if (location.pathname !== '/') {
      window.location.href = `/#${id}`
      return
    }
    scrollToSection(id)
  }

  return (
    <nav className="sticky top-0 z-50 bg-canvas border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 text-[16px] font-semibold tracking-tight text-ink shrink-0">
          <Logo size={26} />
          <span>NexCampus</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(l => (
            <button
              key={l.id}
              type="button"
              onClick={() => handleNavClick(l.id)}
              className="text-[14px] font-medium text-ink-2 hover:text-ink transition-colors duration-150 cursor-pointer"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="hidden md:inline-flex items-center h-9 px-3 text-[14px] font-medium text-ink-2 hover:text-ink transition-colors duration-150"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="hidden md:inline-flex items-center h-9 px-4 rounded-lg text-[14px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight"
          >
            Create account
          </Link>
          <button
            type="button"
            onClick={toggle}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-ink-2 hover:bg-raised hover:text-ink btn-press cursor-pointer"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-ink-2 hover:bg-raised hover:text-ink btn-press cursor-pointer"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 top-16 bg-black/30 md:hidden z-40" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      {open && (
        <div className="fixed top-16 left-0 right-0 bg-canvas border-b border-line md:hidden z-50 animate-popover">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(l => (
              <button
                key={l.id}
                type="button"
                onClick={() => handleNavClick(l.id)}
                className="text-left h-10 px-2 rounded-lg text-[14px] font-medium text-ink-2 hover:bg-raised hover:text-ink transition-colors duration-150 cursor-pointer"
              >
                {l.label}
              </button>
            ))}
            <div className="my-2 border-t border-line" />
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="flex items-center h-10 px-2 rounded-lg text-[14px] font-medium text-ink-2 hover:bg-raised hover:text-ink"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center justify-center h-10 rounded-lg text-[14px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press"
            >
              Create account
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
