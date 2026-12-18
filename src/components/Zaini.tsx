import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, RotateCcw, X } from "lucide-react";
import { askZaini } from "@/lib/zaini.functions";
import { useSiteContent } from "@/lib/site-content";

type Turn = { question: string; reply?: Awaited<ReturnType<typeof askZaini>> };
export function Zaini() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const profile = useSiteContent();
  if (
    !profile.zaini.enabled ||
    !/^\/(?:about|contact|(?:projects|services)(?:\/[a-z0-9-]+)?)?\/?$/i.test(
      path,
    )
  )
    return null;
  return <Chat path={path} />;
}
function Mark() {
  return (
    <svg
      viewBox="0 0 32 32"
      width="27"
      height="27"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 4h18a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H14l-7 4v-4a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z" />
      <path d="M11 10h10L11 19h10" />
    </svg>
  );
}
function Chat({ path }: { path: string }) {
  const profile = useSiteContent();
  const modal = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const [de, setDe] = useState(false);
  const [text, setText] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const busy = turns.length > 0 && !turns[turns.length - 1].reply;
  useEffect(() => {
    setDe(navigator.language.startsWith("de"));
  }, []);
  useEffect(() => {
    modal.current?.close();
  }, [path]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns]);
  function reset() {
    request.current++;
    setTurns([]);
    setText("");
  }
  async function send(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    const token = ++request.current;
    const history = turns.slice(-9);
    setText("");
    setTurns([...history, { question }]);
    try {
      const reply = await askZaini({
        data: {
          question,
          lang: de ? "de" : "en",
          page: path,
          previous: turns.slice(-2).map((t) => t.question),
        },
      });
      if (token === request.current)
        setTurns([...history, { question, reply }]);
    } catch {
      if (token === request.current)
        setTurns([
          ...history,
          {
            question,
            reply: {
              mode: "offline",
              message: de
                ? "Bitte versuche es erneut."
                : "Please try again or contact Zain directly.",
              links: [],
            },
          },
        ]);
    }
  }
  const prompts = path.startsWith("/services")
    ? de
      ? [
          "Welche Leistungen bietet Zain an?",
          "Kann Zain Berichte automatisieren?",
        ]
      : ["What services does Zain offer?", "Can Zain automate reports?"]
    : path.startsWith("/projects")
      ? de
        ? ["Power BI Projekte", "Python Projekte"]
        : ["Show Power BI projects", "Show Python projects"]
      : de
        ? [
            "Welche Erfahrung hat Zain?",
            "Power BI Projekte",
            "Ist Zain verfügbar?",
          ]
        : [
            "What experience does Zain have?",
            "Show Power BI projects",
            "Is Zain available?",
          ];
  return (
    <>
      <button
        className="zaini-launch"
        aria-label={de ? "Zaini öffnen" : "Open Zaini"}
        aria-haspopup="dialog"
        type="button"
        onClick={() => modal.current?.showModal()}
      >
        <Mark />
        <span>Zaini</span>
      </button>
      <dialog
        ref={modal}
        className="zaini"
        aria-labelledby="zaini-title"
        lang={de ? "de" : "en"}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="zaini-panel">
          <header>
            <Mark />
            <h2 id="zaini-title">Zaini</h2>
            <button
              type="button"
              aria-label={de ? "English" : "Deutsch"}
              onClick={() => setDe(!de)}
            >
              {de ? "EN" : "DE"}
            </button>
            <button
              type="button"
              aria-label={de ? "Chat löschen" : "Clear chat"}
              onClick={reset}
            >
              <RotateCcw size={17} />
            </button>
            <button
              type="button"
              aria-label={de ? "Schließen" : "Close chat"}
              onClick={() => modal.current?.close()}
            >
              <X size={21} />
            </button>
          </header>
          <div className="zaini-log" role="log" aria-live="polite" ref={log}>
            <h3>{de ? "Hallo, ich bin Zaini." : "Hi, I’m Zaini."}</h3>
            <p>
              {de
                ? "Ich helfe dir, Zains Projekte, Erfahrung und Leistungen zu entdecken."
                : "I can help you explore Zain’s work, experience and services."}
            </p>
            {!turns.length && (
              <div className="zaini-prompts">
                {prompts.map((q) => (
                  <button type="button" key={q} onClick={() => send(q)}>
                    {q}
                    <ArrowUpRight size={15} />
                  </button>
                ))}
              </div>
            )}
            {turns.map(({ question, reply }, i) => (
              <div key={i}>
                <p className="zaini-q">{question}</p>
                {reply ? (
                  <>
                    <small>
                      {reply.mode === "ai"
                        ? "Zaini · Gemini"
                        : reply.mode === "search"
                          ? de
                            ? "Portfoliosuche"
                            : "Portfolio search"
                          : "Zaini"}
                    </small>
                    <p>{reply.message}</p>
                    {reply.links.map((l) => (
                      <a key={l.href} href={l.href}>
                        {l.label} ↗︎
                      </a>
                    ))}
                  </>
                ) : (
                  <p>{de ? "Ich suche…" : "Checking the portfolio…"}</p>
                )}
              </div>
            ))}
          </div>
          <div className="zaini-links">
            {profile.calendar && (
              <a
                href={profile.calendar}
                target="_blank"
                rel="noopener noreferrer"
              >
                {de ? "Termin" : "Book a call"}
              </a>
            )}
            <a href={profile.resume} download>
              CV ↓
            </a>
            <a href="/contact?intent=employment#enquiry-form">
              {de ? "Stelle" : "Discuss a role"}
            </a>
            <a href="/contact?intent=freelance#enquiry-form">
              {de ? "Anfrage" : "Request a quote"}
            </a>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(text);
              input.current?.focus();
            }}
          >
            <input
              maxLength={500}
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-label={de ? "Frage" : "Question"}
              placeholder={de ? "Frag Zaini…" : "Ask about Zain…"}
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={!text.trim() || busy}
              aria-label={de ? "Senden" : "Send question"}
            >
              <ArrowUp size={20} />
            </button>
          </form>
          <p className="zaini-privacy">
            {profile.zaini.configured
              ? de
                ? "Fragen werden an Google Gemini gesendet. Antworten können Fehler enthalten."
                : "Questions go to Google Gemini. AI answers can be wrong."
              : de
                ? "Portfoliosuche aktiv."
                : "Portfolio search is active."}{" "}
            {de
              ? "Keine privaten Daten eingeben."
              : "Keep personal information out of chat."}
          </p>
        </div>
      </dialog>
    </>
  );
}
