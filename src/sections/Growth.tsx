import { snapshots } from '../data'
import { Icon } from '../icons'
import { Ask } from '../shared'

export default function Growth() {
  const [first] = snapshots
  return (
    <section className="proof" id="growth" aria-labelledby="q-growth">
      <div className="wrap proof__head">
        <Ask of="growth" />
        <div className="proof__nav">
          <button type="button" className="round" data-go="-1" aria-label="Previous dashboard"><Icon name="prev" /></button>
          <button type="button" className="round" data-go="1" aria-label="Next dashboard"><Icon name="next" /></button>
        </div>
      </div>
      <div className="rail" tabIndex={0} role="region" aria-label="Performance snapshots from real client accounts">
        <ul>
          {snapshots.map(s => (
            <li key={s.img}>
              <button type="button" className="shot">
                <span className="shot__pic"><img src={s.img} width={s.w} height={s.h} alt={s.alt} loading="lazy" decoding="async" /></span>
                <span className="shot__cap"><b>{s.figure}</b><span>{s.text}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog className="zoom" aria-label="Dashboard, full size">
        <div className="zoom__bar"><p /><button type="button" className="round" aria-label="Close"><Icon name="close" /></button></div>
        <img src={first.img} width={first.w} height={first.h} alt="" loading="lazy" />
      </dialog>
    </section>
  )
}
