import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Dropdown({ value, onChange, options, placeholder, className, error }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const selected = options.find(o => o.value === value)

  return (
    <div ref={ref} className={`relative ${className || ''}`}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className={`flex items-center justify-between gap-2 w-full h-9 border ${
          error ? 'border-bad' : 'border-line hover:border-line-strong'
        } rounded-lg px-3 text-[14px] text-left bg-surface text-ink btn-press cursor-pointer`}
      >
        <span className={`truncate ${selected ? 'text-ink' : 'text-ink-3'}`}>
          {selected ? selected.label : placeholder || 'Select'}
        </span>
        <ChevronDown
          size={15}
          strokeWidth={1.5}
          className={`text-ink-3 shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="absolute z-50 mt-1.5 min-w-full w-max max-w-xs bg-surface border border-line rounded-xl p-1 float-shadow animate-popover">
          <div className="max-h-60 overflow-y-auto">
            {options.map(opt => {
              const active = value === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value)
                    setOpen(false)
                  }}
                  className={`w-full text-left px-2.5 h-8 rounded-lg text-[13px] transition-colors duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-accent-soft text-accent-text font-medium'
                      : 'text-ink-2 hover:bg-raised hover:text-ink'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
