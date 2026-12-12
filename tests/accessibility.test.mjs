import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const repoRoot = path.resolve(import.meta.dirname, "..");

function readFile(relPath) {
  return fs.readFileSync(path.join(repoRoot, relPath), "utf8");
}

test("Issue 13: 320px email wrapping and no body overflow-x clipping", () => {
  const styles = readFile("src/styles.css");
  assert.doesNotMatch(styles, /overflow-x:\s*clip/);

  const contact = readFile("src/routes/contact.tsx");
  assert.match(contact, /break-all/);
  assert.match(contact, /min-w-0/);
  assert.match(contact, /h-11 w-11 shrink-0/);
  assert.match(contact, /aria-label="Copy email address"/);
});

test("Issue 14: five-step method list places li directly inside ol", () => {
  const workflow = readFile("src/components/portfolio/DataWorkflow.tsx");
  assert.match(workflow, /<ol[^>]*>/);
  assert.match(workflow, /<li[^>]*className="[^"]*list-none[^"]*"[^>]*>/);
  const olIndex = workflow.indexOf("<ol");
  const liIndex = workflow.indexOf("<li", olIndex);
  const fadeUpIndex = workflow.indexOf("<FadeUp", olIndex);
  assert.ok(olIndex !== -1 && liIndex > olIndex, "ol should contain li");
  assert.ok(
    fadeUpIndex === -1 || fadeUpIndex > liIndex,
    "FadeUp must be inside li, not wrapping li",
  );
});

test("Issue 15: control borders, opaque placeholders and non-colour cues", () => {
  const styles = readFile("src/styles.css");
  assert.match(styles, /--color-input-border:\s*#71717a/i);
  assert.match(styles, /--color-on-surface-muted:\s*#52525b/i);

  const contact = readFile("src/routes/contact.tsx");
  assert.doesNotMatch(contact, /placeholder:text-on-surface-muted\/70/);
  assert.match(contact, /placeholder:text-on-surface-muted placeholder:opacity-100/);
  assert.match(contact, /border-input-border/);
  assert.match(contact, /Error: /);
  assert.match(contact, /Sent: /);

  const projects = readFile("src/routes/projects.index.tsx");
  assert.match(projects, /placeholder:text-on-surface-muted placeholder:opacity-100/);
  assert.match(projects, /border-input-border/);
});

test("Issue 19: native enquiry radios have distinct focus ring and sticky-header clearance", () => {
  const contact = readFile("src/routes/contact.tsx");
  assert.match(contact, /type="radio"/);
  assert.match(contact, /has-\[:focus-visible\]:outline-2/);
  assert.match(contact, /has-\[:focus-visible\]:outline-offset-\[3px\]/);
  assert.match(contact, /has-\[:focus-visible\]:outline-accent/);
  assert.match(contact, /<Check\s+size=\{16\}/);

  const styles = readFile("src/styles.css");
  assert.match(styles, /scroll-margin-top:\s*96px/);
});

test("Issue 20: archive filters use button group with aria-pressed and live count", () => {
  const projects = readFile("src/routes/projects.index.tsx");
  assert.doesNotMatch(projects, /role="tablist"/);
  assert.doesNotMatch(projects, /role="tab"/);
  assert.doesNotMatch(projects, /aria-selected=/);
  assert.match(projects, /role="group"/);
  assert.match(projects, /aria-pressed=\{active\}/);
  assert.match(projects, /aria-live="polite"/);
  assert.match(projects, /Reset filters/);
});

test("Issue 21: archive cards nest h2 headings with concise unique link names", () => {
  const projects = readFile("src/routes/projects.index.tsx");
  assert.match(projects, /headingLevel="h2"/);

  const cards = readFile("src/components/portfolio/LatestProjects.tsx");
  assert.match(cards, /headingLevel\?: "h2" \| "h3"/);
  assert.match(cards, /aria-label=\{title\}/);
  assert.match(cards, /alt=""/);
  assert.match(cards, /aria-hidden="true"/);
});

test("Issues 22 & 23: mobile menu Escape focus return, 44px controls and gallery modal fallback", () => {
  const header = readFile("src/components/portfolio/Header.tsx");
  assert.match(header, /menuButtonRef/);
  assert.match(header, /event\.key === "Escape"/);
  assert.match(header, /menuButtonRef\.current\?\.focus\(\)/);

  const dialog = readFile("src/components/ui/dialog.tsx");
  assert.match(dialog, /h-11 w-11/);
  assert.match(dialog, /h-5 w-5/);
  assert.match(dialog, /Close dialog/);

  const gallery = readFile("src/components/portfolio/ReportGallery.tsx");
  assert.match(gallery, /aspect-\[16\/9\]/);
  assert.match(gallery, /min-h-\[44px\]/);
  assert.match(gallery, /failedImages/);
  assert.match(gallery, /onError=/);
  assert.match(gallery, /onCloseAutoFocus/);
  assert.match(gallery, /Open full-size image/);
});

test("Issue 35: no continuous status ping and prefers-reduced-motion honoured", () => {
  const index = readFile("src/routes/index.tsx");
  assert.doesNotMatch(index, /animate-ping/);

  const motion = readFile("src/components/portfolio/EditorialMotion.tsx");
  assert.match(motion, /useReducedMotion/);

  const styles = readFile("src/styles.css");
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(styles, /animation-duration:\s*0\.01ms !important/);
  assert.match(styles, /transition-duration:\s*0\.01ms !important/);
});
