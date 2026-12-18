import { useState } from "react";
import { budgetOptions, enquirySchema } from "@/lib/enquiry";
import { submitLead } from "@/lib/leads.functions";

export function ZainiBrief({
  de,
  role,
  back,
}: {
  de: boolean;
  role: boolean;
  back: () => void;
}) {
  const [state, set] = useState<"edit" | "saving" | "sent" | "error">("edit");
  const t = (en: string, german: string) => (de ? german : en);
  if (state === "sent")
    return (
      <div className="zaini-sheet" role="status">
        <h3>{t("Enquiry received", "Anfrage eingegangen")}</h3>
        <p>
          {t(
            "Your details are in Zain’s inbox on this site.",
            "Zain hat deine Anfrage auf dieser Website erhalten.",
          )}
        </p>
        <button className="za-action" onClick={back}>
          {t("Back to chat", "Zurück zum Chat")}
        </button>
      </div>
    );
  return (
    <form
      className="zaini-sheet"
      onSubmit={async (e) => {
        e.preventDefault();
        if (state === "saving") return;
        const f = new FormData(e.currentTarget);
        const parsed = enquirySchema.safeParse({
          ...Object.fromEntries(f),
          intent: role ? "employment" : "freelance",
        });
        if (!parsed.success || !f.get("consent")) {
          set("error");
          return;
        }
        set("saving");
        try {
          const res = await submitLead({ data: parsed.data });
          set(res.ok ? "sent" : "error");
        } catch {
          set("error");
        }
      }}
    >
      <button type="button" className="za-back" onClick={back}>
        ← {t("Chat", "Chat")}
      </button>
      <h3>
        {role
          ? t("Discuss a role", "Stelle besprechen")
          : t("Project brief", "Projektanfrage")}
      </h3>
      <label>
        {role
          ? t("Job title", "Stellenbezeichnung")
          : t("What do you need?", "Was brauchst du?")}
        <input
          name={role ? "role" : "service"}
          required
          maxLength={120}
          placeholder={
            role
              ? "Power BI Developer"
              : t("Weekly sales dashboard", "Wöchentliches Vertriebsdashboard")
          }
        />
      </label>
      {!role && (
        <div className="za-pair">
          <label>
            Budget
            <select name="budget" defaultValue="not_sure">
              {budgetOptions.map((o, i) => (
                <option key={o.value} value={o.value}>
                  {de
                    ? [
                        "Unter 5.000 €",
                        "5.000–15.000 €",
                        "15.000–50.000 €",
                        "Ab 50.000 €",
                        "Noch offen",
                      ][i]
                    : o.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Deadline", "Termin")}
            <input
              name="timeline"
              required
              maxLength={200}
              placeholder={t("Date or flexible", "Datum oder flexibel")}
            />
          </label>
        </div>
      )}
      <label>
        {t("Details (10+ characters)", "Details (mind. 10 Zeichen)")}
        <textarea
          name="message"
          rows={3}
          minLength={10}
          required
          maxLength={5000}
        />
      </label>
      <div className="za-pair">
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={200} />
        </label>
        <label>
          E-mail
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            maxLength={320}
          />
        </label>
      </div>
      <input type="hidden" name="website" />
      <label className="za-consent">
        <input type="checkbox" name="consent" required />
        {t(
          "I agree that Zain can store these details and contact me about this enquiry. Chat messages are excluded.",
          "Zain darf diese Angaben speichern und mich zur Anfrage kontaktieren. Der Chat wird nicht mitgesendet.",
        )}
      </label>
      {state === "error" && (
        <p role="alert">
          {t(
            "Couldn’t send. Check your entries and retry.",
            "Senden fehlgeschlagen. Prüfe deine Angaben.",
          )}
        </p>
      )}
      <button className="za-action" disabled={state === "saving"}>
        {state === "saving" ? "…" : t("Send enquiry", "Anfrage senden")}
      </button>
    </form>
  );
}
