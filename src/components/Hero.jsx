import { site, heroChips } from '../data/site.js'
import { GitHubIcon, MailIcon } from './SocialIcons.jsx'

export default function Hero() {
  return (
    <header className="hero">
      <div className="bigword" aria-hidden="true">
        PORTFOLIO
      </div>

      <div className="hl">
        <p className="lbl">Hello, I’m</p>
        <h1>
          {site.firstName} <b>{site.lastName}</b>
        </h1>
        <p className="role">
          {site.roles.map((role, i) => (
            <span key={role}>
              {i > 0 && (
                <>
                  <span className="sep" aria-hidden="true">
                    {' · '}
                  </span>
                  <span className="sr">and </span>
                </>
              )}
              {role}
            </span>
          ))}
          <span className="cur">|</span>
        </p>
        <p className="lead">{site.lead}</p>

        <div className="cta">
          <a className="btn" href="#contact">
            Send a message
          </a>
          <a className="btn ghost" href="#projects">
            View my work
          </a>
        </div>

        <div className="soc">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email">
            <MailIcon />
          </a>
        </div>
      </div>

      <div className="stage">
        <img className="cut" alt="Portrait of Saliz II Romero Pag-oy" src={site.portraitCutout} />
        <img className="photo" alt="Portrait of Saliz II Romero Pag-oy" src={site.portrait} />
        {heroChips.map((c, i) => (
          <span key={c.label} className={`chip c${i}`}>
            <u style={{ background: c.color }} />
            {c.label}
          </span>
        ))}
      </div>
    </header>
  )
}
