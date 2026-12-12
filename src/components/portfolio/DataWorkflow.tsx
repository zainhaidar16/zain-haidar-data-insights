import { FadeUp, SpotlightCard } from "./EditorialMotion";

const steps = [
  {
    num: "01",
    phase: "CLARIFY",
    title: "Align KPIs",
    copy: "Define business decisions, metric definitions, and source ownership.",
  },
  {
    num: "02",
    phase: "MODEL",
    title: "Star Schema",
    copy: "Structure facts, dimensions, and SQL transformations for speed.",
  },
  {
    num: "03",
    phase: "BUILD",
    title: "DAX & Visuals",
    copy: "Build interactive Power BI views with clear filter context.",
  },
  {
    num: "04",
    phase: "VALIDATE",
    title: "QA & UAT",
    copy: "Reconcile every figure against source systems before release.",
  },
  {
    num: "05",
    phase: "MAINTAIN",
    title: "Handover",
    copy: "Document lineage, refresh schedules, and stakeholder guidance.",
  },
] as const;

export function DataWorkflow() {
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:gap-6 min-[1200px]:grid-cols-5">
      {steps.map((step, i) => (
        <li key={step.title} className="min-w-0 list-none">
          <FadeUp delay={i * 0.06} className="h-full">
            <SpotlightCard className="h-full">
              <div className="flex h-full min-w-0 flex-col gap-2 p-5 md:p-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-mono-sm font-medium text-accent">
                  <span>{step.num}</span>
                  <span>{step.phase}</span>
                </div>
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {step.copy}
                </p>
              </div>
            </SpotlightCard>
          </FadeUp>
        </li>
      ))}
    </ol>
  );
}
