import type { CSSProperties } from 'react'
import { questions } from './data'
import { Icon } from './icons'

/** Custom properties for the stylesheet, e.g. vars({ i: 2 }) is style="--i:2". */
export const vars = (v: Record<string, string | number>) =>
  Object.fromEntries(Object.entries(v).map(([k, x]) => [`--${k}`, String(x)])) as CSSProperties

/** A section's heading is the question it answers. */
export function Ask({ of }: { of: string }) {
  return <h2 className="ask" id={`q-${of}`}><Icon name="search" size={24} /><span>{questions.find(x => x.id === of)!.q}</span></h2>
}
