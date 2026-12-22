import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import navLogo from '../assets/nav-logo.webp'

const LINKS = [
  { id: 'portfolio', label: 'Work' },
  { id: 'growth', label: 'Results' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]
// Sections without a link of their own light up the one they belong with.
const OWNER: Record<string, string> = { education: 'experience' }

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setCurrent(OWNER[e.target.id] ?? e.target.id) })
    }, { rootMargin: '-45% 0px -54% 0px' })
    document.querySelectorAll('main > section[id]').forEach(s => io.observe(s))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav${scrolled || open ? ' nav--glass' : ''}${open ? ' nav--open' : ''}`}>
      <div className="wrap nav__bar">
        <a href="#home" className="nav__brand" aria-label="Tanvir Ahmed, back to top" onClick={() => setOpen(false)}>
          <img src={navLogo} alt="" width={40} height={40} />
          <span>Tanvir Ahmed</span>
        </a>
        <nav id="site-menu" className="nav__links" aria-label="Main">
          {LINKS.map(l => (
            <a key={l.id} href={`#${l.id}`} aria-current={current === l.id ? 'true' : undefined} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <a href="/Tanvir_Ahmed_CV_Resume.pdf" download className="btn btn--ink btn--small">Resume</a>
        <button type="button" className="nav__toggle" aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
