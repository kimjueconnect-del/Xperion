'use client'
import { useNavStore } from '@/lib/store'

export function Logo({ className = '', showText = true }: { className?: string; showText?: boolean }) {
  const navigate = useNavStore((s) => s.navigate)
  return (
    <button
      onClick={() => navigate({ name: 'home' })}
      className={`group flex items-center gap-1.5 ${className}`}
      aria-label="Hail Mary home"
    >
      <svg width="168" height="36" viewBox="0 0 168 36" fill="none" className="shrink-0" aria-hidden>
        {/* Sail — triangular, amber */}
        <path d="M 14 6 L 14 22 L 28 22 Z" fill="var(--brand-amber)" />
        {/* Mast — thin line */}
        <line x1="14" y1="5" x2="14" y2="24" stroke="var(--foreground)" strokeWidth="1.5" strokeLinecap="round" />
        {/* Hull — curved boat shape, emerald */}
        <path d="M 6 24 L 32 24 L 29 29 Q 19 32 9 29 Z" fill="var(--primary)" />
        {/* Wave — undulating line beneath the boat */}
        <path d="M 2 32 Q 9 35 16 32 T 30 32 T 36 32" stroke="var(--brand-amber)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        {/* Wordmark — Times New Roman, capital first letters */}
        <text
          x="42"
          y="25"
          fontFamily="'Times New Roman', Times, serif"
          fontSize="21"
          fontWeight="700"
          fontStyle="italic"
          fill="var(--foreground)"
        >
          Hail Mary
        </text>
        {/* Red dot after the name */}
        <circle cx="158" cy="21" r="3.5" fill="#dc2626" />
      </svg>
    </button>
  )
}
