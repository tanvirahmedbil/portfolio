import { Download, Facebook, Linkedin, Plus, Twitter } from 'lucide-react'
import { faqs } from '../data'

export function FAQ() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <section id="faq" className="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="wrap split">
        <div className="split__head">
          <h2>Questions clients ask</h2>
          <p className="lead">About working with a Dhaka-based SEO &amp; Google Ads specialist.</p>
        </div>
        <div className="qa">
          {faqs.map(f => (
            <details key={f.q}>
              <summary><h3>{f.q}</h3><Plus size={22} aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/tanvir-ahmed-37287a173/', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/TanvirAhmed_seo', label: 'Twitter' },
  { icon: Facebook, href: 'https://facebook.com/tanvirahmeddm/', label: 'Facebook' },
]

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__panel">
        <div className="wrap contact__inner">
          <h2>Let’s work together</h2>
          <p className="lead">Ready to boost your search visibility and drive measurable results? Let’s connect and discuss your project.</p>
          <a className="contact__mail" href="mailto:tanvirahmed.mt@gmail.com">tanvirahmed.mt@gmail.com</a>
          <div className="contact__foot">
            <a className="btn btn--ink" href="/Tanvir_Ahmed_CV_Resume.pdf" download><Download size={18} aria-hidden="true" /> Download my resume</a>
            <a className="contact__link" href="tel:+8801730699144">+8801730699144</a>
            <ul className="contact__social">
              {socials.map(s => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><s.icon size={20} aria-hidden="true" /></a></li>
              ))}
            </ul>
            <p className="contact__legal" suppressHydrationWarning>© {new Date().getFullYear()} Md. Tanvir Ahmed</p>
          </div>
        </div>
      </div>
    </section>
  )
}
