import { useState, useEffect, useRef } from 'react'
import { Search, Upload, Trash2, X, AlertCircle } from 'lucide-react'
import AppShell from '../components/AppShell'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import { getGallery, uploadGalleryImage, deleteGalleryImage } from '../api'

export default function Gallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isAdmin = user.role === 'Admin'
  const [showUpload, setShowUpload] = useState(false)
  const [form, setForm] = useState({ title: '', event_name: '' })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const fileRef = useRef()
  const [search, setSearch] = useState('')
  const [uploadError, setUploadError] = useState('')

  function load() {
    setLoading(true)
    getGallery()
      .then(res => setImages(res.images || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  function handleFile(e) {
    const f = e.target.files[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  async function handleUpload(e) {
    e.preventDefault()
    if (!file || !form.title.trim()) return
    setUploading(true)
    setUploadError('')
    try {
      const fd = new FormData()
      fd.append('image', file)
      fd.append('title', form.title.trim())
      if (form.event_name.trim()) fd.append('event_name', form.event_name.trim())
      await uploadGalleryImage(fd)
      setForm({ title: '', event_name: '' })
      setFile(null)
      setPreview(null)
      setShowUpload(false)
      load()
    } catch (err) {
      setUploadError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this image?')) return
    try {
      await deleteGalleryImage(id)
      load()
    } catch (err) {
      console.error(err)
    }
  }

  const filtered = images.filter(img =>
    img.title?.toLowerCase().includes(search.toLowerCase()) ||
    img.event_name?.toLowerCase().includes(search.toLowerCase())
  )

  const headerAction = isAdmin ? (
    <button
      type="button"
      onClick={() => setShowUpload(true)}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight cursor-pointer"
    >
      <Upload size={15} strokeWidth={1.5} />
      Upload photo
    </button>
  ) : null

  return (
    <AppShell contextLabel="Workspace / Gallery" headerRight={headerAction}>
      <PageHeader
        title="Gallery"
        subtitle="Photos from campus events, workshops, and daily life"
      />

      <div className="flex items-center gap-2 h-9 bg-surface border border-line hover:border-line-strong focus-within:border-accent rounded-lg px-3 transition-colors duration-150 max-w-xs mb-6">
        <Search size={15} strokeWidth={1.5} className="text-ink-3 shrink-0" />
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0"
        />
      </div>

      {loading ? (
        <Loader label="Loading gallery" />
      ) : filtered.length === 0 ? (
        <EmptyState
          message="No photos found"
          hint={isAdmin ? 'Upload the first campus photo to start the gallery' : 'No photos match your search'}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(img => (
            <figure
              key={img._id}
              className="bg-surface border border-line rounded-xl overflow-hidden surface-shadow group relative flex flex-col"
            >
              <div className="aspect-[16/10] bg-raised overflow-hidden">
                <img src={img.image_url} alt={img.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <figcaption className="p-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-ink truncate">{img.title}</p>
                  {img.event_name && <p className="text-[12px] text-ink-2 truncate mt-0.5">{img.event_name}</p>}
                </div>
                <span className="text-[12px] font-mono text-ink-3 tabular-nums shrink-0 pt-0.5">
                  {new Date(img.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </figcaption>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => handleDelete(img._id)}
                  className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg bg-surface/95 border border-line text-ink-2 hover:text-bad opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 cursor-pointer"
                  aria-label="Delete image"
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                </button>
              )}
            </figure>
          ))}
        </div>
      )}

      {showUpload && isAdmin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 animate-popover"
          onClick={() => { setShowUpload(false); setPreview(null); setFile(null) }}
        >
          <div className="bg-surface border border-line rounded-2xl w-full max-w-lg float-shadow animate-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 h-14 border-b border-line">
              <h2 className="text-[16px] font-medium text-ink">Upload photo</h2>
              <button
                type="button"
                onClick={() => { setShowUpload(false); setPreview(null); setFile(null) }}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-3 hover:bg-raised hover:text-ink cursor-pointer"
                aria-label="Close"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <form onSubmit={handleUpload} className="p-6 space-y-4">
              {uploadError && (
                <div className="flex items-center gap-2 bg-bad/10 border border-bad/25 text-bad text-[13px] px-3 py-2.5 rounded-lg">
                  <AlertCircle size={15} strokeWidth={1.5} />
                  <span>{uploadError}</span>
                </div>
              )}
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Image</label>
                {preview ? (
                  <div className="relative rounded-lg overflow-hidden border border-line">
                    <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
                    <button
                      type="button"
                      onClick={() => { setFile(null); setPreview(null) }}
                      className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-md bg-surface border border-line text-ink-2 hover:text-ink cursor-pointer"
                      aria-label="Remove image"
                    >
                      <X size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="w-full border border-dashed border-line-strong rounded-lg p-8 text-center hover:border-accent hover:bg-raised/40 transition-colors duration-150 cursor-pointer"
                  >
                    <Upload size={18} strokeWidth={1.5} className="mx-auto text-ink-3 mb-2" />
                    <p className="text-[13px] text-ink-2">Choose an image file</p>
                  </button>
                )}
                <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  placeholder="Photo title"
                  className="w-full h-10 bg-canvas border border-line rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Event name (optional)</label>
                <input
                  type="text"
                  value={form.event_name}
                  onChange={e => setForm(p => ({ ...p, event_name: e.target.value }))}
                  placeholder="InnovateX 2026"
                  className="w-full h-10 bg-canvas border border-line rounded-lg px-3 text-[14px] text-ink outline-none focus:border-accent placeholder:text-ink-3"
                />
              </div>
              <button
                type="submit"
                disabled={uploading || !file || !form.title.trim()}
                className="w-full h-10 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight disabled:opacity-50 cursor-pointer"
              >
                {uploading ? 'Uploading' : 'Upload photo'}
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  )
}
