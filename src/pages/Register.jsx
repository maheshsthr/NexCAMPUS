import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, Loader2, Building2, BookOpen, GraduationCap, Sun, Moon } from 'lucide-react'
import Logo from '../components/Logo'
import Dropdown from '../components/Dropdown'
import { useTheme } from '../context/ThemeContext'
import { register, getColleges } from '../api'

export default function Register() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [colleges, setColleges] = useState([])
  const [form, setForm] = useState({ name: '', email: '', college_id: '', course: '', semester: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    getColleges().then(res => setColleges(res.colleges)).catch(() => {})
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    if (submitError) setSubmitError('')
  }

  function validate() {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.college_id) errs.college_id = 'Select your college'
    if (!form.email) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'Minimum 6 characters'
    if (!form.confirmPassword) errs.confirmPassword = 'Confirm your password'
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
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
      const data = await register({
        name: form.name.trim(),
        email: form.email,
        password: form.password,
        college_id: form.college_id,
        course: form.course,
        semester: form.semester,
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
          <p className="text-[12px] font-mono text-[#a7d7c5] mb-4">Student registration</p>
          <h1 className="font-display text-[38px] leading-[1.12] tracking-[-0.02em] font-normal text-[#f4f1ea]">
            Join your college workspace
          </h1>
          <p className="text-[14px] leading-[1.6] text-[#d5e4dd] mt-4 max-w-sm">
            Pick your college to receive notices, browse events, submit complaints, and access semester study materials.
          </p>
        </div>

        <div className="pt-6 border-t border-white/15 flex items-center justify-between text-[12px] font-mono text-[#a7d7c5] tabular-nums">
          <span>Student onboarding</span>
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
              Create account
            </h2>
            <p className="text-[14px] text-ink-2 mt-1.5 mb-6">
              Select your college and fill in your student details
            </p>

            {submitError && (
              <div className="flex items-center gap-2 bg-bad/10 border border-bad/25 text-bad text-[13px] px-3 py-2.5 rounded-lg mb-5">
                <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Full name</label>
                <div className={`flex items-center gap-2.5 h-10 bg-surface border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.name ? 'border-bad' : 'border-line hover:border-line-strong'}`}>
                  <User size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Aarav Sharma" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                </div>
                {errors.name && <p className="text-[12px] text-bad mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">College</label>
                <div className="flex items-center gap-2">
                  <Building2 size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <Dropdown
                    value={form.college_id}
                    onChange={val => {
                      setForm(p => ({ ...p, college_id: val }))
                      if (errors.college_id) setErrors(p => ({ ...p, college_id: '' }))
                    }}
                    error={errors.college_id}
                    options={[{ value: '', label: 'Select college' }, ...colleges.map(c => ({ value: c._id, label: `${c.name} (${c.code})` }))]}
                    className="flex-1 min-w-0"
                  />
                </div>
                {errors.college_id && <p className="text-[12px] text-bad mt-1">{errors.college_id}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-medium text-ink mb-1.5">Course</label>
                  <div className="flex items-center gap-2 h-10 bg-surface border border-line hover:border-line-strong rounded-lg px-3 transition-colors duration-150 focus-within:border-accent">
                    <BookOpen size={15} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type="text" name="course" value={form.course} onChange={handleChange} placeholder="BCA" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-ink mb-1.5">Semester</label>
                  <div className="flex items-center gap-2 h-10 bg-surface border border-line hover:border-line-strong rounded-lg px-3 transition-colors duration-150 focus-within:border-accent">
                    <GraduationCap size={15} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                    <input type="text" name="semester" value={form.semester} onChange={handleChange} placeholder="4th" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Email</label>
                <div className={`flex items-center gap-2.5 h-10 bg-surface border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.email ? 'border-bad' : 'border-line hover:border-line-strong'}`}>
                  <Mail size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@college.edu" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                </div>
                {errors.email && <p className="text-[12px] text-bad mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Password</label>
                <div className={`flex items-center gap-2.5 h-10 bg-surface border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.password ? 'border-bad' : 'border-line hover:border-line-strong'}`}>
                  <Lock size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <input type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} placeholder="Minimum 6 characters" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                  <button type="button" onClick={() => setShowPw(v => !v)} className="text-ink-3 hover:text-ink btn-press cursor-pointer" aria-label={showPw ? 'Hide password' : 'Show password'}>
                    {showPw ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                  </button>
                </div>
                {errors.password && <p className="text-[12px] text-bad mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-[13px] font-medium text-ink mb-1.5">Confirm password</label>
                <div className={`flex items-center gap-2.5 h-10 bg-surface border rounded-lg px-3 transition-colors duration-150 focus-within:border-accent ${errors.confirmPassword ? 'border-bad' : 'border-line hover:border-line-strong'}`}>
                  <Lock size={16} strokeWidth={1.5} className="text-ink-3 shrink-0" />
                  <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Re-enter password" className="flex-1 bg-transparent border-none outline-none text-[14px] text-ink placeholder:text-ink-3 min-w-0" />
                </div>
                {errors.confirmPassword && <p className="text-[12px] text-bad mt-1">{errors.confirmPassword}</p>}
              </div>

              <button type="submit" disabled={loading} className="w-full h-10 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-medium rounded-lg btn-press btn-highlight disabled:opacity-60 cursor-pointer">
                {loading ? <><Loader2 size={16} strokeWidth={1.5} className="animate-spin" /> Creating account</> : 'Create account'}
              </button>
            </form>

            <div className="mt-6 space-y-2 text-center text-[13px] text-ink-2">
              <p>
                College not listed?{' '}
                <Link to="/register-college" className="text-accent-text font-medium hover:underline">Register college</Link>
              </p>
              <p>
                Already registered?{' '}
                <Link to="/login" className="text-accent-text font-medium hover:underline">Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
