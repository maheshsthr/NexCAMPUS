import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2, GraduationCap, ShieldCheck, ArrowUpRight, Sun, Moon } from 'lucide-react'
import Logo from '../components/Logo'
import { useTheme } from '../context/ThemeContext'
import { login } from '../api'
import { DEMO_CREDENTIALS } from '../demoData'

export default function Login() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [form, setForm] = useState({ email: '', password: '' })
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
    if (!form.email) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'Minimum 6 characters'
    return errs
  }

  function fillDemo(cred) {
    setForm({ email: cred.email, password: cred.password })
    setErrors({})
    setSubmitError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setLoading(true)
    setSubmitError('')
    try {
      const data = await login(form.email, form.password)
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
          <p className="text-[12px] font-mono text-[#a7d7c5] mb-4">Campus workspace</p>
          <h1 className="font-display text-[38px] leading-[1.12] tracking-[-0.02em] font-normal text-[#f4f1ea]">
            Announcements, events, and requests kept in one place
          </h1>
          <p className="text-[14px] leading-[1.6] text-[#d5e4dd] mt-4 max-w-sm">
            Sign in with your college account, or load either demo account on the right to preview the full interface with sample records.
          </p>
        </div>

        <div className="pt-6 border-t border-white/15 flex items-center justify-between text-[12px] font-mono text-[#a7d7c5] tabular-nums">
          <span>Students &amp; college admins</span>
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
              Sign in
            </h2>
            <p className="text-[14px] text-ink-2 mt-1.5 mb-6">
              Enter your email and password to open your campus workspace
            </p>

            {submitError && (
              <div className="flex items-center gap-2 bg-bad/10 border border-bad/25 text-bad text-[13px] px-3 py-2.5 rounded-lg mb-5">
                <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-[13px] font-medium text-ink mb-1.5">
                  Email
                </label>
                <div
                  className={`flex items-center gap-2.5 h-10 bg-surface border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${
                    errors.email ? 'border-bad' : 'border-line hover:border-line-strong'
                  }`}
                >
                  <Mail size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@college.edu"
                    className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0"
                  />
                </div>
                {errors.email && <p className="text-[12px] text-bad mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-[13px] font-medium text-ink mb-1.5">
                  Password
                </label>
                <div
                  className={`flex items-center gap-2.5 h-10 bg-surface border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${
                    errors.password ? 'border-bad' : 'border-line hover:border-line-strong'
                  }`}
                >
                  <Lock size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <input
                    id="login-password"
                    type={showPw ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(v => !v)}
                    className="text-ink-3 hover:text-ink btn-press cursor-pointer"
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                  </button>
                </div>
                {errors.password && <p className="text-[12px] text-bad mt-1">{errors.password}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-10 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
                    Signing in
                  </>
                ) : (
                  'Sign in'
                )}
              </button>
            </form>

            <div className="mt-6 rounded-xl border border-line bg-surface p-4 surface-shadow">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[13px] font-medium text-ink">Demo accounts</span>
                <span className="text-[12px] font-mono text-ink-3">No signup</span>
              </div>
              <p className="text-[12px] text-ink-2 mb-3">
                Preview the interface locally using sample college or student data
              </p>
              <div className="space-y-2">
                {DEMO_CREDENTIALS.map(cred => {
                  const Icon = cred.key === 'admin' ? ShieldCheck : GraduationCap
                  return (
                    <div
                      key={cred.key}
                      className="rounded-lg border border-line bg-canvas p-3"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                          <Icon size={14} strokeWidth={1.5} className="text-accent-text" />
                          {cred.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => fillDemo(cred)}
                          className="inline-flex items-center gap-1 h-6 px-2 rounded-md text-[12px] font-medium text-accent-text hover:bg-accent-soft btn-press cursor-pointer"
                        >
                          Fill
                          <ArrowUpRight size={12} strokeWidth={1.5} />
                        </button>
                      </div>
                      <div className="space-y-0.5 text-[12px] font-mono text-ink-2 break-all tabular-nums">
                        <div>
                          <span className="font-sans text-ink-3">Email </span>
                          {cred.email}
                        </div>
                        <div>
                          <span className="font-sans text-ink-3">Password </span>
                          {cred.password}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="text-center text-[13px] text-ink-2 mt-6">
              Need an account?{' '}
              <Link to="/register" className="text-accent-text font-medium hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
