import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { groupSkills } from "@/components/portfolio/SkillGroups";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import {
  AmbientGlassBackdrop,
  FadeUp,
  normalizePowerBi,
  ScrollProgressBar,
  SectionDivider,
  SpotlightCard,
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

  const midpoint = Math.ceil(certifications.length / 2);
  const leftCerts = certifications.slice(0, midpoint);
  const rightCerts = certifications.slice(midpoint);

  return (
    <>
      <Header />
      <ScrollProgressBar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {unavailable && (
          <div className="mx-auto max-w-7xl px-6 pt-8">
            <p
              className="rounded-lg border border-border-hairline bg-surface-secondary px-4 py-3 font-body text-body-sm text-on-surface-muted"
              role="status"
            >
              Profile details are temporarily unavailable. Please refresh to try again.
            </p>
          </div>
        )}

        {/* Bio + Portrait */}
        <section className="border-b border-border-hairline py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
            <FadeUp className="flex flex-col items-start gap-6 lg:col-span-7">
              <span className="font-mono text-mono-sm uppercase text-accent">
                {profile.location} · CET
              </span>
              <h1 className="font-headline text-display-lg-mobile font-semibold text-on-surface text-balance md:text-display-lg">
                Engineering clarity from complex business data.
              </h1>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                {normalizePowerBi(profile.about)}
              </p>
              <p className="font-mono text-mono-sm text-on-surface-muted">{profile.availability}</p>
              <div id="cv" className="flex flex-wrap items-center gap-4 pt-1">
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "employment" }}
                    className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90"
                  >
                    Discuss a role
                  </Link>
                </motion.div>
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href={profile.resume}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-hairline bg-surface px-6 py-3 font-label text-label-lg font-medium text-on-surface transition-colors duration-150 hover:bg-surface-secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download CV</span>
                </motion.a>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <div className="mx-auto max-w-md rounded-xl border border-border-hairline bg-surface-secondary p-2.5">
                <div className="aspect-[3/4] overflow-hidden rounded-lg bg-surface">
                  <img
                    src={profile.portrait}
                    alt={`${profile.name} — Data Analyst & Power BI Specialist`}
                    width="480"
                    height="640"
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between px-1.5 pt-2.5">
                  <span className="font-mono text-mono-sm uppercase text-on-surface">
                    {profile.name}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-muted">
                    48.2082° N, 16.3738° E
                  </span>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Structured Career Timeline */}
        <section
          id="experience"
          className="border-b border-border-hairline bg-surface-secondary py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-6">
            <SectionDivider />
            <FadeUp className="mb-10 flex flex-col gap-1">
              <span className="font-mono text-mono-sm uppercase text-accent">CAREER TIMELINE</span>
              <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                Experience
              </h2>
            </FadeUp>

            <FadeUp className="divide-y divide-border-hairline rounded-xl border border-border-hairline bg-surface">
              {experiences.map((e, idx) => (
                <div key={e.id} className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:p-8">
                  <div className="flex flex-col gap-1.5 lg:col-span-3">
                    <span
                      className={`self-start rounded px-2.5 py-1 font-mono text-mono-sm tabular-nums ${
                        idx === 0 || e.is_current
                          ? "bg-accent-tint text-on-accent-tint"
                          : "bg-surface-secondary text-on-surface"
                      }`}
                    >
                      {e.start_year} — {e.is_current ? "PRESENT" : e.end_year}
                    </span>
                    {e.location && (
                      <span className="font-mono text-mono-sm text-on-surface-muted">
                        {e.location}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2.5 lg:col-span-9">
                    <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                      {normalizePowerBi(e.title)} — {e.company}
                    </h3>
                    {e.description && (
                      <p className="font-body text-body-md text-on-surface-muted">
                        {normalizePowerBi(e.description)}
                      </p>
                    )}
                    {!!e.bullet_points?.length && (
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 pt-1 font-body text-body-sm text-on-surface-muted">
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
                  </div>
                </div>
              ))}
              {!experiences.length && (
                <p className="p-6 font-body text-body-md text-on-surface-muted">
                  Experience details are temporarily unavailable.{" "}
                  <a className="text-accent underline" href={profile.resume} download>
                    Download CV
                  </a>
                  .
                </p>
              )}
            </FadeUp>
          </div>
        </section>

        {/* Core Daily Stack vs Supporting Stack */}
        <section className="relative overflow-hidden border-b border-border-hairline py-16 lg:py-20">
          <AmbientGlassBackdrop />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-2">
            <FadeUp>
              <SpotlightCard disableLift className="h-full p-6 lg:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                    <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                      Core Daily Stack
                    </h2>
                    <span className="font-mono text-mono-sm text-accent">PRIMARY</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {(coreSkills.length
                      ? coreSkills.map((s) => ({
                          name: normalizePowerBi(s.name),
                          cat: normalizePowerBi(s.category),
                        }))
                      : [
                          { name: "Power BI", cat: "Service, Desktop, RLS" },
                          { name: "DAX & Power Query", cat: "Semantic Modeling" },
                          { name: "SQL", cat: "PostgreSQL, T-SQL" },
                          { name: "Python", cat: "Pandas, ETL" },
                        ]
                    ).map((item) => (
                      <div
                        key={item.name}
                        className="rounded-lg border border-border-hairline bg-surface-secondary/80 p-4 transition-all duration-150 hover:scale-[1.02] hover:border-accent/40"
                      >
                        <span className="block font-mono text-mono-md font-medium text-on-surface">
                          {item.name}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-muted">
                          {item.cat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </FadeUp>

            <FadeUp delay={0.08}>
              <SpotlightCard disableLift className="h-full p-6 lg:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                    <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                      Supporting Stack
                    </h2>
                    <span className="font-mono text-mono-sm text-on-surface-muted">
                      INFRA &amp; OPS
                    </span>
                  </div>
                  <div className="flex flex-col gap-5">
                    {supportingGroups.map(([category, items]) => (
                      <div key={category} className="flex flex-col gap-2">
                        <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                          {normalizePowerBi(category)}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {items.map((item) => (
                            <span
                              key={item.id}
                              className="rounded border border-border-hairline bg-surface-secondary/80 px-2.5 py-1 font-mono text-mono-sm text-on-surface transition-all duration-150 hover:scale-[1.02] hover:border-accent/40"
                            >
                              {normalizePowerBi(item.name)}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </FadeUp>
          </div>
        </section>

        {/* 2-Column Learning & Certifications Tables */}
        {certifications.length > 0 && (
          <section className="py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-6">
              <SectionDivider />
              <FadeUp className="mb-10 flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase text-accent">
                  CREDENTIALS · {String(certifications.length).padStart(2, "0")} VERIFIED
                </span>
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                  Learning &amp; Certifications
                </h2>
              </FadeUp>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {[leftCerts, rightCerts].map((col, colIdx) =>
                  col.length ? (
                    <FadeUp
                      key={colIdx}
                      delay={colIdx * 0.06}
                      className="overflow-hidden rounded-xl border border-border-hairline bg-surface"
                    >
                      <table className="w-full border-collapse text-left">
                        <thead className="border-b border-border-hairline bg-surface-secondary">
                          <tr>
                            <th className="px-5 py-3 font-label text-label-sm uppercase text-on-surface-muted">
                              Certification
                            </th>
                            <th className="px-5 py-3 text-right font-label text-label-sm uppercase text-on-surface-muted">
                              Provider
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-hairline">
                          {col.map((c) => (
                            <tr key={c.id} className="transition-colors hover:bg-surface-secondary/50">
                              <td className="px-5 py-4 font-label text-label-md font-medium text-on-surface">
                                {c.credential_url ? (
                                  <a
                                    href={c.credential_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="transition-colors hover:text-accent"
                                  >
                                    {normalizePowerBi(c.title)} ↗
                                  </a>
                                ) : (
                                  normalizePowerBi(c.title)
                                )}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-mono-sm text-on-surface-muted">
                                {c.provider}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </FadeUp>
                  ) : null,
                )}
              </div>
            </div>
          </section>
        )}

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
