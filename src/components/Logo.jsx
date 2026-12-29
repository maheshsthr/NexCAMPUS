export default function Logo({ size = 28, inverted = false }) {
  if (inverted) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#FDFBF7" />
        <path d="M9 23V9H12L19.5 19V9H23V23H20L12.5 13V23H9Z" fill="#156B50" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" className="fill-accent" />
      <path d="M9 23V9H12L19.5 19V9H23V23H20L12.5 13V23H9Z" className="fill-accent-ink" />
    </svg>
  )
}
