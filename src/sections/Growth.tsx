import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { growthSnaps } from '../data'
import { prefersStill } from '../motion'

type Snap = typeof growthSnaps[number]
type WithTransition = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }

const LEAD = growthSnaps.findIndex(s => s.caption.startsWith('Organic search spike'))
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function Growth() {
  const [active, setActive] = useState<Snap | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const source = useRef<HTMLImageElement | null>(null)
  const rail = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useIsoLayoutEffect(() => {
    const d = dialog.current
    if (!d) return
    if (active && !d.open) d.showModal()
    if (!active && d.open) d.close()
  }, [active])

  // The screenshot grows out of the thumbnail that was pressed and returns to it (View Transitions, where supported).
  const morph = useCallback((next: Snap | null) => {
    const doc = document as WithTransition
    const img = source.current
    if (!doc.startViewTransition || prefersStill() || !img) { setActive(next); return }
    if (next) img.style.viewTransitionName = 'snap'
    const run = doc.startViewTransition(() => {
      flushSync(() => setActive(next))
      img.style.viewTransitionName = next ? '' : 'snap'
    })
    run.finished.finally(() => { img.style.viewTransitionName = '' })
  }, [])
  const open = (snap: Snap) => (e: React.MouseEvent<HTMLButtonElement>) => {
    source.current = e.currentTarget.querySelector('img')
    morph(snap)
  }
  const close = () => morph(null)

  const onRail = () => {
    const r = rail.current
    if (r) setEdge({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 })
  }
  const nudge = (dir: 1 | -1) => {
    const r = rail.current
    const card = r?.querySelector('li')
    if (r && card) r.scrollBy({ left: dir * (card.clientWidth + 24), behavior: prefersStill() ? 'auto' : 'smooth' })
  }

  const lead = growthSnaps[LEAD]
  return (
    <section id="growth" className="growth">
      <div className="wrap">
        <div className="growth__head rise">
          <h2>The dashboards behind it</h2>
          <p className="lead">Selected performance snapshots from real client accounts.</p>
        </div>
        <figure className="shot">
          <button type="button" className="shot__btn" onClick={open(lead)} aria-label={`Enlarge: ${lead.caption}`}>
            <img src={lead.img} alt={lead.alt} width={1920} height={991} loading="lazy" decoding="async" />
          </button>
          <figcaption><strong>{lead.caption}</strong> <span>{lead.tags.join(', ')}</span></figcaption>
        </figure>
      </div>

      <ul ref={rail} className="rail" onScroll={onRail} tabIndex={0} aria-label="More account snapshots">
        {growthSnaps.map((snap, i) => i === LEAD ? null : (
          <li key={i}>
            <figure>
              <button type="button" className="snap" onClick={open(snap)} aria-label={`Enlarge: ${snap.caption}`}>
                <img src={snap.img} alt={snap.alt} loading="lazy" decoding="async" />
              </button>
              <figcaption><strong>{snap.caption}</strong> <span>{snap.tags.join(', ')}</span></figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="wrap rail__nav">
        <button type="button" className="round-btn" onClick={() => nudge(-1)} disabled={edge.start} aria-label="Previous snapshots"><ChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" className="round-btn" onClick={() => nudge(1)} disabled={edge.end} aria-label="Next snapshots"><ChevronRight size={20} aria-hidden="true" /></button>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label={active?.caption ?? 'Snapshot'}
        onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }}>
        {active && (
          <figure>
            <img src={active.img} alt={active.alt} />
            <figcaption><strong>{active.caption}</strong> <span>{active.tags.join(', ')}</span></figcaption>
            <button type="button" className="round-btn lightbox__close" onClick={close} aria-label="Close"><X size={20} aria-hidden="true" /></button>
          </figure>
        )}
      </dialog>
    </section>
  )
}
