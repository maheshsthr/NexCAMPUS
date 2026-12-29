export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-end justify-between mb-6 flex-wrap gap-4">
      <div>
        <h1 className="text-[28px] leading-[1.15] font-medium text-ink tracking-[-0.015em]">
          {title}
        </h1>
        {subtitle && <p className="text-[14px] text-ink-2 mt-1.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  )
}
