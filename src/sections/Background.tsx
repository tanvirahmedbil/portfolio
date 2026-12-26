import { edu, groups, jobs } from '../data'

export function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="wrap split">
        <h2 className="split__head">Where I’ve worked</h2>
        <ol className="jobs">
          {jobs.map(job => (
            <li key={job.company} className="job">
              <h3>{job.role}</h3>
              <p className="job__meta"><strong>{job.company}</strong><span>{job.period}</span>{job.location && <span>{job.location}</span>}</p>
              {job.highlights.length > 0 && <ul className="ticks">{job.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="education">
      <div className="wrap split">
        <h2 className="split__head">Academic background</h2>
        <ul className="degrees">
          {edu.map(e => (
            <li key={e.school} className="rise">
              <h3>{e.degree}</h3>
              <p>{e.school}</p>
              <p className="degrees__result">{e.result}</p>
              <p className="degrees__year">{e.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="wrap">
        <h2 className="rise">Expertise and tools</h2>
        <dl className="skills__rows">
          {groups.map((g, i) => (
            <div key={g.label} className={`skills__row rise${i === 0 ? ' skills__row--core' : ''}`}>
              <dt>{g.label}</dt>
              <dd><ul>{g.items.map(item => <li key={item}>{item}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
