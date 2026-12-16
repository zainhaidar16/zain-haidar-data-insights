import { SkillGroups } from "@/components/portfolio/SkillGroups";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import {
  FadeUp,
  normalizePowerBi,
  ScrollProgressBar,
  SectionDivider,
  SpotlightCard,
} from "@/components/portfolio/EditorialMotion";
import { getAboutPageData } from "@/lib/public-data.functions";
import { DS_CONTAINER, DS_SECTION } from "@/lib/design-system";
import { hasVerifiedCredentialProof, summarizeCredentials } from "@/lib/portfolio-credibility";
import { CONFIRMED_EDUCATION, EVIDENCE_LINKED_SKILL_GROUPS } from "@/lib/positioning";
import { useSiteContent } from "@/lib/site-content";
import { buildPersonJsonLd, pageHead, safeUrl } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  loader: () => getAboutPageData(),
  head: () =>
    pageHead(
      "About & experience",
      "Zain Haidar — Data & Business Intelligence Analyst based in Vienna, Austria. Professional experience, education, technical skills and certifications.",
      "/about",
      undefined,
      { jsonLd: buildPersonJsonLd() },
    ),
  component: About,
});

function About() {
  const profile = useSiteContent();
  const { skills, experiences, certifications, unavailable } = Route.useLoaderData();

  const credentialSummary = summarizeCredentials(certifications);
  const credentialSections = [
    {
      key: "issuer",
      heading: "Issuer Credentials & Certificates",
      note: "Vendor or issuer-awarded credentials. Verification links are shown where issuer proof is published.",
      items: credentialSummary.issuer,
    },
    {
      key: "course",
      heading: "Completed Courses",
      note: "Structured online training and platform courses (not vendor certification exams).",
      items: credentialSummary.course,
    },
    {
      key: "university",
      heading: "University Modules",
      note: "Academic coursework completed as part of university study.",
      items: credentialSummary.university,
    },
  ].filter((section) => section.items.length > 0);

  return (
    <>
      <Header />
      <ScrollProgressBar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {unavailable && (
          <div className={`${DS_CONTAINER} pt-8`}>
            <p
              className="rounded-lg border border-border-hairline bg-surface-secondary px-4 py-3 font-body text-body-sm text-on-surface-muted"
              role="status"
            >
              Profile details are temporarily unavailable. Please refresh to try again.
            </p>
          </div>
        )}

        {/* 1. Bio + Portrait */}
        <section className={`biography border-b border-border-hairline ${DS_SECTION}`}>
          <div
            className={`${DS_CONTAINER} grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12`}
          >
            <div className="flex flex-col items-start gap-5 lg:col-span-7">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                About me · {profile.location} · Europe/Vienna
              </span>
              <h1 className="font-headline text-display-lg font-semibold text-on-surface text-balance">
                Hi, I’m Zain.
              </h1>
              <p className="max-w-[65ch] font-body text-body-lg text-on-surface-muted text-pretty">
                I build Power BI dashboards and use SQL, Python and n8n to automate reporting. I
                also work with retrieval-augmented generation (RAG) and evaluate AI-generated Python
                code.
              </p>
              <p className="max-w-[65ch] font-body text-body-md text-on-surface-muted text-pretty">
                Based in Vienna while completing an MSc in Computer Science at the University of
                Vienna, I am focused on full-time, English-speaking Data Analyst, Business
                Intelligence Analyst, and Power BI Developer roles in Austria and across Europe.
              </p>
              <div id="cv" className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact"
                  search={{ intent: "employment" }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-6 py-2.5 font-label text-label-lg font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90"
                >
                  Discuss a role
                </Link>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-hairline bg-surface px-6 py-2.5 font-label text-label-lg font-semibold text-on-surface transition-colors duration-150 hover:bg-surface-secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md rounded-xl border border-border-hairline bg-surface-secondary p-2.5">
                <div className="aspect-[3/4] overflow-hidden rounded-lg bg-surface">
                  <img
                    src={profile.portrait}
                    alt={`${profile.name} — Data & Business Intelligence Analyst`}
                    width="480"
                    height="640"
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between px-1.5 pt-2.5">
                  <span className="font-mono text-mono-sm font-medium uppercase text-on-surface">
                    {profile.name}
                  </span>
                  <span className="font-mono text-mono-sm font-medium text-on-surface-muted">
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Professional experience */}
        <section
          id="experience"
          className={`scroll-mt-24 border-b border-border-hairline bg-surface-secondary ${DS_SECTION}`}
        >
          <div className={DS_CONTAINER}>
            <SectionDivider />
            <div className="mb-8 flex flex-col gap-1 md:mb-10">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                WORK HISTORY
              </span>
              <h2 className="font-headline text-headline-lg font-semibold text-on-surface">
                Experience
              </h2>
            </div>

            <div className="divide-y divide-border-hairline rounded-xl border border-border-hairline bg-surface">
              {experiences.map((e) => (
                <div key={e.id} className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:p-8">
                  <div className="flex flex-col gap-1.5 lg:col-span-3">
                    <span
                      className={`self-start rounded px-2.5 py-1 font-mono text-mono-sm font-medium tabular-nums ${
                        e.is_current
                          ? "bg-accent-tint text-on-accent-tint"
                          : "bg-surface-secondary text-on-surface"
                      }`}
                    >
                      {e.start_year} — {e.is_current ? "Present" : e.end_year}
                    </span>
                    {e.location && (
                      <span className="font-mono text-mono-sm font-medium text-on-surface-muted">
                        {e.location}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2.5 lg:col-span-9">
                    <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                      {normalizePowerBi(e.title)} — {e.company}
                    </h3>
                    {!e.bullet_points?.length && e.description && (
                      <p className="max-w-[65ch] font-body text-body-md text-on-surface-muted">
                        {normalizePowerBi(e.description)}
                      </p>
                    )}
                    {!!e.bullet_points?.length && (
                      <ul className="m-0 flex max-w-[65ch] list-none flex-col gap-2 p-0 pt-1 font-body text-body-sm text-on-surface-muted">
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
            </div>
          </div>
        </section>

        {/* 3. Education (matching confirmed CV record) */}
        <section
          id="education"
          className={`scroll-mt-24 border-b border-border-hairline ${DS_SECTION}`}
        >
          <div className={DS_CONTAINER}>
            <SectionDivider />
            <div className="mb-8 flex flex-col gap-1 md:mb-10">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                EDUCATION
              </span>
              <h2 className="font-headline text-headline-lg font-semibold text-on-surface">
                Academic background
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              {CONFIRMED_EDUCATION.map((edu) => (
                <SpotlightCard key={edu.degree} disableLift className="p-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded px-2.5 py-1 font-mono text-mono-sm font-medium tabular-nums ${
                          edu.status === "In progress"
                            ? "bg-accent-tint text-on-accent-tint"
                            : "bg-surface-secondary text-on-surface"
                        }`}
                      >
                        {edu.period}
                      </span>
                      <span className="font-mono text-mono-sm font-medium text-on-surface-muted">
                        {edu.status}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                      {edu.degree}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-muted">
                      {edu.institution} — {edu.location}
                    </p>
                    <p className="max-w-[65ch] font-body text-body-sm text-on-surface-muted">
                      {edu.focus}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Evidence-Linked Skills by Task */}
        <section
          id="skills"
          className={`relative overflow-hidden border-b border-border-hairline bg-surface-secondary ${DS_SECTION}`}
        >
          <div className={`${DS_CONTAINER} relative`}>
            <SectionDivider />
            <div className="mb-8 flex flex-col gap-1 md:mb-10">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                SKILLS BY TASK
              </span>
              <h2 className="font-headline text-headline-lg font-semibold text-on-surface">
                Technical skills linked to evidence
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              {EVIDENCE_LINKED_SKILL_GROUPS.map((group) => (
                <SpotlightCard key={group.task} disableLift className="h-full p-5 md:p-6">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                        {group.task}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-border-hairline bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm font-medium text-on-surface"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <p className="max-w-[65ch] font-body text-body-sm text-on-surface-muted">
                        {group.note}
                      </p>
                    </div>

                    {group.evidence.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border-hairline pt-3">
                        {group.evidence.map((ev) => (
                          <Link
                            key={ev.slug}
                            to="/projects/$slug"
                            params={{ slug: ev.slug }}
                            className="inline-flex min-h-[44px] items-center font-mono text-mono-sm font-medium text-accent hover:text-accent-hover hover:underline"
                          >
                            {ev.label} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
            <SkillGroups skills={skills} />
          </div>
        </section>

        {/* Grouped Learning & Credentials Tables */}
        {credentialSections.length > 0 && (
          <section className="py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-6">
              <SectionDivider />
              <FadeUp className="mb-10 flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase text-accent">
                  {credentialSummary.eyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                  Learning &amp; Certifications
                </h2>
                <p className="max-w-2xl font-body text-body-sm text-on-surface-muted">
                  Separated by type so issuer credentials, online courses, and university modules
                  are clearly distinguished. Verification badges appear only when an issuer proof
                  link is attached.
                </p>
              </FadeUp>

              <div className="flex flex-col gap-8">
                {credentialSections.map((section, sectionIdx) => (
                  <FadeUp
                    key={section.key}
                    delay={sectionIdx * 0.06}
                    className="overflow-hidden rounded-xl border border-border-hairline bg-surface"
                  >
                    <div className="flex flex-col gap-1 border-b border-border-hairline bg-surface-secondary/60 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                          {section.heading}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-muted">
                          {section.note}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-mono-sm text-on-surface-muted tabular-nums">
                        {section.items.length} {section.items.length === 1 ? "entry" : "entries"}
                      </span>
                    </div>
                    <table className="w-full border-collapse text-left">
                      <thead className="border-b border-border-hairline bg-surface-secondary">
                        <tr>
                          <th className="px-5 py-3 font-label text-label-sm uppercase text-on-surface-muted">
                            Title
                          </th>
                          <th className="px-5 py-3 text-right font-label text-label-sm uppercase text-on-surface-muted">
                            Provider
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-hairline">
                        {section.items.map((c) => {
                          const proofUrl = safeUrl(c.credential_url);
                          const verified = hasVerifiedCredentialProof(c) && Boolean(proofUrl);
                          return (
                            <tr
                              key={c.id}
                              className="transition-colors hover:bg-surface-secondary/50"
                            >
                              <td className="px-5 py-4 font-label text-label-md font-medium text-on-surface">
                                {verified && proofUrl ? (
                                  <a
                                    href={proofUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex flex-wrap items-center gap-2 transition-colors hover:text-accent"
                                  >
                                    <span>{normalizePowerBi(c.title)}</span>
                                    <span className="rounded bg-accent-tint px-2 py-0.5 font-mono text-mono-sm text-on-accent-tint">
                                      Verified proof ↗
                                    </span>
                                  </a>
                                ) : (
                                  normalizePowerBi(c.title)
                                )}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-mono-sm text-on-surface-muted">
                                {c.provider}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </FadeUp>
                ))}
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
