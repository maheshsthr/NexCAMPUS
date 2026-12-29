import { useState, useEffect } from 'react'
import { Search, ChevronLeft, ChevronRight, MapPin, Clock, Plus, X, Edit3, Trash2 } from 'lucide-react'
import AppShell from '../components/AppShell'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import Dropdown from '../components/Dropdown'
import { getNotices, getEvents, createNotice, updateNotice, deleteNotice, createEvent, updateEvent, deleteEvent } from '../api'

const CATEGORIES = ['All', 'Academic', 'Library', 'Facility', 'Events', 'Finance', 'Tech', 'Cultural', 'Sports']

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

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function CategoryLabel({ cat }) {
  if (!cat) return null
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-ink-2">
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${CATEGORY_DOT[cat] || 'bg-ink-3'}`} />
      {cat}
    </span>
  )
}

const emptyNotice = { title: '', description: '', category: '' }
const emptyEvent = { title: '', description: '', date: '', venue: '', time: '', category: '' }

export default function NoticeEvents() {
  const [tab, setTab] = useState('notices')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [page, setPage] = useState(1)
  const ITEMS_PER_PAGE = 4
  const [noticesData, setNoticesData] = useState({ notices: [], total: 0, totalPages: 0 })
  const [eventsData, setEventsData] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyNotice)
  const [formErrors, setFormErrors] = useState({})
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isAdmin = user.role === 'Admin'

  useEffect(() => {
    setLoading(true)
    if (tab === 'notices') {
      getNotices({ search, category: filter, page, limit: ITEMS_PER_PAGE })
        .then(setNoticesData)
        .catch(console.error)
        .finally(() => setLoading(false))
    } else {
      getEvents({ search, category: filter })
        .then(res => setEventsData(res.events || []))
        .catch(console.error)
        .finally(() => setLoading(false))
    }
  }, [tab, search, filter, page])

  function handleTabChange(newTab) {
    setTab(newTab)
    setPage(1)
    setSearch('')
    setFilter('All')
  }

  function openCreateForm() {
    setEditing(null)
    setForm(tab === 'notices' ? { ...emptyNotice } : { ...emptyEvent })
    setFormErrors({})
    setShowForm(true)
  }

  function openEditForm(item) {
    setEditing(item)
    if (tab === 'notices') {
      setForm({ title: item.title, description: item.description, category: item.category || '' })
    } else {
      setForm({
        title: item.title,
        description: item.description,
        date: item.date ? item.date.slice(0, 10) : '',
        venue: item.venue || '',
        time: item.time || '',
        category: item.category || '',
      })
    }
    setFormErrors({})
    setShowForm(true)
  }

  function handleFormChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleFormSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    if (!form.description.trim()) errs.description = 'Description is required'
    if (tab === 'events' && !form.date) errs.date = 'Date is required'
    if (tab === 'events' && !form.venue.trim()) errs.venue = 'Venue is required'
    setFormErrors(errs)
    if (Object.keys(errs).length) return

    try {
      if (tab === 'notices') {
        if (editing) await updateNotice(editing._id, form)
        else await createNotice(form)
        const res = await getNotices({ search, category: filter, page, limit: ITEMS_PER_PAGE })
        setNoticesData(res)
      } else {
        if (editing) await updateEvent(editing._id, form)
        else await createEvent(form)
        const res = await getEvents({ search, category: filter })
        setEventsData(res.events || [])
      }
      setShowForm(false)
      setEditing(null)
      setForm(tab === 'notices' ? { ...emptyNotice } : { ...emptyEvent })
    } catch (err) {
      setFormErrors({ submit: err.message })
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this item?')) return
    try {
      if (tab === 'notices') {
        await deleteNotice(id)
        const res = await getNotices({ search, category: filter, page, limit: ITEMS_PER_PAGE })
        setNoticesData(res)
      } else {
        await deleteEvent(id)
        const res = await getEvents({ search, category: filter })
        setEventsData(res.events || [])
      }
    } catch (err) {
      console.error(err)
    }
  }

  const headerAction = isAdmin ? (
    <button
      type="button"
      onClick={openCreateForm}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight cursor-pointer"
    >
      <Plus size={15} strokeWidth={1.5} />
      {tab === 'notices' ? 'New notice' : 'New event'}
    </button>
  ) : null

  return (
    <AppShell
      contextLabel={`Workspace / Notices & Events`}
      headerRight={headerAction}
    >
      <PageHeader
        title="Notices & events"
        subtitle={tab === 'notices' ? 'Campus announcements ordered by date' : 'Scheduled talks, workshops, and campus dates'}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex gap-1 bg-raised border border-line p-1 rounded-lg">
          {['notices', 'events'].map(t => (
            <button
              key={t}
              type="button"
              onClick={() => handleTabChange(t)}
              className={`h-8 px-4 rounded-md text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                tab === t ? 'bg-surface text-ink surface-shadow' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {t === 'notices' ? 'Notices' : 'Events'}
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
              onChange={e => { setSearch(e.target.value); setPage(1) }}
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
        <Loader label={`Loading ${tab}`} />
      ) : tab === 'notices' ? (
        noticesData.notices.length === 0 ? (
          <EmptyState message="No notices found" hint="Try adjusting the search or category filter" />
        ) : (
          <>
            <div className="grid md:grid-cols-2 gap-4">
              {noticesData.notices.map((n, idx) => (
                <article
                  key={n._id}
                  className="bg-surface border border-line rounded-xl p-6 surface-shadow flex flex-col gap-3 group relative"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[12px] font-mono text-ink-3 tabular-nums">
                        N-{String((page - 1) * ITEMS_PER_PAGE + idx + 1).padStart(2, '0')}
                      </span>
                      <CategoryLabel cat={n.category} />
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[12px] font-mono text-ink-3 tabular-nums">
                        {formatDate(n.createdAt)}
                      </span>
                      {isAdmin && (
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150">
                          <button
                            type="button"
                            onClick={() => openEditForm(n)}
                            className="w-7 h-7 flex items-center justify-center rounded-md text-ink-3 hover:bg-raised hover:text-ink cursor-pointer"
                            aria-label="Edit notice"
                          >
                            <Edit3 size={14} strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(n._id)}
                            className="w-7 h-7 flex items-center justify-center rounded-md text-ink-3 hover:bg-bad/10 hover:text-bad cursor-pointer"
                            aria-label="Delete notice"
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="text-[16px] font-medium text-ink leading-snug">{n.title}</h3>
                  <p className="text-[14px] text-ink-2 leading-relaxed">{n.description}</p>
                </article>
              ))}
            </div>

            {noticesData.totalPages > 1 && (
              <div className="flex items-center justify-between gap-4 mt-6 pt-4 border-t border-line">
                <span className="text-[13px] font-mono text-ink-3 tabular-nums">
                  Page {page} of {noticesData.totalPages}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink-2 hover:bg-raised hover:text-ink disabled:opacity-40 btn-press cursor-pointer"
                  >
                    <ChevronLeft size={14} strokeWidth={1.5} />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page === noticesData.totalPages}
                    onClick={() => setPage(p => Math.min(noticesData.totalPages, p + 1))}
                    className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink-2 hover:bg-raised hover:text-ink disabled:opacity-40 btn-press cursor-pointer"
                  >
                    Next
                    <ChevronRight size={14} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            )}
          </>
        )
      ) : eventsData.length === 0 ? (
        <EmptyState message="No events found" hint="Try adjusting the search or category filter" />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {eventsData.map(e => (
            <EventCard key={e._id} event={e} isAdmin={isAdmin} onEdit={openEditForm} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 animate-popover" onClick={() => setShowForm(false)}>
          <div className="bg-surface border border-line rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto float-shadow animate-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 h-14 border-b border-line">
              <h2 className="text-[16px] font-medium text-ink">
                {editing ? `Edit ${tab === 'notices' ? 'notice' : 'event'}` : `New ${tab === 'notices' ? 'notice' : 'event'}`}
              </h2>
              <button type="button" onClick={() => setShowForm(false)} className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-3 hover:bg-raised hover:text-ink cursor-pointer" aria-label="Close">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  placeholder="Enter title"
                  className={`w-full h-10 bg-canvas border ${formErrors.title ? 'border-bad' : 'border-line'} rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3`}
                />
                {formErrors.title && <span className="text-[12px] text-bad mt-1 block">{formErrors.title}</span>}
              </div>

              {tab === 'notices' ? (
                <>
                  <div>
                    <label className="block text-[13px] font-medium text-ink mb-1.5">Category</label>
                    <Dropdown
                      value={form.category}
                      onChange={val => setForm(p => ({ ...p, category: val }))}
                      options={[{ value: '', label: 'General' }, ...CATEGORIES.filter(c => c !== 'All').map(c => ({ value: c, label: c }))]}
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-ink mb-1.5">Description</label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleFormChange}
                      rows={4}
                      placeholder="Write notice details"
                      className={`w-full bg-canvas border ${formErrors.description ? 'border-bad' : 'border-line'} rounded-lg px-3 py-2.5 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3 resize-none`}
                    />
                    {formErrors.description && <span className="text-[12px] text-bad mt-1 block">{formErrors.description}</span>}
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[13px] font-medium text-ink mb-1.5">Date</label>
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleFormChange}
                        className={`w-full h-10 bg-canvas border ${formErrors.date ? 'border-bad' : 'border-line'} rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent`}
                      />
                      {formErrors.date && <span className="text-[12px] text-bad mt-1 block">{formErrors.date}</span>}
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-ink mb-1.5">Time</label>
                      <input
                        type="time"
                        name="time"
                        value={form.time}
                        onChange={handleFormChange}
                        className="w-full h-10 bg-canvas border border-line rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-ink mb-1.5">Venue</label>
                    <input
                      type="text"
                      name="venue"
                      value={form.venue}
                      onChange={handleFormChange}
                      placeholder="Main Auditorium"
                      className={`w-full h-10 bg-canvas border ${formErrors.venue ? 'border-bad' : 'border-line'} rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3`}
                    />
                    {formErrors.venue && <span className="text-[12px] text-bad mt-1 block">{formErrors.venue}</span>}
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-ink mb-1.5">Category</label>
                    <Dropdown
                      value={form.category}
                      onChange={val => setForm(p => ({ ...p, category: val }))}
                      options={[{ value: '', label: 'General' }, ...CATEGORIES.filter(c => c !== 'All').map(c => ({ value: c, label: c }))]}
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-ink mb-1.5">Description</label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleFormChange}
                      rows={3}
                      placeholder="Event summary"
                      className={`w-full bg-canvas border ${formErrors.description ? 'border-bad' : 'border-line'} rounded-lg px-3 py-2.5 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3 resize-none`}
                    />
                    {formErrors.description && <span className="text-[12px] text-bad mt-1 block">{formErrors.description}</span>}
                  </div>
                </>
              )}

              {formErrors.submit && <p className="text-[12px] text-bad">{formErrors.submit}</p>}
              <button type="submit" className="w-full h-10 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight cursor-pointer">
                {editing ? 'Save changes' : 'Publish'}
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  )
}

function EventCard({ event: e, isAdmin, onEdit, onDelete }) {
  const dateObj = new Date(e.date)
  const month = dateObj.toLocaleDateString('en-US', { month: 'short' })
  const day = String(dateObj.getDate()).padStart(2, '0')
  const year = dateObj.getFullYear()

  return (
    <article className="bg-surface border border-line rounded-xl p-5 surface-shadow flex gap-4 group relative">
      <div className="w-14 h-fit py-2 rounded-lg bg-raised border border-line flex flex-col items-center shrink-0">
        <span className="text-[11px] font-mono text-accent-text leading-none">{month}</span>
        <span className="text-[22px] font-mono font-medium text-ink tabular-nums leading-tight mt-0.5">{day}</span>
        <span className="text-[11px] font-mono text-ink-3 tabular-nums leading-none mt-0.5">{year}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <CategoryLabel cat={e.category} />
          {isAdmin && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150 shrink-0">
              <button type="button" onClick={() => onEdit(e)} className="w-7 h-7 flex items-center justify-center rounded-md text-ink-3 hover:bg-raised hover:text-ink cursor-pointer" aria-label="Edit event">
                <Edit3 size={14} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => onDelete(e._id)} className="w-7 h-7 flex items-center justify-center rounded-md text-ink-3 hover:bg-bad/10 hover:text-bad cursor-pointer" aria-label="Delete event">
                <Trash2 size={14} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
        <h3 className="text-[16px] font-medium text-ink leading-snug mb-1.5">{e.title}</h3>
        <p className="text-[13px] text-ink-2 leading-relaxed mb-3">{e.description}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-mono text-ink-3 pt-3 border-t border-line tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={13} strokeWidth={1.5} />
            {e.venue}
          </span>
          {e.time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} strokeWidth={1.5} />
              {e.time}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
