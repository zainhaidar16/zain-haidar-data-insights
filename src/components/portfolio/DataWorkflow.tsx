import { FadeUp, SpotlightCard } from "./EditorialMotion";

const steps = [
  {
    num: "01 · CLARIFY",
    title: "Align KPIs",
    copy: "Define business decisions, metric definitions, and source ownership.",
  },
  {
    num: "02 · MODEL",
    title: "Star Schema",
    copy: "Structure facts, dimensions, and SQL transformations for speed.",
  },
  {
    num: "03 · BUILD",
    title: "DAX & Visuals",
    copy: "Craft interactive Power BI views with sub-second filter response.",
  },
  {
    num: "04 · VALIDATE",
    title: "QA & UAT",
    copy: "Reconcile every figure against source ERP and finance ledgers.",
  },
  {
    num: "05 · MAINTAIN",
    title: "Handover",
    copy: "Document lineage, automate refresh alerts, and train stakeholders.",
  },
] as const;

export function DataWorkflow() {
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-5">
      {steps.map((step, i) => (
        <FadeUp key={step.title} delay={i * 0.06} className="list-none">
          <SpotlightCard className="h-full transition-transform duration-200 hover:scale-[1.02]">
            <li className="flex h-full flex-col gap-2 p-6">
              <span className="font-mono text-mono-sm text-accent">{step.num}</span>
              <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                {step.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted">{step.copy}</p>
            </li>
          </SpotlightCard>
        </FadeUp>
      ))}
    </ol>
  );
}
