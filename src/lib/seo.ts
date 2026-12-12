export const siteOrigin = "https://zainhaidar.me";
export const defaultSocialImagePath = "/og-image.png";
export const defaultSocialImageUrl = siteOrigin + defaultSocialImagePath;
export const defaultSocialImageDimensions = { width: "1200", height: "630" } as const;
export const defaultSocialImageAlt =
  "Zain Haidar — Data and Business Intelligence Analyst in Vienna";
export const AUTHOR_ID = `${siteOrigin}/#person`;

export function safeUrl(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value, siteOrigin);
    return ["https:", "http:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function canonicalUrl(path: string) {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") return siteOrigin + "/";
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : "/" + trimmed;
  const normalized = withLeadingSlash.replace(/\/+$/, "");
  return siteOrigin + normalized;
}

export interface PageHeadOptions {
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  titleMode?: "suffix" | "exact";
  ogType?: "website" | "article";
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function pageHead(
  title: string,
  description: string,
  path: string,
  image?: string | null,
  options?: PageHeadOptions,
) {
  const fullTitle = options?.titleMode === "exact" ? title : `${title} — Zain Haidar`;
  const url = canonicalUrl(path);
  const imageUrl = safeUrl(image) ?? defaultSocialImageUrl;
  const isDefaultImage = imageUrl === defaultSocialImageUrl;
  const imageAlt = options?.imageAlt || (isDefaultImage ? defaultSocialImageAlt : fullTitle);

  const imageWidth =
    options?.imageWidth !== undefined
      ? String(options.imageWidth)
      : isDefaultImage
        ? defaultSocialImageDimensions.width
        : undefined;
  const imageHeight =
    options?.imageHeight !== undefined
      ? String(options.imageHeight)
      : isDefaultImage
        ? defaultSocialImageDimensions.height
        : undefined;

  const meta: Array<Record<string, string | undefined>> = [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:type", content: options?.ogType ?? "website" },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    ...(imageWidth && imageHeight
      ? [
          { property: "og:image:width", content: imageWidth },
          { property: "og:image:height", content: imageHeight },
        ]
      : []),
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: imageAlt },
  ];

  const scripts = options?.jsonLd
    ? [
        {
          type: "application/ld+json",
          children: JSON.stringify(options.jsonLd),
        },
      ]
    : undefined;

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    ...(scripts ? { scripts } : {}),
  };
}

export interface PersonJsonLdInput {
  linkedin?: string | null;
  github?: string | null;
  upwork?: string | null;
}

export function buildPersonJsonLd(links?: PersonJsonLdInput): Record<string, unknown> {
  const sameAs = [
    safeUrl(links?.linkedin ?? "https://www.linkedin.com/in/zain-haidar/"),
    safeUrl(links?.github ?? "https://github.com/zainhaidar16"),
    safeUrl(links?.upwork ?? "https://www.upwork.com/freelancers/~010a29f2d5e80646e5"),
  ].filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: "Zain Haidar",
    jobTitle: "Data & Business Intelligence Analyst",
    url: canonicalUrl("/about"),
    image: `${siteOrigin}/zain.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vienna",
      addressCountry: "AT",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Vienna",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "PMAS Arid Agriculture University",
      },
    ],
    knowsAbout: [
      "Power BI",
      "SQL",
      "Python",
      "DAX",
      "Power Query",
      "Data Modelling",
      "Business Intelligence",
      "Reporting Automation",
    ],
    sameAs,
  };
}

export interface ProjectJsonLdInput {
  slug: string;
  title: string;
  short_description?: string | null;
  image_url?: string | null;
  technologies?: string[] | null;
  github_url?: string | null;
  updated_at?: string | null;
}

export function buildProjectJsonLd(project: ProjectJsonLdInput): Record<string, unknown> {
  const url = canonicalUrl(`/projects/${project.slug}`);
  const image = safeUrl(project.image_url) ?? defaultSocialImageUrl;
  const codeRepository = safeUrl(project.github_url);
  const keywords = (project.technologies ?? []).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: project.title,
    description:
      project.short_description || `${project.title} — analytical case study by Zain Haidar.`,
    url,
    image,
    author: {
      "@type": "Person",
      "@id": AUTHOR_ID,
      name: "Zain Haidar",
      url: canonicalUrl("/about"),
    },
    ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    ...(codeRepository ? { codeRepository } : {}),
    ...(project.updated_at ? { dateModified: project.updated_at } : {}),
  };
}
