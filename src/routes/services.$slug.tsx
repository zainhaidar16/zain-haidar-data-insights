import { useState } from "react";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import { ScrollProgressBar } from "@/components/portfolio/EditorialMotion";
import { ServiceMark, ServiceTools } from "@/components/portfolio/ServicesMarketplace";
import { getServiceDetailData } from "@/lib/public-data.functions";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    const aliases = new Map([
      ["data-analysis-reporting", "python-data-analysis-automation"],
      ["crm-marketing-automation", "dashboard-automation"],
      ["sql-data-analysis", "etl-data-cleaning"],
      ["analytics-web-solutions", "ai-knowledge-assistants"],
      ["forecasting-trend-analysis", "predictive-analytics"],
      ["data-cleaning", "data-cleaning-preparation"],
      ["report-automation", "reporting-automation"],
    ]);
    const slug = aliases.get(params.slug);
    if (slug) throw redirect({ to: "/services/$slug", params: { slug }, statusCode: 301 });
    const data = await getServiceDetailData({ data: { slug: params.slug } });
    if (!data.service) throw notFound();
    return data;
  },
  head: ({ loaderData }) =>
    loaderData?.service
      ? pageHead(
          loaderData.service.title,
          loaderData.service.short_description,
          "/services/" + loaderData.service.slug,
        )
      : {},
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service: s, relatedProjects } = Route.useLoaderData();
  const profile = useSiteContent();
  const [copied, setCopied] = useState(false);
  if (!s) return null;
  const quote = { intent: "freelance" as const, service: s.slug };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { window.location.href = "mailto:" + profile.email; }
  };
  return (
    <>
      <Header />
      <ScrollProgressBar />
      <main id="main-content" tabIndex={-1} className="svc-page">
        <Link className="svc-back" to="/services">← All services</Link>
        <div className="svc-split">
          <div className="svc-intro">
            <ServiceMark service={s} />
            <h1>{s.title}</h1>
            <p>{s.hero_description || s.short_description}</p>
            <div><h2 className="svc-tools-title">Tools &amp; technologies</h2><ServiceTools service={s} /></div>
          </div>
          <section className="svc-scope">
            <h2>What you receive</h2>
            <ul>{s.deliverables?.map(item => <li key={item}><Check aria-hidden="true" size={18} />{item}</li>)}</ul>
            <Link className="svc-button" to="/contact" search={quote}>Request a quote <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </section>
        </div>
        {s.full_description && <section className="svc-example">
          <div><span className="svc-label">Example use case</span><h2>{s.hero_title || "How it works"}</h2></div>
          <p>{s.full_description}</p>
        </section>}
        {!!s.process_steps?.length && <section className="svc-block">
          <h2>How the project works</h2>
          <ol className="svc-steps">
            {s.process_steps.map((step,i) => <li key={i}>
              <span className="svc-label">{String(i+1).padStart(2,"0")} / {step.title}</span>
              <p>{step.description}</p>
            </li>)}
          </ol>
        </section>}
        {!!relatedProjects.length && <section className="svc-block">
          <h2>Related portfolio work</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedProjects.map(item => <ProjectCard key={item.id} project={item} compact />)}
          </div>
          <Link className="svc-back" to="/projects">All projects →</Link>
        </section>}
        {!!s.faq?.length && <section className="svc-block">
          <h2>Before we start</h2>
          <dl>{s.faq.map(item => <div key={item.question}><dt>{item.question}</dt><dd>{item.answer}</dd></div>)}</dl>
        </section>}
        <section className="svc-quote">
          <h2>{s.cta_title || "Request a quote"}</h2>
          <p>{s.cta_description}</p>
          <div>
            <Link className="svc-button" to="/contact" search={quote}>Request pricing <ArrowUpRight size={18} aria-hidden="true" /></Link>
            {profile.calendar && <a href={profile.calendar} target="_blank" rel="noreferrer">Book a call ↗</a>}
            <button type="button" onClick={copyEmail}><Copy size={16} aria-hidden="true" /><span aria-live="polite">{copied ? "Email copied" : profile.email}</span></button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
