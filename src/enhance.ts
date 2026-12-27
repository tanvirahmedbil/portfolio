// The page's motion and controls. The markup comes finished from the build and works without this file.
// Nothing here touches the document until enhance() runs.
import { EMAIL } from './site'

type El = HTMLElement
const $ = <T extends Element = El>(s: string, el: ParentNode = document) => el.querySelector(s) as unknown as T
const $$ = <T extends Element = El>(s: string, el: ParentNode = document) => [...el.querySelectorAll(s)] as unknown as T[]

export function enhance() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const root = document.documentElement
  root.classList.add('js')
  $('#year').textContent = String(new Date().getFullYear()) // the built page carries the year it was built
  const ICON = { pause: '<path d="M9 5v14M15 5v14"/>', play: '<path d="m8 5 11 7-11 7z"/>' }

  /* ---------- Rolling figures: each digit is a column that slides (transform only) ---------- */
  const roll = (el: El, text: string, ms = 1500): (() => void) | undefined => {
    el.setAttribute('aria-label', text)
    if (el.tagName === 'P') el.setAttribute('role', 'text')
    if (still) { el.textContent = text; return }
    const box = document.createElement('span')
    box.className = 'od'
    box.setAttribute('aria-hidden', 'true')
    const strips: [El, number][] = []
    for (const ch of text) {
      if (!/\d/.test(ch)) { const s = document.createElement('span'); s.textContent = ch === ' ' ? '\u00a0' : ch; box.append(s); continue }
      const cell = document.createElement('span'), ghost = document.createElement('b'), strip = document.createElement('i')
      cell.className = 'od__d'; ghost.textContent = ch
      const stop = +ch + (strips.length ? 10 : 0)
      for (let n = 0; n <= stop; n++) { const d = document.createElement('span'); d.textContent = String(n % 10); strip.append(d) }
      strip.style.setProperty('--t', `${ms + strips.length * 140}ms`)
      cell.append(ghost, strip); box.append(cell); strips.push([strip, stop])
    }
    el.replaceChildren(box)
    return () => requestAnimationFrame(() => requestAnimationFrame(() => strips.forEach(([s, n]) => { s.style.transform = `translateY(${-100 * n / (n + 1)}%)` })))
  }

  /* ---------- Reveals: only what is still below the fold is armed ---------- */
  if (!still && 'IntersectionObserver' in window) {
    const starts = new Map<El, (() => void) | undefined>()
    const show = (el: El) => { reveal.unobserve(el); el.classList.replace('arm', 'go'); starts.get(el)?.() }
    const reveal = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return
      // The client list arrives whole, so its last rows never sit blank at the fold.
      if (e.target.matches('.hit')) $$('.hit.arm').forEach(show)
      else show(e.target as El)
    }), { rootMargin: '99999px 0px -12% 0px' })
    // A bar scaled to zero has no box to observe, so its row triggers it.
    const row = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { row.unobserve(e.target); $('.stint__bar', e.target).classList.replace('arm', 'go') }
    }), { rootMargin: '99999px 0px -15% 0px' })
    const below = (el: El) => el.getBoundingClientRect().top > innerHeight * 0.9
    $$('.ask, .up').filter(below).forEach(el => {
      el.classList.add('arm')
      if ('roll' in el.dataset) starts.set(el, roll(el, el.textContent!.trim()))
      reveal.observe(el)
    })
    $$('.stint').filter(below).forEach(el => { $('.stint__bar', el).classList.add('arm'); row.observe(el) })
  }

  /* ---------- Nav: the centre always shows the question being answered ---------- */
  {
    const btn = $('.nav__ask'), label = $('b', btn), list = $('.nav__list')
    const links = $$<HTMLAnchorElement>('a', list), sections = links.map(a => $(a.hash))
    const names = links.map((a, i) => i ? a.textContent! : 'Jump to a question')
    let now = 0, typing = 0
    // A phone's bar is too narrow for a whole question, so there the label stays as it is.
    const narrow = matchMedia('(max-width: 40rem)'), shown = (i: number) => names[narrow.matches ? 0 : i]
    let said = names[0]
    const say = (text: string) => {
      clearInterval(typing)
      if (still) { label.textContent = text; return }
      let n = 0
      typing = window.setInterval(() => { label.textContent = text.slice(0, n += 2) || '\u00a0'; if (n >= text.length) clearInterval(typing) }, 24)
    }
    const mark = (i: number) => {
      links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
      btn.setAttribute('aria-label', `${shown(i)}. Open the list of questions`)
      now = i
      if (shown(i) !== said) { said = shown(i); say(said) }
    }
    mark(0)
    // Read the position itself, so a resize or a jump can never leave the wrong question showing.
    let queued = false
    const locate = () => {
      queued = false
      let i = 0
      sections.forEach((s, k) => { if (s.getBoundingClientRect().top <= innerHeight * 0.45) i = k })
      mark(i)
    }
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(locate) } }
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); locate()
    const open = (on: boolean) => { list.hidden = !on; btn.setAttribute('aria-expanded', String(on)) }
    btn.addEventListener('click', e => { open(list.hidden); if (!list.hidden && e.detail === 0) links[now].focus() })
    list.addEventListener('click', e => { if ((e.target as Element).closest('a')) open(false) })
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) { open(false); btn.focus() } })
    document.addEventListener('pointerdown', e => { if (!list.hidden && !(e.target as Element).closest('.nav')) open(false) })
    $('.nav').addEventListener('focusout', e => { const to = e.relatedTarget as Element | null; if (to && !to.closest('.nav')) open(false) })
  }

  /* ---------- Work: a search over his own clients that re-ranks the list ---------- */
  {
    const input = $<HTMLInputElement>('#find'), list = $('.finder__list'), state = $('.finder__state'), auto = $('#auto')
    const chips = $$('.chips button'), panel = $('.top'), fig = $('.top__fig'), bars = $('.bars')
    const text = (el: El) => el.textContent!.toLowerCase().replace(/’/g, "'")
    const hits = $$('.hit').map((el, i) => ({
      el, i, row: $('.hit__row', el),
      fields: [[text($('b', el)), 6], [el.dataset.types!.toLowerCase(), 4], [text($('.hit__intro', el)), 4], [text($('.hit__row span', el)), 3], [text($('.hit__line', el)), 3], [text($('.hit__did', el)), 3], [text($('.hit__out', el)), 2]] as [string, number][],
    }))
    type Hit = typeof hits[number]
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const skip = new Set(['a', 'an', 'the', 'for', 'and', 'of', 'in', 'to', 'my', 'me', 'more', 'with', 'can', 'you', 'do', 'i', 'how', 'get'])
    const wordsOf = (q: string) => (q.toLowerCase().match(/[\w$%&+,.]+/g) || []).filter(w => !skip.has(w)).map(w => w.length > 4 ? w.replace(/s$/, '') : w)
    const score = (h: Hit, words: string[]) => {
      if (!words.length) return 0
      const phrase = new RegExp('(^|\\W)' + words.map(esc).join('\\w*\\W+'), 'g')
      let total = 0
      for (const w of words) {
        const re = new RegExp('(^|\\W)' + esc(w), 'g')
        const s = h.fields.reduce((n, [t, k]) => n + Math.min(2, (t.match(re) || []).length) * k, 0)
        if (!s) return 0
        total += s
      }
      return total + (words.length > 1 ? h.fields.reduce((n, [t, k]) => n + Math.min(2, (t.match(phrase) || []).length) * k * 4, 0) : 0)
    }
    let shown = hits[0], words: string[] = []

    const marked = (from: El, to: El) => {
      to.replaceChildren(...[...from.childNodes].map(n => n.cloneNode(true)))
      if (!words.length) return
      const re = new RegExp('(^|[^\\w])((?:' + words.map(esc).join('|') + ')\\w*)', 'gi')
      const walk = document.createTreeWalker(to, NodeFilter.SHOW_TEXT), nodes: Text[] = []
      while (walk.nextNode()) nodes.push(walk.currentNode as Text)
      nodes.forEach(n => {
        const out = document.createDocumentFragment(); let at = 0
        n.data.replace(re, (m: string, pre: string, word: string, pos: number) => {
          out.append(n.data.slice(at, pos + pre.length))
          const k = document.createElement('mark'); k.textContent = word; out.append(k)
          at = pos + m.length
          return m
        })
        if (at) { out.append(n.data.slice(at)); n.replaceWith(out) }
      })
    }
    const show = (h: Hit) => {
      hits.forEach(x => x.row.setAttribute('aria-pressed', String(x === h)))
      const d = h.el.dataset
      marked($('.hit__did', h.el), $('.top__did')); marked($('.hit__out', h.el), $('.top__out')); marked($('.hit__intro', h.el), $('.top__intro')); marked($('.hit__line', h.el), $('.top__line'))
      if (h === shown) return
      shown = h
      $('#top-name').textContent = $('b', h.el).textContent
      const logo = $('.top__logo'), img = $<HTMLImageElement>('img', logo)
      img.width = Number(d.w); img.height = Number(d.h); img.src = d.logo!
      logo.classList.toggle('is-dark', 'dark' in d)
      fig.classList.toggle('is-words', 'words' in d)
      if ('words' in d) { fig.removeAttribute('aria-label'); fig.textContent = d.fig! } else roll(fig, d.fig!, 800)?.()
      bars.hidden = !d.bars
      if (d.bars) {
        const [a, b] = d.bars.split(',').map(Number), top = Math.max(a, b), els = $$('i', bars)
        const set = (x: number, y: number) => { els[0].style.setProperty('--v', String(x)); els[1].style.setProperty('--v', String(y)) }
        if (still) set(a / top, b / top)
        else { els.forEach(e => { e.style.transition = 'none' }); set(0, 0); void bars.offsetWidth; els.forEach(e => { e.style.transition = '' }); set(a / top, b / top) }
      }
      if (!still) $$('.top__head, .top__line, .top__did').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: i * 60, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }))
    }
    const rank = (q: string, announce = false) => {
      words = wordsOf(q)
      const scored = hits.map(h => ({ h, s: score(h, words) }))
      const found = scored.filter(x => x.s).length
      const order = words.length && found ? scored.sort((a, b) => b.s - a.s || a.h.i - b.h.i) : scored
      const before = new Map(hits.map(h => [h, h.el.offsetTop]))
      // Moving a row restarts its CSS animations, so a finished entrance is retired first or the row would vanish and rise again.
      order.forEach(({ h, s }) => { h.el.classList.remove('go'); list.append(h.el); h.el.classList.toggle('is-off', !!(words.length && found && !s)) })
      if (!still) order.forEach(({ h }, i) => {
        const dy = before.get(h)! - h.el.offsetTop
        if (dy) h.el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 760, delay: i * 18, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' })
      })
      chips.forEach(c => c.setAttribute('aria-pressed', String(c.textContent!.toLowerCase() === q.trim().toLowerCase())))
      if (announce) state.textContent = !words.length ? '' : found ? `${found} of ${hits.length} clients match. ${$('b', order[0].h.el).textContent} ranks first.` : `No client matches “${q.trim()}”. Try furniture, leads or Google Ads.`
      else state.textContent = ''
      show(order[0].h)
    }

    let timer = 0, turn = 0, running = false, visible = false, given = false
    const icon = () => { $('svg', auto).innerHTML = running ? ICON.pause : ICON.play; auto.setAttribute('aria-label', running ? 'Pause the example searches' : 'Play the example searches') }
    const stop = () => { running = false; clearTimeout(timer); icon() }
    const demo = () => {
      if (!running || !visible) return
      const q = chips[turn++ % chips.length].textContent!
      let n = 0
      const type = () => {
        if (!running) return
        input.value = q.slice(0, ++n)
        if (n < q.length) timer = window.setTimeout(type, 55)
        else { timer = window.setTimeout(() => { rank(q); timer = window.setTimeout(demo, 4200) }, 260) }
      }
      type()
    }
    const play = () => { if (still) return; running = true; icon(); clearTimeout(timer); demo() }
    if (still) auto.hidden = true
    auto.addEventListener('click', () => { given = true; if (running) stop(); else play() })
    const take = () => { given = true; clearTimeout(timer); if (running) stop() }
    input.addEventListener('focus', () => { const was = running; take(); if (was) input.select() })
    input.addEventListener('input', () => { take(); rank(input.value, true) })
    $('.finder__form').addEventListener('submit', e => { e.preventDefault(); take(); rank(input.value, true) })
    chips.forEach(c => c.addEventListener('click', () => { take(); const off = c.getAttribute('aria-pressed') === 'true'; input.value = off ? '' : c.textContent!; rank(input.value, true) }))
    hits.forEach(h => h.row.addEventListener('click', () => { take(); show(h) }))
    $('.top .more').addEventListener('toggle', e => { if ((e.target as HTMLDetailsElement).open) take() })
    icon()
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !given && !still) timer = window.setTimeout(play, running ? 0 : 1100)
      else if (!visible) clearTimeout(timer)
    }, { rootMargin: '-35% 0px -25% 0px' }).observe($('.finder'))
  }

  /* ---------- Hire: one bar travels to the row you are reading ---------- */
  {
    const rows = $$('.job'), bar = $('.jobs__bar')
    bar.hidden = false
    let hover: number | null = null, at = -1
    const to = (i: number) => {
      if (i === at) return
      at = i
      rows.forEach((r, k) => r.classList.toggle('is-on', k === i))
      bar.style.transform = `translateY(${rows[i].offsetTop}px)`
    }
    const read = () => {
      if (hover !== null) return to(hover)
      const mid = innerHeight * 0.5
      let best = 0, d = Infinity
      rows.forEach((r, i) => { const b = r.getBoundingClientRect(), k = Math.abs(b.top + b.height / 2 - mid); if (k < d) { d = k; best = i } })
      to(best)
    }
    rows.forEach((r, i) => { r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hover = i; read() } }); r.addEventListener('pointerleave', () => { hover = null }) })
    let near = false, queued = false
    new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) read() }).observe($('.jobs'))
    addEventListener('scroll', () => { if (near && !queued) { queued = true; requestAnimationFrame(() => { queued = false; read() }) } }, { passive: true })
    addEventListener('resize', () => { at = -1; read() })
    read()

    const tools = $('.tools'), btn = $('.round', tools)
    new IntersectionObserver(([e]) => tools.classList.toggle('is-seen', e.isIntersecting)).observe(tools)
    btn.addEventListener('click', () => {
      const p = tools.classList.toggle('is-paused')
      $('svg', btn).innerHTML = p ? ICON.play : ICON.pause
      btn.setAttribute('aria-label', p ? 'Play the list of tools' : 'Pause the list of tools')
    })
  }

  /* ---------- Dashboards ---------- */
  {
    const rail = $('.rail'), items = $$('li', rail), [prev, next] = $$<HTMLButtonElement>('.proof__nav .round')
    const go = (d: number) => rail.scrollBy({ left: d * (items[1].offsetLeft - items[0].offsetLeft), behavior: still ? 'auto' : 'smooth' })
    const ends = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8 }
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1))
    rail.addEventListener('keydown', e => { const d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (d) { e.preventDefault(); go(d) } })
    rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends()

    const box = $<HTMLDialogElement>('.zoom'), big = $<HTMLImageElement>('img', box), cap = $('p', box)
    $$('.shot').forEach(b => b.addEventListener('click', () => {
      const i = $<HTMLImageElement>('img', b)
      big.src = i.src; big.width = Number(i.getAttribute('width')); big.height = Number(i.getAttribute('height')); big.alt = i.alt
      cap.textContent = `${$('b', b).textContent} ${$('.shot__cap span', b).textContent}`
      const from = i.getBoundingClientRect()
      box.showModal()
      if (still) return
      const to = box.getBoundingClientRect()
      box.animate([{ transform: `translate(${from.x + from.width / 2 - to.x - to.width / 2}px, ${from.y + from.height / 2 - to.y - to.height / 2}px) scale(${from.width / to.width})`, opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.16,1,.3,1)' })
    }))
    $('.round', box).addEventListener('click', () => box.close())
    box.addEventListener('click', e => { if (e.target === box) box.close() })
  }

  /* ---------- Copy the address ---------- */
  const copy = $('#copy')
  copy.addEventListener('click', async () => {
    try { await Promise.race([navigator.clipboard.writeText(EMAIL), new Promise((_, no) => setTimeout(no, 900))]); copy.textContent = 'Address copied' }
    catch { copy.textContent = 'Select it to copy' }
    setTimeout(() => { copy.textContent = 'Copy address' }, 2200)
  })
}
