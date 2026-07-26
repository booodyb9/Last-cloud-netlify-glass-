create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end; $$;

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
create policy admins_select_own on public.admins for select to public using ((select auth.uid()) = user_id);

create table public.contents (
  id bigint generated always as identity primary key,
  key text not null unique,
  title text not null default '',
  body text not null default '',
  type text not null default 'section',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.contents enable row level security;
create trigger trg_contents_updated_at before update on public.contents for each row execute function public.set_updated_at();
create policy contents_public_read on public.contents for select to public using (true);
create policy contents_admin_insert on public.contents for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy contents_admin_update on public.contents for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy contents_admin_delete on public.contents for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));

create table public.media (
  id bigint generated always as identity primary key,
  name text not null,
  url text not null,
  storage_path text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.media enable row level security;
create trigger trg_media_updated_at before update on public.media for each row execute function public.set_updated_at();
create policy media_public_read on public.media for select to public using (true);
create policy media_admin_insert on public.media for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy media_admin_update on public.media for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy media_admin_delete on public.media for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));

create table public.messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 5 and 30),
  service text check (service is null or char_length(service) <= 120),
  message text not null check (char_length(message) between 1 and 4000),
  hp text,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.messages enable row level security;
create trigger trg_messages_updated_at before update on public.messages for each row execute function public.set_updated_at();
create policy messages_public_insert on public.messages for insert to public
  with check (
    char_length(name) between 1 and 120 and char_length(phone) between 5 and 30
    and char_length(message) between 1 and 4000
    and (service is null or char_length(service) <= 120)
    and (hp is null or hp = '')
  );
create policy messages_admin_read on public.messages for select to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy messages_admin_update on public.messages for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy messages_admin_delete on public.messages for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));

create table public.projects (
  id bigint generated always as identity primary key,
  title text not null,
  slug text,
  category text not null default '',
  description text not null default '',
  image text not null default '',
  class_name text not null default 'md:col-span-1 md:row-span-1',
  order_index bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.projects enable row level security;
create trigger trg_projects_updated_at before update on public.projects for each row execute function public.set_updated_at();
create policy projects_public_read on public.projects for select to public using (true);
create policy projects_admin_insert on public.projects for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy projects_admin_update on public.projects for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy projects_admin_delete on public.projects for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));

-- storage: public 'media' bucket (object URLs bypass RLS; this only governs the storage API)
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy media_bucket_admin_list on storage.objects for select to public
  using (bucket_id = 'media' and exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy media_bucket_admin_insert on storage.objects for insert to public
  with check (bucket_id = 'media' and exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy media_bucket_admin_update on storage.objects for update to public
  using (bucket_id = 'media' and exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy media_bucket_admin_delete on storage.objects for delete to public
  using (bucket_id = 'media' and exists (select 1 from public.admins where admins.user_id = (select auth.uid())));

-- safety net: auto-enable RLS on any future public table; not callable via API
create or replace function public.rls_auto_enable()
returns event_trigger language plpgsql security definer set search_path = ''
as $$
declare obj record;
begin
  for obj in select * from pg_event_trigger_ddl_commands() loop
    if obj.object_type = 'table' and obj.schema_name = 'public' then
      execute format('alter table %s enable row level security', obj.object_identity);
    end if;
  end loop;
end;
$$;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
create event trigger rls_auto_enable_trigger on ddl_command_end when tag in ('CREATE TABLE')
  execute function public.rls_auto_enable();
