import { safeUrl } from "./seo.ts";

export interface ReportAccessInput {
  live_url?: string | null;
  github_url?: string | null;
  image_url?: string | null;
  gallery?: Array<{ image_url: string; alt_text?: string; caption?: string }> | null;
}

export type PublicReportAction =
  | {
      kind: "external-report";
      href: string;
      label: string;
      isAuthGated: false;
    }
  | {
      kind: "gallery" | "source" | "evidence";
      href: string;
      label: string;
      isAuthGated: boolean;
      notice?: string;
    };

/**
 * Identifies Power BI workspace embeds and Microsoft identity URLs that require
 * organisational sign-in and cannot be viewed by signed-out visitors.
 * Public publish-to-web URLs (`app.powerbi.com/view?r=...`) return false.
 */
export function isAuthGatedReportUrl(value?: string | null): boolean {
  const valid = safeUrl(value);
  if (!valid) return false;
  try {
    const parsed = new URL(valid);
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.toLowerCase();

    if (host === "login.microsoftonline.com" || host === "login.live.com") {
      return true;
    }

    if (host === "app.powerbi.com" || host.endsWith(".powerbi.com")) {
      if (path.startsWith("/reportembed")) return true;
      if (parsed.searchParams.get("autoAuth")?.toLowerCase() === "true") return true;
      if (path.startsWith("/groups/")) return true;
      if (path === "/view" && parsed.searchParams.has("r")) return false;
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Selects a signed-out-accessible primary CTA for a project case study.
 * Never promotes an auth-gated embed URL as the primary action and never rewrites
 * a private embed URL into a public publish-to-web URL.
 */
export function getPublicReportAction(project: ReportAccessInput): PublicReportAction | null {
  const liveUrl = safeUrl(project.live_url);
  const githubUrl = safeUrl(project.github_url);
  const hasGallery = Boolean((project.gallery && project.gallery.length > 0) || project.image_url);

  if (liveUrl && !isAuthGatedReportUrl(liveUrl)) {
    return {
      kind: "external-report",
      href: liveUrl,
      label: "Open interactive report",
      isAuthGated: false,
    };
  }

  const gatedNotice = liveUrl
    ? "The interactive Power BI workspace embed requires organisation sign-in. Public report views are available below."
    : undefined;

  if (hasGallery) {
    return {
      kind: "gallery",
      href: "#report",
      label: "Inspect report gallery",
      isAuthGated: Boolean(liveUrl),
      notice: gatedNotice,
    };
  }

  if (githubUrl) {
    return {
      kind: "source",
      href: githubUrl,
      label: "View source code",
      isAuthGated: Boolean(liveUrl),
      notice: gatedNotice,
    };
  }

  if (liveUrl) {
    return {
      kind: "evidence",
      href: "#results",
      label: "View case findings",
      isAuthGated: true,
      notice: gatedNotice,
    };
  }

  return null;
}

export type CredentialGroup = "issuer" | "course" | "university";

export interface CredentialItem {
  id: string;
  title: string;
  provider?: string | null;
  category?: string | null;
  credential_url?: string | null;
}

export function hasVerifiedCredentialProof(item: Pick<CredentialItem, "credential_url">): boolean {
  return Boolean(safeUrl(item.credential_url));
}

/**
 * Separates issuer credentials, completed courses (e.g. Udemy, Kaggle, freeCodeCamp),
 * and university modules. A Udemy course is never classified as a vendor exam.
 */
export function classifyCredential(item: CredentialItem): CredentialGroup {
  const provider = (item.provider ?? "").trim();
  const category = (item.category ?? "").trim();
  const combined = `${provider} ${category}`;

  if (
    /\b(university|universit[äa]t|uni\s+wien|academic|module|coursework|degree)\b/i.test(combined)
  ) {
    return "university";
  }

  if (
    /\b(udemy|coursera|kaggle|freecodecamp|datacamp|edx|codecademy|pluralsight|skillshare|course)\b/i.test(
      combined,
    )
  ) {
    return "course";
  }

  return "issuer";
}

export interface CredentialSummary<T extends CredentialItem> {
  issuer: T[];
  course: T[];
  university: T[];
  verifiedCount: number;
  totalCount: number;
  eyebrow: string;
}

export function summarizeCredentials<T extends CredentialItem>(items: T[]): CredentialSummary<T> {
  const issuer: T[] = [];
  const course: T[] = [];
  const university: T[] = [];

  for (const item of items) {
    const group = classifyCredential(item);
    if (group === "university") university.push(item);
    else if (group === "course") course.push(item);
    else issuer.push(item);
  }

  const verifiedCount = items.filter(hasVerifiedCredentialProof).length;
  const totalCount = items.length;
  const eyebrow =
    verifiedCount > 0
      ? `LEARNING & CREDENTIALS · ${String(verifiedCount).padStart(2, "0")} WITH ISSUER PROOF`
      : `LEARNING & CREDENTIALS · ${String(totalCount).padStart(2, "0")} LISTED`;

  return {
    issuer,
    course,
    university,
    verifiedCount,
    totalCount,
    eyebrow,
  };
}

export interface ProjectCountDisplay {
  value: string;
  numericTarget: number | null;
  label: string;
  archiveLinkText: string;
}

/**
 * Computes honest project-archive counts without any hardcoded minimum floor.
 * Handles failed-loading, zero, singular, and fewer-than-21 states explicitly.
 */
export function formatProjectCountDisplay(
  count: number,
  unavailable: boolean,
): ProjectCountDisplay {
  if (unavailable) {
    return {
      value: "—",
      numericTarget: null,
      label: "Archive temporarily unavailable",
      archiveLinkText: "Browse projects",
    };
  }

  const safeCount = Math.max(0, Math.floor(count));

  if (safeCount === 0) {
    return {
      value: "0",
      numericTarget: 0,
      label: "Published Case Studies",
      archiveLinkText: "View project archive",
    };
  }

  if (safeCount === 1) {
    return {
      value: "1",
      numericTarget: 1,
      label: "Published Case Study",
      archiveLinkText: "View 1 project",
    };
  }

  return {
    value: String(safeCount),
    numericTarget: safeCount,
    label: "Published Case Studies",
    archiveLinkText: `View all ${safeCount} projects`,
  };
}
