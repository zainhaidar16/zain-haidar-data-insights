import type { Project } from "./api.ts";

export const PREFERRED_HIRING_CASE_SLUGS = [
  "pitchside-pro-revenue-performance-dashboard",
  "it-help-desk-dashboard",
  "insurance-claims-analysis-dashboard",
] as const;

export const PITCHSIDE_SLUG = "pitchside-pro-revenue-performance-dashboard";

/**
 * Selects up to three hiring-focused case studies in the audited priority order:
 * Pitchside Pro, IT Help Desk, and Insurance Claims, falling back cleanly if any slug is absent.
 */
export function selectHiringCases(projects: Project[]): Project[] {
  const selected: Project[] = [];
  const take = (project: Project | undefined) => {
    if (project && !selected.some((item) => item.id === project.id)) {
      selected.push(project);
    }
  };

  for (const slug of PREFERRED_HIRING_CASE_SLUGS) {
    take(projects.find((p) => p.slug === slug));
  }

  for (const project of projects.filter((p) => p.featured)) {
    if (selected.length >= 3) break;
    take(project);
  }

  for (const project of projects) {
    if (selected.length >= 3) break;
    take(project);
  }

  return selected;
}

export interface PrimaryCaseCta {
  slug: string | null;
  label: string;
}

/**
 * Returns the primary case-study CTA for Home: direct Pitchside revenue case study
 * when available, otherwise the strongest available published case study.
 */
export function getHomePrimaryCaseCta(projects: Project[]): PrimaryCaseCta {
  const pitchside = projects.find((p) => p.slug === PITCHSIDE_SLUG);
  if (pitchside) {
    return {
      slug: pitchside.slug,
      label: "View the revenue case study",
    };
  }

  const fallback = selectHiringCases(projects)[0];
  if (fallback) {
    return {
      slug: fallback.slug,
      label: "View featured case study",
    };
  }

  return {
    slug: null,
    label: "Explore case studies",
  };
}

/**
 * Normalises form payload before validation so switching enquiry mode never
 * leaves an inactive-mode field (such as jobUrl in freelance mode) blocking submission.
 */
export function sanitizeEnquiryForMode<
  T extends {
    intent: "employment" | "freelance";
    role: string;
    jobUrl: string;
    service: string;
    budget: string;
    timeline: string;
  },
>(form: T): T {
  if (form.intent === "employment") {
    return {
      ...form,
      service: "",
      budget: "",
      timeline: "",
    };
  }
  return {
    ...form,
    role: "",
    jobUrl: "",
  };
}

export const CONFIRMED_EDUCATION = [
  {
    degree: "MSc Computer Science",
    institution: "University of Vienna",
    period: "Oct 2024 – Present",
    status: "In progress",
    location: "Vienna, Austria",
    focus:
      "Coursework includes Foundations of Data Analysis, Natural Language Processing, and Business Intelligence.",
  },
  {
    degree: "BSc Computer Science",
    institution: "PMAS Arid Agriculture University",
    period: "2014 – 2018",
    status: "Completed",
    location: "Pakistan",
    focus: "Core computer science, databases, and software engineering foundations.",
  },
] as const;

export const EVIDENCE_LINKED_SKILL_GROUPS = [
  {
    task: "Business intelligence & semantic modelling",
    skills: ["Power BI", "DAX", "Power Query", "Data modelling", "KPI definition", "Tableau"],
    note: "Power BI and DAX are demonstrated across the published case studies below; Tableau was used in earlier freelance client engagements.",
    evidence: [
      {
        label: "Pitchside Pro revenue report",
        slug: "pitchside-pro-revenue-performance-dashboard",
      },
      {
        label: "IT Help Desk report",
        slug: "it-help-desk-dashboard",
      },
      {
        label: "Insurance Claims study",
        slug: "insurance-claims-analysis-dashboard",
      },
    ],
  },
  {
    task: "SQL querying & data preparation",
    skills: ["SQL", "T-SQL", "PostgreSQL", "SQL Server", "ETL preparation", "Data quality checks"],
    note: "Schema checks, grain validation, and repeatable SQL transformations prior to reporting.",
    evidence: [
      {
        label: "Enron emails SQL study",
        slug: "enron-emails-dataset-analysis",
      },
      {
        label: "Restaurant order analysis",
        slug: "restaurant-order-analysis",
      },
    ],
  },
  {
    task: "Python analysis & reporting automation",
    skills: [
      "Python",
      "Pandas",
      "n8n",
      "REST APIs",
      "Reporting automation",
      "Excel reporting",
      "Git & GitHub",
    ],
    note: "Repeatable Python data preparation, classification evaluation, and documented reporting scripts.",
    evidence: [
      {
        label: "Telco churn evaluation workflow",
        slug: "telco-customer-churn-prediction",
      },
    ],
  },
  {
    task: "Machine learning & generative AI",
    skills: ["Machine learning", "LLMs", "RAG", "AI model evaluation"],
    note: "My projects cover churn prediction and retrieval-based movie recommendations. My current contract covers Python programming for generative AI training and model evaluation.",
    evidence: [{ label: "Movie recommendation system", slug: "movie-recommendation-system" }],
  },
] as const;
