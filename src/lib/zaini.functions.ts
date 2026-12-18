import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { getPublicSupabaseClient } from "./public-supabase.server";
import { streamAnswer } from "./zaini.server";

export const preferences = z.object({
  enabled: z.boolean(),
  notes: z.string().max(1200),
});
import type { SupabaseClient } from "@supabase/supabase-js";
export const askZaini = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({
        conversation: z.string().uuid(),
        question: z.string().trim().min(1).max(500),
        lang: z.enum(["en", "de"]),
        page: z
          .string()
          .max(180)
          .regex(/^\/(?:[a-z0-9-]+\/?)*$/i),
        job: z.string().trim().min(30).max(8000).optional(),
        previous: z
          .array(
            z.object({
              question: z.string().max(500),
              reply: z.string().max(1200),
              sources: z.array(z.string().max(200)).max(5),
            }),
          )
          .max(4),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const address =
      getRequestHeader("x-vercel-forwarded-for") ||
      getRequestHeader("x-real-ip") ||
      "shared";
    return streamAnswer(data, address.slice(0, 90), getPublicSupabaseClient());
  });
export const rateZaini = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({ token: z.string().uuid(), v: z.boolean() }).parse(input),
  )
  .handler(async ({ data }) => {
    const result = await (getPublicSupabaseClient() as SupabaseClient).rpc(
      "zaini_vote",
      data,
    );
    return result.data === true;
  });
