import { SearchX } from 'lucide-react'

export default function EmptyState({ message = 'No items found', hint }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-line rounded-xl bg-surface/60">
      <div className="w-10 h-10 rounded-lg bg-raised flex items-center justify-center mb-3">
        <SearchX size={18} strokeWidth={1.5} className="text-ink-3" />
      </div>
      <p className="text-[14px] font-medium text-ink">{message}</p>
      {hint && <p className="mt-1 text-[13px] text-ink-3 max-w-xs">{hint}</p>}
    </div>
  )
}
