import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
type Stats = {
  topics: Record<string, number> | null;
  conversations: number;
  questions: number;
  ai: number;
  failures: number;
  limited: number;
  positive: number;
  negative: number;
  input: number;
  output: number;
};
export function ZainiStats() {
  const [data, set] = useState<Stats | null>(null);
  const [error, failed] = useState(false);
  async function load() {
    failed(false);
    try {
      const r = await supabase.rpc("zaini_summary");
      if (r.error || !r.data) throw Error();
      set(r.data as Stats);
    } catch {
      failed(true);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  return (
    <section className="admin-card zaini-settings">
      <h3>Zaini activity · Last 30 days</h3>
      {error ? (
        <p role="alert">Couldn’t load analytics. Check your admin session.</p>
      ) : !data ? (
        <p>Loading activity…</p>
      ) : (
        <>
          <dl className="za-stats">
            {Object.entries({
              Conversations: data.conversations,
              Questions: data.questions,
              "Questions per chat": (
                data.questions / Math.max(1, data.conversations)
              ).toFixed(1),
              "AI answers": data.ai,
              "Failed requests": data.failures,
              "Rate limited": data.limited,
              Helpful: data.positive,
              "Not helpful": data.negative,
              "Input tokens": data.input,
              "Output tokens": data.output,
              "Estimated USD":
                "$" +
                ((0.25 * data.input + 1.5 * data.output) / 1e6).toFixed(4),
            }).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value.toLocaleString()}</dd>
              </div>
            ))}
          </dl>
          <h4>Popular topics</h4>
          {!data.questions && <p>No activity recorded yet.</p>}
          {Object.entries(data.topics || {})
            .sort((a, b) => b[1] - a[1])
            .map(([topic, n]) => (
              <div className="za-topic" key={topic}>
                <span>{topic}</span>
                <meter
                  min={0}
                  max={data.questions}
                  value={n}
                  aria-label={topic}
                />
                <strong>{n}</strong>
              </div>
            ))}
          <small>
            Each new or cleared chat counts separately. Topics are estimated
            from keywords. No transcripts are stored here. Failed requests
            include Gemini errors with search fallback. Usage estimates use
            reported tokens at standard Gemini 3.1 Flash-Lite prices before free
            allowances. Check Google for actual charges.
          </small>
        </>
      )}
      <button
        className="admin-action-primary"
        onClick={() => void load()}
        type="button"
      >
        Refresh activity
      </button>
    </section>
  );
}
