import { canonicalUrl, siteOrigin } from "./seo.ts";

export const STATIC_PUBLIC_SITEMAP_PATHS = [
  "/",
  "/projects",
  "/about",
  "/services",
  "/contact",
] as const;

export interface SitemapEntry {
  path: string;
  lastmod?: string | null;
}

const EXCLUDED_PREFIXES = ["/admin", "/login", "/work", "/blog", "/insights"];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isIndexablePublicPath(rawPath: string): boolean {
  const trimmed = rawPath.trim();
  if (!trimmed || trimmed.includes("?") || trimmed.includes("#")) return false;
  const normalized = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return !EXCLUDED_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
}

function normalizeLastmod(value?: string | null): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().slice(0, 10);
}

export function buildRobotsTxt(): string {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /admin/",
    "Disallow: /login",
    "",
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    "",
  ].join("\n");
}

export function buildSitemapXml(entries: SitemapEntry[]): string {
  const seen = new Set<string>();
  const urls: string[] = [];

  for (const entry of entries) {
    if (!isIndexablePublicPath(entry.path)) continue;
    const loc = canonicalUrl(entry.path);
    if (seen.has(loc)) continue;
    seen.add(loc);

    const lastmod = normalizeLastmod(entry.lastmod);
    urls.push(
      lastmod
        ? `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n  </url>`
        : `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`,
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}
