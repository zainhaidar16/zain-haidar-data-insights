import { useState } from "react";
import { sales, invoice, engagement, leads, lookup, draft } from "@/lib/workflow-samples";
const samples = [
  {
    name: "Sales report",
    hint: "Enter one order ID and amount per line. Try repeating an ID.",
    seed: "A01 80.00\nA02 40.00\nA01 80.00",
    run: sales,
  },
  {
    name: "Invoice check",
    hint: "Change the total to see how an invoice gets flagged.",
    seed: "Net 250.00\nTax 50.00\nTotal 305.00",
    run: invoice,
  },
  {
    name: "Email triage",
    hint: "Mention an invoice or a login error to route the request.",
    seed: "I need help with an invoice.",
    run: draft,
  },
  {
    name: "CRM intake",
    hint: "Try a duplicate address using different capitalization.",
    seed: "alex@example.org\nALEX@example.org\nlee@example.org",
    run: leads,
  },
  {
    name: "Policy search",
    hint: "Search a sample handbook covering returns and delivery.",
    seed: "How long do returns take?",
    run: lookup,
  },
  {
    name: "Social analytics",
    hint: "Enter reach, likes, comments and shares in that order.",
    seed: "8000 240 30 18",
    run: engagement,
  },
];
export function WorkflowSamples() {
  const [active, setActive] = useState(0);
  const sample = samples[active];
  const [value, setValue] = useState(sample.seed);
  return (
    <section
      aria-labelledby="sample-heading"
      className="mx-auto max-w-[1280px] px-4 py-10 md:px-6 xl:px-8"
    >
      <h2 id="sample-heading" className="font-headline text-headline-lg font-semibold">
        Try a workflow
      </h2>
      <p className="my-4 max-w-[65ch] text-on-surface-muted">
        These examples use sample data and simple rules in your browser. No live AI model, email or
        CRM is connected. Use fictional details only.
      </p>
      <div className="flex flex-wrap gap-2">
        {samples.map((s, i) => (
          <button
            type="button"
            aria-pressed={i === active}
            key={s.name}
            className="min-h-11 rounded-lg border border-border-hairline px-4 aria-pressed:bg-primary aria-pressed:text-on-primary"
            onClick={() => {
              setActive(i);
              setValue(s.seed);
            }}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="my-5 grid gap-6 rounded-xl border border-border-hairline bg-surface-secondary p-5 md:grid-cols-2 md:p-8">
        <label>
          {sample.hint}
          <textarea
            className="mt-3 block w-full rounded-lg border border-border-hairline bg-surface p-3 font-mono"
            maxLength={800}
            rows={4}
            spellCheck={false}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </label>
        <div>
          <p className="mb-3 font-mono text-mono-sm uppercase text-accent">Result</p>
          <output className="block whitespace-pre-line font-headline text-headline-sm">
            {value.trim() ? sample.run(value) : "Enter a sample above."}
          </output>
          <button
            type="button"
            className="mt-4 min-h-11 underline"
            onClick={() => setValue(sample.seed)}
          >
            Reset example
          </button>
        </div>
      </div>
      <a className="underline" href="/project-artifacts/reporting-automation.zip" download>
        Download the Python sales reporting example and tests
      </a>
    </section>
  );
}
