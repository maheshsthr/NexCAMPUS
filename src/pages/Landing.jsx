import { Link } from 'react-router-dom'
import {
  Bell,
  CalendarDays,
  MessageSquareWarning,
  PackageSearch,
  BookOpen,
  UserRound,
  ArrowRight,
  Images,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Logo from '../components/Logo'

const FEATURES = [
  { icon: Bell, code: '01', title: 'Notice board', desc: 'Department and campus announcements organized by category with quick search' },
  { icon: CalendarDays, code: '02', title: 'Campus events', desc: 'Dated schedules, venues, and times kept in one shared calendar view' },
  { icon: MessageSquareWarning, code: '03', title: 'Complaint desk', desc: 'Submit facility or hostel issues and track status from pending to resolved' },
  { icon: PackageSearch, code: '04', title: 'Lost & found', desc: 'Log misplaced or found items with last seen locations across campus' },
  { icon: BookOpen, code: '05', title: 'Study hub', desc: 'Semester-tagged notes and syllabus files ready to download anytime' },
  { icon: UserRound, code: '06', title: 'Member profiles', desc: 'Academic enrollment, course, semester, and college admin contacts' },
]

const PREVIEW_NOTICES = [
  { code: 'N-05', title: 'Mid-semester examination schedule released', category: 'Academic', date: 'Dec 28' },
  { code: 'N-04', title: 'Extended central library reading hours', category: 'Library', date: 'Dec 26' },
  { code: 'N-03', title: 'Wi-Fi maintenance in Academic Block B', category: 'Facility', date: 'Dec 24' },
]

const PREVIEW_EVENTS = [
  { month: 'Jan', day: '02', title: 'InnovateX 2026 Hackathon', venue: 'Main Auditorium' },
  { month: 'Jan', day: '07', title: 'Autumn Cultural Night', venue: 'Open Air Theatre' },
  { month: 'Jan', day: '12', title: 'Inter-Department Cricket Cup', venue: 'Sports Ground' },
]

const STEPS = [
  { num: '01', title: 'Join your college', desc: 'Pick your college during signup or register a new college with an admin account' },
  { num: '02', title: 'Open the workspace', desc: 'Read notices, check upcoming dates, file complaints, or browse study files from the sidebar' },
  { num: '03', title: 'Follow status updates', desc: 'Every complaint and lost item keeps a clear status so students and admins stay aligned' },
]

function WorkspacePreview() {
  return (
    <div className="rounded-2xl border border-line bg-surface float-shadow overflow-hidden">
      <div className="grid md:grid-cols-[200px_1fr]">
        <div className="hidden md:flex flex-col bg-sidebar border-r border-line p-4">
          <div className="flex items-center gap-2 mb-5">
            <Logo size={20} />
            <span className="text-[13px] font-semibold text-ink">NexCampus</span>
          </div>
          <p className="text-[12px] text-ink-3 px-2 mb-1.5">Workspace</p>
          {[
            { icon: Bell, label: 'Overview', active: true },
            { icon: CalendarDays, label: 'Notices & Events' },
            { icon: MessageSquareWarning, label: 'Complaints' },
            { icon: PackageSearch, label: 'Lost & Found' },
            { icon: Images, label: 'Gallery' },
            { icon: BookOpen, label: 'Study Hub' },
          ].map(item => (
            <div
              key={item.label}
              className={`relative flex items-center gap-2 h-8 px-2 rounded-lg text-[13px] mb-0.5 ${
                item.active ? 'bg-raised text-ink font-medium' : 'text-ink-2'
              }`}
            >
              {item.active && <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-accent" />}
              <item.icon size={14} strokeWidth={1.5} className={item.active ? 'text-accent-text' : 'text-ink-3'} />
              <span className="truncate">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="p-5 md:p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
            <div>
              <p className="text-[12px] font-mono text-ink-3">Fall semester · 2026</p>
              <p className="text-[18px] font-medium text-ink mt-0.5">Campus overview</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 h-7 rounded-md bg-accent-soft text-accent-text text-[12px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Active term
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-b border-line">
            {[
              { label: 'Notices', value: '5', meta: '3 this week' },
              { label: 'Upcoming events', value: '4', meta: 'Next Jan 02' },
              { label: 'Open complaints', value: '2', meta: '1 in progress', accent: true },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-[12px] text-ink-2">{stat.label}</p>
                <p className={`text-[24px] leading-tight font-medium tabular-nums mt-1 ${stat.accent ? 'text-accent-text' : 'text-ink'}`}>
                  {stat.value}
                </p>
                <p className="text-[12px] font-mono text-ink-3 tabular-nums mt-0.5">{stat.meta}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-5 pt-4">
            <div>
              <p className="text-[12px] font-medium text-ink-2 mb-2.5">Recent notices</p>
              <div className="divide-y divide-line border border-line rounded-xl bg-canvas/50">
                {PREVIEW_NOTICES.map(n => (
                  <div key={n.code} className="flex items-start justify-between gap-3 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-ink truncate">{n.title}</p>
                      <p className="text-[12px] text-ink-3 mt-0.5 flex items-center gap-2 font-mono">
                        <span>{n.code}</span>
                        <span>·</span>
                        <span className="font-sans">{n.category}</span>
                      </p>
                    </div>
                    <span className="text-[12px] font-mono text-ink-3 tabular-nums shrink-0">{n.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[12px] font-medium text-ink-2 mb-2.5">Upcoming dates</p>
              <div className="divide-y divide-line border border-line rounded-xl bg-canvas/50">
                {PREVIEW_EVENTS.map(ev => (
                  <div key={ev.title} className="flex items-center gap-3 px-3 py-2.5">
                    <div className="w-10 py-1 rounded-md bg-raised border border-line text-center shrink-0">
                      <p className="text-[11px] font-mono text-accent-text leading-none">{ev.month}</p>
                      <p className="text-[14px] font-mono font-medium text-ink tabular-nums leading-tight mt-0.5">{ev.day}</p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-ink truncate">{ev.title}</p>
                      <p className="text-[12px] text-ink-3 truncate">{ev.venue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-line flex items-center gap-3">
            <span className="text-[12px] text-ink-3 shrink-0">Complaints</span>
            <div className="flex-1 h-2 rounded-full overflow-hidden bg-raised flex">
              <div className="h-full bg-warn" style={{ width: '35%' }} />
              <div className="h-full bg-info" style={{ width: '30%' }} />
              <div className="h-full bg-ok" style={{ width: '35%' }} />
            </div>
            <span className="text-[12px] font-mono text-ink-3 tabular-nums shrink-0">1 / 1 / 1</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Landing() {
  return (
    <div className="min-h-screen w-full bg-canvas text-ink overflow-x-hidden">
      <Navbar />

      <section id="home" className="pt-16 pb-20 md:pt-24 md:pb-24 px-6 md:px-8">
        <div className="max-w-[1200px] mx-auto animate-enter">
          <div className="max-w-2xl">
            <p className="text-[13px] font-mono text-accent-text mb-4">
              For colleges, faculty, and students
            </p>
            <h1 className="font-display text-[40px] md:text-[60px] leading-[1.04] tracking-[-0.025em] font-normal text-ink">
              One calm desk for notices, events, and campus requests
            </h1>
            <p className="text-[17px] md:text-[18px] leading-[1.55] text-ink-2 mt-5 max-w-[36rem]">
              NexCampus brings college announcements, schedules, complaints, lost items, and study files into a single workspace built for daily campus operations.
            </p>
            <div className="flex items-center gap-3 mt-8 flex-wrap">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg text-[14px] font-medium bg-accent hover:bg-accent-hover text-accent-ink btn-press btn-highlight"
              >
                Create account
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center h-11 px-5 rounded-lg text-[14px] font-medium bg-surface hover:bg-raised border border-line text-ink btn-press"
              >
                Try demo workspace
              </Link>
            </div>
          </div>

          <div className="mt-14 md:mt-16">
            <WorkspacePreview />
          </div>
        </div>
      </section>

      <section id="features" className="py-20 md:py-24 px-6 md:px-8 border-t border-line bg-surface">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-xl mb-12">
            <p className="text-[13px] font-mono text-accent-text mb-2">Modules</p>
            <h2 className="text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.015em] font-medium text-ink">
              Every daily campus workflow, clearly separated
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
            {FEATURES.map(f => (
              <div key={f.title} className="p-6 border-r border-b border-line">
                <div className="flex items-center justify-between mb-6">
                  <f.icon size={18} strokeWidth={1.5} className="text-ink-2" />
                  <span className="text-[12px] font-mono text-ink-3 tabular-nums">{f.code}</span>
                </div>
                <h3 className="text-[16px] font-medium text-ink mb-2">{f.title}</h3>
                <p className="text-[14px] leading-[1.55] text-ink-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="py-20 md:py-24 px-6 md:px-8 border-t border-line bg-canvas">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-xl mb-12">
            <p className="text-[13px] font-mono text-accent-text mb-2">How it works</p>
            <h2 className="text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.015em] font-medium text-ink">
              Set up a college in minutes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-6 border-t border-line">
            {STEPS.map(step => (
              <div key={step.num}>
                <p className="text-[13px] font-mono text-accent-text tabular-nums mb-3">{step.num}</p>
                <h3 className="text-[16px] font-medium text-ink mb-2">{step.title}</h3>
                <p className="text-[14px] leading-[1.55] text-ink-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
