import Logo from './Logo.jsx'
import { site } from '../data/site.js'
import { GitHubIcon, MailIcon } from './SocialIcons.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="fgrid">
        <div>
          <Logo />
          <p style={{ marginTop: 10, fontSize: '.85rem' }}>{site.footerBlurb}</p>
        </div>
        <div>
          <b>Quick links</b>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <b>Follow me</b>
          <span className="soc">
            <a href={site.github2} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email">
              <MailIcon />
            </a>
          </span>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
    </footer>
  )
}
