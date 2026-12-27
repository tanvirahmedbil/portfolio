import { projects, searches } from '../data'
import { Icon } from '../icons'
import { Ask, vars } from '../shared'

const list = (items: string[]) => items.map(x => <li key={x}>{x}</li>)

export default function Work() {
  const [first] = projects
  return (
    <section className="work" id="portfolio" aria-labelledby="q-portfolio">
      <div className="wrap">
        <Ask of="portfolio" />
        <div className="finder">
          <form className="finder__form up" role="search">
            <div className="field">
              <Icon name="search" size={22} />
              <label className="sr" htmlFor="find">Search my client work</label>
              <input id="find" name="find" type="search" placeholder="Search my clients" autoComplete="off" spellCheck={false} enterKeyHint="search" />
              <button type="button" className="round" id="auto" aria-label="Pause the example searches"><Icon name="pause" /></button>
            </div>
            <div className="chips" role="group" aria-label="Example searches">
              {searches.map(s => <button key={s} type="button" aria-pressed="false">{s}</button>)}
            </div>
            <p className="finder__state" role="status" />
          </form>
          {/* The panel starts on the first client; enhance.ts refills it from the row that ranks first or is pressed. */}
          <article className="top on-field finder__top up" aria-labelledby="top-name">
            <div className="top__head">
              <h3 id="top-name">{first.name}</h3>
              <span className="top__logo"><img src={first.logo} width={first.w} height={first.h} alt="" /></span>
            </div>
            <div className="top__sum">
              <div><p className="answer top__fig">{first.figure}</p><p className="top__line">{first.line}</p></div>
              <div className="bars" aria-hidden="true"><i style={vars({ v: 0.333 })} /><i style={vars({ v: 1 })} /></div>
            </div>
            <ul className="top__did">{list(first.did)}</ul>
            <details className="more">
              <summary><Icon name="plus" size={18} />About this project</summary>
              <p className="top__intro">{first.intro}</p>
              <ul className="top__out">{list(first.outcome)}</ul>
            </details>
          </article>
          <ol className="finder__list">
            {projects.map((p, i) => (
              <li key={p.name} className="hit up" style={vars({ i })} data-types={p.types} data-logo={p.logo} data-w={p.w} data-h={p.h}
                data-dark={p.dark ? '' : undefined} data-fig={p.figure} data-words={p.words ? '' : undefined} data-bars={p.bars?.join(',')}>
                <button type="button" className="hit__row" aria-pressed={i === 0}><b>{p.name}</b><span>{p.result}</span></button>
                <div className="hit__more">
                  <p className="hit__line">{p.line}</p>
                  <ul className="hit__did">{list(p.did)}</ul>
                  <p className="hit__intro">{p.intro}</p>
                  <ul className="hit__out">{list(p.outcome)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="work__also up">Also worked with Multimedia Kingdom, Tavaas Clothing, Moriom Rent a Car, Ship International Hospital and Apple Gadgets.</p>
      </div>
    </section>
  )
}
