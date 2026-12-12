import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { siteOrigin, defaultSocialImageUrl, canonicalUrl, pageHead } from "../src/lib/seo.ts";
import {
  isAuthGatedReportUrl,
  getPublicReportAction,
  classifyCredential,
  summarizeCredentials,
  formatProjectCountDisplay,
} from "../src/lib/portfolio-credibility.ts";

test("Issue 03: canonical origin uses https://zainhaidar.me with no legacy domain", () => {
  assert.equal(siteOrigin, "https://zainhaidar.me");
  assert.equal(defaultSocialImageUrl, "https://zainhaidar.me/og-image.png");
  assert.equal(canonicalUrl("/"), "https://zainhaidar.me/");
  assert.equal(canonicalUrl("/about/"), "https://zainhaidar.me/about");
  assert.equal(
    canonicalUrl("/projects/pitchside-pro-revenue-performance-dashboard"),
    "https://zainhaidar.me/projects/pitchside-pro-revenue-performance-dashboard",
  );

  const rootSrc = readFileSync(new URL("../src/routes/__root.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(rootSrc, /zaintheanalyst\.com/i);
});

test("Issue 03: pageHead emits real dimensions for default image and omits them for custom project images", () => {
  const home = pageHead("Data Analyst", "Portfolio description", "/");
  assert.equal(home.links[0].href, "https://zainhaidar.me/");
  const homeMeta = new Map(
    home.meta.map((m) => [m.property || m.name || "title", m.content || m.title]),
  );
  assert.equal(homeMeta.get("og:url"), "https://zainhaidar.me/");
  assert.equal(homeMeta.get("og:image"), "https://zainhaidar.me/og-image.png");
  assert.equal(homeMeta.get("og:image:width"), "1200");
  assert.equal(homeMeta.get("og:image:height"), "630");
  assert.ok(homeMeta.get("og:image:alt"));
  assert.equal(homeMeta.get("twitter:image:alt"), homeMeta.get("og:image:alt"));

  const project = pageHead(
    "Pitchside Pro",
    "Revenue dashboard",
    "/projects/pitchside-pro-revenue-performance-dashboard",
    "https://example.supabase.co/storage/v1/object/public/project-images/pitchside.png",
    { imageAlt: "Pitchside Pro dashboard" },
  );
  const projectMeta = new Map(
    project.meta.map((m) => [m.property || m.name || "title", m.content || m.title]),
  );
  assert.equal(
    projectMeta.get("og:url"),
    "https://zainhaidar.me/projects/pitchside-pro-revenue-performance-dashboard",
  );
  assert.equal(
    projectMeta.get("og:image"),
    "https://example.supabase.co/storage/v1/object/public/project-images/pitchside.png",
  );
  assert.equal(projectMeta.get("og:image:width"), undefined);
  assert.equal(projectMeta.get("og:image:height"), undefined);
  assert.equal(projectMeta.get("og:image:alt"), "Pitchside Pro dashboard");
  assert.equal(projectMeta.get("twitter:image:alt"), "Pitchside Pro dashboard");

  const unsafe = pageHead("Test", "Desc", "/test", "javascript:alert(1)");
  const unsafeImage = unsafe.meta.find((m) => m.property === "og:image")?.content;
  assert.equal(unsafeImage, "https://zainhaidar.me/og-image.png");
});

test("Issue 04: auth-gated Power BI embeds route primary CTA to public gallery while public view links stay intact", () => {
  const gatedUrls = [
    "https://app.powerbi.com/reportEmbed?reportId=5b569936-402a-4ec2-87e7-d5f3732ce715&autoAuth=true&ctid=bec04db4-b10b-448d-83ce-df324a9a13d0",
    "https://app.powerbi.com/reportEmbed?reportId=2898d970-5206-47a5-9b0a-8675f863369f&autoAuth=true&ctid=bec04db4-b10b-448d-83ce-df324a9a13d0",
    "https://app.powerbi.com/reportEmbed?reportId=a9b569b9-4c3f-45a4-8f0b-e04d1d322bca&autoAuth=true&ctid=bec04db4-b10b-448d-83ce-df324a9a13d0",
    "https://app.powerbi.com/reportEmbed?reportId=8c6c6c88-3580-4d25-84b3-15d7ad2529b0&autoAuth=true&ctid=bec04db4-b10b-448d-83ce-df324a9a13d0",
  ];

  for (const url of gatedUrls) {
    assert.equal(isAuthGatedReportUrl(url), true);
    const action = getPublicReportAction({
      live_url: url,
      gallery: [{ image_url: "/preview.png" }],
    });
    assert.equal(action?.kind, "gallery");
    assert.equal(action?.href, "#report");
    assert.equal(action?.isAuthGated, true);
  }

  const publicUrl =
    "https://app.powerbi.com/view?r=eyJrIjoiMWIyMWI0YjQtZjFlMC00NDNjLWJhMmEtMDk0NzI0YzQxMTFhIiwidCI6ImJlYzA0ZGI0LWIxMGItNDQ4ZC04M2NlLWRmMzI0YTlhMTNkMCIsImMiOjl9";
  assert.equal(isAuthGatedReportUrl(publicUrl), false);
  const publicAction = getPublicReportAction({
    live_url: publicUrl,
    gallery: [{ image_url: "/preview.png" }],
  });
  assert.equal(publicAction?.kind, "external-report");
  assert.equal(publicAction?.href, publicUrl);
  assert.equal(publicAction?.isAuthGated, false);
});

test("Issue 05: credentials separate issuer, courses (including Udemy), and university modules and count only verified proof", () => {
  const sample = [
    { id: "1", title: "Databricks Associate Developer, Apache Spark", provider: "Udemy" },
    { id: "2", title: "Data Visualization", provider: "Kaggle" },
    { id: "3", title: "Data Analysis with Python", provider: "freeCodeCamp" },
    { id: "4", title: "Databricks Lakehouse Fundamentals", provider: "Databricks" },
    { id: "5", title: "GitHub Foundations", provider: "GitHub" },
    {
      id: "6",
      title: "Vector Databases Professional Certificate",
      provider: "LinkedIn / Weaviate",
    },
    { id: "7", title: "Introduction to Machine Learning", provider: "Kaggle" },
    {
      id: "8",
      title: "Foundation of Data Analysis, NLP, Business Intelligence",
      provider: "University of Vienna",
    },
  ];

  assert.equal(classifyCredential(sample[0]), "course");
  assert.equal(classifyCredential(sample[3]), "issuer");
  assert.equal(classifyCredential(sample[7]), "university");

  const noneVerified = summarizeCredentials(sample);
  assert.equal(noneVerified.issuer.length, 3);
  assert.equal(noneVerified.course.length, 4);
  assert.equal(noneVerified.university.length, 1);
  assert.equal(noneVerified.verifiedCount, 0);
  assert.doesNotMatch(noneVerified.eyebrow, /VERIFIED/i);
  assert.equal(noneVerified.eyebrow, "LEARNING & CREDENTIALS · 08 LISTED");

  const someVerified = summarizeCredentials([
    { ...sample[3], credential_url: "https://credentials.databricks.com/example" },
    { ...sample[4], credential_url: "https://www.credly.com/badges/example" },
    { ...sample[0], credential_url: "javascript:alert(1)" },
  ]);
  assert.equal(someVerified.verifiedCount, 2);
  assert.equal(someVerified.eyebrow, "LEARNING & CREDENTIALS · 02 WITH ISSUER PROOF");
});

test("Issue 06: project count display handles failed-loading, zero, one, fewer-than-21, and 21 states without a floor", () => {
  const failed = formatProjectCountDisplay(0, true);
  assert.equal(failed.value, "—");
  assert.equal(failed.numericTarget, null);
  assert.equal(failed.archiveLinkText, "Browse projects");

  const zero = formatProjectCountDisplay(0, false);
  assert.equal(zero.value, "0");
  assert.equal(zero.numericTarget, 0);
  assert.equal(zero.label, "Published Case Studies");

  const one = formatProjectCountDisplay(1, false);
  assert.equal(one.value, "1");
  assert.equal(one.numericTarget, 1);
  assert.equal(one.label, "Published Case Study");
  assert.equal(one.archiveLinkText, "View 1 project");

  const seven = formatProjectCountDisplay(7, false);
  assert.equal(seven.value, "7");
  assert.equal(seven.numericTarget, 7);
  assert.equal(seven.archiveLinkText, "View all 7 projects");

  const twentyOne = formatProjectCountDisplay(21, false);
  assert.equal(twentyOne.value, "21");
  assert.equal(twentyOne.numericTarget, 21);
});
