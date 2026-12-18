import { z } from "zod";
export const faqSchema = z
  .array(
    z.object({
      question: z.string().trim().min(1).max(160),
      answer: z.string().trim().min(1).max(600),
    }),
  )
  .max(12);
export type FAQ = z.infer<typeof faqSchema>;
export type Reply = {
  message: string;
  links: {
    label: string;
    href: string;
    image?: string;
    tools?: string[];
    demo?: string;
  }[];
  mode: "ai" | "search" | "limit" | "offline";
  token?: string;
};
export async function readLines(
  body: ReadableStream<Uint8Array>,
  line: (s: string) => void,
) {
  const stream = body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  try {
    while (true) {
      const { done, value } = await stream.read();
      if (done) {
        buf += decoder.decode();
        break;
      }
      const lines = (buf + decoder.decode(value, { stream: true })).split(
        /\r?\n/,
      );
      buf = lines.pop() || "";
      for (const entry of lines) if (entry) line(entry);
    }
    if (buf.trim()) line(buf);
  } finally {
    stream.releaseLock();
  }
}
