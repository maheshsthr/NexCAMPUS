import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import AppShell from '../components/AppShell'
import StatCard from '../components/StatCard'
import PageHeader from '../components/PageHeader'
import Loader from '../components/Loader'
import { getDashboard, getStudyMaterials } from '../api'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const CATEGORY_DOT = {
  Academic: 'bg-accent',
  Library: 'bg-info',
  Facility: 'bg-warn',
  Events: 'bg-ok',
  Finance: 'bg-bad',
  Tech: 'bg-info',
  Cultural: 'bg-warn',
  Sports: 'bg-ok',
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [studyCount, setStudyCount] = useState(0)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const period = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  useEffect(() => {
    getDashboard().then(setData).catch(console.error)
    getStudyMaterials({ limit: 1 }).then(res => setStudyCount(res.total)).catch(() => {})
  }, [])

  const headerProfile = (
    <button
      type="button"
      onClick={() => navigate('/dashboard/profile')}
      className="flex items-center gap-2 h-9 px-2 rounded-lg hover:bg-raised btn-press cursor-pointer"
    >
      <span className="w-6 h-6 rounded-md bg-accent text-accent-ink flex items-center justify-center text-[11px] font-medium shrink-0">
        {user.name?.[0] || 'U'}
      </span>
      <span className="hidden sm:inline text-[13px] font-medium text-ink truncate max-w-[140px]">
        {user.name || 'Account'}
      </span>
    </button>
  )

  if (!data) {
    return (
      <AppShell contextLabel={`Overview · ${period}`} headerRight={headerProfile}>
        <Loader label="Loading campus overview" />
      </AppShell>
    )
  }

  const { stats, recentNotices, upcomingEvents } = data
  const totalComplaints = stats.totalComplaints || 0
  const denom = totalComplaints || 1
  const resolvedPct = Math.round((stats.resolvedComplaints / denom) * 100)
  const nextEventDate = upcomingEvents[0] ? formatDate(upcomingEvents[0].date) : 'None scheduled'

  const statusBreakdown = [
    { label: 'Pending', value: stats.pendingComplaints, dot: 'bg-warn', pct: Math.round((stats.pendingComplaints / denom) * 100) },
    { label: 'In progress', value: stats.inProgressComplaints, dot: 'bg-info', pct: Math.round((stats.inProgressComplaints / denom) * 100) },
    { label: 'Resolved', value: stats.resolvedComplaints, dot: 'bg-ok', pct: resolvedPct },
  ]

  return (
    <AppShell contextLabel={`Overview · ${period}`} headerRight={headerProfile}>
      <PageHeader
        title="Campus overview"
        subtitle={[user.college_name, user.role, period].filter(Boolean).join(' · ')}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Published notices"
          value={stats.totalNotices}
          meta={`${recentNotices.length} shown below`}
        />
        <StatCard
          label="Upcoming events"
          value={stats.upcomingEvents}
          meta={`Next ${nextEventDate}`}
        />
        <StatCard
          label="Pending complaints"
          value={stats.pendingComplaints}
          meta={`${stats.inProgressComplaints} in progress`}
          accent
        />
        <StatCard
          label="Study materials"
          value={studyCount}
          meta="Notes & syllabus"
        />
      </div>

      <div className="grid lg:grid-cols-[1.65fr_1fr] gap-6 items-start">
        <div className="space-y-6 min-w-0">
          <section className="bg-surface border border-line rounded-2xl surface-shadow overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
              <h2 className="text-[15px] font-medium text-ink">Recent notices</h2>
              <button
                type="button"
                onClick={() => navigate('/dashboard/notices-events')}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-accent-text hover:underline cursor-pointer"
              >
                View all
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </div>
            {recentNotices.length === 0 ? (
              <p className="px-6 py-8 text-[14px] text-ink-3">No notices published yet</p>
            ) : (
              <div className="divide-y divide-line">
                {recentNotices.map((n, idx) => (
                  <button
                    key={n._id}
                    type="button"
                    onClick={() => navigate('/dashboard/notices-events')}
                    className="w-full text-left flex items-start gap-4 px-6 py-4 hover:bg-raised/45 transition-colors duration-150 cursor-pointer"
                  >
                    <span className="text-[12px] font-mono text-ink-3 tabular-nums pt-0.5 w-10 shrink-0">
                      N-{String(recentNotices.length - idx).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-medium text-ink leading-snug">
                        {n.title}
                      </p>
                      <div className="flex items-center gap-2.5 mt-1 text-[12px] text-ink-3">
                        {n.category && (
                          <span className="inline-flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${CATEGORY_DOT[n.category] || 'bg-ink-3'}`} />
                            {n.category}
                          </span>
                        )}
                        {n.created_by?.name && (
                          <>
                            <span>·</span>
                            <span className="truncate">{n.created_by.name}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="text-[12px] font-mono text-ink-3 tabular-nums shrink-0 pt-0.5">
                      {formatDate(n.createdAt)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="bg-surface border border-line rounded-2xl p-6 surface-shadow">
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <div>
                <h2 className="text-[15px] font-medium text-ink">Complaint status</h2>
                <p className="text-[13px] text-ink-2 mt-0.5">
                  {totalComplaints === 0
                    ? 'No complaints logged yet'
                    : `${totalComplaints} total · ${resolvedPct}% resolved`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/dashboard/complaints')}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-accent-text hover:underline cursor-pointer shrink-0"
              >
                Manage
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </div>

            <div className="h-3 rounded-full overflow-hidden bg-raised flex mb-6">
              {totalComplaints > 0 && (
                <>
                  <div
                    className="h-full bg-warn transition-[width] duration-300"
                    style={{ width: `${(stats.pendingComplaints / denom) * 100}%` }}
                  />
                  <div
                    className="h-full bg-info transition-[width] duration-300"
                    style={{ width: `${(stats.inProgressComplaints / denom) * 100}%` }}
                  />
                  <div
                    className="h-full bg-ok transition-[width] duration-300"
                    style={{ width: `${(stats.resolvedComplaints / denom) * 100}%` }}
                  />
                </>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-line">
              {statusBreakdown.map(item => (
                <div key={item.label} className="min-w-0">
                  <div className="flex items-center gap-2 text-[12px] text-ink-2">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
                    <span className="truncate">{item.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1.5">
                    <span className="text-[22px] leading-none font-medium text-ink tabular-nums">
                      {item.value}
                    </span>
                    <span className="text-[12px] font-mono text-ink-3 tabular-nums">
                      {totalComplaints > 0 ? `${item.pct}%` : '0%'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="bg-surface border border-line rounded-2xl surface-shadow overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line">
            <h2 className="text-[15px] font-medium text-ink">Upcoming events</h2>
            <button
              type="button"
              onClick={() => navigate('/dashboard/notices-events')}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-accent-text hover:underline cursor-pointer"
            >
              Calendar
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>
          {upcomingEvents.length === 0 ? (
            <p className="px-6 py-8 text-[14px] text-ink-3">No upcoming events scheduled</p>
          ) : (
            <div className="divide-y divide-line">
              {upcomingEvents.map(e => (
                <div key={e._id} className="flex items-center gap-4 px-6 py-4">
                  <div className="w-12 py-1.5 rounded-lg bg-raised border border-line flex flex-col items-center shrink-0">
                    <span className="text-[11px] font-mono text-accent-text leading-none">
                      {new Date(e.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-[18px] font-mono font-medium text-ink tabular-nums leading-tight mt-0.5">
                      {String(new Date(e.date).getDate()).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium text-ink truncate">{e.title}</p>
                    <p className="text-[12px] text-ink-3 truncate mt-0.5 font-mono tabular-nums">
                      {e.venue}{e.time ? ` · ${e.time}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  )
}
