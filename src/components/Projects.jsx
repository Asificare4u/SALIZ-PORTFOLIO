import { useState } from 'react'
import Tabs from './Tabs.jsx'
import ProjectIcon from './ProjectIcon.jsx'
import FeaturedProject from './FeaturedProject.jsx'
import { projectGroups } from '../data/projects.js'

export default function Projects() {
  const [tab, setTab] = useState(0)
  const group = projectGroups[tab]

  return (
    <section id="projects">
      <p className="lbl">Featured projects</p>
      <h2>Projects</h2>
      <FeaturedProject />
      <h3 className="sub-h">More projects</h3>
      <Tabs
        label="Project categories"
        tabs={projectGroups.map((g) => g.label)}
        active={tab}
        onChange={setTab}
      />
      <div className="pgrid">
        {group.projects.map((p) => (
          <a key={p.href} className="box" href={p.href} target="_blank" rel="noopener noreferrer">
            <ProjectIcon name={p.icon} />
            <b>{p.name}</b>
            <span>{p.note}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
