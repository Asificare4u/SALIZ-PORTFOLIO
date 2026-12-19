import { useState } from 'react'
import { site } from '../data/site.js'
import { supabase } from '../lib/supabase.js'

const empty = { name: '', email: '', message: '', website: '' } // website = hidden spam trap

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState({ state: 'idle', text: '' })
  const [copied, setCopied] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const mailto =
    `mailto:${site.email}?subject=` +
    encodeURIComponent('Portfolio message from ' + form.name) +
    '&body=' +
    encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}` // clipboard blocked: just open mail
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (form.website) return // bots fill the hidden field, people don't

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    }
    setStatus({ state: 'sending', text: 'Sending…' })

    // 1) Email it to my Gmail through the serverless function (api/contact.js).
    let emailed = false
    let apiMissing = false
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      emailed = r.ok
      apiMissing = r.status === 404 // happens in plain `npm run dev`, where /api does not exist
    } catch {
      /* network problem, handled below */
    }

    // 2) Also keep a copy in Supabase, if it is set up (optional).
    let stored = false
    if (supabase) {
      const { error } = await supabase.from('contact_messages').insert(payload)
      stored = !error
    }

    if (emailed || stored) {
      setForm(empty)
      setStatus({ state: 'ok', text: 'Thanks! Your message was sent. I’ll get back to you soon.' })
    } else if (apiMissing && !supabase) {
      window.location.href = mailto // local dev without any backend: open the email app
      setStatus({ state: 'idle', text: '' })
    } else {
      setStatus({
        state: 'error',
        text: 'Sorry, that did not go through. You can email me directly instead.',
      })
    }
  }

  return (
    <section id="contact">
      <p className="lbl">Get in touch</p>
      <h2>Let’s talk</h2>
      <div className="grid">
        <div>
          <p>Have a project, an internship, or a question? Send me a message.</p>
          <div className="cards">
            <div className="ccard">
              <div>
                <span className="clabel">Email</span>
                <a className="cvalue" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
              <button type="button" className="copy-btn" onClick={copyEmail}>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="ccard">
              <div>
                <span className="clabel">Phone</span>
                <a className="cvalue" href={site.phoneHref}>
                  {site.phone}
                </a>
              </div>
            </div>
            <div className="ccard">
              <div>
                <span className="clabel">Facebook</span>
                <a className="cvalue" href={site.facebook} target="_blank" rel="noopener noreferrer">
                  facebook.com/salixez
                </a>
              </div>
            </div>
            <div className="ccard">
              <div>
                <span className="clabel">GitHub</span>
                <a className="cvalue" href={site.github} target="_blank" rel="noopener noreferrer">
                  github.com/salixes
                </a>
              </div>
            </div>
            <div className="ccard">
              <div>
                <span className="clabel">GitHub (second account)</span>
                <a className="cvalue" href={site.github2} target="_blank" rel="noopener noreferrer">
                  github.com/Asificare4u
                </a>
              </div>
            </div>
            <div className="ccard">
              <div>
                <span className="clabel">LinkedIn</span>
                <a className="cvalue" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/saliz-pag-oy
                </a>
              </div>
            </div>
            <div className="ccard">
              <div>
                <span className="clabel">Location</span>
                <span className="cvalue plain">{site.address}</span>
              </div>
            </div>
          </div>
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
