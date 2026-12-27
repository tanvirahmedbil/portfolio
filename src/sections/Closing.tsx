import { faqs } from '../data'
import { Icon } from '../icons'
import { Ask, vars } from '../shared'
import { CV, EMAIL } from '../site'

export function FAQ() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <section className="faq" id="faq" aria-labelledby="q-faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="wrap">
        <Ask of="faq" />
        <div className="faq__list">
          {faqs.map((f, i) => (
            <details key={f.q} className="up" style={vars({ i })} open={i === 0} {...{ name: 'faq' }}>
              <summary><h3>{f.q}</h3><span className="round" aria-hidden="true"><Icon name="plus" /></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const STRIPES = [18, 9, 30, 16, 42, 26, 38, 54, 48, 66, 60, 78, 88, 100]
const LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tanvir-ahmed-37287a173/' },
  { label: 'X', href: 'https://twitter.com/TanvirAhmed_seo' },
  { label: 'Facebook', href: 'https://facebook.com/tanvirahmeddm/' },
]

export function Contact() {
  return (
    <>
      <div className="stripes" aria-hidden="true">{STRIPES.map((h, i) => <i key={i} style={vars({ h: `${h}%`, i })} />)}</div>
      <section className="end on-field" id="contact" aria-labelledby="q-contact">
        <div className="wrap">
          <Ask of="contact" />
          <a className="answer up" href={`mailto:${EMAIL}`}>Email me.</a>
          <div className="end__row">
            <p className="end__mail">{`${EMAIL} `}<button type="button" className="btn btn--line" id="copy">Copy address</button></p>
            <a className="btn btn--go" href={CV} download><Icon name="download" />Get my résumé</a>
          </div>
          <footer className="end__foot">
            <p>© <span id="year">{new Date().getFullYear()}</span> Md. Tanvir Ahmed, Dhaka</p>
            <ul>
              <li><a href="tel:+8801730699144">+8801730699144</a></li>
              {LINKS.map(l => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}
            </ul>
          </footer>
        </div>
      </section>
    </>
  )
}
