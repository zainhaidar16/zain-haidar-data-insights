import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { STUDIO_EASE } from "./EditorialMotion";

const navigation = [
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header() {
  const profile = useSiteContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (to: string) => pathname === to || pathname.startsWith(to + "/");

  return (
    <>
      <a
        href="#main-content"
        className="sr-only font-label text-label-md font-medium focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 font-label text-label-lg transition-colors duration-150 ease-out ${
                    active
                      ? "font-medium text-on-surface"
                      : "font-medium text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: "spring", stiffness: 440, damping: 36 }}
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <motion.a
              href={profile.resume}
              download
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 font-label text-label-md font-medium text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Download CV
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-hairline bg-white/80 text-on-surface transition-colors duration-150 hover:border-accent hover:text-accent md:hidden"
            >
              {mobileOpen ? (
                <X size={19} aria-hidden="true" />
              ) : (
                <Menu size={19} aria-hidden="true" />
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
              className="overflow-hidden border-t border-zinc-200/80 bg-white/90 shadow-lg backdrop-blur-lg md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
                {navigation.map((item) => {
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-r-lg py-2.5 pl-3 font-label text-label-lg transition-colors duration-150 ${
                        active
                          ? "border-l-[3px] border-accent bg-accent-tint font-medium text-on-accent-tint"
                          : "border-l-[3px] border-transparent font-medium text-on-surface-muted hover:bg-surface-secondary hover:text-on-surface"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-border-hairline pt-3 font-mono text-mono-sm text-on-surface-muted">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="transition-colors hover:text-accent"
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
