import { useState } from 'react'
import { site } from '../data/site.js'
import { supabase } from '../lib/supabase.js'

const empty = { name: '', email: '', message: '', website: '' } // website = hidden spam trap

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState({ state: 'idle', text: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const mailto =
    `mailto:${site.email}?subject=` +
    encodeURIComponent('Portfolio message from ' + form.name) +
    '&body=' +
    encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)

  async function onSubmit(e) {
    e.preventDefault()
    if (form.website) return // bots fill the hidden field, people don't

    // No Supabase keys set: open the visitor's email app instead.
    if (!supabase) {
      window.location.href = mailto
      return
    }

    setStatus({ state: 'sending', text: 'Sending…' })
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    })

    if (error) {
      setStatus({
        state: 'error',
        text: 'Sorry, that did not go through. You can email me directly instead.',
      })
    } else {
      setForm(empty)
      setStatus({ state: 'ok', text: 'Thanks! Your message was sent. I’ll get back to you soon.' })
    }
  }

  return (
    <section id="contact">
      <p className="lbl">Get in touch</p>
      <h2>Let’s talk</h2>
      <div className="grid">
        <div>
          <p>Have a project, an internship, or a question? Send me a message.</p>
          <p style={{ marginTop: 14 }}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <a href={site.phoneHref}>{site.phone}</a>
            <br />
            <a href={site.facebook} target="_blank" rel="noopener noreferrer">
              Facebook: Saliz Pag-oy
            </a>
            <br />
            {site.address}
          </p>
        </div>

        <form className="form-card" onSubmit={onSubmit}>
          <label>
            Your name
            <input
              name="name"
              value={form.name}
              onChange={update}
              autoComplete="name"
              maxLength={100}
              required
            />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              autoComplete="email"
              maxLength={200}
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={update}
              maxLength={2000}
              required
            />
          </label>
          <div className="hp" aria-hidden="true">
            <label>
              Website
              <input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button className="btn" type="submit" disabled={status.state === 'sending'}>
            Send message →
          </button>
          {status.text && (
            <p className={'note ' + (status.state === 'ok' ? 'ok' : status.state === 'error' ? 'err' : '')} role="status">
              {status.text}{' '}
              {status.state === 'error' && <a href={mailto}>Open my email app</a>}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
