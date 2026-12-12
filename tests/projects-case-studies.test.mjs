import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { curateProject, editorialMetaBySlug } from "../src/data/project-evidence.ts";
import {
  ARCHIVE_FILTERS,
  filterArchiveProjects,
  selectProjectsForService,
  selectRelatedProjects,
} from "../src/lib/project-discovery.ts";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");

function makeProject(slug, overrides = {}) {
  return curateProject({
    id: slug,
    slug,
    title: slug.replace(/-/g, " "),
    category: /dashboard/i.test(slug) ? "Power BI" : "SQL & Python",
    short_description: "Sample study",
    technologies: /dashboard/i.test(slug) ? ["Power BI", "DAX"] : ["SQL", "Python"],
    metrics: [],
    featured: false,
    status: "published",
    sort_order: 1,
    ...overrides,
  });
}

const sampleCatalogue = Object.keys(editorialMetaBySlug).map((slug) => makeProject(slug));

test("Issue 10 & 11: lead cases provide defensible findings, provenance, grain, and caveats without fabricating DAX", () => {
  const pitchside = makeProject("pitchside-pro-revenue-performance-dashboard");
  assert.ok((pitchside.findings?.length ?? 0) >= 2);
  assert.match(pitchside.findings[1].detail, /\$2\.4M on Web vs \$2\.2M on App/);
  assert.match(pitchside.findings[1].detail, /\$1\.20 on Web vs \$1\.36 on App/);

  const helpDesk = makeProject("it-help-desk-dashboard");
  assert.ok((helpDesk.findings?.length ?? 0) >= 2);
  // Must NOT convert 0.48 to 48% without verified denominator
  assert.match(helpDesk.findings[0].detail, /0\.48/);
  assert.match(helpDesk.findings[1].detail, /not converted to 48%/i);

  const insurance = makeProject("insurance-claims-analysis-dashboard");
  assert.ok((insurance.findings?.length ?? 0) >= 2);
  assert.match(insurance.findings[1].detail, /0\.51/);

  for (const slug of [
    "pitchside-pro-revenue-performance-dashboard",
    "it-help-desk-dashboard",
    "insurance-claims-analysis-dashboard",
  ]) {
    const meta = editorialMetaBySlug[slug];
    assert.ok(meta.provenance, `${slug} missing provenance`);
    assert.ok(meta.grain, `${slug} missing grain`);
    assert.ok(meta.reconciliation_note, `${slug} missing reconciliation_note`);
  }
});

test("Issue 12: coursework, historical, and archive-candidate studies carry honest scope notes", () => {
  const demographic = makeProject("demographic-data-analyzer-python");
  assert.equal(demographic.study_type, "Coursework");

  const enron = makeProject("enron-emails-dataset-analysis");
  assert.match(enron.source_note ?? "", /Historical/i);
  assert.ok(enron.evidence_links?.some((l) => l.url.includes("communication_scope.sql")));

  const sentiment = makeProject("sentiment-analysis-dashboard");
  assert.equal(sentiment.study_type, "Archive candidate");

  const telco = makeProject("telco-customer-churn-prediction");
  assert.ok(telco.evidence_links?.some((l) => l.url.includes("evaluation.json")));
});

test("Issue 31: service-to-project relevance maps SQL to Restaurant and omits unrelated recommendations for Forecasting", () => {
  const sqlProjects = selectProjectsForService("sql-data-analysis", sampleCatalogue);
  assert.equal(sqlProjects[0]?.slug, "restaurant-order-analysis");

  const pbiProjects = selectProjectsForService("power-bi-dashboards", sampleCatalogue);
  assert.equal(pbiProjects[0]?.slug, "pitchside-pro-revenue-performance-dashboard");
  assert.equal(pbiProjects[1]?.slug, "it-help-desk-dashboard");

  const forecastingProjects = selectProjectsForService(
    "forecasting-trend-analysis",
    sampleCatalogue,
  );
  assert.equal(forecastingProjects.length, 0);

  const pitchside = sampleCatalogue.find(
    (p) => p.slug === "pitchside-pro-revenue-performance-dashboard",
  );
  const related = selectRelatedProjects(pitchside, sampleCatalogue, 3);
  assert.equal(related.length, 3);
  assert.ok(!related.some((r) => r.slug === pitchside.slug));
});

test("Issue 32: project detail sidebar leads with one-action employment contact, not a dashboard sales pitch", () => {
  const detailSrc = read("../src/routes/projects.$slug.tsx");
  assert.doesNotMatch(detailSrc, /Need a similar dashboard/i);
  assert.match(detailSrc, /search=\{\{\s*intent:\s*"employment"\s*\}\}/);
  assert.match(detailSrc, /Discuss a role/);
});

test("Issue 36: archive taxonomy and search find SLA, restaurant, and DAX, and empty query restores all", () => {
  assert.deepEqual([...ARCHIVE_FILTERS], ["Curated", "Power BI", "SQL & Python", "All"]);

  const curated = filterArchiveProjects(sampleCatalogue, "Curated", "");
  assert.ok(curated.length < sampleCatalogue.length);
  assert.equal(curated[0].slug, "pitchside-pro-revenue-performance-dashboard");

  const sla = filterArchiveProjects(sampleCatalogue, "Curated", "SLA");
  assert.ok(sla.some((p) => p.slug === "it-help-desk-dashboard"));

  const restaurant = filterArchiveProjects(sampleCatalogue, "Curated", "restaurant");
  assert.ok(restaurant.some((p) => p.slug === "restaurant-order-analysis"));

  const dax = filterArchiveProjects(sampleCatalogue, "Curated", "DAX");
  assert.ok(dax.some((p) => p.slug === "pitchside-pro-revenue-performance-dashboard"));
  assert.ok(dax.some((p) => p.slug === "it-help-desk-dashboard"));

  const noMatch = filterArchiveProjects(sampleCatalogue, "All", "zzznomatch999");
  assert.equal(noMatch.length, 0);

  const restored = filterArchiveProjects(sampleCatalogue, "All", "");
  assert.equal(restored.length, sampleCatalogue.length);
});
