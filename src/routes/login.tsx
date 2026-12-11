import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { lovable } from "@/integrations/lovable";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { STUDIO_EASE } from "@/components/portfolio/EditorialMotion";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Zain Haidar Studio" },
      { name: "description", content: "Sign in to Zain Haidar portfolio studio." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  async function onGoogle() {
    setError("");
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/admin`,
    });
    if (result.error) {
      setError(result.error.message ?? "Google sign-in failed");
      return;
    }
    if (result.redirected) return;
    navigate({ to: "/admin" });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        navigate({ to: "/admin" });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center bg-surface-secondary px-6 py-16"
      >
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: STUDIO_EASE }}
          aria-labelledby="auth-title"
          className="flex w-full max-w-[420px] flex-col gap-6 rounded-xl border border-zinc-200/90 bg-white/90 p-8 shadow-[0_4px_20px_-2px_rgba(9,9,11,0.06)] backdrop-blur-md"
        >
          <div className="flex flex-col items-start gap-2">
            <img
              src="/brand/zain-haidar-logo.svg"
              alt="Zain HAIDAR"
              width="124"
              height="32"
              className="h-8 w-auto object-contain"
            />
            <span className="pt-1 font-mono text-mono-sm uppercase text-accent">
              PORTFOLIO STUDIO ACCESS
            </span>
            <h1
              id="auth-title"
              className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg"
            >
              {mode === "signup" ? "Create account" : "Welcome back"}
            </h1>
          </div>

          <motion.button
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={onGoogle}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg border border-border-hairline bg-surface px-4 py-2.5 font-label text-label-lg font-medium text-on-surface transition-colors duration-150 hover:bg-surface-secondary"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </motion.button>

          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-border-hairline" />
            <span className="absolute bg-surface px-2.5 font-body text-body-sm text-on-surface-muted">
              or use your email
            </span>
          </div>

          <form onSubmit={onSubmit} aria-busy={loading} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md font-medium text-on-surface">
                Email address
              </span>
              <input
                id="sign-in-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border-hairline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md font-medium text-on-surface">Password</span>
              <input
                id="sign-in-password"
                type="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-border-hairline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <span className="font-body text-body-sm text-on-surface-muted">
                Use at least 8 characters.
              </span>
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-on-error-container/30 bg-error-container px-3.5 py-2.5 font-body text-body-sm text-on-error-container"
              >
                {error}
              </p>
            )}

            <motion.button
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90 disabled:opacity-60"
            >
              {loading && <Loader2 size={17} className="animate-spin" aria-hidden="true" />}
              <span>
                {loading ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}
              </span>
            </motion.button>
          </form>

          <div className="flex flex-col items-center gap-2.5 border-t border-border-hairline pt-4 text-center">
            <button
              type="button"
              onClick={() => setMode((m) => (m === "signin" ? "signup" : "signin"))}
              className="font-body text-body-sm text-on-surface-muted transition-colors hover:text-accent"
            >
              {mode === "signin" ? (
                <>
                  Need an account? <span className="font-medium text-on-surface">Sign up</span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span className="font-medium text-on-surface">Sign in</span>
                </>
              )}
            </button>
            <Link
              to="/"
              className="font-mono text-mono-sm text-on-surface-muted transition-colors hover:text-on-surface"
            >
              ← Back to website
            </Link>
          </div>
        </motion.section>
      </main>
      <Footer />
    </>
  );
}
