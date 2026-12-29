import { useState, useEffect } from 'react'
import { Search, Plus, X, MapPin, Trash2 } from 'lucide-react'
import AppShell from '../components/AppShell'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import Dropdown from '../components/Dropdown'
import { getLostFound, reportLostFound, deleteLostFound } from '../api'

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Bottles', 'Documents', 'Stationery', 'Clothing', 'Other']

export default function LostFound() {
  const [tab, setTab] = useState('lost')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [items, setItems] = useState([])
  const [reportType, setReportType] = useState('lost')
  const [form, setForm] = useState({ item_name: '', category: '', location: '', description: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  function load() {
    setLoading(true)
    getLostFound({ search, category: filter, type: tab })
      .then(res => setItems(res.items || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [tab, search, filter])

  function validate() {
    const errs = {}
    if (!form.item_name.trim()) errs.item_name = 'Item name is required'
    if (!form.category) errs.category = 'Select a category'
    if (!form.location.trim()) errs.location = 'Location is required'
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
      await reportLostFound({
        item_name: form.item_name.trim(),
        category: form.category,
        location: form.location.trim(),
        description: form.description.trim(),
        type: reportType,
      })
      setForm({ item_name: '', category: '', location: '', description: '' })
      setShowForm(false)
      load()
    } catch (err) {
      setErrors({ submit: err.message })
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this item?')) return
    try {
      await deleteLostFound(id)
      load()
    } catch (err) {
      alert(err.message)
    }
  }

  function openForm(type) {
    setReportType(type)
    setForm({ item_name: '', category: '', location: '', description: '' })
    setErrors({})
    setShowForm(true)
  }

  const headerActions = (
    <>
      <button
        type="button"
        onClick={() => openForm('lost')}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-[13px] font-medium bg-surface hover:bg-raised border border-line text-ink btn-press cursor-pointer"
      >
        <Plus size={14} strokeWidth={1.5} />
        Report lost
      </button>
      <button
        type="button"
        onClick={() => openForm('found')}
        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight cursor-pointer"
      >
        <Plus size={14} strokeWidth={1.5} />
        Report found
      </button>
    </>
  )

  return (
    <AppShell contextLabel="Workspace / Lost & Found" headerRight={headerActions}>
      <PageHeader
        title="Lost & found"
        subtitle="Catalog of misplaced and recovered belongings reported on campus"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex gap-1 bg-raised border border-line p-1 rounded-lg">
          {[
            { key: 'lost', label: 'Lost items' },
            { key: 'found', label: 'Found items' },
          ].map(t => (
            <button
              key={t.key}
              type="button"
              onClick={() => { setTab(t.key); setSearch(''); setFilter('All') }}
              className={`h-8 px-4 rounded-md text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                tab === t.key ? 'bg-surface text-ink surface-shadow' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 h-9 bg-surface border border-line hover:border-line-strong focus-within:border-accent rounded-lg px-3 transition-colors duration-150">
            <Search size={15} strokeWidth={1.5} className="text-ink-3 shrink-0" />
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 w-40"
            />
          </div>
          <Dropdown
            value={filter}
            onChange={setFilter}
            options={CATEGORIES.map(c => ({ value: c, label: c === 'All' ? 'All categories' : c }))}
            className="w-40"
          />
        </div>
      </div>

      {loading ? (
        <Loader label="Loading items" />
      ) : items.length === 0 ? (
        <EmptyState message={`No ${tab} items reported`} hint="Try another category or file a new report" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(item => {
            const isOwner = user._id && item.reported_by && (user._id === item.reported_by._id || user._id === item.reported_by)
            const isLost = item.type === 'lost'
            return (
              <article key={item._id} className="bg-surface border border-line rounded-xl p-5 surface-shadow flex flex-col gap-3 group">
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${isLost ? 'text-bad' : 'text-ok'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isLost ? 'bg-bad' : 'bg-ok'}`} />
                    {isLost ? 'Lost' : 'Found'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-mono text-ink-3 tabular-nums">
                      {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    {(isOwner || user.role === 'Admin') && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="w-7 h-7 flex items-center justify-center rounded-md text-ink-3 hover:bg-bad/10 hover:text-bad opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 cursor-pointer"
                        aria-label="Delete item"
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-[16px] font-medium text-ink leading-snug">{item.item_name}</h3>
                  {item.category && <p className="text-[12px] text-ink-3 mt-0.5">{item.category}</p>}
                </div>

                <p className="text-[13px] text-ink-2 leading-relaxed flex-1">{item.description}</p>

                <div className="pt-3 border-t border-line flex items-center gap-1.5 text-[12px] font-mono text-ink-3">
                  <MapPin size={13} strokeWidth={1.5} className="shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 animate-popover" onClick={() => setShowForm(false)}>
          <div className="bg-surface border border-line rounded-2xl w-full max-w-lg float-shadow animate-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 h-14 border-b border-line">
              <h2 className="text-[16px] font-medium text-ink">
                Report {reportType === 'lost' ? 'lost' : 'found'} item
              </h2>
              <button type="button" onClick={() => setShowForm(false)} className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-3 hover:bg-raised hover:text-ink cursor-pointer" aria-label="Close">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Item name</label>
                <input
                  type="text"
                  value={form.item_name}
                  onChange={e => { setForm(p => ({ ...p, item_name: e.target.value })); setErrors(p => ({ ...p, item_name: '' })) }}
                  placeholder="Black water bottle"
                  className={`w-full h-10 bg-canvas border ${errors.item_name ? 'border-bad' : 'border-line'} rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3`}
                />
                {errors.item_name && <span className="text-[12px] text-bad mt-1 block">{errors.item_name}</span>}
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Category</label>
                <Dropdown
                  value={form.category}
                  onChange={val => { setForm(p => ({ ...p, category: val })); setErrors(p => ({ ...p, category: '' })) }}
                  error={errors.category}
                  options={[{ value: '', label: 'Select category' }, ...CATEGORIES.filter(c => c !== 'All').map(cat => ({ value: cat, label: cat }))]}
                />
                {errors.category && <span className="text-[12px] text-bad mt-1 block">{errors.category}</span>}
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Location</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={e => { setForm(p => ({ ...p, location: e.target.value })); setErrors(p => ({ ...p, location: '' })) }}
                  placeholder="Library, 2nd floor"
                  className={`w-full h-10 bg-canvas border ${errors.location ? 'border-bad' : 'border-line'} rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3`}
                />
                {errors.location && <span className="text-[12px] text-bad mt-1 block">{errors.location}</span>}
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => { setForm(p => ({ ...p, description: e.target.value })); setErrors(p => ({ ...p, description: '' })) }}
                  placeholder="Color, brand, or identifying marks"
                  rows={3}
                  className={`w-full bg-canvas border ${errors.description ? 'border-bad' : 'border-line'} rounded-lg px-3 py-2.5 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3 resize-none`}
                />
                {errors.description && <span className="text-[12px] text-bad mt-1 block">{errors.description}</span>}
              </div>
              {errors.submit && <p className="text-[12px] text-bad">{errors.submit}</p>}
              <button type="submit" className="w-full h-10 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight cursor-pointer">
                Submit report
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  )
}
