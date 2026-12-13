import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { buildRobotsTxt, buildSitemapXml } from "../src/lib/discovery.ts";
import { AUTHOR_ID, buildPersonJsonLd, buildProjectJsonLd, pageHead } from "../src/lib/seo.ts";

const repoRoot = path.resolve(import.meta.dirname, "..");

function readFile(relPath) {
  return fs.readFileSync(path.join(repoRoot, relPath), "utf8");
}

test("Issue 16: Home hero renders without opacity-0 delay and font weights are trimmed", () => {
  const root = readFile("src/routes/__root.tsx");
  assert.doesNotMatch(root, /fonts\.googleapis/);
  for (const font of [
    "anton-latin-400-normal",
    "archivo-latin-wght-normal",
    "ibm-plex-mono-latin-400-normal",
  ]) {
    assert.ok(readFile("src/styles.css").includes("/editorial/" + font + ".woff2"));
    assert.ok(fs.existsSync(path.join(repoRoot, "public/editorial", font + ".woff2")));
  }
  const index = readFile("src/routes/index.tsx");
  assert.match(index, /priority=\{index === 0\}/);
  assert.doesNotMatch(index, /<FadeUp[^>]*>\s*<h1/);
});

test("Issue 17: Pitchside optimized WebP variants exist under 250 KiB with 400w/600w/800w/1200w srcset", () => {
  const base = path.join(repoRoot, "public/project-images/optimized");
  for (const width of [400, 600, 800, 1200]) {
    const filePath = path.join(base, `pitchside-pro-revenue-performance-dashboard-${width}.webp`);
    assert.ok(fs.existsSync(filePath), `Expected ${filePath} to exist`);
    const sizeKiB = fs.statSync(filePath).size / 1024;
    assert.ok(
      sizeKiB < 250,
      `Expected ${width}w Pitchside WebP (${sizeKiB.toFixed(1)} KiB) to be under 250 KiB`,
    );
  }

  const evidence = readFile("src/data/project-evidence.ts");
  assert.match(evidence, /-400\.webp 400w/);
  assert.match(evidence, /-800\.webp 800w/);
  assert.match(evidence, /-1200\.webp 1200w/);
});

test("Issue 18: robots.txt and sitemap.xml exclude admin, login, redirects, queries, and duplicates", () => {
  const robots = buildRobotsTxt();
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Disallow: \/admin/);
  assert.match(robots, /Disallow: \/login/);
  assert.match(robots, /Sitemap: https:\/\/zainhaidar\.me\/sitemap\.xml/);

  const xml = buildSitemapXml([
    { path: "/" },
    { path: "/" },
    { path: "/projects" },
    {
      path: "/projects/pitchside-pro-revenue-performance-dashboard",
      lastmod: "2026-12-10T10:00:00Z",
    },
    { path: "/admin" },
    { path: "/admin/projects" },
    { path: "/login" },
    { path: "/work/pitchside-pro-revenue-performance-dashboard" },
    { path: "/contact?intent=employment" },
    { path: "/blog/old-post" },
  ]);

  assert.match(xml, /<loc>https:\/\/zainhaidar\.me\/<\/loc>/);
  assert.match(
    xml,
    /<loc>https:\/\/zainhaidar\.me\/projects\/pitchside-pro-revenue-performance-dashboard<\/loc>/,
  );
  assert.match(xml, /<lastmod>2026-12-10<\/lastmod>/);
  assert.doesNotMatch(xml, /\/admin/);
  assert.doesNotMatch(xml, /\/login/);
  assert.doesNotMatch(xml, /\/work\//);
  assert.doesNotMatch(xml, /\?intent=/);
  assert.doesNotMatch(xml, /\/blog/);
  const homeMatches = xml.match(/<loc>https:\/\/zainhaidar\.me\/<\/loc>/g) ?? [];
  assert.equal(homeMatches.length, 1, "Duplicate URLs must be deduplicated");
});

test("Issue 33: Project and Service detail routes consume server-resolved relatedProjects without client useQuery", () => {
  const projectDetail = readFile("src/routes/projects.$slug.tsx");
  assert.doesNotMatch(projectDetail, /useQuery/);
  assert.match(projectDetail, /const \{ project: p, relatedProjects \} = Route\.useLoaderData\(\)/);

  const serviceDetail = readFile("src/routes/services.$slug.tsx");
  assert.doesNotMatch(serviceDetail, /useQuery/);
  assert.match(serviceDetail, /const \{ service: s, relatedProjects \} = Route\.useLoaderData\(\)/);

  const loaders = readFile("src/lib/public-data.functions.ts");
  assert.match(loaders, /PROJECT_CARD_COLUMNS/);
});

test("Issue 34: Person and CreativeWork JSON-LD share author @id, login is noindex, and Home title is exact", () => {
  const person = buildPersonJsonLd();
  assert.equal(person["@type"], "Person");
  assert.equal(person["@id"], AUTHOR_ID);
  assert.ok(Array.isArray(person.sameAs) && person.sameAs.length >= 2);

  const work = buildProjectJsonLd({
    slug: "pitchside-pro-revenue-performance-dashboard",
    title: "Pitchside Pro Revenue Performance Dashboard",
    short_description: "Revenue and channel analysis in Power BI.",
    image_url: "/project-images/optimized/pitchside-pro-revenue-performance-dashboard-1200.webp",
    technologies: ["Power BI", "DAX"],
  });
  assert.equal(work["@type"], "CreativeWork");
  assert.equal(work.author["@id"], AUTHOR_ID);
  assert.equal(
    work.url,
    "https://zainhaidar.me/projects/pitchside-pro-revenue-performance-dashboard",
  );

  const homeHead = pageHead(
    "Zain Haidar | Data & BI Analyst in Vienna, Austria",
    "Portfolio",
    "/",
    undefined,
    { titleMode: "exact" },
  );
  assert.equal(
    homeHead.meta.find((m) => "title" in m)?.title,
    "Zain Haidar | Data & BI Analyst in Vienna, Austria",
  );

  const login = readFile("src/routes/admin.login.tsx");
  assert.ok(readFile("src/routes/login.tsx").includes('to: "/admin/login", statusCode: 301'));
  assert.match(login, /name:\s*"robots",\s*content:\s*"noindex, nofollow"/);
});
