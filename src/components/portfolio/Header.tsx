import { ThemeToggle } from "./ThemeToggle";
import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { DS_CONTAINER } from "@/lib/design-system";
import { useSiteContent } from "@/lib/site-content";
import { STUDIO_EASE } from "./EditorialMotion";

const navigation = [
  { label: "Home", to: "/", hash: undefined },
  { label: "Projects", to: "/projects", hash: undefined },
  { label: "About", to: "/about", hash: undefined },
  { label: "Services", to: "/services", hash: undefined },
  { label: "Contact", to: "/contact", hash: undefined },
] as const;

export function Header() {
  const profile = useSiteContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const { pathname, hash } = useRouterState({
    select: (s) => ({ pathname: s.location.pathname, hash: s.location.hash }),
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (item: (typeof navigation)[number]) => {
    if (item.hash) return pathname === item.to && hash === item.hash;

    return pathname === item.to || pathname.startsWith(item.to + "/");
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only font-label text-label-md font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to content
      </a>

      <header className="masthead sticky top-0 z-50 border-b border-border-hairline bg-white/90 backdrop-blur-md">
        <div className={`${DS_CONTAINER} flex h-16 items-center justify-between gap-4`}>
          <Link
            to="/"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label="Zain Haidar, home"
          >
            <img
              src="/brand/zain-haidar-logo.svg"
              alt="Zain HAIDAR"
              width="124"
              height="32"
              className="h-8 w-auto object-contain"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {navigation.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  hash={item.hash}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex min-h-[44px] items-center rounded-lg px-2 font-label text-label-lg font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                    active ? "text-on-surface" : "text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: "spring", stiffness: 440, damping: 36 }}
                      className="absolute inset-x-2 bottom-1.5 h-[2px] bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <motion.a
              href={profile.resume}
              download
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-4 font-label text-label-md font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Download CV <Download size={18} aria-hidden="true" />
            </motion.a>

            <motion.button
              ref={menuButtonRef}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-hairline bg-white/90 text-on-surface transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:hidden"
            >
              {mobileOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Floating Translucent Mobile Navigation Drawer (< 768px) */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: STUDIO_EASE }}
              className="overflow-hidden border-t border-border-hairline bg-white/95 shadow-lg backdrop-blur-lg md:hidden"
            >
              <div className={`${DS_CONTAINER} flex flex-col gap-1 py-4`}>
                {navigation.map((item) => {
                  const active = isActive(item);
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      hash={item.hash}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`inline-flex min-h-[44px] items-center rounded-r-lg px-3 font-label text-label-lg font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                        active
                          ? "border-l-[3px] border-accent bg-accent-tint text-on-accent-tint"
                          : "border-l-[3px] border-transparent text-on-surface-muted hover:bg-surface-secondary hover:text-on-surface"
                      }`}
                    >
                      {item.label}
                      <ArrowUpRight aria-hidden="true" className="ml-auto" />
                    </Link>
                  );
                })}
                <a
                  className="inline-flex min-h-[44px] items-center gap-3 bg-primary px-4 text-on-primary"
                  href={profile.resume}
                  download
                >
                  Download CV <Download size={18} aria-hidden="true" />
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border-hairline pt-3 font-mono text-mono-sm font-medium text-on-surface-muted">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-lg px-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-lg px-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-[44px] items-center rounded-lg px-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Email
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
