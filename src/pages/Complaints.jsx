import { useState, useEffect } from 'react'
import { Search, Plus, X, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import Dropdown from '../components/Dropdown'
import { getComplaints, createComplaint, updateComplaintStatus, deleteComplaint } from '../api'

const CATEGORIES = ['Infrastructure', 'Food Services', 'Hostel', 'Academic', 'Cleanliness', 'Security', 'Transport', 'Other']

const STATUS_MAP = {
  all: { label: 'All' },
  pending: { label: 'Pending', dot: 'bg-warn', text: 'text-warn' },
  'in-progress': { label: 'In progress', dot: 'bg-info', text: 'text-info' },
  resolved: { label: 'Resolved', dot: 'bg-ok', text: 'text-ok' },
}

export default function Complaints() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [complaints, setComplaints] = useState([])
  const [summary, setSummary] = useState({ pending: 0, 'in-progress': 0, resolved: 0, total: 0 })
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isAdmin = user.role === 'Admin'
  const [form, setForm] = useState({ title: '', category: '', description: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)

  function load() {
    setLoading(true)
    getComplaints({ search, status: statusFilter })
      .then(res => {
        setComplaints(res.complaints || [])
        setSummary(res.summary || { pending: 0, 'in-progress': 0, resolved: 0, total: 0 })
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [search, statusFilter])

  function validate() {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    if (!form.category) errs.category = 'Select a category'
    if (!form.description.trim()) errs.description = 'Description is required'
    else if (form.description.trim().length < 20) errs.description = 'Minimum 20 characters'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return
    try {
      await createComplaint({
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
      })
      setForm({ title: '', category: '', description: '' })
      setShowForm(false)
      load()
    } catch (err) {
      setErrors({ submit: err.message })
    }
  }

  async function handleStatusChange(id, newStatus) {
    try {
      await updateComplaintStatus(id, newStatus)
      load()
    } catch (err) {
      console.error(err)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this complaint?')) return
    try {
      await deleteComplaint(id)
      load()
    } catch (err) {
      alert(err.message)
    }
  }

  const headerAction = !isAdmin ? (
    <button
      type="button"
      onClick={() => setShowForm(true)}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight cursor-pointer"
    >
      <Plus size={15} strokeWidth={1.5} />
      New complaint
    </button>
  ) : null

  return (
    <AppShell contextLabel="Workspace / Complaints" headerRight={headerAction}>
      <PageHeader
        title="Complaints"
        subtitle={isAdmin ? 'Review and update status for submitted campus issues' : 'Submit and follow status for your campus requests'}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Pending" value={summary.pending} meta="Awaiting review" accent={summary.pending > 0} />
        <StatCard label="In progress" value={summary['in-progress']} meta="Being addressed" />
        <StatCard label="Resolved" value={summary.resolved} meta="Closed" />
        <StatCard label="Total" value={summary.total} meta="All requests" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2 h-9 bg-surface border border-line hover:border-line-strong focus-within:border-accent rounded-lg px-3 transition-colors duration-150">
          <Search size={15} strokeWidth={1.5} className="text-ink-3 shrink-0" />
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 w-48"
          />
        </div>
        <div className="inline-flex gap-1 bg-raised border border-line p-1 rounded-lg flex-wrap">
          {['all', 'pending', 'in-progress', 'resolved'].map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`h-8 px-3 rounded-md text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                statusFilter === s ? 'bg-surface text-ink surface-shadow' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {STATUS_MAP[s].label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <Loader label="Loading complaints" />
      ) : complaints.length === 0 ? (
        <EmptyState message="No complaints found" hint="Try another filter or submit a new complaint" />
      ) : (
        <div className="bg-surface border border-line rounded-xl surface-shadow overflow-x-auto">
          <table className="w-full min-w-[680px]">
            <thead>
              <tr className="border-b border-line bg-canvas/60">
                <th className="text-left text-[12px] font-medium text-ink-3 py-3 px-4 w-24">ID</th>
                {isAdmin && <th className="text-left text-[12px] font-medium text-ink-3 py-3 px-4">Student</th>}
                <th className="text-left text-[12px] font-medium text-ink-3 py-3 px-4">Issue</th>
                <th className="text-left text-[12px] font-medium text-ink-3 py-3 px-4">Category</th>
                <th className="text-left text-[12px] font-medium text-ink-3 py-3 px-4 w-32">Date</th>
                <th className="text-right text-[12px] font-medium text-ink-3 py-3 px-4 w-44">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {complaints.map(c => {
                const s = STATUS_MAP[c.status] || STATUS_MAP.pending
                return (
                  <tr key={c._id} className="hover:bg-raised/40 transition-colors duration-150">
                    <td className="py-3.5 px-4 text-[12px] font-mono text-ink-3 tabular-nums">
                      #{String(c._id).slice(-5)}
                    </td>
                    {isAdmin && (
                      <td className="py-3.5 px-4 text-[13px] text-ink-2 whitespace-nowrap">
                        {c.created_by?.name || 'Unknown'}
                      </td>
                    )}
                    <td className="py-3.5 px-4">
                      <Link
                        to={`/dashboard/complaints/${c._id}`}
                        state={{ complaint: c, user }}
                        className="text-[14px] font-medium text-ink hover:text-accent-text transition-colors duration-150 block"
                      >
                        {c.title}
                      </Link>
                      <span className="text-[12px] text-ink-3 block mt-0.5 line-clamp-1">
                        {c.description}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[13px] text-ink-2 whitespace-nowrap">{c.category}</td>
                    <td className="py-3.5 px-4 text-[12px] font-mono text-ink-3 tabular-nums whitespace-nowrap">
                      {new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {isAdmin ? (
                        <Dropdown
                          value={c.status}
                          onChange={val => handleStatusChange(c._id, val)}
                          options={[
                            { value: 'pending', label: 'Pending' },
                            { value: 'in-progress', label: 'In progress' },
                            { value: 'resolved', label: 'Resolved' },
                          ]}
                          className="inline-block w-36 text-left"
                        />
                      ) : (
                        <div className="inline-flex items-center justify-end gap-2">
                          <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${s.text}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                            {s.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDelete(c._id)}
                            className="w-7 h-7 flex items-center justify-center rounded-md text-ink-3 hover:bg-bad/10 hover:text-bad cursor-pointer"
                            aria-label="Delete complaint"
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {showForm && !isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 animate-popover" onClick={() => setShowForm(false)}>
          <div className="bg-surface border border-line rounded-2xl w-full max-w-lg float-shadow animate-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 h-14 border-b border-line">
              <h2 className="text-[16px] font-medium text-ink">Submit complaint</h2>
              <button type="button" onClick={() => setShowForm(false)} className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-3 hover:bg-raised hover:text-ink cursor-pointer" aria-label="Close">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => { setForm(p => ({ ...p, title: e.target.value })); setErrors(p => ({ ...p, title: '' })) }}
                  placeholder="Brief summary of the issue"
                  className={`w-full h-10 bg-canvas border ${errors.title ? 'border-bad' : 'border-line'} rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3`}
                />
                {errors.title && <span className="text-[12px] text-bad mt-1 block">{errors.title}</span>}
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Category</label>
                <Dropdown
                  value={form.category}
                  onChange={val => { setForm(p => ({ ...p, category: val })); setErrors(p => ({ ...p, category: '' })) }}
                  error={errors.category}
                  options={[{ value: '', label: 'Select category' }, ...CATEGORIES.map(cat => ({ value: cat, label: cat }))]}
                />
                {errors.category && <span className="text-[12px] text-bad mt-1 block">{errors.category}</span>}
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => { setForm(p => ({ ...p, description: e.target.value })); setErrors(p => ({ ...p, description: '' })) }}
                  placeholder="Include building, room, or time details"
                  rows={4}
                  className={`w-full bg-canvas border ${errors.description ? 'border-bad' : 'border-line'} rounded-lg px-3 py-2.5 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3 resize-none`}
                />
                {errors.description && <span className="text-[12px] text-bad mt-1 block">{errors.description}</span>}
              </div>
              {errors.submit && <p className="text-[12px] text-bad">{errors.submit}</p>}
              <button type="submit" className="w-full h-10 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight cursor-pointer">
                Submit complaint
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  )
}
