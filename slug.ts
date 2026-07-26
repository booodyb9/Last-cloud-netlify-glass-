/**
 * Mirrors the `public.slugify()` Postgres function (see
 * supabase/migrations/0003_slug_system.sql) so the admin UI can preview a
 * slug live while typing a title. The database trigger is the real source
 * of truth — it fills the slug on insert/update if left empty, and
 * guarantees uniqueness by appending -2, -3, ... on collision. This
 * client-side copy is for UX preview only, never for final persistence.
 *
 * Keeps Arabic characters intact instead of stripping them (a plain ASCII
 * slugify would destroy an Arabic title entirely).
 */
export function previewSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
