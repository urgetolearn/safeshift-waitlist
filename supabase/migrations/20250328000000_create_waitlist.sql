-- Run this in Supabase: SQL Editor → New query → Paste → Run
-- Or: supabase db push (if you use Supabase CLI linked to this project)

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  discomfort_situation text not null,
  timestamp timestamptz not null default now()
);

create index if not exists waitlist_timestamp_idx on public.waitlist (timestamp desc);

alter table public.waitlist enable row level security;

-- Inserts from the API using NEXT_PUBLIC_SUPABASE_ANON_KEY (anon role).
-- Service role key bypasses RLS and does not need this policy.
drop policy if exists "waitlist_insert_anon" on public.waitlist;
create policy "waitlist_insert_anon"
  on public.waitlist
  for insert
  to anon
  with check (true);

-- Do not expose reads to the public internet via anon.
-- View signups in Dashboard → Table Editor (uses your admin session).

notify pgrst, 'reload schema';
