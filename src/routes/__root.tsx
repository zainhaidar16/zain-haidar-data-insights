import { SiteContentContext } from "@/lib/site-content";
import { getSiteSettings } from "@/lib/site-settings.functions";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="system-page">
      <div className="system-card">
        <a
          className="inline-flex items-center justify-center"
          href="/"
          aria-label="Zain Haidar, home"
        >
          <img
            src="/brand/zain-haidar-logo.svg"
            alt="Zain HAIDAR"
            className="h-9 w-auto object-contain"
          />
        </a>
        <h1 className="system-code">404</h1>
        <h2 className="mt-4 font-headline text-headline-sm text-on-surface">Page not found</h2>
        <p className="mt-2 font-body text-body-md text-on-surface-variant">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded bg-primary px-5 py-2.5 font-label text-label-md font-semibold text-on-primary transition-colors duration-200 hover:bg-accent"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="system-page">
      <div className="system-card">
        <a
          className="inline-flex items-center justify-center"
          href="/"
          aria-label="Zain Haidar, home"
        >
          <img
            src="/brand/zain-haidar-logo.svg"
            alt="Zain HAIDAR"
            className="h-9 w-auto object-contain"
          />
        </a>
        <h1 className="mt-5 font-headline text-headline-sm text-on-surface">
          This page didn't load
        </h1>
        <p className="mt-2 font-body text-body-md text-on-surface-variant">
          Something went wrong while loading this page. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded bg-primary px-5 py-2.5 font-label text-label-md font-semibold text-on-primary transition-colors duration-200 hover:bg-accent"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded border border-outline bg-surface-container-low px-5 py-2.5 font-label text-label-md font-medium text-on-surface transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const previewImage = "https://www.zaintheanalyst.com/og-image.png";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => getSiteSettings(),
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Zain Haidar — Data Analyst & Power BI Specialist",
      },
      {
        name: "description",
        content:
          "Zain Haidar is a Data Analyst & Power BI Specialist based in Vienna, helping businesses transform data into dashboards, insights, and smarter decisions.",
      },
      { name: "author", content: "Zain Haidar" },
      {
        property: "og:title",
        content: "Zain Haidar — Data Analyst & Power BI Specialist",
      },
      {
        property: "og:description",
        content:
          "Dashboards, data analysis, ETL pipelines, and analytics solutions by Zain Haidar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#FAF9F6" },
      {
        name: "facebook-domain-verification",
        content: "5birgdgrl0melauac9n2x01iyjazu0",
      },
      {
        name: "twitter:title",
        content: "Zain Haidar — Data Analyst & Power BI Specialist",
      },
      {
        name: "twitter:description",
        content:
          "Zain Haidar is a Data Analyst & Power BI Specialist based in Vienna, helping businesses transform data into dashboards, insights, and smarter decisions.",
      },
      { property: "og:image", content: previewImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Zain Haidar — dashboards, data analysis, and automation",
      },
      { name: "twitter:image", content: previewImage },
      {
        name: "twitter:image:alt",
        content: "Zain Haidar — dashboards, data analysis, and automation",
      },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/brand/signal-mark.svg" },
      { rel: "apple-touch-icon", href: "/brand/signal-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,500;1,500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-screen flex-col bg-surface font-body text-on-surface antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <SiteContentContext.Provider value={Route.useLoaderData()}>
          <Outlet />
        </SiteContentContext.Provider>
      </MotionConfig>
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}
