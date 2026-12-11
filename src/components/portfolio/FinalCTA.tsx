import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useSiteContent } from "@/lib/site-content";
import {
  AmbientGlassBackdrop,
  FadeUp,
  SectionDivider,
  SpotlightCard,
} from "./EditorialMotion";

export function FinalCTA({
  eyebrow,
  showDivider = false,
}: {
  eyebrow?: string;
  showDivider?: boolean;
}) {
  const profile = useSiteContent();

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 pt-4">
      {showDivider && <SectionDivider className="mb-10" />}
      <FadeUp>
        <div className="relative overflow-hidden rounded-xl bg-surface-dark">
          <AmbientGlassBackdrop variant="dark" />
          <SpotlightCard variant="dark" disableLift className="p-8 md:p-12">
            <article className="flex flex-col gap-8 text-on-surface-dark lg:flex-row lg:items-center lg:justify-between">
              <header className="flex flex-col gap-2">
                {eyebrow && (
                  <span className="inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-3 py-0.5 font-mono text-mono-sm uppercase tracking-wider text-blue-300 backdrop-blur-sm">
                    {eyebrow}
                  </span>
                )}
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface-dark md:text-headline-lg">
                  Ready to build reporting teams actually trust?
                </h2>
                <a
                  href={`mailto:${profile.email}`}
                  className="editorial-link mt-1 w-fit font-mono text-mono-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
                >
                  {profile.email}
                </a>
              </header>

              <footer className="flex flex-wrap items-center gap-3">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "employment" }}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-surface px-5 py-3 font-label text-label-lg font-medium text-on-surface transition-opacity duration-150 hover:opacity-95"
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
                    className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 font-label text-label-lg font-medium text-on-surface-dark backdrop-blur-md transition-colors duration-150 hover:border-accent hover:bg-white/10"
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
