-- Same as migrations/20250328000000_create_waitlist.sql (copy-paste friendly)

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

drop policy if exists "waitlist_insert_anon" on public.waitlist;
create policy "waitlist_insert_anon"
  on public.waitlist
  for insert
  to anon
  with check (true);

-- Refresh PostgREST so the API sees the table (fixes "schema cache" errors)
notify pgrst, 'reload schema';
