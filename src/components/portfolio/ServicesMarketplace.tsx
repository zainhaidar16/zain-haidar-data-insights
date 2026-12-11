import { Link } from "@tanstack/react-router";
import type { Service } from "@/lib/api";
import { FadeUp, normalizePowerBi } from "./EditorialMotion";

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
    <div className="flex flex-col gap-6">
      {/* 01 Flagship Service Wide Card */}
      <FadeUp>
        <Link
          to="/services/$slug"
          params={{ slug: featured.slug }}
          className="group grid grid-cols-1 items-start gap-8 rounded-xl border border-outline bg-surface-container-low p-7 transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:grid-cols-12 lg:p-10"
        >
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-md text-accent tabular-nums">01</span>
              <span className="rounded-full bg-accent-tint px-2.5 py-0.5 font-mono text-mono-sm text-on-accent-tint">
                FLAGSHIP SERVICE
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface md:text-headline-lg">
                {normalizePowerBi(featured.title)}
              </h2>
              <span
                className="mt-1 shrink-0 font-mono text-mono-md text-on-surface-variant transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent"
                aria-hidden="true"
              >
                ↗
              </span>
            </div>

            <p className="max-w-xl font-body text-body-lg text-on-surface-variant text-pretty">
              {normalizePowerBi(featured.short_description)}
            </p>

            {!!featured.technologies?.length && (
              <div className="flex flex-wrap gap-2 pt-2">
                {featured.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-surface-container px-3 py-1 font-mono text-mono-sm text-on-surface"
                  >
                    {normalizePowerBi(tech)}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-outline bg-surface p-6 lg:col-span-5">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-variant">
              Typical Deliverables
            </span>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 font-body text-body-md text-on-surface">
              {(featured.deliverables?.length
                ? featured.deliverables.slice(0, 3)
                : [
                    "Star-schema semantic model & KPI dictionary",
                    "Interactive executive & drill-through report pages",
                    "Scheduled refresh setup & team handover guide",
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
      </FadeUp>

      {/* Remaining Services in Balanced 2-Column Grid */}
      {!!rest.length && (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {rest.map((s, idx) => (
            <FadeUp key={s.id} delay={Math.min(idx * 0.05, 0.25)} className="h-full">
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full flex-col gap-4 rounded-xl border border-outline bg-surface-container-low p-6 transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-mono-md text-accent tabular-nums">
                      {String(idx + 2).padStart(2, "0")}
                    </span>
                    <h3 className="font-title text-title-lg font-semibold text-on-surface">
                      {normalizePowerBi(s.title)}
                    </h3>
                  </div>
                  <span
                    className="shrink-0 font-mono text-mono-md text-on-surface-variant transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>

                <p className="font-body text-body-md text-on-surface-variant">
                  {normalizePowerBi(s.short_description)}
                </p>

                {!!s.deliverables?.length && (
                  <ul className="m-0 flex list-none flex-col gap-1.5 p-0 font-body text-body-sm text-on-surface-variant">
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

                {!!s.technologies?.length && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {s.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-surface-container px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant"
                      >
                        {normalizePowerBi(tech)}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </FadeUp>
          ))}
        </div>
      )}
    </div>
  );
}

export function ServicesMarketplace({ services = [] }: { services?: Service[] }) {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
      <ServiceCards services={services} />
    </section>
  );
}
