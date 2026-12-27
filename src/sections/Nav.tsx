import navLogo from '../assets/nav-logo.webp'
import { questions } from '../data'
import { Icon } from '../icons'
import { CV } from '../site'

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="nav__slab">
          <a className="nav__name" href="#home" aria-label="Tanvir Ahmed, back to top">
            <img src={navLogo} alt="" width={44} height={44} />
            <span>Tanvir Ahmed</span>
          </a>
          <button type="button" className="nav__ask" aria-expanded="false" aria-controls="index">
            <Icon name="search" size={18} /><b>Jump to a question</b><Icon name="down" size={18} />
          </button>
          <a className="btn btn--go nav__cv" href={CV} download>Résumé</a>
        </div>
        <nav className="nav__list" id="index" aria-label="Questions on this page" hidden>
          {questions.map(x => <a key={x.id} href={`#${x.id}`}>{x.q}</a>)}
        </nav>
      </div>
    </header>
  )
}
