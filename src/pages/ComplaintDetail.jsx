import { useLocation, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AppShell from '../components/AppShell'
import EmptyState from '../components/EmptyState'

const STATUS_MAP = {
  pending: { label: 'Pending', dot: 'bg-warn', text: 'text-warn' },
  'in-progress': { label: 'In progress', dot: 'bg-info', text: 'text-info' },
  'under-review': { label: 'Under review', dot: 'bg-warn', text: 'text-warn' },
  resolved: { label: 'Resolved', dot: 'bg-ok', text: 'text-ok' },
  rejected: { label: 'Rejected', dot: 'bg-bad', text: 'text-bad' },
}

export default function ComplaintDetail() {
  const { state } = useLocation()
  const complaint = state?.complaint
  const user = state?.user || JSON.parse(localStorage.getItem('user') || '{}')

  if (!complaint) {
    return (
      <AppShell contextLabel="Workspace / Complaints" maxWidth="max-w-4xl">
        <Link
          to="/dashboard/complaints"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-2 hover:text-ink mb-6 transition-colors duration-150"
        >
          <ArrowLeft size={15} strokeWidth={1.5} />
          Back to complaints
        </Link>
        <EmptyState message="Complaint not found" hint="Open a complaint from the complaints table to view its details" />
      </AppShell>
    )
  }

  const s = STATUS_MAP[complaint.status] || STATUS_MAP.pending
  const shortId = `#${complaint._id ? String(complaint._id).slice(-5) : complaint.id}`

  return (
    <AppShell contextLabel={`Workspace / Complaints / ${shortId}`} maxWidth="max-w-4xl">
      <Link
        to="/dashboard/complaints"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-2 hover:text-ink mb-6 transition-colors duration-150"
      >
        <ArrowLeft size={15} strokeWidth={1.5} />
        Back to complaints
      </Link>

      <article className="bg-surface border border-line rounded-2xl surface-shadow overflow-hidden">
        <div className="p-6 md:p-8 border-b border-line">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[12px] font-mono text-ink-3 tabular-nums">{shortId}</span>
            <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${s.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
              {s.label}
            </span>
          </div>
          <h1 className="text-[24px] md:text-[28px] leading-[1.2] tracking-[-0.015em] font-medium text-ink">
            {complaint.title}
          </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-line bg-canvas/50">
          {[
            { label: 'Category', value: complaint.category },
            { label: 'Submitted by', value: complaint.created_by?.name || user.name || 'Student' },
            {
              label: 'Submitted on',
              value: new Date(complaint.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              mono: true,
            },
            {
              label: 'Last updated',
              value: new Date(complaint.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              mono: true,
            },
          ].map(meta => (
            <div key={meta.label} className="p-4 md:px-6 border-r border-b md:border-b-0 border-line last:border-r-0">
              <p className="text-[12px] text-ink-3 mb-1">{meta.label}</p>
              <p className={`text-[13px] font-medium text-ink ${meta.mono ? 'font-mono tabular-nums' : ''}`}>
                {meta.value}
              </p>
            </div>
          ))}
        </div>

        <div className="p-6 md:p-8">
          <h2 className="text-[13px] font-medium text-ink-2 mb-2">Description</h2>
          <p className="text-[14px] text-ink leading-[1.65]">{complaint.description}</p>
        </div>
      </article>
    </AppShell>
  )
}
