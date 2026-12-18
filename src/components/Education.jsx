import { education } from '../data/site.js'

export default function Education() {
  return (
    <section id="education">
      <p className="lbl">Where I studied</p>
      <h2>Education</h2>
      <ul className="edu">
        {education.map((e) => (
          <li key={e.title}>
            <strong>{e.title}</strong>
            <span>{e.school}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
