import { ZainiStats } from "./ZainiStats";
import { faqSchema } from "@/lib/zaini.types";
import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import { useSiteContent } from "@/lib/site-content";
export function ZainiSettings() {
  const profile = useSiteContent();
  const router = useRouter();
  const [faq, edit] = useState(profile.zaini.faq);
  const [enabled, setEnabled] = useState(profile.zaini.enabled);
  const [notes, setNotes] = useState(profile.zaini.notes);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <>
      <ZainiStats />
      <section className="admin-card zaini-settings">
        <h3>Zaini · Portfolio assistant</h3>
        <p>
          {profile.zaini.configured
            ? "Gemini key detected. Responses fall back to portfolio search if unavailable."
            : "Portfolio search only. Add GEMINI_API_KEY to Vercel and redeploy to enable Gemini."}
        </p>
        <label>
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />{" "}
          Show assistant on public pages
        </label>
        <label>
          Additional public facts
          <textarea
            maxLength={1200}
            rows={3}
            value={notes}
            placeholder="Only public information. Never enter private details or API keys."
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
        <h4>Public questions and answers</h4>
        <p>
          Exact questions use your saved answer. Gemini can also use these facts
          for related questions. Everything here is public.
        </p>
        {faq.map((item, i) => (
          <fieldset key={i}>
            <label>
              Question {i + 1}
              <textarea
                rows={2}
                maxLength={160}
                value={item.question}
                onChange={(e) =>
                  edit(
                    faq.map((x, j) =>
                      i === j ? { ...x, question: e.target.value } : x,
                    ),
                  )
                }
              />
            </label>
            <label>
              Answer
              <textarea
                rows={3}
                maxLength={600}
                value={item.answer}
                onChange={(e) =>
                  edit(
                    faq.map((x, j) =>
                      i === j ? { ...x, answer: e.target.value } : x,
                    ),
                  )
                }
              />
            </label>
            <button
              type="button"
              onClick={() => edit(faq.filter((_, j) => j !== i))}
            >
              Remove question {i + 1}
            </button>
          </fieldset>
        ))}
        <button
          type="button"
          disabled={faq.length >= 12}
          onClick={() => edit([...faq, { question: "", answer: "" }])}
        >
          + Add question ({faq.length}/12)
        </button>
        <button
          type="button"
          className="admin-action-primary"
          disabled={busy}
          onClick={async () => {
            const valid = faqSchema.safeParse(faq);
            if (
              !valid.success ||
              new Set(
                faq.map((x) =>
                  x.question
                    .toLowerCase()
                    .trim()
                    .replace(/[?!.]+$/, ""),
                ),
              ).size !== faq.length
            ) {
              setStatus(
                "Complete each question and answer and remove duplicates.",
              );
              return;
            }
            setBusy(true);
            setStatus("");
            try {
              const { error } = await supabase
                .from("site_settings")
                .update({
                  value: { faq: valid.data, notes: notes.trim(), enabled },
                  updated_at: new Date().toISOString(),
                })
                .eq("key", "zaini")
                .select("key")
                .single();
              if (error) throw error;
              await router.invalidate();
              setStatus("Saved. Refresh open public tabs to see changes.");
            } catch {
              setStatus(
                "Could not save. Check your admin session and try again.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          {busy ? "Saving…" : "Save assistant settings"}
        </button>
        <span role="status">{status}</span>
      </section>
    </>
  );
}
