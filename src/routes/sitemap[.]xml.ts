import { createFileRoute } from "@tanstack/react-router";
import { buildSitemapXml, STATIC_PUBLIC_SITEMAP_PATHS, type SitemapEntry } from "@/lib/discovery";
import { getPublicSupabaseClient } from "@/lib/public-supabase.server";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = STATIC_PUBLIC_SITEMAP_PATHS.map((path) => ({ path }));

        try {
          const client = getPublicSupabaseClient();
          const [projectsRes, servicesRes] = await Promise.allSettled([
            client
              .from("projects")
              .select("slug, updated_at")
              .eq("status", "published")
              .order("sort_order", { ascending: true }),
            client
              .from("services")
              .select("slug, updated_at")
              .eq("is_active", true)
              .order("sort_order", { ascending: true }),
          ]);

          if (projectsRes.status === "fulfilled" && !projectsRes.value.error) {
            for (const row of projectsRes.value.data ?? []) {
              if (row.slug) {
                entries.push({ path: `/projects/${row.slug}`, lastmod: row.updated_at });
              }
            }
          }

          if (servicesRes.status === "fulfilled" && !servicesRes.value.error) {
            for (const row of servicesRes.value.data ?? []) {
              if (row.slug) {
                entries.push({ path: `/services/${row.slug}`, lastmod: row.updated_at });
              }
            }
          }
        } catch {
          // Serve verified canonical static routes if the database is temporarily unavailable.
        }

        return new Response(buildSitemapXml(entries), {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
