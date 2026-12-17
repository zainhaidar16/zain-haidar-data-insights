import type { Project } from "./api.ts";
import { editorialMetaBySlug } from "../data/project-evidence.ts";

export type ArchiveFilter = "Curated" | "Power BI" | "SQL & Python" | "All";

export const ARCHIVE_FILTERS: readonly ArchiveFilter[] = [
  "Curated",
  "Power BI",
  "SQL & Python",
  "All",
] as const;

const CURATED_ORDER = [
  "pitchside-pro-revenue-performance-dashboard",
  "it-help-desk-dashboard",
  "insurance-claims-analysis-dashboard",
  "restaurant-order-analysis",
  "hotel-bookings-analysis-dashboard",
  "mexico-toy-sales-dashboard",
  "telco-customer-churn-prediction",
] as const;

export function isPowerBiProject(project: Project): boolean {
  const text = [project.category, ...project.technologies, project.title].join(" ");
  return /power\s*bi|dax|power\s*query/i.test(text);
}

export function isSqlOrPythonProject(project: Project): boolean {
  const text = [
    project.category,
    ...project.technologies,
    project.title,
    ...(editorialMetaBySlug[project.slug]?.search_terms ?? []),
  ].join(" ");
  return /\b(sql|mysql|postgresql|sqlite|t-sql|python|pandas|scikit-learn|xgboost|etl)\b/i.test(
    text,
  );
}

/**
 * Filters and orders projects for the archive taxonomy:
 * - Curated: Flagship + strong supporting BI/SQL/Python cases (keeps archive candidates at lower prominence)
 * - Power BI: Power BI / DAX / Power Query studies
 * - SQL & Python: SQL, MySQL, SQLite, Python, and Pandas studies
 * - All: complete published archive
 */
export function filterArchiveProjects(
  projects: Project[],
  filter: ArchiveFilter,
  query: string,
): Project[] {
  const trimmed = query.trim().toLowerCase();

  let pool = projects;
  if (!trimmed) {
    if (filter === "Curated") {
      const curated = projects.filter((p) => {
        const tier = editorialMetaBySlug[p.slug]?.tier;
        return tier === "flagship" || tier === "supporting";
      });
      pool = curated.length > 0 ? curated : projects;
    } else if (filter === "Power BI") {
      pool = projects.filter(isPowerBiProject);
    } else if (filter === "SQL & Python") {
      pool = projects.filter(isSqlOrPythonProject);
    }
  } else {
    // When searching, respect Power BI / SQL & Python scope if chosen,
    // and search across the complete archive when on Curated or All so valid queries never miss an archived study.
    if (filter === "Power BI") pool = projects.filter(isPowerBiProject);
    else if (filter === "SQL & Python") pool = projects.filter(isSqlOrPythonProject);
  }

  const matched = trimmed ? pool.filter((p) => matchesProjectQuery(p, trimmed)) : pool;

  if (filter === "Curated" && !trimmed) {
    const rank = new Map<string, number>(CURATED_ORDER.map((slug, idx) => [slug, idx]));
    return [...matched].sort((a, b) => (rank.get(a.slug) ?? 999) - (rank.get(b.slug) ?? 999));
  }

  return matched;
}

