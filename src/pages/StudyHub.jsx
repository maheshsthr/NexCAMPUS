import { useState, useEffect, useRef } from 'react'
import { Search, Download, Upload, X, Trash2, FileText } from 'lucide-react'
import AppShell from '../components/AppShell'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import Dropdown from '../components/Dropdown'
import { getStudyMaterials, uploadStudyMaterial, deleteStudyMaterial, incrementDownload } from '../api'

const SECTIONS = [
  { key: 'notes', label: 'Notes' },
  { key: 'syllabus', label: 'Syllabus' },
]

const SEMESTERS = ['All', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th']

export default function StudyHub() {
  const [tab, setTab] = useState('notes')
  const [search, setSearch] = useState('')
  const [semester, setSemester] = useState('All')
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)
  const [showUpload, setShowUpload] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [file, setFile] = useState(null)
  const [form, setForm] = useState({ title: '', type: 'notes', subject: '', semester: '' })
  const fileRef = useRef()

  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isAdmin = user.role === 'Admin'

  function load() {
    setLoading(true)
    const params = { type: tab }
    if (search) params.search = search
    if (semester !== 'All') params.semester = semester
    getStudyMaterials(params)
      .then(res => setMaterials(res.materials || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [tab, search, semester])

  async function handleDownload(item) {
    try {
      await incrementDownload(item._id)
      window.open(item.file_url, '_blank')
    } catch {
      window.open(item.file_url, '_blank')
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this material?')) return
    try {
      await deleteStudyMaterial(id)
      load()
    } catch (err) {
      console.error(err)
    }
  }

  async function handleUpload(e) {
    e.preventDefault()
    if (!file || !form.title.trim()) return
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('title', form.title.trim())
      fd.append('type', form.type)
      if (form.subject.trim()) fd.append('subject', form.subject.trim())
      if (form.semester.trim()) fd.append('semester', form.semester.trim())
      await uploadStudyMaterial(fd)
      setForm({ title: '', type: 'notes', subject: '', semester: '' })
      setFile(null)
      setShowUpload(false)
      load()
    } catch (err) {
      console.error(err)
    } finally {
      setUploading(false)
    }
  }

  const headerAction = isAdmin ? (
    <button
      type="button"
      onClick={() => setShowUpload(true)}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight cursor-pointer"
    >
      <Upload size={15} strokeWidth={1.5} />
      Upload file
    </button>
  ) : null

  return (
    <AppShell contextLabel="Workspace / Study Hub" headerRight={headerAction}>
      <PageHeader
        title="Study hub"
        subtitle="Course notes and official syllabus files indexed by semester"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex gap-1 bg-raised border border-line p-1 rounded-lg">
          {SECTIONS.map(s => (
            <button
              key={s.key}
              type="button"
              onClick={() => { setTab(s.key); setSearch(''); setSemester('All') }}
              className={`h-8 px-4 rounded-md text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                tab === s.key ? 'bg-surface text-ink surface-shadow' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {s.label}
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
            value={semester}
            onChange={setSemester}
            options={SEMESTERS.map(s => ({ value: s, label: s === 'All' ? 'All semesters' : `${s} semester` }))}
            className="w-40"
          />
        </div>
      </div>

      {loading ? (
        <Loader label={`Loading ${tab}`} />
      ) : materials.length === 0 ? (
        <EmptyState message={`No ${tab} found`} hint="Try another semester or search term" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {materials.map((m, idx) => (
            <article key={m._id} className="bg-surface border border-line rounded-xl p-5 surface-shadow flex flex-col gap-3 group">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-mono text-accent-text tabular-nums">
                  {m.semester ? `SEM ${m.semester.replace(/\D/g, '')}` : 'ALL SEM'} · {String(idx + 1).padStart(2, '0')}
                </span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleDelete(m._id)}
                    className="w-7 h-7 flex items-center justify-center rounded-md text-ink-3 hover:bg-bad/10 hover:text-bad opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 cursor-pointer"
                    aria-label="Delete material"
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-[15px] font-medium text-ink leading-snug">{m.title}</h3>
                {m.subject && <p className="text-[13px] text-ink-2 mt-1">{m.subject}</p>}
              </div>

              <div className="pt-3 border-t border-line flex items-center justify-between gap-3">
                <span className="text-[12px] font-mono text-ink-3 tabular-nums">
                  {m.downloads} downloads
                </span>
                <button
                  type="button"
                  onClick={() => handleDownload(m)}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-raised hover:bg-accent hover:text-accent-ink border border-line text-[13px] font-medium text-ink btn-press cursor-pointer"
                >
                  <Download size={14} strokeWidth={1.5} />
                  Download
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {showUpload && isAdmin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 animate-popover"
          onClick={() => { setShowUpload(false); setFile(null) }}
        >
          <div className="bg-surface border border-line rounded-2xl w-full max-w-lg float-shadow animate-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 h-14 border-b border-line">
              <h2 className="text-[16px] font-medium text-ink">Upload study material</h2>
              <button
                type="button"
                onClick={() => { setShowUpload(false); setFile(null) }}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-3 hover:bg-raised hover:text-ink cursor-pointer"
                aria-label="Close"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <form onSubmit={handleUpload} className="p-6 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Type</label>
                <Dropdown
                  value={form.type}
                  onChange={val => setForm(p => ({ ...p, type: val }))}
                  options={[{ value: 'notes', label: 'Notes' }, { value: 'syllabus', label: 'Syllabus' }]}
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  placeholder="Data Structures Unit 1"
                  className="w-full h-10 bg-canvas border border-line rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-medium text-ink mb-1.5">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                    placeholder="Computer Science"
                    className="w-full h-10 bg-canvas border border-line rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-ink mb-1.5">Semester</label>
                  <Dropdown
                    value={form.semester}
                    onChange={val => setForm(p => ({ ...p, semester: val }))}
                    options={[{ value: '', label: 'Select' }, ...['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].map(s => ({ value: s, label: s }))]}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">File (PDF, DOC, PPT, TXT)</label>
                {file ? (
                  <div className="flex items-center gap-2.5 h-10 bg-accent-soft border border-accent/25 rounded-lg px-3">
                    <FileText size={16} strokeWidth={1.5} className="text-accent-text shrink-0" />
                    <span className="text-[13px] text-ink flex-1 truncate">{file.name}</span>
                    <button type="button" onClick={() => setFile(null)} className="text-ink-3 hover:text-bad cursor-pointer" aria-label="Remove file">
                      <X size={15} strokeWidth={1.5} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="w-full border border-dashed border-line-strong rounded-lg p-6 text-center hover:border-accent hover:bg-raised/40 transition-colors duration-150 cursor-pointer"
                  >
                    <Upload size={18} strokeWidth={1.5} className="mx-auto text-ink-3 mb-1.5" />
                    <p className="text-[13px] text-ink-2">Choose a document file</p>
                  </button>
                )}
                <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" onChange={e => setFile(e.target.files[0])} className="hidden" />
              </div>
              <button
                type="submit"
                disabled={uploading || !file || !form.title.trim()}
                className="w-full h-10 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight disabled:opacity-50 cursor-pointer"
              >
                {uploading ? 'Uploading' : 'Upload file'}
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  )
}
