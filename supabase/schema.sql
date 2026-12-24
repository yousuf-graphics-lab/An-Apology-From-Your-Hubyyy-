-- A Little World for Samiya. Namespaced to avoid changing other projects' tables.
-- Run once in the Supabase SQL editor. No service-role key belongs in the frontend.

create table if not exists public.samiya_little_world_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.samiya_little_world_admins enable row level security;
revoke all on public.samiya_little_world_admins from anon, authenticated;
grant select on public.samiya_little_world_admins to authenticated;
drop policy if exists samiya_admin_self on public.samiya_little_world_admins;
create policy samiya_admin_self on public.samiya_little_world_admins
  for select to authenticated using (user_id = auth.uid());

create table if not exists public.samiya_little_world (
  id text primary key check (id in ('draft', 'published')),
  content jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.samiya_little_world enable row level security;
revoke all on public.samiya_little_world from anon, authenticated;
grant select on public.samiya_little_world to anon, authenticated;
grant insert, update, delete on public.samiya_little_world to authenticated;
drop policy if exists samiya_public_published on public.samiya_little_world;
create policy samiya_public_published on public.samiya_little_world
  for select to anon, authenticated using (id = 'published');
drop policy if exists samiya_owner_select on public.samiya_little_world;
create policy samiya_owner_select on public.samiya_little_world
  for select to authenticated using (exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));
drop policy if exists samiya_owner_insert on public.samiya_little_world;
create policy samiya_owner_insert on public.samiya_little_world
  for insert to authenticated with check (exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));
drop policy if exists samiya_owner_update on public.samiya_little_world;
create policy samiya_owner_update on public.samiya_little_world
  for update to authenticated using (exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid())) with check (exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));
drop policy if exists samiya_owner_delete on public.samiya_little_world;
create policy samiya_owner_delete on public.samiya_little_world
  for delete to authenticated using (exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('samiya-little-world', 'samiya-little-world', true, 8388608, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('samiya-little-world-drafts', 'samiya-little-world-drafts', false, 8388608, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do nothing;

drop policy if exists samiya_public_photos on storage.objects;
create policy samiya_public_photos on storage.objects for select to anon, authenticated
  using (bucket_id = 'samiya-little-world');
drop policy if exists samiya_owner_photos_select on storage.objects;
create policy samiya_owner_photos_select on storage.objects for select to authenticated
  using (bucket_id = 'samiya-little-world-drafts' and exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));
drop policy if exists samiya_owner_photos_insert on storage.objects;
create policy samiya_owner_photos_insert on storage.objects for insert to authenticated
  with check (bucket_id in ('samiya-little-world', 'samiya-little-world-drafts') and exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));
drop policy if exists samiya_owner_photos_update on storage.objects;
create policy samiya_owner_photos_update on storage.objects for update to authenticated
  using (bucket_id in ('samiya-little-world', 'samiya-little-world-drafts') and exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()))
  with check (bucket_id in ('samiya-little-world', 'samiya-little-world-drafts') and exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));
drop policy if exists samiya_owner_photos_delete on storage.objects;
create policy samiya_owner_photos_delete on storage.objects for delete to authenticated
  using (bucket_id in ('samiya-little-world', 'samiya-little-world-drafts') and exists (select 1 from public.samiya_little_world_admins a where a.user_id = auth.uid()));

-- After creating your own account in Supabase Authentication, run this once as the project owner:
-- insert into public.samiya_little_world_admins(user_id) values ('YOUR-AUTH-USER-UUID') on conflict do nothing;
