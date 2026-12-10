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
    <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-4 lg:px-8">
      {showDivider && <SectionDivider className="mb-10" />}
      <FadeUp>
        <article className="flex flex-col gap-8 rounded-2xl bg-obsidian p-8 text-on-obsidian md:p-12 lg:flex-row lg:items-center lg:justify-between">
          <header className="flex flex-col gap-2">
            {eyebrow && (
              <span className="font-mono text-mono-md uppercase tracking-wider text-obsidian-muted">
                {eyebrow}
              </span>
            )}
            <h2 className="font-headline text-headline-lg-mobile font-medium text-on-obsidian md:text-headline-lg">
              A new role. <em className="italic">A new data challenge.</em>
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 inline-flex w-fit font-mono text-mono-md text-obsidian-muted transition-colors duration-200 hover:text-accent-tint"
            >
              {profile.email}
            </a>
          </header>

          <footer className="flex flex-wrap items-center gap-3">
            <motion.div whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                search={{ intent: "employment" }}
                className="inline-flex items-center justify-center rounded bg-on-obsidian px-5 py-3 font-label text-label-lg font-semibold text-obsidian transition-colors duration-200 ease-out hover:bg-accent-tint"
              >
                Discuss a role
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                search={{ intent: "freelance" }}
                className="inline-flex items-center justify-center rounded border border-obsidian-border px-5 py-3 font-label text-label-lg font-semibold text-on-obsidian transition-colors duration-200 ease-out hover:border-accent hover:text-accent-tint"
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
