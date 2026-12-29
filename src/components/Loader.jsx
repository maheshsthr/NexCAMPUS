import { Loader2 } from 'lucide-react'

export default function Loader({ label = 'Loading' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-ink-3 text-[13px]">
      <Loader2 size={16} strokeWidth={1.5} className="animate-spin text-accent-text" />
      <span>{label}</span>
    </div>
  )
}
