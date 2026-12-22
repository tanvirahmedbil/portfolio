import type { CSSProperties } from 'react'
import { reelFigures } from '../data'

const statement = 'For 5+ years I’ve run SEO and Google Ads from inside agencies: 45+ projects in 6+ countries, from furniture brands in Bangladesh to local services in Massachusetts.'
const words = statement.split(' ')

export default function Proof() {
  return (
    <section className="proof" aria-label="Track record">
      <div className="wrap">
        <p className="statement" style={{ '--n': words.length } as CSSProperties}>
          {words.map((w, i) => (
            <span key={i} style={{ '--i': i } as CSSProperties}>{w}{i < words.length - 1 ? ' ' : ''}</span>
          ))}
        </p>
        <dl className="figures">
          {reelFigures.map(f => (
            <div key={f.value} className="rise">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
