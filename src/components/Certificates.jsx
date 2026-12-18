import { useEffect, useState } from 'react'
import { certificates } from '../data/certificates.js'

export default function Certificates() {
  const [open, setOpen] = useState(null) // the certificate being previewed

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section id="certificates">
      <p className="lbl">Learning</p>
      <h2>Conferences, trainings and seminars attended</h2>
      <div className="cgrid">
        {certificates.map((c) => (
          <div className="cert" key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.date}</p>
            <p>{c.where}</p>
            <button
              type="button"
              className="cimg"
              aria-label={`View certificate: ${c.title}`}
              onClick={() => setOpen(c)}
            >
              <img src={c.image} alt={`Certificate of participation: ${c.title}`} loading="lazy" />
            </button>
          </div>
        ))}
      </div>

      {open && (
        <div
          className="lb on"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
          onClick={() => setOpen(null)}
        >
          <img src={open.image} alt={`Certificate of participation: ${open.title}`} />
        </div>
      )}
    </section>
  )
}
