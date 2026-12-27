-- Novera: profiles + roles + projects + invites + settings
do $$ begin
  create type public.user_role as enum ('owner','admin','member');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role public.user_role not null default 'member',
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_ar text not null,
  title_en text,
  subtitle_ar text,
  subtitle_en text,
  summary_ar text,
  summary_en text,
  tags text[] not null default '{}',
  url text,
  kind text not null default 'demo',
  published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invites (
  email text primary key,
  role public.user_role not null default 'member',
  created_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create or replace function public.my_role() returns public.user_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  inv public.user_role;
begin
  -- مفيش دور owner تلقائي: أي حساب جديد بيبقى عضو إلا لو إيميله في الدعوات.
  -- (شيلنا قاعدة «أول حساب يبقى صاحب الموقع» لأنها خطر استيلاء لو الجدول فضى.)
  select role into inv from public.invites where lower(email) = lower(new.email);
  insert into public.profiles (id, email, role)
  values (new.id, coalesce(new.email, ''), coalesce(inv, 'member'::public.user_role))
  on conflict (id) do nothing;
  delete from public.invites where lower(email) = lower(new.email);
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.invites enable row level security;
alter table public.app_settings enable row level security;

drop policy if exists profiles_read_own on public.profiles;
create policy profiles_read_own on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists profiles_read_staff on public.profiles;
create policy profiles_read_staff on public.profiles for select to authenticated using (public.my_role() in ('owner','admin'));
drop policy if exists profiles_owner_update on public.profiles;
create policy profiles_owner_update on public.profiles for update to authenticated
  using (public.my_role() = 'owner') with check (public.my_role() = 'owner');

drop policy if exists projects_public_read on public.projects;
create policy projects_public_read on public.projects for select to anon, authenticated using (published = true);
drop policy if exists projects_staff_read on public.projects;
create policy projects_staff_read on public.projects for select to authenticated using (public.my_role() in ('owner','admin'));
drop policy if exists projects_staff_insert on public.projects;
create policy projects_staff_insert on public.projects for insert to authenticated with check (public.my_role() in ('owner','admin'));
drop policy if exists projects_staff_update on public.projects;
create policy projects_staff_update on public.projects for update to authenticated
  using (public.my_role() in ('owner','admin')) with check (public.my_role() in ('owner','admin'));
drop policy if exists projects_staff_delete on public.projects;
create policy projects_staff_delete on public.projects for delete to authenticated using (public.my_role() in ('owner','admin'));

drop policy if exists invites_staff_all on public.invites;
create policy invites_staff_all on public.invites for all to authenticated
  using (public.my_role() in ('owner','admin')) with check (public.my_role() in ('owner','admin'));

drop policy if exists settings_staff_read on public.app_settings;
create policy settings_staff_read on public.app_settings for select to authenticated using (public.my_role() in ('owner','admin'));

grant usage on schema public to anon, authenticated;
grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.invites to authenticated;
grant select on public.app_settings to authenticated;

select 'schema ready' as result;
