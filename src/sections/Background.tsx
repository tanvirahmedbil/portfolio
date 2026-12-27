import { duties, stints, type Stint } from '../data'
import { Ask, vars } from '../shared'

const YEARS = Array.from({ length: 13 }, (_, i) => 2014 + i)
const KIND: Record<NonNullable<Stint['kind']>, string> = { now: ' stint--now', study: ' stint--right', school: ' stint--right stint--school' }

export default function Background() {
  return (
    <section className="path" id="experience" aria-labelledby="q-experience">
      <div className="wrap">
        <Ask of="experience" />
        <div className="years">
          <div className="years__axis" aria-hidden="true">{YEARS.map(y => <span key={y}>{y}</span>)}</div>
          {stints.map(s => (
            <div key={s.title} id={s.id} className={`stint${s.kind ? KIND[s.kind] : ''}`}>
              <div className="stint__text" style={{ gridColumn: s.text }}><h3>{s.title}</h3><p>{s.when}</p></div>
              <div className="stint__bar" style={{ gridColumn: s.bar }} />
            </div>
          ))}
        </div>
        <div className="path__foot">
          {duties.map((d, i) => (
            <div key={d.title} className="up" style={vars({ i })}><h3>{d.title}</h3><ul>{d.items.map(x => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>
        <p className="path__also up">Beyond search: international client management, team leadership, project management, problem solving, critical thinking and learning fast.</p>
      </div>
    </section>
  )
}
