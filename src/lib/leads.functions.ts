import { createServerFn } from "@tanstack/react-start";
import { enquirySchema, toLeadRecord } from "./enquiry";
import { getPublicSupabaseClient } from "./public-supabase.server";
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    try {
      // No SELECT: enquiries remain readable only by the administrator.
      const { error } = await getPublicSupabaseClient()
        .from("leads")
        .insert(toLeadRecord(data));
      if (error)
        return {
          ok: false,
          error:
            "Your message could not be saved. Please try again or email me directly.",
        };
      // Alerts contain routing information only. The enquiry stays in Supabase.
      const webhook = process.env.N8N_LEAD_WEBHOOK_URL?.trim();
      const secret = process.env.N8N_LEAD_WEBHOOK_SECRET?.trim();
      if (webhook?.startsWith("https://") && secret) {
        try {
          const qualified =
            data.intent === "employment"
              ? Boolean(data.role || data.jobUrl)
              : Boolean(data.service && data.timeline && data.budget);
          const response = await fetch(webhook, {
            method: "POST",
            redirect: "error",
            headers: {
              "Content-Type": "application/json",
              "X-Zaini-Key": secret,
            },
            body: JSON.stringify({
              event: "lead.saved",
              intent: data.intent,
              qualified,
            }),
            signal: AbortSignal.timeout(3000),
          });
          if (!response.ok)
            console.warn("Lead alert rejected", response.status);
        } catch {
          console.warn("Lead saved but alert delivery failed");
        }
      }
      return { ok: true };
    } catch {
      return {
        ok: false,
        error:
          "The enquiry service is unavailable. Your message is still here; please retry or use email.",
      };
    }
  });
