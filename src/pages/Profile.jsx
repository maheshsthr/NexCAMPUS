import { useState, useEffect } from 'react'
import { Pencil, X, Check } from 'lucide-react'
import AppShell from '../components/AppShell'
import PageHeader from '../components/PageHeader'
import Loader from '../components/Loader'
import Dropdown from '../components/Dropdown'
import { getMe, updateProfile, getCollegeAdmin } from '../api'

const COURSES = ['BCA', 'BBA', 'BCOM', 'MBA', 'MCA', 'MCOM']
const SEMESTERS = ['1', '2', '3', '4', '5', '6']

export default function Profile() {
  const [user, setUser] = useState(null)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({})
  const [adminInfo, setAdminInfo] = useState(null)

  useEffect(() => {
    getMe().then(res => {
      setUser(res.user)
      setForm({
        name: res.user.name || '',
        phone: res.user.phone || '',
        department: res.user.department || '',
        course: res.user.course || '',
        enrollment: res.user.enrollment || '',
        semester: res.user.semester || '',
      })
      if (res.user.role === 'Student' && res.user.college_id) {
        getCollegeAdmin(res.user.college_id).then(r => setAdminInfo(r.admin)).catch(() => {})
      }
    }).catch(console.error)
  }, [])

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await updateProfile({
        name: form.name,
        phone: form.phone,
        department: form.department,
        course: form.course,
        enrollment: form.enrollment,
        semester: form.semester,
      })
      setUser(res.user)
      setForm({
        name: res.user.name || '',
        phone: res.user.phone || '',
        department: res.user.department || '',
        course: res.user.course || '',
        enrollment: res.user.enrollment || '',
        semester: res.user.semester || '',
      })
      setEditing(false)
    } catch (err) {
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  function cancel() {
    setForm({
      name: user.name || '',
      phone: user.phone || '',
      department: user.department || '',
      course: user.course || '',
      enrollment: user.enrollment || '',
      semester: user.semester || '',
    })
    setEditing(false)
  }

  if (!user) {
    return (
      <AppShell contextLabel="Account / Profile" maxWidth="max-w-4xl">
        <Loader label="Loading profile" />
      </AppShell>
    )
  }

  const isStudent = user.role === 'Student'

  const headerActions = !editing ? (
    <button
      type="button"
      onClick={() => setEditing(true)}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium bg-surface hover:bg-raised border border-line text-ink btn-press cursor-pointer"
    >
      <Pencil size={14} strokeWidth={1.5} />
      Edit profile
    </button>
  ) : (
    <>
      <button
        type="button"
        onClick={cancel}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-[13px] font-medium bg-surface hover:bg-raised border border-line text-ink-2 btn-press cursor-pointer"
      >
        <X size={14} strokeWidth={1.5} />
        Cancel
      </button>
      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight disabled:opacity-50 cursor-pointer"
      >
        <Check size={14} strokeWidth={1.5} />
        {saving ? 'Saving' : 'Save changes'}
      </button>
    </>
  )

  return (
    <AppShell contextLabel="Account / Profile" headerRight={headerActions} maxWidth="max-w-4xl">
      <PageHeader
        title="Profile"
        subtitle={`${user.role} account details and campus contact information`}
      />

      <section className="bg-surface border border-line rounded-2xl p-6 surface-shadow mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-16 h-16 rounded-xl bg-accent text-accent-ink flex items-center justify-center text-[22px] font-medium shrink-0">
            {user.name?.[0] || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[20px] font-medium text-ink leading-tight">{user.name}</h2>
            <p className="text-[13px] text-ink-2 mt-1 font-mono">{user.email}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[12px] text-ink-3">
              <span>{user.role}</span>
              {user.college_name && <span>· {user.college_name}</span>}
              {user.semester && <span className="font-mono tabular-nums">· Semester {user.semester}</span>}
            </div>
          </div>
        </div>
      </section>

      {isStudent && (
        <section className="bg-surface border border-line rounded-2xl surface-shadow mb-6 overflow-hidden">
          <div className="px-6 py-4 border-b border-line">
            <h3 className="text-[15px] font-medium text-ink">College &amp; admin contact</h3>
          </div>
          <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-line">
            <div className="p-6">
              <p className="text-[12px] text-ink-3 mb-1.5">College</p>
              <p className="text-[14px] font-medium text-ink">{user.college_name || 'Not assigned'}</p>
            </div>
            <div className="p-6">
              <p className="text-[12px] text-ink-3 mb-1.5">Primary admin</p>
              <p className="text-[14px] font-medium text-ink">{adminInfo?.name || 'Not available'}</p>
              {adminInfo?.email && (
                <a href={`mailto:${adminInfo.email}`} className="text-[13px] font-mono text-accent-text hover:underline block mt-0.5">
                  {adminInfo.email}
                </a>
              )}
              {adminInfo?.department && <p className="text-[12px] text-ink-3 mt-0.5">{adminInfo.department}</p>}
            </div>
          </div>
        </section>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-surface border border-line rounded-2xl surface-shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-line">
            <h3 className="text-[15px] font-medium text-ink">
              {isStudent ? 'Academic information' : 'Department information'}
            </h3>
          </div>
          <div className="divide-y divide-line px-6">
            {isStudent ? (
              <>
                <Row label="Course">
                  {editing ? (
                    <Dropdown
                      value={form.course}
                      onChange={val => setForm(p => ({ ...p, course: val }))}
                      options={[{ value: '', label: 'Select' }, ...COURSES.map(c => ({ value: c, label: c }))]}
                      className="w-32"
                    />
                  ) : (
                    <span className="text-[14px] font-medium text-ink">{form.course || '—'}</span>
                  )}
                </Row>
                <Row label="Enrollment no.">
                  {editing ? (
                    <input
                      type="text"
                      value={form.enrollment}
                      onChange={e => setForm(p => ({ ...p, enrollment: e.target.value }))}
                      placeholder="2024BCA001"
                      className="h-9 bg-canvas border border-line rounded-lg px-2.5 text-[13px] font-mono text-ink outline-none focus:border-accent w-36 text-right"
                    />
                  ) : (
                    <span className="text-[13px] font-mono font-medium text-ink tabular-nums">{form.enrollment || '—'}</span>
                  )}
                </Row>
                <Row label="Semester">
                  {editing ? (
                    <Dropdown
                      value={form.semester}
                      onChange={val => setForm(p => ({ ...p, semester: val }))}
                      options={[{ value: '', label: 'Select' }, ...SEMESTERS.map(s => ({ value: s, label: s }))]}
                      className="w-24"
                    />
                  ) : (
                    <span className="text-[14px] font-medium text-ink tabular-nums">
                      {form.semester ? `Semester ${form.semester}` : '—'}
                    </span>
                  )}
                </Row>
                <Row label="Department">
                  {editing ? (
                    <input
                      type="text"
                      value={form.department}
                      onChange={e => setForm(p => ({ ...p, department: e.target.value }))}
                      placeholder="Computer Science"
                      className="h-9 bg-canvas border border-line rounded-lg px-2.5 text-[13px] text-ink outline-none focus:border-accent w-40 text-right"
                    />
                  ) : (
                    <span className="text-[14px] font-medium text-ink">{form.department || '—'}</span>
                  )}
                </Row>
              </>
            ) : (
              <>
                <Row label="Full name">
                  {editing ? (
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      className="h-9 bg-canvas border border-line rounded-lg px-2.5 text-[13px] text-ink outline-none focus:border-accent w-44 text-right"
                    />
                  ) : (
                    <span className="text-[14px] font-medium text-ink">{form.name}</span>
                  )}
                </Row>
                <Row label="Department">
                  {editing ? (
                    <input
                      type="text"
                      value={form.department}
                      onChange={e => setForm(p => ({ ...p, department: e.target.value }))}
                      placeholder="Administration"
                      className="h-9 bg-canvas border border-line rounded-lg px-2.5 text-[13px] text-ink outline-none focus:border-accent w-40 text-right"
                    />
                  ) : (
                    <span className="text-[14px] font-medium text-ink">{form.department || '—'}</span>
                  )}
                </Row>
              </>
            )}
          </div>
        </section>

        <section className="bg-surface border border-line rounded-2xl surface-shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-line">
            <h3 className="text-[15px] font-medium text-ink">Contact information</h3>
          </div>
          <div className="divide-y divide-line px-6">
            <Row label="Email">
              <a href={`mailto:${user.email}`} className="text-[13px] font-mono text-accent-text hover:underline truncate max-w-[200px]">
                {user.email}
              </a>
            </Row>
            <Row label="Phone">
              {editing ? (
                <input
                  type="text"
                  value={form.phone}
                  onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 98765 43210"
                  className="h-9 bg-canvas border border-line rounded-lg px-2.5 text-[13px] font-mono text-ink outline-none focus:border-accent w-40 text-right"
                />
              ) : (
                <span className="text-[13px] font-mono font-medium text-ink tabular-nums">
                  {user.phone || 'Not provided'}
                </span>
              )}
            </Row>
          </div>
        </section>
      </div>
    </AppShell>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 min-h-[52px]">
      <span className="text-[13px] text-ink-2">{label}</span>
      {children}
    </div>
  )
}
