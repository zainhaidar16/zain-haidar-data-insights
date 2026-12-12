import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const repoRoot = path.resolve(import.meta.dirname, "..");

function readFile(relPath) {
  return fs.readFileSync(path.join(repoRoot, relPath), "utf8");
}

test("Issue 37: public copy uses consistent UK English with no stale legacy branding or boilerplate", () => {
  const checkedFiles = [
    "src/routes/index.tsx",
    "src/routes/about.tsx",
    "src/routes/contact.tsx",
    "src/routes/projects.index.tsx",
    "src/routes/projects.$slug.tsx",
    "src/routes/services.index.tsx",
    "src/routes/services.$slug.tsx",
    "src/components/portfolio/EditorialWork.tsx",
    "src/lib/fallback-data.ts",
  ];

  for (const relPath of checkedFiles) {
    const content = readFile(relPath);
    assert.doesNotMatch(
      content,
      /final dashboard gives a clear view/i,
      `Repetitive boilerplate found in ${relPath}`,
    );
    assert.doesNotMatch(content, /www\.zaintheanalyst\.com/i, `Legacy domain found in ${relPath}`);
    assert.doesNotMatch(
      content,
      /\b(Modeling|join behavior|workflow behavior)\b/,
      `US spelling variant found in ${relPath}`,
    );
  }
});

test("Issue 38: 404 recovery provides distinct title, descriptive H1, Go home, and View projects; Error recovery preserves Try again", () => {
  const root = readFile("src/routes/__root.tsx");
  assert.match(root, /document\.title = "Page not found — Zain Haidar"/);
  assert.match(root, /<h1[^>]*>\s*Page not found\s*<\/h1>/);
  assert.match(root, /to="\/"/);
  assert.match(root, /Go home/);
  assert.match(root, /to="\/projects"/);
  assert.match(root, /View projects/);
  assert.match(root, /document\.title = "Temporarily unavailable — Zain Haidar"/);
  assert.match(root, /Try again/);
});
