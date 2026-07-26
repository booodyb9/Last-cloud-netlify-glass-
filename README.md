# Riyadh Glass — Full Stack Foundation

Production React + Vite + TypeScript + Tailwind + Supabase rebuild of the
Riyadh Glass company site. Fully typed CMS, real admin dashboard, RLS-secured
backend, no mock features.

## Setup
```bash
npm install
cp .env.example .env   # fill in your Supabase project values
npm run dev
```

Database: run migrations in `supabase/migrations/` in order (via Supabase CLI
`supabase db push`, or paste into the SQL editor in order 0001 → 0005).

## Architecture
```
src/
  config/env.ts            Typed, fail-fast env var access
  lib/                      supabase client, sanitize, slug preview, whatsapp helper, icon registry
  services/                 All Supabase calls — components/contexts never call supabase.from() directly
    crudService.ts           Generic CRUD factory reused by every typed entity
    entityServices.ts        faqs / testimonials / services / processSteps / features / heroSlides /
                              trustedPartners / blogPosts / projects / timelineStats / efficiencyStats / maintenanceTips
    messagesService.ts       Validated contact-form submission + honeypot
    siteSettingsService.ts   Singleton site config (phone, WhatsApp, SEO defaults)
    authService.ts           Server-verified admin check, Google OAuth
    contentService.ts        Legacy prose `contents` table only
  contexts/                  Thin state containers — logic lives in services
  components/                Public site UI (Navbar, Hero, Services, Gallery, Blog, Contact, ...)
  components/dashboard/      Admin CMS (EntityManager generic CRUD UI, MediaLibrary, Messages,
                              PagesManager, BulkGalleryUpload, DriveBackup, SiteSettingsForm)
  pages/public/               One page per route
  pages/Dashboard.tsx          Admin shell
supabase/
  migrations/                 Full schema history, apply in order
  functions/sitemap/           Deployed Edge Function — live sitemap.xml from real DB slugs
public/robots.txt
```

## Database
| Migration | Contents |
|---|---|
| `0001_base_schema_and_security` | `admins`, `contents`, `media`, `messages`, `projects`, storage bucket + policies, RLS-safety-net event trigger |
| `0002_typed_cms_entities` | `site_settings`, `faqs`, `testimonials`, `services`, `process_steps`, `features`, `hero_slides`, `trusted_partners`, `blog_posts` — typed tables, not JSON blobs |
| `0003_slug_system` | Arabic-aware, collision-safe, DB-generated slugs for `projects`/`services`/`blog_posts` |
| `0004_stats_and_maintenance_entities` | `project_timeline_stats`, `efficiency_stats`, `maintenance_tips` |
| `0005_seed_site_settings` | Real business info (phone, WhatsApp, address, SEO defaults) |

Verified after applying: **0 security advisor findings, 0 performance findings**
(beyond expected empty-table INFO notices that resolve with real traffic).

Every admin write is enforced server-side via RLS (`exists (select 1 from admins
where user_id = auth.uid())`) — the dashboard's `isAdmin` flag is a UI
convenience only, not the real gate.

### `contents` table
Scoped to freeform prose only (`hero_content`, `contact_content`, `*_intro`,
legal pages) and DynamicPage's `page_*` page-builder rows. Anything that's a
repeatable list belongs in its own typed table.

## Required manual setup (cannot be done from here)
1. **Bootstrap the first admin.** Sign in once via Google on `/dashboard`, then
   run: `insert into public.admins (user_id, email) select id, email from auth.users where email = 'you@example.com';`
2. **Enable Google OAuth** on this Supabase project's Auth providers.
3. **DriveBackup** needs the `drive.file` scope added to the Google provider
   for real Google Drive backups to work.
