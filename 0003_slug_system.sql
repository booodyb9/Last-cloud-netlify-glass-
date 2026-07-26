-- Proper slug system replacing on-the-fly encodeURIComponent(title) routing.
-- Slugs are generated server-side, stable, unique, and Arabic-aware.

create or replace function public.slugify(input text)
returns text
language sql
immutable
set search_path = ''
as $$
  select trim(both '-' from
    regexp_replace(
      regexp_replace(lower(coalesce(input, '')), '[^a-z0-9\u0600-\u06FF]+', '-', 'g'),
      '-+', '-', 'g'
    )
  );
$$;

-- Generic trigger: fills slug only when empty (admin can still set a custom
-- one), guarantees uniqueness per table by appending -2, -3, ... on collision.
create or replace function public.set_slug_from_title()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  base_slug text;
  candidate text;
  n int := 1;
  hit_count int;
begin
  if new.slug is null or btrim(new.slug) = '' then
    base_slug := public.slugify(new.title);
    if base_slug = '' then
      base_slug := lower(tg_table_name);
    end if;
    candidate := base_slug;
    loop
      execute format(
        'select count(*) from %I.%I where slug = $1 and id is distinct from $2',
        tg_table_schema, tg_table_name
      ) into hit_count using candidate, new.id;
      exit when hit_count = 0;
      n := n + 1;
      candidate := base_slug || '-' || n;
    end loop;
    new.slug := candidate;
  end if;
  return new;
end;
$$;

-- projects (existing table)
alter table public.projects add column if not exists slug text;
alter table public.projects alter column title set not null;
create trigger projects_set_slug before insert or update on public.projects
  for each row execute function public.set_slug_from_title();
create unique index if not exists projects_slug_key on public.projects (slug);

-- services
create trigger services_set_slug before insert or update on public.services
  for each row execute function public.set_slug_from_title();
create unique index if not exists services_slug_key on public.services (slug);

-- blog_posts
create trigger blog_posts_set_slug before insert or update on public.blog_posts
  for each row execute function public.set_slug_from_title();
create unique index if not exists blog_posts_slug_key on public.blog_posts (slug);
