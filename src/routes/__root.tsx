import { Zaini } from "@/components/Zaini";
import { useEffect } from "react";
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
import zainiCss from "../components/zaini.css?url";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  useEffect(() => {
    document.title = "Page not found — Zain Haidar";
  }, []);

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
            className="h-8 w-auto object-contain"
          />
        </a>
        <p className="system-code" aria-hidden="true">
          404
        </p>
        <h1 className="mt-4 font-headline text-headline-md font-semibold text-on-surface">
          Page not found
        </h1>
        <p className="mt-2 font-body text-body-md text-on-surface-muted">
          The page or case study you requested does not exist or has moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-5 py-2.5 font-label text-label-md font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90"
          >
            Go home
          </Link>
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-hairline bg-surface px-5 py-2.5 font-label text-label-md font-semibold text-on-surface transition-colors duration-150 hover:bg-surface-secondary"
          >
            View projects
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    document.title = "Temporarily unavailable — Zain Haidar";
  }, []);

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
            className="h-8 w-auto object-contain"
          />
        </a>
        <h1 className="mt-5 font-headline text-headline-md font-semibold text-on-surface">
          This page did not load
        </h1>
        <p className="mt-2 font-body text-body-md text-on-surface-muted">
          A temporary error occurred while loading this page. Try again or
          return to the portfolio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-5 py-2.5 font-label text-label-md font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-hairline bg-surface px-5 py-2.5 font-label text-label-md font-semibold text-on-surface transition-colors duration-150 hover:bg-surface-secondary"
          >
            Go home
          </Link>
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-hairline bg-surface px-5 py-2.5 font-label text-label-md font-semibold text-on-surface transition-colors duration-150 hover:bg-surface-secondary"
          >
            View projects
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    loader: () => getSiteSettings(),
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          title: "Zain Haidar — Data & Business Intelligence Analyst",
        },
        {
          name: "description",
          content:
            "Zain Haidar is a Data and Business Intelligence Analyst based in Vienna, working with Power BI, SQL, and Python.",
        },
        { name: "author", content: "Zain Haidar" },
        { property: "og:site_name", content: "Zain Haidar" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },

        {
          name: "facebook-domain-verification",
          content: "5birgdgrl0melauac9n2x01iyjazu0",
        },
      ],
      links: [
        { rel: "icon", type: "image/svg+xml", href: "/brand/signal-mark.svg" },
        { rel: "apple-touch-icon", href: "/brand/signal-touch-icon.png" },
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/editorial/anton-latin-400-normal.woff2",
          crossOrigin: "anonymous",
        },
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/editorial/archivo-latin-wght-normal.woff2",
          crossOrigin: "anonymous",
        },
        { rel: "stylesheet", href: appCss },
        { rel: "stylesheet", href: zainiCss },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
          var root = document.documentElement;
          var os = matchMedia("(prefers-color-scheme: dark)");
          function apply(mode) {
            root.dataset.theme = mode === "system" ? (os.matches ? "dark" : "light") : mode;
            root.dataset.mode = mode;
          }
          var saved;
          try { saved = localStorage.getItem("zain-rare-theme"); } catch (e) {}
          apply(saved === "dark" || saved === "light" ? saved : "system");
          os.addEventListener("change", function () { apply(root.dataset.mode); });
          window.addEventListener("portfolio-theme-change", function (event) { apply(event.detail); });
        })()`,
          }}
        />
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
          <Zaini />
        </SiteContentContext.Provider>
      </MotionConfig>
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}
