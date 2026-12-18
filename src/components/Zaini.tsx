import { readLines, type Reply } from "@/lib/zaini.types";
import { Vote } from "./ZainiVote";
import { ZainiBrief } from "./ZainiBrief";
import { Maximize2, Minimize2, Copy, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, RotateCcw, X } from "lucide-react";
import { askZaini } from "@/lib/zaini.functions";
import { useSiteContent } from "@/lib/site-content";

type Turn = { question: string; reply?: Reply };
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
  const conversation = useRef("");
  const [partial, update] = useState("");
  const [de, setDe] = useState(false);
  const [text, setText] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [mode, show] = useState<"chat" | "job" | "hire" | "brief">("chat");
  const [wide, expand] = useState(false);
  const [copied, copy] = useState("");
  const busy = turns.length > 0 && !turns[turns.length - 1].reply;
  useEffect(() => {
    setDe(navigator.language.startsWith("de"));
  }, []);
  useEffect(() => {
    modal.current?.close();
  }, [path]);
  useEffect(() => {
    if (log.current) {
      const node = log.current.lastElementChild as HTMLElement | null;
      if (turns.length && node) log.current.scrollTop = node.offsetTop - 10;
    }
  }, [turns, mode]);
  function reset() {
    show("chat");
    copy("");
    request.current++;
    conversation.current = "";
    update("");
    setTurns([]);
    setText("");
  }
  async function send(q: string, job?: string) {
    const question = q.trim();
    if (!question || busy) return;
    show("chat");
    update("");
    const token = ++request.current;
    const history = turns.slice(-9);
    setText("");
    setTurns([...history, { question }]);
    try {
      const response = await askZaini({
        data: {
          question,
          conversation: (conversation.current ||= crypto.randomUUID()),
          lang: de ? "de" : "en",
          page: path,
          job,
          previous: turns.slice(-4).map((t) => ({
            question: t.question,
            reply: t.reply?.message.slice(0, 1200) || "",
            sources: t.reply?.links.map((l) => l.label.slice(0, 200)) || [],
          })),
        },
      });
      if (!response.body) throw Error();
      let reply: Reply | undefined;
      await readLines(response.body, (line) => {
        const event = JSON.parse(line);
        if (event.partial && token === request.current) update(event.partial);
        if (event.reply) reply = event.reply;
      });
      if (!reply) throw Error();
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
        className={wide ? "zaini za-wide" : "zaini"}
        onClose={() => show("chat")}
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
              className="za-resize"
              type="button"
              aria-label={
                wide
                  ? de
                    ? "Verkleinern"
                    : "Collapse"
                  : de
                    ? "Vergrößern"
                    : "Expand"
              }
              onClick={() => expand(!wide)}
            >
              {wide ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            </button>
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
          {mode === "job" ? (
            <form
              className="zaini-sheet"
              onSubmit={(e) => {
                e.preventDefault();
                const job = String(
                  new FormData(e.currentTarget).get("job"),
                ).trim();
                if (job.length >= 30)
                  void send(
                    de
                      ? "Stellenprofil vergleichen"
                      : "Compare this job with Zain’s work",
                    job,
                  );
              }}
            >
              <button
                type="button"
                className="za-back"
                onClick={() => show("chat")}
              >
                ← Chat
              </button>
              <h3>{de ? "Stellenabgleich" : "Job match"}</h3>
              <p>
                {de
                  ? "Vergleiche Anforderungen mit Zains Projekten und Erfahrung."
                  : "See which requirements Zain’s work supports and what to ask in an interview."}
              </p>
              <label>
                {de
                  ? "Stellenanzeige (30–8.000 Zeichen)"
                  : "Job description (30–8,000 characters)"}
                <textarea
                  name="job"
                  required
                  minLength={30}
                  maxLength={8000}
                  rows={8}
                  placeholder={
                    de
                      ? "Anforderungen einfügen…"
                      : "Paste the public requirements here…"
                  }
                  onChange={(e) =>
                    e.target.setCustomValidity(
                      e.target.value.trim().length < 30
                        ? de
                          ? "Mindestens 30 Zeichen"
                          : "Enter at least 30 characters"
                        : "",
                    )
                  }
                />
              </label>
              <p>
                {de
                  ? "Entferne persönliche und vertrauliche Angaben. Der Text geht zur Analyse an Google Gemini und wird nicht als Anfrage gespeichert."
                  : "Remove personal and confidential details. The text goes to Google Gemini for analysis and is excluded from enquiries."}
              </p>
              <button className="za-action" disabled={busy}>
                {de ? "Vergleichen" : "Compare requirements"}
              </button>
            </form>
          ) : mode !== "chat" ? (
            <ZainiBrief
              key={mode}
              de={de}
              role={mode === "hire"}
              back={() => show("chat")}
            />
          ) : (
            <>
              <div
                className="zaini-log"
                role="log"
                aria-live="polite"
                ref={log}
              >
                {!turns.length && (
                  <>
                    <h3>{de ? "Hallo, ich bin Zaini." : "Hi, I’m Zaini."}</h3>
                    <p>
                      {de
                        ? "Ich helfe dir, Zains Projekte, Erfahrung und Leistungen zu entdecken."
                        : "I can help you explore Zain’s work, experience and services."}
                    </p>
                  </>
                )}{" "}
                {!turns.length && (
                  <div className="zaini-prompts">
                    <button type="button" onClick={() => show("job")}>
                      {de
                        ? "Stellenprofil vergleichen"
                        : "Match a job description"}
                      <ArrowUpRight size={15} />
                    </button>
                    {prompts.slice(0, 2).map((q) => (
                      <button type="button" key={q} onClick={() => send(q)}>
                        {q}
                        <ArrowUpRight size={15} />
                      </button>
                    ))}
                  </div>
                )}
                {turns.map(({ question, reply }, i) => (
                  <div key={i} className="za-turn">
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
                        {reply.token && (
                          <Vote key={reply.token} token={reply.token} de={de} />
                        )}
                        <button
                          className="za-copy"
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(
                                reply.message,
                              );
                              copy(reply.message);
                            } catch {
                              copy("failed");
                            }
                          }}
                        >
                          {copied === reply.message ? (
                            <Check size={14} />
                          ) : (
                            <Copy size={14} />
                          )}
                          {copied === reply.message
                            ? de
                              ? "Kopiert"
                              : "Copied"
                            : copied === "failed"
                              ? de
                                ? "Text markieren"
                                : "Select text manually"
                              : de
                                ? "Kopieren"
                                : "Copy"}
                        </button>
                        {reply.links.map((l) =>
                          l.tools ? (
                            <article className="za-card" key={l.href}>
                              <a
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {l.image && (
                                  <img
                                    src={l.image}
                                    alt=""
                                    onError={(e) =>
                                      (e.currentTarget.hidden = true)
                                    }
                                  />
                                )}
                                <span>
                                  {l.label}{" "}
                                  <ArrowUpRight
                                    size={14}
                                    style={{ display: "inline" }}
                                  />
                                  <small>{l.tools.join(" · ")}</small>
                                </span>
                              </a>
                              {l.demo && (
                                <a
                                  href={l.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {de ? "Dashboard öffnen" : "Open dashboard"}{" "}
                                  <ArrowUpRight
                                    size={14}
                                    style={{ display: "inline" }}
                                  />
                                </a>
                              )}
                            </article>
                          ) : (
                            <a
                              key={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              href={l.href}
                            >
                              {l.label}{" "}
                              <ArrowUpRight
                                size={14}
                                style={{ display: "inline" }}
                              />
                            </a>
                          ),
                        )}
                      </>
                    ) : (
                      <p className="za-stream" aria-live="off">
                        {partial ||
                          (de ? "Ich suche…" : "Checking the portfolio…")}
                      </p>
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
                <button type="button" onClick={() => show("hire")}>
                  {de ? "Stelle" : "Discuss a role"}
                </button>
                <button type="button" onClick={() => show("brief")}>
                  {de ? "Projekt" : "Project brief"}
                </button>
                {turns.length > 0 && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => show("job")}
                  >
                    {de ? "Abgleich" : "Job match"}
                  </button>
                )}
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
                    ? "Letzte Nachrichten gehen an Google Gemini. Antworten können Fehler enthalten."
                    : "Recent chat goes to Google Gemini. AI answers can be wrong."
                  : de
                    ? "Portfoliosuche aktiv."
                    : "Portfolio search is active."}{" "}
                {de
                  ? "Keine privaten Daten eingeben."
                  : "Keep personal information out of chat."}
              </p>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
