import { useState } from 'react'
import { Menu, Sun, Moon } from 'lucide-react'
import Sidebar from './Sidebar'
import { useTheme } from '../context/ThemeContext'

export default function AppShell({ contextLabel, headerRight, maxWidth = 'max-w-[1440px]', children }) {
  const { dark, toggle } = useTheme()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen w-full bg-canvas text-ink overflow-x-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 ml-0 md:ml-60 flex flex-col min-h-screen min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-3 px-6 md:px-8 h-16 bg-canvas/95 border-b border-line shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="md:hidden w-9 h-9 -ml-2 flex items-center justify-center rounded-lg text-ink-2 hover:bg-raised hover:text-ink btn-press cursor-pointer"
            aria-label="Open menu"
          >
            <Menu size={18} strokeWidth={1.5} />
          </button>
          <span className="text-[13px] font-medium text-ink-2 truncate flex-1">
            {contextLabel}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {headerRight}
            <button
              type="button"
              onClick={toggle}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-ink-2 hover:bg-raised hover:text-ink btn-press cursor-pointer"
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
            </button>
          </div>
        </header>

        <main className={`flex-1 p-6 md:p-8 w-full ${maxWidth} animate-enter`}>
          {children}
        </main>
      </div>
    </div>
  )
}
