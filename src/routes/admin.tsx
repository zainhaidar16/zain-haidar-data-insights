import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import adminCss from "../admin.css?url";
import { createFileRoute, useNavigate, Link, Outlet, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import {
  Loader2,
  LogOut,
  Briefcase,
  FolderKanban,
  Database,
  Award,
  Settings,
  Inbox,
  LayoutDashboard,
  Menu,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    links: [{ rel: "stylesheet", href: adminCss }],
    meta: [
      { title: "Portfolio Studio — Zain Haidar Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLayout,
});

function normalizePath(p: string) {
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sessionChecked, setSessionChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let revision = 0;
    async function verify(session: { user: { id: string } } | null) {
      const current = ++revision;
      setSessionChecked(false);
      let allowed = false;
      if (session) {
        const { data, error } = await supabase.rpc("has_role", {
          _user_id: session.user.id,
          _role: "admin",
        });
        allowed = !error && data === true;
      }
      if (cancelled || current !== revision) return;
      setIsAuthenticated(allowed);
      setSessionChecked(true);
      if (!session && normalizePath(location.pathname) !== "/admin/login") {
        navigate({ to: "/admin/login" });
      }
    }
    supabase.auth.getSession().then(({ data }) => verify(data.session));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      queueMicrotask(() => {
        if (!cancelled) void verify(session);
      });
    });
    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [navigate, location.pathname]);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate({ to: "/admin/login" });
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  const currentPath = normalizePath(location.pathname);
  const isLoginPage = currentPath === "/admin/login";

  if (!sessionChecked) {
    return (
      <main className="admin-shell flex min-h-screen items-center justify-center bg-surface-secondary font-body">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-accent" />
          <span className="font-mono text-mono-sm text-on-surface-muted">Verifying session…</span>
        </div>
      </main>
    );
  }

  if (isLoginPage) {
    return <Outlet />;
  }

  if (!isAuthenticated) {
    return (
      <main className="admin-shell flex min-h-screen items-center justify-center bg-surface-secondary p-6">
        <div className="w-full max-w-md rounded-xl border border-border-hairline bg-surface p-8 text-center shadow-sm">
          <h1 className="font-headline text-headline-md font-semibold text-on-surface">
            Administrator access required
          </h1>
          <p className="mt-2 font-body text-body-sm text-on-surface-muted">
            This session cannot open the administration area. If your access was just updated, sign
            out and sign in again.
          </p>
          <button
            type="button"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 font-label text-label-md font-medium text-on-primary transition-opacity hover:opacity-90"
            onClick={handleLogout}
          >
            Sign out
          </button>
        </div>
      </main>
    );
  }

  const sidebarLinks = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Projects", href: "/admin/projects", icon: FolderKanban },
    { label: "Experience", href: "/admin/experience", icon: Briefcase },
    { label: "Skills", href: "/admin/skills", icon: Database },
    { label: "Courses & certifications", href: "/admin/certifications", icon: Award },
    { label: "Services", href: "/admin/services", icon: Settings },
    { label: "Enquiries", href: "/admin/leads", icon: Inbox },
  ] as const;

  const isRouteActive = (href: string) =>
    href === "/admin"
      ? currentPath === "/admin"
      : currentPath === href || currentPath.startsWith(href + "/");

  const getPageTitle = () => {
    if (currentPath === "/admin") return "Portfolio overview";
    if (currentPath.startsWith("/admin/projects")) return "Projects";
    if (currentPath.startsWith("/admin/experience")) return "Experience";
    if (currentPath.startsWith("/admin/skills")) return "Skills";
    if (currentPath.startsWith("/admin/certifications")) return "Courses & certifications";
    if (currentPath.startsWith("/admin/services")) return "Services";
    if (currentPath.startsWith("/admin/leads")) return "Enquiries";
    return "Portfolio admin";
  };

  return (
    <div className="admin-shell flex min-h-screen flex-col bg-surface-secondary font-body text-on-surface md:flex-row">
      <a
        href="#admin-content"
        className="sr-only font-label text-label-md font-medium focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to content
      </a>

      {/* Desktop Fixed 240px Left Sidebar */}
      <aside className="sticky top-0 hidden min-h-screen w-[240px] shrink-0 self-start flex-col justify-between border-r border-border-hairline bg-surface md:flex">
        <div className="flex flex-col">
          <div className="flex flex-col gap-1.5 border-b border-border-hairline p-6">
            <Link to="/admin" aria-label="Zain Haidar Studio">
              <img
                src="/brand/zain-haidar-logo.svg"
                alt="Zain HAIDAR"
                width="112"
                height="28"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
              PORTFOLIO ADMIN
            </span>
          </div>

          <nav aria-label="Admin navigation" className="flex flex-col gap-1 p-2.5">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const active = isRouteActive(link.href);

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center gap-2.5 rounded-r-lg px-3.5 py-2.5 font-label text-label-md transition-colors duration-150 ${
                    active
                      ? "font-medium text-on-accent-tint"
                      : "text-on-surface-muted hover:bg-surface-secondary hover:text-on-surface"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-active-nav"
                      transition={{ type: "spring", stiffness: 440, damping: 36 }}
                      className="absolute inset-0 rounded-r-lg border-l-[3px] border-accent bg-accent-tint"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="relative z-10 truncate">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-1 border-t border-border-hairline p-2.5">
          <Link
            to="/"
            className="flex items-center justify-between rounded-lg px-3.5 py-2 font-label text-label-md text-on-surface-muted transition-colors hover:bg-surface-secondary hover:text-on-surface"
          >
            <span>View website ↗</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3.5 py-2 font-label text-label-md text-error transition-colors hover:bg-error-container"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header & Sheet Drawer */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-zinc-200/80 bg-white/80 px-4 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2.5">
          <img
            src="/brand/zain-haidar-logo.svg"
            alt="Zain HAIDAR"
            width="96"
            height="24"
            className="h-6 w-auto object-contain"
          />
          <span className="font-mono text-mono-sm uppercase text-on-surface-muted">ADMIN</span>
        </div>

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-hairline bg-surface text-on-surface"
              aria-label="Open admin navigation"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="flex w-[260px] flex-col justify-between bg-white/95 p-5 backdrop-blur-lg"
          >
            <div>
              <SheetTitle className="font-headline text-headline-sm font-semibold text-on-surface">
                Portfolio Admin
              </SheetTitle>
              <SheetDescription className="font-body text-body-sm text-on-surface-muted">
                Manage your website content and enquiries.
              </SheetDescription>
              <nav aria-label="Mobile admin navigation" className="mt-5 flex flex-col gap-1">
                {sidebarLinks.map(({ label, href, icon: Icon }) => {
                  const active = isRouteActive(href);
                  return (
                    <Link
                      key={href}
                      to={href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2.5 rounded-r-lg px-3 py-2.5 font-label text-label-md transition-colors ${
                        active
                          ? "border-l-[3px] border-accent bg-accent-tint font-medium text-on-accent-tint"
                          : "text-on-surface-muted hover:bg-surface-secondary hover:text-on-surface"
                      }`}
                    >
                      <Icon size={17} aria-hidden="true" />
                      <span>{label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex flex-col gap-1 border-t border-border-hairline pt-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 font-label text-label-md text-on-surface-muted hover:bg-surface-secondary hover:text-on-surface"
              >
                View website ↗
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-left font-label text-label-md text-error hover:bg-error-container"
              >
                <LogOut size={16} aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Desktop 64px Frosted-Glass Top Bar */}
        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-zinc-200/80 bg-white/80 px-8 backdrop-blur-md md:flex">
          <h1 className="font-headline text-headline-md font-semibold text-on-surface">
            {getPageTitle()}
          </h1>
          <span className="inline-flex items-center gap-2 rounded-full border border-border-hairline bg-surface-secondary px-3.5 py-1 font-mono text-mono-sm text-on-surface">
            <span className="h-2 w-2 rounded-full bg-on-success-container" aria-hidden="true" />
            <span>Signed in</span>
          </span>
        </header>

        <main
          id="admin-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-8"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
