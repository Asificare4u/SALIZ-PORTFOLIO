// Vercel serverless function: POST /api/contact
// Sends the portfolio form message to your Gmail through Resend (https://resend.com).
// The keys stay on the server (no VITE_ prefix), so visitors can never see them.

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {}
  const name = String(body.name ?? '').replace(/[\r\n]+/g, ' ').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()

  // Hidden spam-trap field: bots fill it in, people never see it.
  if (body.website) return res.status(200).json({ ok: true })

  if (
    name.length < 1 || name.length > 100 ||
    email.length < 3 || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 1 || message.length > 2000
  ) {
    return res.status(400).json({ error: 'Please check your name, email and message.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !to) {
    return res.status(500).json({ error: 'Email is not set up on the server yet.' })
  }

  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email, // hitting Reply in Gmail answers the visitor
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n-- \n${name}\n${email}`,
        html:
          `<p style="white-space:pre-wrap">${esc(message)}</p>` +
          `<hr><p><b>${esc(name)}</b><br>${esc(email)}</p>`,
      }),
    })
    if (!r.ok) return res.status(502).json({ error: 'Could not send the email.' })
    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({ error: 'Could not send the email.' })
  }
}
