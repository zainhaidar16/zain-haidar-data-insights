import { Link } from "@tanstack/react-router";
import { useSiteContent } from "@/lib/site-content";

export function Footer() {
  const profile = useSiteContent();

  return (
    <footer className="border-t border-border-dark bg-surface-dark text-on-surface-dark">
      <div className="mx-auto max-w-7xl px-6 py-16">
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
                height="32"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm font-mono text-mono-sm text-on-surface-dark-muted">
              {profile.location} (CET) · Data Analyst &amp; Power BI Specialist
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-3 md:col-span-3">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-dark-muted">
              Explore
            </span>
            <Link
              to="/projects"
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              Projects
            </Link>
            <Link
              to="/services"
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              Contact
            </Link>
          </nav>

          <div className="flex flex-col gap-3 md:col-span-3">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-dark-muted">
              Connect
            </span>
            <a
              href={profile.resume}
              download
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              Download CV
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="font-label text-label-md text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              Email Zain
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-dark pt-6 sm:flex-row">
          <span className="font-mono text-mono-sm text-on-surface-dark-muted">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <div className="flex items-center gap-6">
            <Link
              to="/contact"
              hash="privacy"
              className="font-mono text-mono-sm text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              Enquiry privacy
            </Link>
            <Link
              to="/login"
              className="font-mono text-mono-sm text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark"
            >
              Studio Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
