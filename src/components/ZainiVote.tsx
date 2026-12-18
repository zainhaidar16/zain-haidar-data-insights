import { useState } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { rateZaini } from "@/lib/zaini.functions";
export function Vote({ token, de }: { token: string; de: boolean }) {
  const [state, set] = useState("idle");
  async function vote(v: boolean) {
    set("busy");
    try {
      set((await rateZaini({ data: { token, v } })) ? "done" : "error");
    } catch {
      set("error");
    }
  }
  return (
    <div className="za-vote">
      <small role="status">
        {state === "done"
          ? de
            ? "Danke für dein Feedback"
            : "Thanks for your feedback"
          : state === "error"
            ? de
              ? "Nicht gespeichert"
              : "Couldn’t save rating"
            : de
              ? "Hilfreich?"
              : "Helpful?"}
      </small>
      {state !== "done" && (
        <>
          <button
            type="button"
            disabled={state === "busy"}
            onClick={() => vote(true)}
            aria-label={de ? "Hilfreich" : "Helpful"}
          >
            <ThumbsUp size={16} />
          </button>
          <button
            type="button"
            disabled={state === "busy"}
            onClick={() => vote(false)}
            aria-label={de ? "Nicht hilfreich" : "Not helpful"}
          >
            <ThumbsDown size={16} />
          </button>
        </>
      )}
    </div>
  );
}
