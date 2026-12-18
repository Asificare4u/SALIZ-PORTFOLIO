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

## Contact form with Supabase (optional)
1. Create a project at supabase.com.
2. SQL Editor > New query > paste `supabase/schema.sql` > Run.
3. Project Settings > API: copy the **Project URL** and the **anon public key**.
4. Put them in `.env` (local) and in Vercel's Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Read messages in Supabase under Table Editor > `contact_messages`.

Without these two variables the form simply opens the visitor's email app, so the site works either way.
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
