import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Certificates from './components/Certificates.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ThemeControls from './components/ThemeControls.jsx'
import BackToTop from './components/BackToTop.jsx'
import Intro from './components/Intro.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import useTheme from './hooks/useTheme.js'
import useMusic from './hooks/useMusic.js'

export default function App() {
  const theme = useTheme()
  const music = useMusic()
  const [entered, setEntered] = useState(false)

  // Sections fade and slide up the first time they scroll into view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = document.querySelectorAll('main > section, footer')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.08 },
    )
    els.forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => {
      io.disconnect()
      els.forEach((el) => el.classList.remove('reveal', 'in'))
    }
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div id="top" />
      <Nav />
      <div className="wrap">
        <Hero />
        <main id="main" tabIndex={-1}>
          <About />
          <Projects />
          <Skills />
          <Education />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
      <ThemeControls {...theme} />
      <BackToTop />
      <MusicPlayer {...music} onToggle={music.toggle} />
      {!entered && (
        <Intro
          onPlay={() => {
            music.start()
            setEntered(true)
          }}
          onSkip={() => setEntered(true)}
        />
      )}
    </>
  )
}
