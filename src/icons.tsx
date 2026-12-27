import type { ReactNode } from 'react'

const SHAPES = {
  search: <><circle cx="11" cy="11" r="7.5" /><path d="m21 21-4.6-4.6" /></>,
  down: <path d="m6 9 6 6 6-6" />,
  download: <path d="M12 3v13m-6-6 6 6 6-6M4 21h16" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  pause: <path d="M9 5v14M15 5v14" />,
  prev: <path d="M19 12H5m7-7-7 7 7 7" />,
  next: <path d="M5 12h14m-7-7 7 7-7 7" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
} satisfies Record<string, ReactNode>

export function Icon({ name, size = 20 }: { name: keyof typeof SHAPES, size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{SHAPES[name]}</svg>
  )
}
