import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import useActiveSection from '../hooks/useActiveSection.js'

// Same order as the sections on the page.
const links = [
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Education', 'education'],
  ['Certificates', 'certificates'],
  ['Contact', 'contact'],
]
const ids = links.map(([, id]) => id)

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const bar = useRef(null)
  const active = useActiveSection(ids)

  // Scroll progress bar + "scrolled" state for the nav background.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      setScrolled(window.scrollY > 8)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Esc closes the mobile menu.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <nav className={(open ? 'open ' : '') + (scrolled ? 'scrolled' : '')} aria-label="Main">
      <div className="nav-in wrap">
        <a href="#top" className="logo-link" onClick={close} aria-label="Back to top">
          <Logo />
        </a>

        <button
          type="button"
          className="burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="links" id="nav-links">
          {links.map(([label, id]) => (
            <a
              key={id}
              className={'l' + (active === id ? ' active' : '')}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              onClick={close}
            >
              {label}
            </a>
          ))}
          <a className="navbtn" href="#contact" onClick={close}>
            Let’s talk
          </a>
        </div>
      </div>
      <div className="progress" ref={bar} aria-hidden="true" />
    </nav>
  )
}
