import { useEffect, useState } from 'react'
import { designs } from '../data/site.js'
import { MoonIcon } from './SocialIcons.jsx'

export default function ThemeControls({ design, mode, setDesign, toggleMode }) {
  const [open, setOpen] = useState(false)

  // Close the menu when clicking anywhere outside the controls.
  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest('.ctl')) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <div className="ctl">
      <div className="menu" hidden={!open}>
        {designs.map((d) => (
          <button
            key={d.id}
            type="button"
            className={d.id === design ? 'on' : ''}
            onClick={() => {
              setDesign(d.id)
              setOpen(false)
            }}
          >
            <i style={{ background: d.color }} />
            {d.label}
          </button>
        ))}
      </div>
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Design
      </button>
      <button type="button" aria-label="Switch light or dark mode" onClick={toggleMode}>
        <MoonIcon />
        <span>{mode === 'dark' ? 'Dark' : 'Light'}</span>
      </button>
    </div>
  )
}
