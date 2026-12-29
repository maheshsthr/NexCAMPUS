import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, Loader2, Building2, Hash, Sun, Moon } from 'lucide-react'
import Logo from '../components/Logo'
import { useTheme } from '../context/ThemeContext'
import { registerCollege } from '../api'

export default function RegisterCollege() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [form, setForm] = useState({
    name: '', code: '', address: '',
    adminName: '', adminEmail: '', adminPassword: '', confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    if (submitError) setSubmitError('')
  }

  function validate() {
    const errs = {}
    if (!form.name.trim()) errs.name = 'College name is required'
    if (!form.code.trim()) errs.code = 'College code is required'
    if (!form.adminName.trim()) errs.adminName = 'Admin name is required'
    if (!form.adminEmail) errs.adminEmail = 'Admin email is required'
    else if (!/\S+@\S+\.\S+/.test(form.adminEmail)) errs.adminEmail = 'Enter a valid email'
    if (!form.adminPassword) errs.adminPassword = 'Password is required'
    else if (form.adminPassword.length < 6) errs.adminPassword = 'Minimum 6 characters'
    if (form.adminPassword !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setLoading(true)
    setSubmitError('')
    try {
      const data = await registerCollege({
        name: form.name.trim(),
        code: form.code.trim(),
        address: form.address,
        adminName: form.adminName.trim(),
        adminEmail: form.adminEmail,
        adminPassword: form.adminPassword,
      })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex bg-canvas text-ink overflow-x-hidden">
      <div className="hidden lg:flex w-[44%] max-w-xl bg-[#124e3b] text-[#f4f1ea] flex-col justify-between p-12 border-r border-black/10">
        <Link to="/" className="inline-flex items-center gap-2.5 text-[16px] font-semibold tracking-tight text-[#f4f1ea]">
          <Logo size={26} inverted />
          <span>NexCampus</span>
        </Link>

        <div>
          <p className="text-[12px] font-mono text-[#a7d7c5] mb-4">Institution setup</p>
          <h1 className="font-display text-[38px] leading-[1.12] tracking-[-0.02em] font-normal text-[#f4f1ea]">
            Register your college
          </h1>
          <p className="text-[14px] leading-[1.6] text-[#d5e4dd] mt-4 max-w-sm">
            Set up an admin account to publish notices, schedule events, upload study materials, and review student complaints.
          </p>
        </div>

        <div className="pt-6 border-t border-white/15 flex items-center justify-between text-[12px] font-mono text-[#a7d7c5] tabular-nums">
          <span>Admin onboarding</span>
          <span>2026</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between px-6 h-16">
          <Link to="/" className="inline-flex lg:hidden items-center gap-2.5 text-[15px] font-semibold text-ink">
            <Logo size={24} />
            <span>NexCampus</span>
          </Link>
          <button
            type="button"
            onClick={toggle}
            className="ml-auto w-9 h-9 flex items-center justify-center rounded-lg text-ink-2 hover:bg-raised hover:text-ink btn-press cursor-pointer"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12 pt-2">
          <div className="w-full max-w-sm animate-enter">
            <h2 className="text-[28px] leading-[1.15] tracking-[-0.015em] font-medium text-ink">
              College registration
            </h2>
            <p className="text-[14px] text-ink-2 mt-1.5 mb-6">
              Add institution details and the primary administrator account
            </p>

            {submitError && (
              <div className="flex items-center gap-2 bg-bad/10 border border-bad/25 text-bad text-[13px] px-3 py-2.5 rounded-lg mb-5">
                <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-4 rounded-xl border border-line bg-surface space-y-3">
                <p className="text-[13px] font-medium text-ink">College details</p>
                <div>
                  <div className={`flex items-center gap-2.5 h-10 bg-canvas border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.name ? 'border-bad' : 'border-line'}`}>
                    <Building2 size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="College name" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                  </div>
                  {errors.name && <p className="text-[12px] text-bad mt-1">{errors.name}</p>}
                </div>
                <div>
                  <div className={`flex items-center gap-2.5 h-10 bg-canvas border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.code ? 'border-bad' : 'border-line'}`}>
                    <Hash size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type="text" name="code" value={form.code} onChange={handleChange} placeholder="College code (e.g. NIT01)" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0 font-mono" />
                  </div>
                  {errors.code && <p className="text-[12px] text-bad mt-1">{errors.code}</p>}
                </div>
                <div className="flex items-center gap-2.5 h-10 bg-canvas border border-line rounded-lg px-3 transition-colors duration-150 focus-within:border-accent">
                  <Building2 size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="Address (optional)" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-line bg-surface space-y-3">
                <p className="text-[13px] font-medium text-ink">Admin account</p>
                <div>
                  <div className={`flex items-center gap-2.5 h-10 bg-canvas border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.adminName ? 'border-bad' : 'border-line'}`}>
                    <User size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type="text" name="adminName" value={form.adminName} onChange={handleChange} placeholder="Admin name" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                  </div>
                  {errors.adminName && <p className="text-[12px] text-bad mt-1">{errors.adminName}</p>}
                </div>
                <div>
                  <div className={`flex items-center gap-2.5 h-10 bg-canvas border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.adminEmail ? 'border-bad' : 'border-line'}`}>
                    <Mail size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type="email" name="adminEmail" value={form.adminEmail} onChange={handleChange} placeholder="Admin email" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                  </div>
                  {errors.adminEmail && <p className="text-[12px] text-bad mt-1">{errors.adminEmail}</p>}
                </div>
                <div>
                  <div className={`flex items-center gap-2.5 h-10 bg-canvas border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.adminPassword ? 'border-bad' : 'border-line'}`}>
                    <Lock size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type={showPw ? 'text' : 'password'} name="adminPassword" value={form.adminPassword} onChange={handleChange} placeholder="Password (min 6 chars)" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                    <button type="button" onClick={() => setShowPw(v => !v)} className="text-ink-3 hover:text-ink btn-press cursor-pointer" aria-label={showPw ? 'Hide password' : 'Show password'}>
                      {showPw ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                    </button>
                  </div>
                  {errors.adminPassword && <p className="text-[12px] text-bad mt-1">{errors.adminPassword}</p>}
                </div>
                <div>
                  <div className={`flex items-center gap-2.5 h-10 bg-canvas border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.confirmPassword ? 'border-bad' : 'border-line'}`}>
                    <Lock size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm password" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                  </div>
                  {errors.confirmPassword && <p className="text-[12px] text-bad mt-1">{errors.confirmPassword}</p>}
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full h-10 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight disabled:opacity-60 cursor-pointer">
                {loading ? <><Loader2 size={16} strokeWidth={1.5} className="animate-spin" /> Registering</> : 'Register college'}
              </button>
            </form>

            <p className="text-center text-[13px] text-ink-2 mt-6">
              Already have a college account?{' '}
              <Link to="/login" className="text-accent-text font-medium hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
