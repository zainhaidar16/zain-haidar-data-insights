import test from "node:test";
import assert from "node:assert/strict";

const base = process.env.TEST_BASE_URL;
const integration = { skip: !base, timeout: 30000 };

for (const path of ["/blog", "/blog/old-article", "/insights/old-article", "/admin/posts"]) {
  test(`retired route ${path} is not available`, integration, async () => {
    const response = await fetch(new URL(path, base), { redirect: "manual" });
    assert.equal(response.status, 404);
    const html = await response.text();
    assert.match(html, /Page not found/);
    assert.match(html, /Go home/);
    assert.match(html, /View projects/);
  });
}

for (const path of ["/", "/about", "/projects", "/services", "/contact"]) {
  test(`${path} has no writing navigation or article section`, integration, async () => {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.doesNotMatch(html, /href=["'][^"']*\/(?:blog|insights)(?:[\/"'?#])/i);
    assert.doesNotMatch(html, />\s*Writing\s*</i);
    assert.doesNotMatch(html, />\s*Ideas worth/i);
  });
}

test(
  "sitemap returns HTTP 200 XML with canonical public URLs and no excluded routes",
  integration,
  async () => {
    const response = await fetch(new URL("/sitemap.xml", base), { redirect: "manual" });
    assert.equal(response.status, 200, "sitemap.xml must return HTTP 200 without redirect");
    const contentType = response.headers.get("content-type") ?? "";
    assert.match(contentType, /application\/xml|text\/xml/i, "sitemap.xml must have XML MIME type");

    const xml = await response.text();
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(xml, /<urlset\s+xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);

    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert.ok(locs.length >= 5, `Expected nonempty URL set (>=5), got ${locs.length}`);
    assert.equal(new Set(locs).size, locs.length, "Sitemap must not contain duplicate URLs");

    for (const loc of locs) {
      assert.ok(
        loc.startsWith("https://zainhaidar.me/"),
        `Non-canonical origin in sitemap: ${loc}`,
      );
      assert.doesNotMatch(loc, /\/(?:blog|insights|admin|login|work)(?:\/|$)/i);
      assert.doesNotMatch(loc, /[?#]/);
    }
  },
);

test(
  "robots.txt returns HTTP 200 text/plain with canonical sitemap directive",
  integration,
  async () => {
    const response = await fetch(new URL("/robots.txt", base), { redirect: "manual" });
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/plain/i);
    const body = await response.text();
    assert.match(body, /User-agent:\s*\*/);
    assert.match(body, /Allow:\s*\//);
    assert.match(body, /Disallow:\s*\/admin/);
    assert.match(body, /Disallow:\s*\/login/);
    assert.match(body, /Sitemap:\s*https:\/\/zainhaidar\.me\/sitemap\.xml/);
  },
);

test(
  "legacy /work/$slug returns HTTP 301 to /projects/$slug without following redirect",
  integration,
  async () => {
    const response = await fetch(
      new URL("/work/pitchside-pro-revenue-performance-dashboard", base),
      { redirect: "manual" },
    );
    assert.equal(response.status, 301);
    assert.equal(
      response.headers.get("location"),
      "/projects/pitchside-pro-revenue-performance-dashboard",
    );
  },
);
