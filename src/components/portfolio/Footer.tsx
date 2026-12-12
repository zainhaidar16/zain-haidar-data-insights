import { Link } from "@tanstack/react-router";
import { DS_CONTAINER } from "@/lib/design-system";
import { useSiteContent } from "@/lib/site-content";

const footerLinkClass =
  "editorial-link inline-flex min-h-[44px] w-fit items-center rounded-lg font-label text-label-md font-semibold text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark";

export function Footer() {
  const profile = useSiteContent();

  return (
    <footer className="border-t border-border-dark bg-surface-dark text-on-surface-dark">
      <div className={`${DS_CONTAINER} py-12 md:py-16`}>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex flex-col items-start gap-4 md:col-span-6">
            <Link
              to="/"
              aria-label="Zain Haidar, home"
              className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
            >
              <img
                src="/brand/zain-haidar-logo-light.svg"
                alt="Zain HAIDAR"
                width="124"
                height="32"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <div className="flex flex-col gap-1 font-mono text-mono-sm font-medium text-on-surface-dark-muted">
              <span>{profile.location} · Europe/Vienna</span>
              <span>Data &amp; Business Intelligence Analyst</span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col md:col-span-3">
            <span className="mb-2 font-mono text-mono-sm font-medium uppercase tracking-wider text-on-surface-dark-muted">
              Explore
            </span>
            <Link to="/projects" className={footerLinkClass}>
              Projects
            </Link>
            <Link to="/about" hash="experience" className={footerLinkClass}>
              Experience
            </Link>
            <Link to="/about" className={footerLinkClass}>
              About
            </Link>
            <Link to="/services" className={footerLinkClass}>
              Freelance services
            </Link>
            <Link to="/contact" className={footerLinkClass}>
              Contact
            </Link>
          </nav>

          <div className="flex flex-col md:col-span-3">
            <span className="mb-2 font-mono text-mono-sm font-medium uppercase tracking-wider text-on-surface-dark-muted">
              Connect
            </span>
            <a href={profile.resume} download className={footerLinkClass}>
              Download CV
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className={footerLinkClass}>
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={footerLinkClass}>
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`} className={footerLinkClass}>
              Email Zain
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border-dark pt-6 sm:flex-row sm:items-center">
          <span className="font-mono text-mono-sm font-medium text-on-surface-dark-muted">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <Link
            to="/contact"
            hash="privacy"
            className="inline-flex min-h-[44px] items-center rounded-lg font-mono text-mono-sm font-medium text-on-surface-dark-muted transition-colors duration-150 hover:text-on-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
          >
            Enquiry privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