export function matchesProjectQuery(project: Project, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const meta = editorialMetaBySlug[project.slug];
  const haystack = [
    project.title,
    project.slug.replace(/-/g, " "),
    project.category,
    project.study_type ?? "",
    project.short_description,
    project.description ?? "",
    project.source_note ?? "",
    ...(project.technologies ?? []),
    ...(project.data_sources ?? []),
    ...(project.outcome ?? []),
    ...(project.metrics ?? []).flatMap((m) => [m.label, m.value]),
    ...(project.findings ?? []).flatMap((f) => [f.title, f.detail]),
    ...(meta?.search_terms ?? []),
    meta?.business_question ?? "",
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(q);
}

/**
 * Selects up to 3 genuinely related projects by explicit slug mapping first,
 * then by topic/tool overlap, always excluding the current study.
 */
export function selectRelatedProjects(
  current: Project,
  allProjects: Project[],
  limit = 3,
): Project[] {
  const candidates = allProjects.filter((p) => p.slug !== current.slug);
  const selected: Project[] = [];
  const take = (p: Project | undefined) => {
    if (p && !selected.some((item) => item.slug === p.slug)) {
      selected.push(p);
    }
  };

  const explicitSlugs = editorialMetaBySlug[current.slug]?.related_slugs ?? [];
  for (const slug of explicitSlugs) {
    if (selected.length >= limit) break;
    take(candidates.find((c) => c.slug === slug));
  }

  if (selected.length < limit) {
    const currentTools = new Set((current.technologies ?? []).map((t) => t.toLowerCase()));
    const scored = candidates
      .filter((c) => !selected.some((item) => item.slug === c.slug))
      .map((c) => {
        let score = 0;
        if (c.category && current.category && c.category === current.category) score += 2;
        for (const tech of c.technologies ?? []) {
          if (currentTools.has(tech.toLowerCase())) score += 1;
        }
        return { project: c, score };
      })
      .sort((a, b) => b.score - a.score);

    for (const entry of scored) {
      if (selected.length >= limit) break;
      take(entry.project);
    }
  }

  return selected.slice(0, limit);
}

const SERVICE_TO_PROJECT_SLUGS: Record<string, readonly string[]> = {
  "python-data-analysis-automation": ["restaurant-order-analysis", "insurance-claims-analysis-dashboard"],
  "predictive-analytics": ["telco-customer-churn-prediction"],
  "data-cleaning-preparation": ["enron-emails-dataset-analysis"],
  "power-bi-dashboards": [
    "pitchside-pro-revenue-performance-dashboard",
    "it-help-desk-dashboard",
    "insurance-claims-analysis-dashboard",
  ],
  "data-analysis-reporting": [
    "insurance-claims-analysis-dashboard",
    "hotel-bookings-analysis-dashboard",
    "mexico-toy-sales-dashboard",
  ],
  "etl-data-cleaning": [
    "enron-emails-dataset-analysis",
    "telco-customer-churn-prediction",
    "restaurant-order-analysis",
  ],
  "sql-data-analysis": [
    "restaurant-order-analysis",
    "enron-emails-dataset-analysis",
    "mexico-toy-sales-dashboard",
  ],
  "dashboard-automation": [],
  "reporting-automation": [
    "pitchside-pro-revenue-performance-dashboard",
    "it-help-desk-dashboard",
    "insurance-claims-analysis-dashboard",
  ],
  "ai-knowledge-assistants": ["movie-recommendation-system"],
  "analytics-web-solutions": ["telco-customer-churn-prediction"],
  // Forecasting intentionally maps to [] until a dated holdout & naive-benchmark forecasting case is published.
  "forecasting-trend-analysis": [],
};

export const SERVICE_EVIDENCE_NOTES: Record<string, string> = {
  "power-bi-dashboards":
    "Led by Pitchside Pro and IT Help Desk. Scope, source datasets, refresh cadence, and handover boundaries are agreed per dataset before build.",
  "data-analysis-reporting":
    "Focuses on concrete KPI definitions and exposure-aware comparisons—for example separating private vs commercial claims mix rather than comparing raw totals.",
  "etl-data-cleaning":
    "Documents input schemas, cleaning rules, duplicate/rejected row checks, and reconciliation totals (as in the Enron message-grain SQL and Telco duplicate-ID checks).",
  "sql-data-analysis":
    "Led by the Restaurant Order Analysis and Enron SQL studies, demonstrating how order-line vs distinct-order grain and duplicate rows change aggregated totals.",
  "dashboard-automation":
    "The dashboards below illustrate reporting outputs. Scheduling, alerts and approval rules are agreed separately.",
  "analytics-web-solutions":
    "Secondary capability narrowed to demonstrated analytical web interfaces (such as the Streamlit churn workflow) rather than full-scale custom SaaS portals.",
  "forecasting-trend-analysis":
    "Trend charts alone are not forecasts. Any forecasting engagement requires a dated holdout split and a naive seasonal benchmark before operational use.",
};

/**
 * Returns only relevant case studies for a given service slug.
 * Returns [] for services without matching published evidence (e.g. forecasting)
 * so the page never displays an unrelated recommendation block.
 */
export function selectProjectsForService(
  serviceSlug: string,
  allProjects: Project[],
  limit = 3,
): Project[] {
  if (Object.prototype.hasOwnProperty.call(SERVICE_TO_PROJECT_SLUGS, serviceSlug)) {
    const slugs = SERVICE_TO_PROJECT_SLUGS[serviceSlug];
    return slugs
      .map((slug) => allProjects.find((p) => p.slug === slug))
      .filter((p): p is Project => Boolean(p))
      .slice(0, limit);
  }
  return [];
}
