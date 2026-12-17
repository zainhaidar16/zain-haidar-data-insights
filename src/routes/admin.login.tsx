import { ThemeToggle } from "@/components/portfolio/ThemeToggle";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { STUDIO_EASE } from "@/components/portfolio/EditorialMotion";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Zain Haidar Studio" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate({ to: "/admin" });
      }
    });
  }, [navigate]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      navigate({ to: "/admin" });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to sign in. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="sign-in relative flex min-h-screen items-center justify-center overflow-hidden bg-surface-secondary px-6 py-16">
      <div className="studio-login-theme">
        <ThemeToggle />
      </div>
      <motion.section
        initial={{ opacity: 0.9, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: STUDIO_EASE }}
        aria-labelledby="login-heading"
        className="relative z-10 flex w-full max-w-[420px] flex-col gap-6 rounded-xl border border-zinc-200/80 bg-white/75 p-8 shadow-[0_8px_32px_-8px_rgba(9,9,11,0.08)] backdrop-blur-md"
      >
        <div className="flex flex-col items-start gap-2">
          <Link to="/" aria-label="Zain Haidar, home">
            <img
              src="/brand/zain-haidar-logo.svg"
              alt="Zain HAIDAR"
              width="124"
              height="32"
              className="h-8 w-auto object-contain"
            />
          </Link>
          <span className="pt-1 font-mono text-mono-sm uppercase text-accent">
            Portfolio admin
          </span>
          <h1
            id="login-heading"
            className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg"
          >
            Sign in
          </h1>
          <p className="font-body text-body-sm text-on-surface-muted">
            Manage your portfolio and enquiries.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          aria-busy={loading}
          className="flex flex-col gap-4"
        >
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md font-medium text-on-surface">
              Email address
            </span>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-border-hairline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-password"
              className="font-label text-label-md font-medium text-on-surface"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-border-hairline bg-surface py-2.5 pl-3.5 pr-16 font-body text-body-md text-on-surface focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 rounded px-2 py-1 font-mono text-mono-sm text-on-surface-muted transition-colors hover:text-on-surface"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-on-error-container/30 bg-error-container px-3.5 py-2.5 font-body text-body-sm text-on-error-container"
            >
              {error}
            </div>
          )}

          <motion.button
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={loading}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90 disabled:opacity-60"
          >
            {loading && (
              <Loader2 size={17} className="animate-spin" aria-hidden="true" />
            )}
            <span>{loading ? "Signing in…" : "Sign in"}</span>
          </motion.button>
        </form>

        <div className="flex flex-col items-center gap-2 border-t border-border-hairline pt-4 text-center">
          <p className="font-body text-body-sm text-on-surface-muted">
            Access is limited to the website administrator.
          </p>
          <Link
            to="/"
            className="font-mono text-mono-sm text-on-surface-muted transition-colors hover:text-on-surface"
          >
            ← Back to website
          </Link>
        </div>
      </motion.section>
    </main>
  );
}
