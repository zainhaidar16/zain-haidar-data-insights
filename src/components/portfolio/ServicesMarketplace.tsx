import { Link } from "@tanstack/react-router";
import type { Service } from "@/lib/api";
import { FadeUp, SpotlightCard, normalizePowerBi } from "./EditorialMotion";

/** Reorders services visually so Power BI Dashboards leads as 01 without mutating source data. */
export function orderServicesPowerBiFirst(services: Service[]): Service[] {
  if (!services.length) return [];
  const idx = services.findIndex((s) => /power\s*bi/i.test(s.title) || /power-bi/i.test(s.slug));
  if (idx <= 0) return services;
  return [services[idx], ...services.slice(0, idx), ...services.slice(idx + 1)];
}

export function ServiceCards({ services = [] }: { services?: Service[] }) {
  const ordered = orderServicesPowerBiFirst(services);
  if (!ordered.length) return null;

  const [featured, ...rest] = ordered;

  return (
    <div className="flex flex-col gap-8">
      {/* 01 Flagship Service Wide Card */}
      <FadeUp>
        <SpotlightCard className="border-2 border-accent/80 hover:border-accent">
          <Link
            to="/services/$slug"
            params={{ slug: featured.slug }}
            className="group grid grid-cols-1 items-center gap-8 p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:grid-cols-12 lg:p-10"
          >
            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded bg-accent-tint px-2.5 py-1 font-mono text-mono-sm text-on-accent-tint">
                  01 · FLAGSHIP SERVICE
                </span>
                <span className="font-mono text-mono-sm text-on-surface-muted">2–4 WEEKS</span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface transition-colors duration-150 group-hover:text-accent md:text-headline-lg">
                  {normalizePowerBi(featured.title)}
                </h2>
                <span
                  className="mt-1 shrink-0 font-mono text-mono-md text-accent transition-transform duration-200 ease-out group-hover:translate-x-[4px]"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>

              <p className="max-w-xl font-body text-body-md text-on-surface-muted text-pretty">
                {normalizePowerBi(featured.short_description)}
              </p>

              {!!featured.technologies?.length && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {featured.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-transparent bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm text-on-surface transition-all duration-150 hover:scale-[1.02] hover:border-accent/40"
                    >
                      {normalizePowerBi(tech)}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-zinc-200/80 bg-surface-secondary/80 p-6 backdrop-blur-sm lg:col-span-5">
              <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-muted">
                Core Deliverables
              </span>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 font-body text-body-sm text-on-surface">
                {(featured.deliverables?.length
                  ? featured.deliverables.slice(0, 3)
                  : [
                      "Star-schema semantic model (.pbix)",
                      "Documented DAX KPI & variance library",
                      "Automated gateway refresh & team handover",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-accent" aria-hidden="true">
                      —
                    </span>
                    <span>{normalizePowerBi(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </SpotlightCard>
      </FadeUp>

      {/* Remaining Services in Balanced 2-Column Grid */}
      {!!rest.length && (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {rest.map((s, idx) => (
            <FadeUp key={s.id} delay={Math.min(idx * 0.06, 0.3)} className="h-full">
              <SpotlightCard className="h-full">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col justify-between gap-5 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-mono-sm text-accent tabular-nums">
                        {String(idx + 2).padStart(2, "0")}
                      </span>
                      <span
                        className="font-mono text-mono-sm text-on-surface-muted transition-transform duration-200 ease-out group-hover:translate-x-[4px] group-hover:text-accent"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>

                    <h3 className="font-headline text-headline-md font-semibold text-on-surface transition-colors duration-150 group-hover:text-accent">
                      {normalizePowerBi(s.title)}
                    </h3>

                    <p className="font-body text-body-sm text-on-surface-muted">
                      {normalizePowerBi(s.short_description)}
                    </p>

                    {!!s.deliverables?.length && (
                      <ul className="m-0 flex list-none flex-col gap-1.5 p-0 pt-1 font-body text-body-sm text-on-surface">
                        {s.deliverables.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="font-mono text-accent" aria-hidden="true">
                              —
                            </span>
                            <span>{normalizePowerBi(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {!!s.technologies?.length && (
                    <div className="flex flex-wrap gap-2 border-t border-border-hairline pt-4">
                      {s.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-transparent bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm text-on-surface transition-all duration-150 hover:scale-[1.02] hover:border-accent/40"
                        >
                          {normalizePowerBi(tech)}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      )}
    </div>
  );
}

export function ServicesMarketplace({ services = [] }: { services?: Service[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <ServiceCards services={services} />
    </section>
  );
}
