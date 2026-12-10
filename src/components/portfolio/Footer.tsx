import { Link } from "@tanstack/react-router";
import { useSiteContent } from "@/lib/site-content";

export function Footer() {
  const profile = useSiteContent();

  return (
    <footer className="border-t border-obsidian-border bg-obsidian text-on-obsidian">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex flex-col items-start gap-4 md:col-span-6">
            <Link
              to="/"
              aria-label="Zain Haidar, home"
              className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src="/brand/zain-haidar-logo-light.svg"
                alt="Zain HAIDAR"
                width="124"
                height="36"
                className="h-9 max-h-[36px] w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm font-body text-body-md text-obsidian-muted">
              Clear analysis. Reliable reporting. {profile.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-3 md:col-span-3">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-obsidian-muted">
              Explore
            </span>
            <Link
              to="/projects"
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              Projects
            </Link>
            <Link
              to="/services"
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              Contact
            </Link>
          </nav>

          <div className="flex flex-col gap-3 md:col-span-3">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-obsidian-muted">
              Connect
            </span>
            <a
              href={profile.resume}
              download
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              Download CV
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 hover:text-accent-tint"
            >
              Email Zain
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-obsidian-border pt-6 sm:flex-row">
          <span className="font-mono text-mono-sm text-obsidian-muted">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <Link
            to="/contact"
            hash="privacy"
            className="font-mono text-mono-sm text-obsidian-muted transition-colors duration-200 hover:text-on-obsidian"
          >
            Enquiry privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
