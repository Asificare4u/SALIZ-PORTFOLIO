import { useState } from 'react'
import Tabs from './Tabs.jsx'
import { skillGroups } from '../data/skills.js'

export default function Skills() {
  const [tab, setTab] = useState(0)
  const group = skillGroups[tab]

  return (
    <section id="skills">
      <p className="lbl">What I use</p>
      <h2>Skills &amp; Technologies</h2>
      <Tabs
        label="Skill categories"
        tabs={skillGroups.map((g) => g.label)}
        active={tab}
        onChange={setTab}
      />
      {/* key makes the cards replay their fade-in when the tab changes */}
      <div className="tgrid" key={group.label}>
        {group.tools.map(({ name, Icon }) => (
          <div className="tool" key={name}>
            <Icon />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
