import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

// Public, unauthenticated sitemap.xml — crawlers cannot send an Authorization
// header, so verify_jwt is intentionally disabled for this function only.
// Reads are safe: every table queried here already has a public SELECT RLS policy.

Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
  );

  const { data: settings } = await supabase.from("site_settings").select("site_domain").eq("id", 1).maybeSingle();
  const domain = (settings?.site_domain || "https://riyadhglass.com").replace(/\/$/, "");

  const staticRoutes = [
    "", "about", "services", "portfolio", "blog", "faq", "testimonials",
    "contact", "request-quote", "privacy-policy", "terms",
  ];

  const [{ data: services }, { data: projects }, { data: posts }] = await Promise.all([
    supabase.from("services").select("slug, updated_at"),
    supabase.from("projects").select("slug"),
    supabase.from("blog_posts").select("slug, updated_at").eq("published", true),
  ]);

  const urls: { loc: string; lastmod?: string }[] = [
    ...staticRoutes.map((r) => ({ loc: `${domain}/${r}` })),
    ...(services ?? []).map((s) => ({ loc: `${domain}/services/${s.slug}`, lastmod: s.updated_at })),
    ...(projects ?? []).map((p) => ({ loc: `${domain}/portfolio/${p.slug}` })),
    ...(posts ?? []).map((p) => ({ loc: `${domain}/blog/${p.slug}`, lastmod: p.updated_at })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod.slice(0, 10)}</lastmod>` : ""}</url>`).join("\n")}
</urlset>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
});
