import { Ask, vars } from '../shared'

export default function Proof() {
  return (
    <section className="sums" id="numbers" aria-labelledby="q-numbers">
      <div className="wrap">
        <Ask of="numbers" />
        <div className="sums__lead">
          <p className="answer up" data-roll="">0 to 7,000</p>
          <p className="up">monthly organic traffic in 14 months</p>
        </div>
        <div className="sums__pair">
          <div><p className="answer up" data-roll="">$18,600</p><p className="up">spent on PPC campaigns in one month</p></div>
          <div><p className="answer up" data-roll="">$11,000</p><p className="up">monthly salary saved by workflow automation</p></div>
        </div>
        <ul className="sums__row">
          <li className="up"><b className="answer">5+</b> years in search</li>
          <li className="up" style={vars({ i: 1 })}><b className="answer">45+</b> projects</li>
          <li className="up" style={vars({ i: 2 })}><b className="answer">6+</b> countries</li>
        </ul>
      </div>
    </section>
  )
}
