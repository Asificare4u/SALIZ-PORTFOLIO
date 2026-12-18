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
import useTheme from './hooks/useTheme.js'

export default function App() {
  const theme = useTheme()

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
    </>
  )
}
