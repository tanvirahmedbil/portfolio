// Small helpers shared by the sections. The scroll-linked motion itself lives in CSS scroll timelines (index.css),
// so it runs off the main thread; script only measures, counts and plays or pauses the film.
export const prefersStill = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The full stop of the headline leaves the hero and lands on the centre of the film stage.
 * CSS owns the flight; this measures how far it has to travel and keeps that current.
 */
export function trackDotFlight(): () => void {
  const root = document.documentElement
  const dot = document.querySelector<HTMLElement>('.hero__dot')
  const hero = document.querySelector<HTMLElement>('.hero')
  const stage = document.querySelector<HTMLElement>('.film__stage')
  const frame = document.querySelector<HTMLElement>('.film__frame')
  if (!dot || !hero || !stage || !frame) return () => {}

  let queued = 0
  const measure = () => {
    queued = 0
    const h = hero.getBoundingClientRect()
    // Layout position, not getBoundingClientRect: the dot is still dropping in when this first runs, and that
    // transform would be baked into the landing point.
    let x = 0, y = 0
    for (let el: HTMLElement | null = dot; el && el !== hero; el = el.offsetParent as HTMLElement | null) { x += el.offsetLeft; y += el.offsetTop }
    const size = parseFloat(getComputedStyle(dot).width)
    const s = stage.getBoundingClientRect()
    const f = frame.getBoundingClientRect()
    // Everything relative to the hero's top-left, so the current scroll position cancels out.
    const landX = f.left + f.width / 2 - h.left
    const landY = h.height + (f.top + f.height / 2 - s.top)
    root.style.setProperty('--dot-dx', `${(landX - (x + size / 2)).toFixed(2)}px`)
    root.style.setProperty('--dot-dy', `${(landY - (y + size / 2)).toFixed(2)}px`)
    root.style.setProperty('--dot-r', `${(size / 2).toFixed(2)}px`)
  }
  const queue = () => { if (!queued) queued = requestAnimationFrame(measure) }

  measure()
  const ro = new ResizeObserver(queue)
  ;[hero, stage, frame, dot.parentElement!].forEach(el => ro.observe(el))
  document.fonts?.ready.then(queue)
  return () => { ro.disconnect(); cancelAnimationFrame(queued) }
}
