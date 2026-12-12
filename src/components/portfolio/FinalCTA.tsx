import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { DS_CONTAINER } from "@/lib/design-system";
import { useSiteContent } from "@/lib/site-content";
import { AmbientGlassBackdrop, FadeUp, SectionDivider, SpotlightCard } from "./EditorialMotion";

export function FinalCTA({
  eyebrow,
  showDivider = false,
}: {
  eyebrow?: string;
  showDivider?: boolean;
}) {
  const profile = useSiteContent();

  return (
    <section className={`${DS_CONTAINER} pb-12 pt-4 md:pb-16`}>
      {showDivider && <SectionDivider className="mb-10" />}
      <FadeUp>
        <div className="relative overflow-hidden rounded-xl bg-surface-dark">
          <AmbientGlassBackdrop variant="dark" />
          <SpotlightCard variant="dark" disableLift className="p-6 md:p-10 lg:p-12">
            <article className="flex flex-col gap-8 text-on-surface-dark lg:flex-row lg:items-center lg:justify-between">
              <header className="flex flex-col gap-2">
                {eyebrow && (
                  <span className="inline-flex w-fit rounded border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-mono-sm font-medium uppercase tracking-wider text-focus-dark backdrop-blur-sm">
                    {eyebrow}
                  </span>
                )}
                <h2 className="font-headline text-headline-lg font-semibold text-on-surface-dark">
                  Ready to build reporting teams actually trust?
                </h2>
                <a
                  href={`mailto:${profile.email}`}
                  className="editorial-link inline-flex min-h-[44px] w-fit items-center rounded-lg font-mono text-mono-md font-medium text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
                >
                  {profile.email}
                </a>
              </header>

              <footer className="flex flex-wrap items-center gap-3">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "employment" }}
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-surface px-5 py-2.5 font-label text-label-lg font-semibold text-on-surface transition-opacity duration-150 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
                  >
                    <span>Discuss a role</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-[4px]"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "freelance" }}
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 font-label text-label-lg font-semibold text-on-surface-dark backdrop-blur-md transition-colors duration-150 hover:border-focus-dark hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
                  >
                    <span>Start a project</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-[4px]"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </motion.div>
              </footer>
            </article>
          </SpotlightCard>
        </div>
      </FadeUp>
    </section>
  );
}
