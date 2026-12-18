-- Ejecuta este archivo en Supabase > SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  slug text not null unique,
  display_name text not null default '',
  bio text not null default '',
  answers jsonb not null default '{}'::jsonb,
  theme jsonb not null default '{}'::jsonb,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Public profiles are viewable" on public.profiles;
create policy "Public profiles are viewable" on public.profiles
for select using (is_public = true or auth.uid() = id);

drop policy if exists "Users can create own profile" on public.profiles;
create policy "Users can create own profile" on public.profiles
for insert with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('profile-images','profile-images',true,6291456,array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public=true, file_size_limit=6291456;

drop policy if exists "Public can view profile images" on storage.objects;
create policy "Public can view profile images" on storage.objects
for select using (bucket_id = 'profile-images');

drop policy if exists "Authenticated users upload own images" on storage.objects;
create policy "Authenticated users upload own images" on storage.objects
for insert to authenticated with check (
  bucket_id = 'profile-images' and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users update own images" on storage.objects;
create policy "Users update own images" on storage.objects
for update to authenticated using (
  bucket_id = 'profile-images' and (storage.foldername(name))[1] = auth.uid()::text
) with check (
  bucket_id = 'profile-images' and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users delete own images" on storage.objects;
create policy "Users delete own images" on storage.objects
for delete to authenticated using (
  bucket_id = 'profile-images' and (storage.foldername(name))[1] = auth.uid()::text
);
