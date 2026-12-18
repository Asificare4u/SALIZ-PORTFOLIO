import { useEffect } from 'react'
import Logo from './Logo.jsx'
import { site } from '../data/site.js'

// Full-screen welcome shown before the portfolio. "Play" starts the music and enters.
export default function Intro({ onPlay, onSkip }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <div className="intro" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <div className="intro-card">
        <Logo />
        <p className="lbl">Welcome</p>
        <h1 id="intro-title">
          {site.firstName} <b>{site.lastName}</b>
        </h1>
        <p className="lead">
          For a nicer vibe while you look around my portfolio, play some music. You can pause it
          anytime.
        </p>
        <div className="cta">
          <button type="button" className="btn" onClick={onPlay} autoFocus>
            ▶ Play music &amp; enter
          </button>
          <button type="button" className="btn ghost" onClick={onSkip}>
            Enter without music
          </button>
        </div>
      </div>
    </div>
  )
}
