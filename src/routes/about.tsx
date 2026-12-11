import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { groupSkills } from "@/components/portfolio/SkillGroups";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import {
  FadeUp,
  normalizePowerBi,
  SectionDivider,
} from "@/components/portfolio/EditorialMotion";
import { getAboutPageData } from "@/lib/public-data.functions";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  loader: () => getAboutPageData(),
  head: () =>
    pageHead(
      "About & experience",
      "Data analysis, Power BI, SQL, and Python experience. Based in Vienna and open to employment and freelance projects.",
      "/about",
    ),
  component: About,
});

const CORE_MATCH = /power\s*bi|dax|power\s*query|\bsql\b|python|excel/i;

function About() {
  const profile = useSiteContent();
  const { experiences, certifications, skills, unavailable } = Route.useLoaderData();

  const coreSkills = skills.filter((s) => CORE_MATCH.test(s.name));
  const supportingSkills = skills.filter((s) => !CORE_MATCH.test(s.name));
  const supportingGroups = groupSkills(supportingSkills);

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {unavailable && (
          <div className="mx-auto max-w-[1200px] px-6 pt-8 lg:px-8">
            <p
              className="rounded-lg border border-outline bg-surface-container px-4 py-3 font-body text-body-sm text-on-surface-variant"
              role="status"
            >
              Profile details are temporarily unavailable. Please refresh to try again.
            </p>
          </div>
        )}

        {/* Single Non-Duplicated Editorial Hero + Portrait */}
        <section className="border-b border-outline">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
            <FadeUp className="flex flex-col items-start gap-6 lg:col-span-7">
              <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
                About
              </span>
              <h1 className="font-display text-display-lg-mobile font-medium text-on-surface text-balance md:text-display-lg">
                An analyst who connects the numbers to the{" "}
                <em className="italic text-accent">next decision.</em>
              </h1>
              <p className="max-w-xl font-body text-body-lg text-on-surface-variant text-pretty">
                {normalizePowerBi(profile.about)}
              </p>
              <p className="font-mono text-mono-sm text-on-surface-variant">
                {profile.availability}
              </p>
              <div id="cv" className="flex flex-wrap items-center gap-4 pt-2">
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href={profile.resume}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-3 font-label text-label-lg font-semibold text-on-primary transition-colors duration-200 ease-out hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download CV</span>
                </motion.a>
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "employment" }}
                    className="inline-flex items-center justify-center gap-2 rounded border border-outline bg-surface-container-low px-5 py-3 font-label text-label-lg font-semibold text-on-surface transition-colors duration-200 ease-out hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Discuss a role
                  </Link>
                </motion.div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="flex flex-col gap-3 rounded-xl border border-outline bg-surface-container-low p-4">
                <div className="aspect-[3/4] overflow-hidden rounded-lg border border-outline bg-surface-container">
                  <img
                    src={profile.portrait}
                    alt={`${profile.name} portrait`}
                    width="480"
                    height="640"
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="font-title text-title-md font-semibold text-on-surface">
                    {profile.name}
                  </span>
                  <span className="rounded-full bg-surface-container px-3 py-1 font-mono text-mono-sm text-on-surface-variant">
                    {profile.location}
                  </span>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* 01 / Professional Background Vertical Timeline */}
        <section id="experience" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
          <SectionDivider />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <FadeUp className="flex flex-col gap-2 lg:col-span-4">
              <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
                01 / Background
              </span>
              <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface md:text-headline-lg">
                Professional <em className="italic">timeline.</em>
              </h2>
            </FadeUp>

            <div className="flex flex-col gap-10 border-l border-outline pl-6 lg:col-span-8 lg:pl-8">
              {experiences.map((e, idx) => (
                <FadeUp key={e.id} delay={idx * 0.06} className="relative flex flex-col gap-2">
                  <span
                    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface lg:-left-[37px] ${
                      idx === 0 || e.is_current ? "bg-accent" : "bg-on-surface"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-mono-md tabular-nums ${
                      idx === 0 || e.is_current ? "text-accent" : "text-on-surface-variant"
                    }`}
                  >
                    {e.start_year}–{e.is_current ? "Present" : e.end_year}
                    {e.location ? ` · ${e.location}` : ""}
                  </span>
                  <h3 className="font-title text-title-lg font-semibold text-on-surface">
                    {normalizePowerBi(e.title)} — {e.company}
                  </h3>
                  {e.description && (
                    <p className="font-body text-body-md text-on-surface-variant">
                      {normalizePowerBi(e.description)}
                    </p>
                  )}
                  {!!e.bullet_points?.length && (
                    <ul className="m-0 flex list-none flex-col gap-2 p-0 pt-1 font-body text-body-md text-on-surface-variant">
                      {e.bullet_points.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="font-mono text-accent" aria-hidden="true">
                            —
                          </span>
                          <span>{normalizePowerBi(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </FadeUp>
              ))}

              {!experiences.length && (
                <p className="font-body text-body-md text-on-surface-variant">
                  Experience details are temporarily unavailable.{" "}
                  <a className="text-accent underline" href={profile.resume} download>
                    Download CV
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 02 / Tiered Analytical Toolkit (Core Daily Stack vs Supporting Stack) */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
          <SectionDivider />
          <FadeUp className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
              02 / Toolkit
            </span>
            <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface md:text-headline-lg">
              Core stack &amp; <em className="italic">supporting ecosystem.</em>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Core Daily Stack */}
            <FadeUp className="flex flex-col justify-between gap-6 rounded-xl border border-outline bg-surface-container-low p-7 lg:col-span-6 lg:p-8">
              <div className="flex flex-col gap-3">
                <span className="self-start rounded-full bg-accent-tint px-3 py-1 font-mono text-mono-sm text-on-accent-tint">
                  CORE DAILY STACK
                </span>
                <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                  Primary BI &amp; Modeling Tools
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  The core tools used every day to model, query, clean, and communicate
                  business-critical data.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {(coreSkills.length
                  ? coreSkills.map((s) => normalizePowerBi(s.name))
                  : ["Power BI", "DAX", "Power Query", "SQL", "Python"]
                ).map((name) => {
                  const isPowerBi = /power\s*bi/i.test(name);
                  return (
                    <span
                      key={name}
                      className={
                        isPowerBi
                          ? "rounded-full border border-accent bg-accent-tint px-3.5 py-2 font-mono text-mono-md text-on-accent-tint"
                          : "rounded-full border border-outline bg-surface-container px-3.5 py-2 font-mono text-mono-md text-on-surface"
                      }
                    >
                      {name}
                    </span>
                  );
                })}
              </div>
            </FadeUp>

            {/* Supporting Stack */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              {supportingGroups.map(([category, items], idx) => (
                <FadeUp
                  key={category}
                  delay={idx * 0.05}
                  className={`flex flex-col gap-4 rounded-xl border border-outline bg-surface-container-low p-6 ${
                    supportingGroups.length % 2 === 1 && idx === supportingGroups.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-variant">
                    {normalizePowerBi(category)}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item.id}
                        className="rounded-full bg-surface-container px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant"
                      >
                        {normalizePowerBi(item.name)}
                      </span>
                    ))}
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / Learning & Certifications (2-Column Tabular List) */}
        {certifications.length > 0 && (
          <section className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
            <SectionDivider />
            <FadeUp className="mb-10 flex flex-col gap-2">
              <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
                03 / Credentials
              </span>
              <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface md:text-headline-lg">
                Learning &amp; <em className="italic">certifications.</em>
              </h2>
            </FadeUp>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {certifications.map((c, idx) => (
                <FadeUp key={c.id} delay={Math.min(idx * 0.04, 0.24)}>
                  {c.credential_url ? (
                    <a
                      href={c.credential_url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-xl border border-outline bg-surface-container-low px-5 py-4 transition-all duration-200 hover:border-accent"
                    >
                      <span className="font-title text-title-md font-semibold text-on-surface group-hover:text-accent">
                        {normalizePowerBi(c.title)}
                      </span>
                      <span className="shrink-0 font-mono text-mono-sm text-on-surface-variant group-hover:text-accent">
                        {c.provider} ↗
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-outline bg-surface-container-low px-5 py-4">
                      <span className="font-title text-title-md font-semibold text-on-surface">
                        {normalizePowerBi(c.title)}
                      </span>
                      <span className="shrink-0 font-mono text-mono-sm text-on-surface-variant">
                        {c.provider}
                      </span>
                    </div>
                  )}
                </FadeUp>
              ))}
            </div>
          </section>
        )}

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
