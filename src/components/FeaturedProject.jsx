import { featuredProject as f } from '../data/projects.js'

// Big card for the project I'm currently working on. The logo and the button open the live system.
export default function FeaturedProject() {
  return (
    <article className="feature">
      <a
        className="feature-logo"
        href={f.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the ${f.name} system`}
      >
        <img src={f.logo} alt={`${f.name} logo`} />
      </a>

      <div className="feature-body">
        <p className="badge">
          <span className="dot" aria-hidden="true" />
          Currently working project
        </p>
        <h3>{f.name}</h3>
        <p className="feature-tag">{f.tagline}</p>
        <p>{f.description}</p>
        <ul className="chips">
          {f.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="cta">
          <a className="btn" href={f.liveUrl} target="_blank" rel="noopener noreferrer">
            Open the system ↗
          </a>
          <a className="btn ghost" href={f.repoUrl} target="_blank" rel="noopener noreferrer">
            View code
          </a>
        </div>
      </div>
    </article>
  )
}
