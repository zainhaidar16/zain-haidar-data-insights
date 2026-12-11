import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useSiteContent } from "@/lib/site-content";
import { FadeUp, SectionDivider } from "./EditorialMotion";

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
        <article className="flex flex-col gap-8 rounded-xl border border-border-dark bg-surface-dark p-8 text-on-surface-dark md:p-12 lg:flex-row lg:items-center lg:justify-between">
          <header className="flex flex-col gap-2">
            {eyebrow && (
              <span className="font-mono text-mono-sm uppercase tracking-wider text-accent">
                {eyebrow}
              </span>
            )}
            <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface-dark md:text-headline-lg">
              Ready to build decision-grade analytics?
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 inline-flex w-fit font-mono text-mono-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              {profile.email}
            </a>
          </header>

          <footer className="flex flex-wrap items-center gap-3">
            <motion.div whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                search={{ intent: "employment" }}
                className="inline-flex items-center justify-center rounded-lg bg-surface px-5 py-3 font-label text-label-lg font-medium text-on-surface transition-opacity duration-150 hover:opacity-90"
              >
                Discuss a role
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                search={{ intent: "freelance" }}
                className="inline-flex items-center justify-center rounded-lg border border-border-dark px-5 py-3 font-label text-label-lg font-medium text-on-surface-dark transition-colors duration-150 hover:border-accent hover:text-accent-tint"
              >
                Start a project
              </Link>
            </motion.div>
          </footer>
        </article>
      </FadeUp>
    </section>
  );
}
