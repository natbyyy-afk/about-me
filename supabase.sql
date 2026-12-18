
create table if not exists public.profiles (
  slug text primary key,
  name text not null,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Public can read profiles" on public.profiles;

create policy "Public can read profiles"
on public.profiles
for select
to anon, authenticated
using (true);

drop policy if exists "Public can create profiles" on public.profiles;

create policy "Public can create profiles"
on public.profiles
for insert
to anon, authenticated
with check (true);

drop policy if exists "Public can update profiles" on public.profiles;

create policy "Public can update profiles"
on public.profiles
for update
to anon, authenticated
using (true)
with check (true);

