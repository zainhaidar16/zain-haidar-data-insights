import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { AmbientGlassBackdrop, STUDIO_EASE } from "@/components/portfolio/EditorialMotion";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Zain Haidar Studio" },
      { name: "description", content: "Sign in to Zain Haidar portfolio studio." },
      { name: "robots", content: "noindex, nofollow" },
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
        className="relative flex flex-1 items-center justify-center overflow-hidden bg-surface-secondary px-6 py-16"
      >
        <AmbientGlassBackdrop />
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: STUDIO_EASE }}
          aria-labelledby="auth-title"
          className="relative z-10 flex w-full max-w-[420px] flex-col gap-6 rounded-xl border border-zinc-200/80 bg-white/75 p-8 shadow-[0_8px_32px_-8px_rgba(9,9,11,0.08)] backdrop-blur-md"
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
            <p className="font-body text-body-sm text-on-surface-muted">
              Sign in with your email and password to access the studio.
            </p>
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
                className="w-full rounded-lg border border-border-hairline bg-white/90 px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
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
                className="w-full rounded-lg border border-border-hairline bg-white/90 px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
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
