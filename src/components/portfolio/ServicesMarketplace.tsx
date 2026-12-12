import { Link } from "@tanstack/react-router";
import type { Service } from "@/lib/api";
import { DS_CONTAINER, DS_SECTION } from "@/lib/design-system";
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
    <div className="flex flex-col gap-6 md:gap-8">
      {/* 01 Flagship Service Wide Card */}
      <FadeUp>
        <SpotlightCard className="border-2 border-accent/80 focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 hover:border-accent">
          <Link
            to="/services/$slug"
            params={{ slug: featured.slug }}
            className="group grid grid-cols-1 items-center gap-6 rounded-xl p-6 focus-visible:outline-none md:gap-8 lg:grid-cols-12 lg:p-10"
          >
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded bg-accent-tint px-2.5 py-1 font-mono text-mono-sm font-medium text-on-accent-tint">
                  01 FLAGSHIP SERVICE
                </span>
                <span className="font-mono text-mono-sm font-medium text-on-surface-muted">
                  SCOPE AGREED UPFRONT
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <h2 className="font-headline text-headline-lg font-semibold text-on-surface transition-colors duration-150 group-hover:text-accent">
                  {normalizePowerBi(featured.title)}
                </h2>
                <span
                  className="mt-1 shrink-0 font-mono text-mono-md font-medium text-accent transition-transform duration-200 ease-out group-hover:translate-x-[4px]"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>

              <p className="max-w-[65ch] font-body text-body-md text-on-surface-muted text-pretty">
                {normalizePowerBi(featured.short_description)}
              </p>

              {!!featured.technologies?.length && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {featured.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border-hairline bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm font-medium text-on-surface"
                    >
                      {normalizePowerBi(tech)}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex min-w-0 flex-col gap-3 rounded-lg border border-border-hairline bg-surface-secondary/80 p-5 backdrop-blur-sm md:p-6 lg:col-span-5">
              <span className="font-mono text-mono-sm font-medium uppercase tracking-wider text-on-surface-muted">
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
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6">
          {rest.map((s, idx) => (
            <FadeUp key={s.id} delay={Math.min(idx * 0.06, 0.3)} className="h-full min-w-0">
              <SpotlightCard className="h-full focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full min-w-0 flex-col justify-between gap-5 rounded-xl p-5 focus-visible:outline-none md:p-6"
                >
                  <div className="flex min-w-0 flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-mono-sm font-medium text-accent tabular-nums">
                        {String(idx + 2).padStart(2, "0")}
                      </span>
                      <span
                        className="font-mono text-mono-sm font-medium text-on-surface-muted transition-transform duration-200 ease-out group-hover:translate-x-[4px] group-hover:text-accent"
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
                          className="rounded border border-border-hairline bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm font-medium text-on-surface"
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
    <section className={`${DS_CONTAINER} ${DS_SECTION}`}>
      <ServiceCards services={services} />
    </section>
  );
}
