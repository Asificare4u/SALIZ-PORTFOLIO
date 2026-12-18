-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- It creates the table that stores messages from the portfolio contact form.

create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 100),
  email       text not null check (char_length(email) between 3 and 200),
  message     text not null check (char_length(message) between 1 and 2000),
  created_at  timestamptz not null default now()
);

-- Row Level Security: visitors (the anon key) can only add rows.
-- Nobody can read, change or delete them from the website.
alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can send a message" on public.contact_messages;
create policy "Anyone can send a message"
  on public.contact_messages
  for insert
  to anon
  with check (true);

-- To read your messages, open Table Editor > contact_messages in the dashboard,
-- or run:  select * from public.contact_messages order by created_at desc;
