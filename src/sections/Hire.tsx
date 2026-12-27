import { services, tools } from '../data'
import { Icon } from '../icons'
import { Ask } from '../shared'

export default function Hire() {
  const names = tools.map(t => <li key={t}>{t}</li>)
  return (
    <section className="hire" id="hire" aria-labelledby="q-hire">
      <div className="wrap">
        <Ask of="hire" />
        <ul className="jobs">
          <li className="jobs__bar" role="presentation" aria-hidden="true" hidden />
          {services.map(s => <li key={s.name} className="job"><h3>{s.name}</h3><p>{s.text}</p></li>)}
        </ul>
        <div className="tools" id="skills">
          <button type="button" className="round" aria-label="Pause the list of tools"><Icon name="pause" /></button>
          <div className="tools__view"><div className="tools__run">
            <ul aria-label="Tools I use">{names}</ul>
            <ul aria-hidden="true">{names}</ul>
          </div></div>
        </div>
      </div>
    </section>
  )
}
