import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { prefersStill } from '../motion'

export default function Film() {
  const frameRef = useRef<HTMLDivElement>(null)
  const cueRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [near, setNear] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  // Keep the first screen's bandwidth for the hero: attach poster + source only when the film approaches.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: '900px 0px' })
    io.observe(frame)
    return () => io.disconnect()
  }, [])

  // The cue is an empty strip that comes into view once the circle has opened, so the film starts as it is revealed
  // and stops when it has scrolled away. It never restarts a film the visitor paused.
  useEffect(() => {
    const video = videoRef.current
    const cue = cueRef.current
    if (!video || !cue || !near) return
    // React sets the muted property but not the attribute; iOS Safari needs the attribute to allow autoplay.
    video.muted = true
    video.setAttribute('muted', '')
    if (prefersStill()) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (!userPaused.current) video.play().catch(() => {})
    })
    io.observe(cue)
    return () => io.disconnect()
  }, [near])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    userPaused.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    const next = !muted
    video.muted = next
    setMuted(next)
    // Turning sound on restarts the cut so the audio lands on its cues.
    if (!next) { video.currentTime = 0; userPaused.current = false; video.play().catch(() => {}) }
  }

  // Tabbing to the controls while the circle is still closed would focus something invisible: go to the open film.
  const revealForKeyboard = (e: FocusEvent<HTMLDivElement>) => {
    const film = cueRef.current?.parentElement
    if (!film || !e.target.matches(':focus-visible') || film.offsetHeight < window.innerHeight * 2) return
    const top = film.getBoundingClientRect().top
    if (top > -window.innerHeight * 0.95 || top < -window.innerHeight * 1.6) window.scrollTo({ top: window.scrollY + top + window.innerHeight * 1.1, behavior: 'instant' })
  }

  return (
    <section id="showreel" className="film" aria-label="Showreel">
      <div ref={cueRef} className="film__cue" aria-hidden="true" />
      <div className="film__stage">
        <div ref={frameRef} className="film__frame">
          <div className="film__iris">
            <video ref={videoRef} src={near ? '/video/showreel.mp4?v=3' : undefined} poster={near ? '/video/showreel-poster.webp?v=3' : undefined}
              muted loop playsInline preload="metadata" disablePictureInPicture onClick={togglePlay}
              aria-label="Showreel: the work, in three numbers. 0 to 7,000 monthly organic traffic in 14 months, $18,600 PPC campaign spend in one month, and $11,000 in monthly salary saved by workflow automation"
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
              onTimeUpdate={e => { if (barRef.current) barRef.current.style.transform = `scaleX(${e.currentTarget.currentTime / (e.currentTarget.duration || 18)})` }} />
            {/* kept in the corner so the controls never cover the film's copy */}
            <div className="film__controls" onFocus={revealForKeyboard}>
              <button type="button" onClick={togglePlay} className="glass-btn" aria-label={playing ? 'Pause showreel' : 'Play showreel'}>
                {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>
              <button type="button" onClick={toggleSound} className="glass-btn" aria-label={muted ? 'Turn sound on' : 'Mute'}>
                {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
              </button>
            </div>
            <span className="film__progress" aria-hidden="true"><span ref={barRef} /></span>
            <span className="film__cover" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
