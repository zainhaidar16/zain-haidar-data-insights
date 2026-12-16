import { Link } from "@tanstack/react-router";
import type { Service } from "@/lib/api";
import { DS_CONTAINER, DS_SECTION } from "@/lib/design-system";
import { ArrowUpRight, BarChart3, Bot, ChartSpline, Database, FileText, Layers, Users, Workflow } from "lucide-react";

const icons: Record<string, typeof Workflow> = { BarChart3, Bot, ChartSpline, Database, FileText, Layers, Users, Workflow };

export function ServiceMark({ service }: { service: Service }) {
  const Icon = Object.hasOwn(icons, service.icon ?? "") ? icons[service.icon!] : Workflow;
  const pilot = /\bpilot\b/i.test(service.short_description);
  return (
    <div className="svc-top">
      <span className="svc-mark" aria-hidden="true"><Icon size={28} strokeWidth={1.6} /></span>
      <span className="svc-label">{pilot ? "Pilot project" : "Project"}</span>
      <svg aria-hidden="true" viewBox="0 0 108 44" width="108" height="44" className="svc-wave">
        {Array.from({ length: 16 }, (_, i) => {
          const h = Math.round(6 + 34 * Math.abs(Math.sin(i * .37 + service.sort_order) * Math.cos(i * .15)));
          return <rect key={i} x={i*7} y={22-h/2} width="3" height={h} rx="1.5" style={{ animationDelay: i*36+"ms" }} />;
        })}
      </svg>
    </div>
  );
}

export function ServiceTools({ service }: { service: Service }) {
  return service.technologies?.length ? (
    <ul className="expertise-tags" aria-label="Tools and methods">
      {service.technologies.map(tool => <li key={tool}>{tool}</li>)}
    </ul>
  ) : null;
}

export function ServiceCards({ services = [] }: { services?: Service[] }) {
  if (!services.length) return null;
  return (
    <ul className="expertise-grid svc-grid">
      {services.map(service => (
        <li key={service.id} className="expertise-card svc-card">
          <ServiceMark service={service} />
          <h2>{service.title}</h2>
          <p>{service.short_description}</p>
          <ServiceTools service={service} />
          <div className="svc-actions">
            <Link to="/services/$slug" params={{ slug: service.slug }} aria-label={"View details for " + service.title}>
              View details <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/contact" search={{ intent: "freelance", service: service.slug }} aria-label={"Request a quote for " + service.title}>
              Request a quote
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ServicesMarketplace({ services = [] }: { services?: Service[] }) {
  return (
    <section className={`${DS_CONTAINER} ${DS_SECTION}`}>
      <ServiceCards services={services} />
    </section>
  );
}
