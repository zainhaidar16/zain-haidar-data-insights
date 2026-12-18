import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import { useSiteContent } from "@/lib/site-content";
export function ZainiSettings() {
  const profile = useSiteContent();
  const router = useRouter();
  const [enabled, setEnabled] = useState(profile.zaini.enabled);
  const [notes, setNotes] = useState(profile.zaini.notes);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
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
      <button
        type="button"
        className="admin-action-primary"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setStatus("");
          try {
            const { error } = await supabase
              .from("site_settings")
              .update({
                value: { notes: notes.trim(), enabled },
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
  );
}
