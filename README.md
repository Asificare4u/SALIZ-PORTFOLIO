# Saliz II Pag-oy: Portfolio (React + Vite)

## Run it on your computer
```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # makes the production files in /dist
```

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com: **Add New > Project**, pick the repo. Vercel detects Vite by itself (`vercel.json` is already set).
3. Under **Environment Variables**, add the names from `.env.example` (see below), then **Deploy**.

`.env` is not pushed to GitHub (it is in `.gitignore`), so the variables must be added in the Vercel dashboard.

## Get contact-form messages in your Gmail
The form sends to `api/contact.js` (a Vercel serverless function), which emails you through Resend. Free plan is enough.

1. Sign up at resend.com **using the same Gmail you want to receive messages in**.
2. Resend > **API Keys** > Create API key > copy it.
3. In Vercel: Project Settings > **Environment Variables**, add:
   - `RESEND_API_KEY` = the key you copied
   - `CONTACT_TO_EMAIL` = your Gmail (for example `salizpersonaluse@gmail.com`)
4. **Redeploy** (Deployments > the latest one > Redeploy) so the variables take effect.

Notes:
- With the default test sender (`onboarding@resend.dev`) Resend only delivers to the email you signed up with, which is why step 1 matters.
- The first message may land in Spam. Mark it "Not spam" once.
- Pressing **Reply** in Gmail answers the visitor, because their email is set as the reply-to.
- `/api` does not exist under plain `npm run dev`. There the form opens your email app instead. To test the real thing locally, use `npx vercel dev`.

## Optional: also save messages in Supabase
1. Create a project at supabase.com.
2. SQL Editor > New query > paste `supabase/schema.sql` > Run.
3. Project Settings > API: copy the **Project URL** and the **anon public key**.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` and in Vercel.
5. Read them in Supabase under Table Editor > `contact_messages`.

Never put the `service_role` key in this project. Only the anon key belongs here.

## Where to edit things
| What | File |
|---|---|
| Name, bio line, phone, links | `src/data/site.js` |
| Projects and their icons | `src/data/projects.js` |
| Skills tabs | `src/data/skills.js` |
| Certificates (add image to `src/assets`) | `src/data/certificates.js` |
| Colors, themes, layout | `src/index.css` |
| Page order | `src/App.jsx` |
| Email sending | `api/contact.js` |
