import { FadeUp } from "./EditorialMotion";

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
    <ol className="m-0 grid list-none grid-cols-1 divide-y divide-border-hairline rounded-xl border border-border-hairline bg-surface p-0 md:grid-cols-5 md:divide-x md:divide-y-0">
      {steps.map((step, i) => (
        <FadeUp key={step.title} delay={i * 0.05} className="list-none">
          <li className="flex h-full flex-col gap-2 p-6">
            <span className="font-mono text-mono-sm text-accent">{step.num}</span>
            <h3 className="font-headline text-headline-sm font-medium text-on-surface">
              {step.title}
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted">{step.copy}</p>
          </li>
        </FadeUp>
      ))}
    </ol>
  );
}
