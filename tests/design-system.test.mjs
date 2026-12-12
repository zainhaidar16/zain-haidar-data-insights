import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DS_CASE_GRID, DS_CONTAINER, formatCardMetricBadge } from "../src/lib/design-system.ts";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");

test("Issue 24: unified case grids use 1/2/3 columns and 5-step workflow reflows 1/2/5 at 1200px", () => {
  assert.match(DS_CASE_GRID, /grid-cols-1/);
  assert.match(DS_CASE_GRID, /md:grid-cols-2/);
  assert.match(DS_CASE_GRID, /lg:grid-cols-3/);
  assert.match(DS_CONTAINER, /max-w-\[1280px\]/);

  const workflow = read("../src/components/portfolio/DataWorkflow.tsx");
  assert.match(workflow, /grid-cols-1/);
  assert.match(workflow, /sm:grid-cols-2/);
  assert.match(workflow, /min-\[1200px\]:grid-cols-5/);
  assert.doesNotMatch(workflow, /md:grid-cols-5/);

  const styles = read("../src/styles.css");
  assert.doesNotMatch(styles, /overflow-x:\s*clip/);
});

test("Issue 25: dashboard cards use 16:9 contain with no hover crop and metric badges include units", () => {
  const card = read("../src/components/portfolio/LatestProjects.tsx");
  assert.match(card, /aspect-\[16\/9\]/);
  assert.match(card, /object-contain/);
  assert.doesNotMatch(card, /object-cover/);
  assert.doesNotMatch(card, /group-hover:scale/);
  assert.doesNotMatch(card, /truncate font-mono/);

  assert.equal(formatCardMetricBadge({ value: "97K", label: "Tickets Analyzed" }), "97K tickets");
  assert.equal(
    formatCardMetricBadge({ value: "$11.2M", label: "Net Revenue" }),
    "$11.2M net revenue",
  );
  assert.equal(
    formatCardMetricBadge({ value: "40+ hrs/mo", label: "Manual Hours Saved" }),
    "40+ hrs/mo",
  );
  assert.equal(formatCardMetricBadge({ value: "", label: "Tickets" }), null);
});

test("Issue 26 & 39: styles.css defines exact public palette, scalable rem type tokens, and preserves admin aliases", () => {
  const styles = read("../src/styles.css");
  for (const token of [
    "--color-surface: #ffffff",
    "--color-surface-secondary: #f4f4f5",
    "--color-on-surface: #09090b",
    "--color-on-surface-muted: #52525b",
    "--color-border-hairline: #e4e4e7",
    "--color-input-border: #71717a",
    "--color-accent: #2563eb",
    "--color-accent-hover: #1d4ed8",
    "--color-accent-tint: #eff6ff",
    "--color-focus-dark: #93c5fd",
    "--color-error: #dc2626",
    "--color-on-success-container: #15803d",
    "--ds-h1-size: 2rem",
    "--ds-h1-size: 2.5rem",
    "--ds-h1-size: 3rem",
    "--ds-container-max: 1280px",
    "--site-bg: #f4f4f5",
    "--control-border: #d4d4d8",
    "--radius-card: 12px",
  ]) {
    assert.ok(styles.includes(token), `Missing token in styles.css: ${token}`);
  }
});

test("Issue 27: Header, Footer, Contact, and Projects enforce 44px hit areas and 48px form fields", () => {
  const header = read("../src/components/portfolio/Header.tsx");
  const footer = read("../src/components/portfolio/Footer.tsx");
  const contact = read("../src/routes/contact.tsx");
  const projects = read("../src/routes/projects.index.tsx");

  assert.match(header, /min-h-\[44px\]/);
  assert.match(header, /h-11 w-11/);
  assert.match(footer, /min-h-\[44px\]/);
  assert.match(footer, /ring-focus-dark/);
  assert.match(contact, /min-h-\[48px\]/);
  assert.match(contact, /border-input-border/);
  assert.match(projects, /min-h-\[48px\]/);
  assert.match(projects, /border-input-border/);
});
