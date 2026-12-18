import { aboutDetails } from '../data/site.js'

export default function About() {
  return (
    <section id="about">
      <div className="about">
        <div>
          <p className="lbl">About me</p>
          <h2>Building web systems, one project at a time</h2>
          <p>
            I am 23 years old and studying Information Technology. I grew up in Bantuanon,
            Lantapan, Bukidnon, where my grandmother raised us five children. I came to Manolo
            Fortich to study, and I work while studying so I will not be a financial burden to her.
          </p>
          <p style={{ marginTop: 14 }}>
            I love building web-based systems and designing. I also enjoy photography, such as
            portraits and birthdays of my classmates and siblings.
          </p>
        </div>
        <div className="info">
          {aboutDetails.map(([k, v]) => (
            <div key={k}>
              <b>{k}</b>
              {v}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
