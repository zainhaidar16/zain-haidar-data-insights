import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { getPublicSupabaseClient } from "./public-supabase.server";
import { answer } from "./zaini.server";

export const preferences = z.object({
  enabled: z.boolean(),
  notes: z.string().max(1200),
});
export const askZaini = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({
        question: z.string().trim().min(1).max(500),
        lang: z.enum(["en", "de"]),
        page: z
          .string()
          .max(180)
          .regex(/^\/(?:[a-z0-9-]+\/?)*$/i),
        previous: z.array(z.string().max(500)).max(2),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const address =
      getRequestHeader("x-vercel-forwarded-for") ||
      getRequestHeader("x-real-ip") ||
      "shared";
    return answer(data, address.slice(0, 90), getPublicSupabaseClient());
  });
