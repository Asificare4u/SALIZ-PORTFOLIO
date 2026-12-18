import { useState } from 'react'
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
import Intro from './components/Intro.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import useTheme from './hooks/useTheme.js'
import useMusic from './hooks/useMusic.js'

export default function App() {
  const theme = useTheme()
  const music = useMusic()
  const [entered, setEntered] = useState(false)

  return (
    <>
      <div className="wrap">
        <Nav />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Certificates />
        <Contact />
        <Footer />
      </div>
      <ThemeControls {...theme} />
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
