create table public.project_timeline_stats (
  id bigint generated always as identity primary key,
  label text not null,
  days int not null check (days >= 0),
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.project_timeline_stats enable row level security;
create policy project_timeline_stats_public_read on public.project_timeline_stats for select to public using (true);
create policy project_timeline_stats_admin_insert on public.project_timeline_stats for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy project_timeline_stats_admin_update on public.project_timeline_stats for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy project_timeline_stats_admin_delete on public.project_timeline_stats for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger project_timeline_stats_set_updated_at before update on public.project_timeline_stats
  for each row execute function public.set_updated_at();
create index project_timeline_stats_order_idx on public.project_timeline_stats (order_index);

create table public.efficiency_stats (
  id bigint generated always as identity primary key,
  year text not null,
  efficiency int not null check (efficiency between 0 and 100),
  savings int not null check (savings between 0 and 100),
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.efficiency_stats enable row level security;
create policy efficiency_stats_public_read on public.efficiency_stats for select to public using (true);
create policy efficiency_stats_admin_insert on public.efficiency_stats for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy efficiency_stats_admin_update on public.efficiency_stats for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy efficiency_stats_admin_delete on public.efficiency_stats for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger efficiency_stats_set_updated_at before update on public.efficiency_stats
  for each row execute function public.set_updated_at();
create index efficiency_stats_order_idx on public.efficiency_stats (order_index);

create table public.maintenance_tips (
  id bigint generated always as identity primary key,
  title text not null,
  content text not null,
  icon text,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.maintenance_tips enable row level security;
create policy maintenance_tips_public_read on public.maintenance_tips for select to public using (true);
create policy maintenance_tips_admin_insert on public.maintenance_tips for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy maintenance_tips_admin_update on public.maintenance_tips for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy maintenance_tips_admin_delete on public.maintenance_tips for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger maintenance_tips_set_updated_at before update on public.maintenance_tips
  for each row execute function public.set_updated_at();
create index maintenance_tips_order_idx on public.maintenance_tips (order_index);
