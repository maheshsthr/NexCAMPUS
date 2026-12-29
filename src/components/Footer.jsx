import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 text-[15px] font-semibold text-ink">
          <Logo size={22} />
          <span>NexCampus</span>
        </Link>
        <p className="text-[13px] text-ink-3 font-mono tabular-nums">
          NexCampus · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
