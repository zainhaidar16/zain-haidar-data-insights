import { FadeUp } from "./EditorialMotion";

const steps = [
  {
    num: "01",
    title: "Clarify",
    copy: "Define the business decision and KPIs before opening a single dataset.",
  },
  {
    num: "02",
    title: "Prepare",
    copy: "Audit, clean, and model raw tables into a reliable, documented schema.",
  },
  {
    num: "03",
    title: "Analyse",
    copy: "Test hypotheses with SQL, DAX, and Python to isolate real drivers.",
  },
  {
    num: "04",
    title: "Communicate",
    copy: "Design calm, scannable Power BI views tailored to how teams actually read.",
  },
  {
    num: "05",
    title: "Maintain",
    copy: "Automate refreshes and hand over clear documentation your team can own.",
  },
] as const;

export function DataWorkflow() {
  return (
    <ol className="relative m-0 flex list-none flex-col gap-5 border-l border-outline pl-6 md:grid md:grid-cols-5 md:gap-5 md:border-l-0 md:pl-0">
      {steps.map((step, i) => (
        <FadeUp key={step.title} delay={i * 0.06} className="relative list-none">
          <li className="relative flex h-full flex-col gap-2 rounded-xl border border-outline bg-surface-container-low p-5 transition-colors duration-300 ease-out hover:border-accent">
            {/* Mobile timeline node */}
            <span
              className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent md:hidden"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-md text-accent tabular-nums">{step.num}</span>
              {i < steps.length - 1 && (
                <span className="ml-3 hidden h-px flex-1 bg-outline md:block" aria-hidden="true" />
              )}
            </div>
            <h3 className="font-title text-title-md font-semibold text-on-surface">{step.title}</h3>
            <p className="font-body text-body-sm text-on-surface-variant">{step.copy}</p>
          </li>
        </FadeUp>
      ))}
    </ol>
  );
}
