import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import logoMark from '../assets/logo-mark.webp'
import { site } from '../data/site.js'
import greeting from '../assets/welcome-robot.mp3'
import useGreetingAudio from '../hooks/useGreetingAudio.js'

// The logo stays as long as the robot voice clip lasts ("Hi, welcome to Saliz portfolio.").
const SPLASH_MS = 3200

// Full-screen welcome. Step 1: the logo shows while the robot voice greets the visitor.
// Step 2: the "play music?" screen. "Play" starts the music and enters the site.
export default function Intro({ onPlay, onSkip }) {
  const [stage, setStage] = useState('logo') // 'logo' -> 'play'
  const { play, hasPlayed, speaking } = useGreetingAudio(greeting)

  // Start the voice together with the logo. If the browser blocks it (no tap yet),
  // try again on the first tap, click or key press while the logo is on screen.
  useEffect(() => {
    play()
    const again = () => play()
    const events = ['pointerdown', 'touchend', 'keydown']
    events.forEach((ev) => window.addEventListener(ev, again, { once: true }))
    return () => events.forEach((ev) => window.removeEventListener(ev, again))
  }, [play])

  // Still blocked by the time they press Play? The click lets it through.
  const handlePlay = () => {
    if (!hasPlayed()) play()
    onPlay()
  }

  useEffect(() => {
    const t = setTimeout(() => setStage('play'), SPLASH_MS)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <div className="intro" role="dialog" aria-modal="true" aria-label="Welcome">
      {stage === 'logo' ? (
        <div className="splash" style={{ '--ms': `${SPLASH_MS}ms` }}>
          <img src={logoMark} alt={`${site.firstName} ${site.lastName} logo`} />
          <p>
            {site.firstName} <b>{site.lastName}</b>
          </p>
          <span className={'eq' + (speaking ? ' on' : '')} aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
          <span className="bar" aria-hidden="true" />
        </div>
      ) : (
        <div className="intro-card">
          <Logo />
          <p className="lbl">Welcome</p>
          <h1>
            {site.firstName} <b>{site.lastName}</b>
          </h1>
          <p className="lead">
            For a nicer vibe while you look around my portfolio, play some music. You can pause it
            anytime.
          </p>
          <div className="cta">
            <button type="button" className="btn" onClick={handlePlay} autoFocus>
              ▶ Play music &amp; enter
            </button>
            <button type="button" className="btn ghost" onClick={onSkip}>
              Enter without music
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
