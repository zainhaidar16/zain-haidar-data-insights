import { Link } from "@tanstack/react-router";
import type { Service } from "@/lib/api";
import { DS_CONTAINER, DS_SECTION } from "@/lib/design-system";
import { ArrowRight } from "lucide-react";

const groups = [
  [
    "Data Analytics & Business Intelligence",
    [
      "python-data-analysis-automation",
      "power-bi-dashboards",
      "predictive-analytics",
      "reporting-automation",
    ],
  ],
  [
    "Data Engineering & Cloud",
    [
      "data-cleaning-preparation",
      "etl-data-cleaning",
      "cloud-analytics-microsoft-fabric",
    ],
  ],
  [
    "AI & Automation",
    [
      "dashboard-automation",
      "ai-knowledge-assistants",
      "intelligent-document-processing",
    ],
  ],
] as const;

const drawings = new Map<string, string>([
  [
    "ChartSpline",
    "M4 23V5M4 23H21M9 18v-4m5 4V9m5 9v-6 M17 17l7 7 M19 16a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  ],
  ["BarChart3", "M3 4H25V24H3Z M3 10H25M11 10V24 M15 20v-3m4 3v-6m3 6v-4"],
  [
    "Forecast",
    "M3 24V4M3 24H25 M6 18l5-6 4 3 9-10m-6 0h6v6 M17 19h1m3-2h1m2-2h1",
  ],
  [
    "Report",
    "M15 24H5V3H17l5 5v5M16 3v6h6M9 12h5m-5 4h3 M25 20a5 5 0 1 1-5-5q3 0 5 3m0-4v4h-4",
  ],
  ["Clean", "M4 5H17L12 13v8l-4 3V13Z M20 9q0 7 6 7-6 0-6 7 0-7-6-7 6 0 6-7Z"],
  [
    "Database",
    "M3 6a6 3 0 1 0 12 0 6 3 0 1 0-12 0M3 6v14c0 4 12 4 12 0V6M3 13q6 5 12 0M15 14h6V8h4m-4 6v6h4",
  ],
  [
    "Layers",
    "M6 17a5 5 0 0 1 1-10 7 7 0 0 1 13 2 4 4 0 0 1 2 8 M6 17l8-4 8 4-8 4Z M6 21l8 4 8-4",
  ],
  ["Workflow", "M2 10h8v8H2ZM18 3h8v7h-8ZM18 18h8v7h-8ZM10 14h4V6h4m-4 8v8h4"],
  ["Bot", "M3 4h22v16H13l-6 5v-5H3ZM9 10h10m-10 5h6"],
  ["FileText", "M4 4h14l5 5v5M4 4v20h10M17 4v6h6M8 13h8m-8 4h4m4 3 3 3 7-8"],
]);

export function ServiceMark({ service }: { service: Service }) {
  return (
    <span className="svc-mark" aria-hidden="true">
      <svg
        viewBox="0 0 28 28"
        width="30"
        height="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          pathLength="1"
          d={drawings.get(service.icon ?? "") ?? "M4 14h20m-10-10v20"}
        />
      </svg>
    </span>
  );
}

export function ServiceTools({ service }: { service: Service }) {
  return service.technologies?.length ? (
    <ul className="expertise-tags" aria-label="Tools and methods">
      {service.technologies.map((tool) => (
        <li key={tool}>{tool}</li>
      ))}
    </ul>
  ) : null;
}

export function ServiceCards({ services = [] }: { services?: Service[] }) {
  const sections: { title: string; items: Service[] }[] = groups.map(
    ([title, slugs]) => ({
      title,
      items: services.filter((s) => slugs.some((slug) => slug === s.slug)),
    }),
  );
  const extra = services.filter(
    (s) => !sections.some((section) => section.items.includes(s)),
  );
  if (extra.length) sections.push({ title: "Other services", items: extra });
  return sections
    .filter((group) => group.items.length)
    .map(({ title, items }) => (
      <section className="svc-group" key={title}>
        <h2>{title}</h2>
        <ul
          className={
            "expertise-grid svc-grid" + (items.length === 3 ? " svc-three" : "")
          }
        >
          {items.map((service) => (
            <li key={service.id} className="expertise-card svc-card">
              <ServiceMark service={service} />
              <h3>{service.title}</h3>
              <p>{service.short_description}</p>
              <Link
                className="svc-open"
                to="/services/$slug"
                params={{ slug: service.slug }}
                aria-label={"View service — " + service.title}
              >
                View service <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ));
}

export function ServicesMarketplace({
  services = [],
}: {
  services?: Service[];
}) {
  return (
    <section className={`${DS_CONTAINER} ${DS_SECTION}`}>
      <ServiceCards services={services} />
    </section>
  );
}
