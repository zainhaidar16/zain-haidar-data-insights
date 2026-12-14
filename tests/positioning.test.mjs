import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  CONFIRMED_EDUCATION,
  EVIDENCE_LINKED_SKILL_GROUPS,
  getHomePrimaryCaseCta,
  sanitizeEnquiryForMode,
  selectHiringCases,
} from "../src/lib/positioning.ts";
import { enquirySchema, toLeadRecord } from "../src/lib/enquiry.ts";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");

test("Issue 07 & 08: Home opens with immediate identity/availability, Pitchside CTA, and ordered hiring sections", () => {
  const home = read("../src/routes/index.tsx");
  assert.match(home, /Zain Haidar/);
  assert.match(home, /Data Analytics, Business Intelligence &amp; AI Automation/);
  assert.match(
    home,
    /Vienna, Austria — Open to full-time, English-speaking roles in Austria and across\s+Europe\./,
  );
  assert.match(home, /Discuss a role/);
  assert.doesNotMatch(home, /HeroShowcaseParallax/);
  assert.doesNotMatch(home, /DataWorkflow/);
  assert.doesNotMatch(home, /id="capabilities"/);

  // Section order: selected-work -> experience -> skills
  const idxSelected = home.indexOf('id="selected-work"');
  const idxExp = home.indexOf('id="experience"');
  const idxSkills = home.indexOf('id="skills"');
  assert.ok(idxSelected > 0 && idxExp > idxSelected && idxSkills > idxExp);

  const header = read("../src/components/portfolio/Header.tsx");
  const footer = read("../src/components/portfolio/Footer.tsx");
  assert.match(home, /hash="experience"/);
  assert.match(header, /label: "Services", to: "\/services"/);
  assert.match(header, /label: "Home", to: "\/"/);
  assert.match(footer, /to="\/services"/);
});

test("Issue 08: selectHiringCases prefers Pitchside, IT Help Desk, and Insurance, with safe fallback CTA", () => {
  const mockProjects = [
    { id: "1", slug: "other-project", featured: true },
    { id: "2", slug: "insurance-claims-analysis-dashboard", featured: true },
    { id: "3", slug: "it-help-desk-dashboard", featured: false },
    { id: "4", slug: "pitchside-pro-revenue-performance-dashboard", featured: true },
  ];
  const selected = selectHiringCases(mockProjects);
  assert.deepEqual(
    selected.map((p) => p.slug),
    [
      "pitchside-pro-revenue-performance-dashboard",
      "it-help-desk-dashboard",
      "insurance-claims-analysis-dashboard",
    ],
  );

  assert.deepEqual(getHomePrimaryCaseCta(mockProjects), {
    slug: "pitchside-pro-revenue-performance-dashboard",
    label: "View the revenue case study",
  });

  const withoutPitchside = mockProjects.filter(
    (p) => p.slug !== "pitchside-pro-revenue-performance-dashboard",
  );
  assert.deepEqual(getHomePrimaryCaseCta(withoutPitchside), {
    slug: "it-help-desk-dashboard",
    label: "View featured case study",
  });
});

test("Issue 09 & 30: About matches CV degrees, removes GPS coordinates, and keeps AI skills independent of contract details", () => {
  const about = read("../src/routes/about.tsx");
  assert.doesNotMatch(about, /48\.2082/);
  assert.match(about, /Europe\/Vienna/);
  assert.equal(CONFIRMED_EDUCATION.length, 2);
  assert.equal(CONFIRMED_EDUCATION[0].degree, "MSc Computer Science");
  assert.equal(CONFIRMED_EDUCATION[0].status, "In progress");
  assert.equal(CONFIRMED_EDUCATION[1].degree, "BSc Computer Science");
  assert.equal(CONFIRMED_EDUCATION[1].institution, "PMAS Arid Agriculture University");
  assert.ok(
    EVIDENCE_LINKED_SKILL_GROUPS.some((g) =>
      /Machine learning & generative AI/i.test(g.task) && /retrieval-augmented generation/.test(g.note) && !/contract/i.test(g.note),
    ),
  );
  assert.doesNotMatch(about, /career timeline|freelance contract|current contract/i);
  // No unverified sub-second or universal ERP claims in DataWorkflow or Services
  const workflow = read("../src/components/portfolio/DataWorkflow.tsx");
  assert.doesNotMatch(workflow, /sub-second/i);
  assert.doesNotMatch(workflow, /ERP/i);
});

test("Issue 28 & 29: Contact shows direct channels first on phones, uses Europe/Vienna, removes SLA, and mode switching never blocks with hidden errors", () => {
  const contact = read("../src/routes/contact.tsx");
  assert.match(contact, /<aside className="order-1[^"]*lg:col-span-5"/);
  assert.match(contact, /Europe\/Vienna \(Vienna local time\)/);
  assert.doesNotMatch(contact, /UTC\+1/);
  assert.doesNotMatch(contact, /24 business hours/i);
  assert.match(contact, /Minimum 10 characters/);
  assert.match(contact, /aria-expanded=\{optionalOpen\}/);

  // Switching from employment (with invalid jobUrl) to freelance must NOT fail validation
  const dirtyFreelance = sanitizeEnquiryForMode({
    intent: "freelance",
    name: "Test Recruiter",
    email: "recruiter@example.invalid",
    company: "Test GmbH",
    role: "BI Analyst",
    jobUrl: "not-a-valid-url",
    service: "Power BI dashboards",
    budget: "5k_15k",
    timeline: "Next month",
    message: "Looking for a Power BI reporting build.",
    website: "",
  });
  const parsed = enquirySchema.safeParse(dirtyFreelance);
  assert.equal(parsed.success, true);
  if (parsed.success) {
    const row = toLeadRecord(parsed.data);
    assert.equal(row.project_type, "Freelance project");
    assert.doesNotMatch(row.message, /Job link:/);
    assert.doesNotMatch(row.message, /Role:/);
  }
});
