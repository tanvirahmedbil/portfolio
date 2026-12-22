import { useEffect, useRef, type CSSProperties } from 'react'
import { Plus } from 'lucide-react'
import { leads, moreProjects, projects, type Lead, type Project } from '../data'
import { prefersStill } from '../motion'

const format = (lead: Lead, n: number) => `${lead.prefix ?? ''}${Math.round(n).toLocaleString('en-US')}${lead.suffix ?? ''}`

/** The project's own figure. The page ships it finished; in view it counts once from where the client started. */
function Result({ lead, project }: { lead: Lead, project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current, out = num.current
    if (!el || !out || prefersStill() || el.getBoundingClientRect().top < window.innerHeight) return
    el.classList.add('is-armed')
    out.textContent = format(lead, lead.from)
    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      el.classList.remove('is-armed')
      const start = performance.now(), dur = 1600
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start) / dur))
        out.textContent = format(lead, lead.from + (lead.to - lead.from) * (1 - Math.pow(1 - p, 4)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.classList.remove('is-armed'); out.textContent = format(lead, lead.to) }
  }, [lead])

  return (
    <div ref={ref} className="result" style={{ '--from': lead.from / lead.max, '--to': lead.to / lead.max } as CSSProperties}>
      <p className="result__figure" aria-hidden="true"><span ref={num}>{format(lead, lead.to)}</span></p>
      <div className="result__bars" aria-hidden="true">
        {lead.bars && lead.from > 0 && <div className="bar bar--before"><i /><span>{lead.bars[0]}</span></div>}
        <div className="bar bar--after"><i />{lead.bars && <span>{lead.bars[1]}</span>}</div>
      </div>
      <p className="result__line">{project.outcome[0]}</p>
    </div>
  )
}

const List = ({ title, items, as: Title = 'h4' }: { title: string, items: string[], as?: 'h4' | 'h5' }) => (
  <div className="list">
    <Title>{title}</Title>
    <ul>{items.map(s => <li key={s}>{s}</li>)}</ul>
  </div>
)

export default function Work() {
  const byId = (id: number) => projects.find(p => p.id === id)!
  const leadIds = new Set(leads.map(l => l.id))
  return (
    <section id="portfolio" className="work">
      <div className="wrap">
        <h2 className="rise">Four projects and what changed</h2>
        <ul className="stack" style={{ '--count': leads.length } as CSSProperties}>
          {leads.map((lead, i) => {
            const p = byId(lead.id)
            return (
              <li key={p.id} className="case" style={{ '--i': i } as CSSProperties}>
                <article className={`case__panel case__panel--${lead.tone}`}>
                  <header className="case__head">
                    <span className="case__logo"><img src={p.logo} alt="" loading="lazy" decoding="async" /></span>
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.intro}</p>
                    </div>
                  </header>
                  <Result lead={lead} project={p} />
                  <div className="case__detail">
                    <List title="Strategy" items={p.strategy} />
                    <List title="Outcome" items={p.outcome.slice(1)} />
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        <div className="more">
          <h3 className="more__title rise">Six more clients</h3>
          <div className="rows">
            {projects.filter(p => !leadIds.has(p.id)).map(p => (
              <details key={p.id} className="row rise">
                <summary>
                  <span className={`row__logo row__logo--${p.id}`}><img src={p.logo} alt="" loading="lazy" decoding="async" /></span>
                  <h4 className="row__name">{p.name}</h4>
                  <span className="row__line">{p.outcome[0]}</span>
                  <span className="row__type">{p.types.join(' + ')}</span>
                  <Plus className="row__icon" size={20} aria-hidden="true" />
                </summary>
                <div className="row__body">
                  <p>{p.intro}</p>
                  <List as="h5" title="Strategy" items={p.strategy} />
                  <List as="h5" title="Outcome" items={p.outcome.slice(1)} />
                </div>
              </details>
            ))}
          </div>
          <p className="more__names rise">Also worked with {moreProjects.slice(0, -1).join(', ')} and {moreProjects[moreProjects.length - 1]}.</p>
        </div>
      </div>
    </section>
  )
}
