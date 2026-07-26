-- Replaces the generic contents(key, body: text) JSON-blob pattern for
-- repeatable structured lists with real typed tables. `contents` stays in
-- use only for freeform prose blocks and DynamicPage page-builder rows.

create table public.site_settings (
  id smallint primary key default 1,
  phone text not null default '',
  whatsapp_number text not null default '',
  whatsapp_default_message text not null default '',
  email text not null default '',
  address text not null default '',
  working_hours text not null default '',
  maps_embed_url text,
  seo_default_title text not null default '',
  seo_default_description text not null default '',
  seo_default_keywords text not null default '',
  google_site_verification text,
  site_domain text not null default '',
  social_links jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 1)
);
alter table public.site_settings enable row level security;
create policy site_settings_public_read on public.site_settings for select to public using (true);
create policy site_settings_admin_update on public.site_settings for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger site_settings_set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

create table public.faqs (
  id bigint generated always as identity primary key,
  question text not null,
  answer text not null,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.faqs enable row level security;
create policy faqs_public_read on public.faqs for select to public using (true);
create policy faqs_admin_insert on public.faqs for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy faqs_admin_update on public.faqs for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy faqs_admin_delete on public.faqs for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger faqs_set_updated_at before update on public.faqs for each row execute function public.set_updated_at();
create index faqs_order_idx on public.faqs (order_index);

create table public.testimonials (
  id bigint generated always as identity primary key,
  name text not null,
  role text,
  content text not null,
  rating smallint not null default 5 check (rating between 1 and 5),
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.testimonials enable row level security;
create policy testimonials_public_read on public.testimonials for select to public using (true);
create policy testimonials_admin_insert on public.testimonials for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy testimonials_admin_update on public.testimonials for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy testimonials_admin_delete on public.testimonials for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger testimonials_set_updated_at before update on public.testimonials for each row execute function public.set_updated_at();
create index testimonials_order_idx on public.testimonials (order_index);

create table public.services (
  id bigint generated always as identity primary key,
  slug text,
  title text not null,
  description text not null,
  icon text,
  image text,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.services enable row level security;
create policy services_public_read on public.services for select to public using (true);
create policy services_admin_insert on public.services for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy services_admin_update on public.services for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy services_admin_delete on public.services for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger services_set_updated_at before update on public.services for each row execute function public.set_updated_at();
create index services_order_idx on public.services (order_index);

create table public.process_steps (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null,
  icon text,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.process_steps enable row level security;
create policy process_steps_public_read on public.process_steps for select to public using (true);
create policy process_steps_admin_insert on public.process_steps for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy process_steps_admin_update on public.process_steps for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy process_steps_admin_delete on public.process_steps for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger process_steps_set_updated_at before update on public.process_steps for each row execute function public.set_updated_at();
create index process_steps_order_idx on public.process_steps (order_index);

create table public.features (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null,
  icon text,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.features enable row level security;
create policy features_public_read on public.features for select to public using (true);
create policy features_admin_insert on public.features for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy features_admin_update on public.features for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy features_admin_delete on public.features for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger features_set_updated_at before update on public.features for each row execute function public.set_updated_at();
create index features_order_idx on public.features (order_index);

create table public.hero_slides (
  id bigint generated always as identity primary key,
  image_url text not null,
  alt_text text,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.hero_slides enable row level security;
create policy hero_slides_public_read on public.hero_slides for select to public using (true);
create policy hero_slides_admin_insert on public.hero_slides for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy hero_slides_admin_update on public.hero_slides for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy hero_slides_admin_delete on public.hero_slides for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger hero_slides_set_updated_at before update on public.hero_slides for each row execute function public.set_updated_at();
create index hero_slides_order_idx on public.hero_slides (order_index);

create table public.trusted_partners (
  id bigint generated always as identity primary key,
  name text not null,
  logo_url text not null,
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.trusted_partners enable row level security;
create policy trusted_partners_public_read on public.trusted_partners for select to public using (true);
create policy trusted_partners_admin_insert on public.trusted_partners for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy trusted_partners_admin_update on public.trusted_partners for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy trusted_partners_admin_delete on public.trusted_partners for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger trusted_partners_set_updated_at before update on public.trusted_partners for each row execute function public.set_updated_at();
create index trusted_partners_order_idx on public.trusted_partners (order_index);

create table public.blog_posts (
  id bigint generated always as identity primary key,
  slug text,
  title text not null,
  excerpt text,
  body text not null default '',
  category text,
  cover_image text,
  published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.blog_posts enable row level security;
-- single combined SELECT policy (public sees published, admins see everything) —
-- two separate permissive policies for the same role/action is a perf anti-pattern.
create policy blog_posts_read on public.blog_posts
  for select to public
  using (
    published = true
    or exists (select 1 from public.admins where admins.user_id = (select auth.uid()))
  );
create policy blog_posts_admin_insert on public.blog_posts for insert to public
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy blog_posts_admin_update on public.blog_posts for update to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create policy blog_posts_admin_delete on public.blog_posts for delete to public
  using (exists (select 1 from public.admins where admins.user_id = (select auth.uid())));
create trigger blog_posts_set_updated_at before update on public.blog_posts for each row execute function public.set_updated_at();
create index blog_posts_published_idx on public.blog_posts (published, published_at desc);
