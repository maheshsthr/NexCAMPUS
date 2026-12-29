export default function StatCard({ value, label, meta, accent = false }) {
  return (
    <div className="bg-surface border border-line rounded-xl p-5 flex flex-col justify-between gap-3 surface-shadow min-w-0">
      <span className="text-[13px] font-normal text-ink-2 truncate">{label}</span>
      <span
        className={`text-[30px] leading-none font-medium tabular-nums tracking-tight ${
          accent ? 'text-accent-text' : 'text-ink'
        }`}
      >
        {value}
      </span>
      {meta && (
        <span className="text-xs font-mono text-ink-3 tabular-nums truncate">
          {meta}
        </span>
      )}
    </div>
  )
}
