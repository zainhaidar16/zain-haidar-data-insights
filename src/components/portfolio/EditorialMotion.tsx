import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

export const STUDIO_EASE = [0.2, 0, 0, 1] as const;
export const EDITORIAL_EASE = STUDIO_EASE;

export const STUDIO_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

/** Presentation-layer normalizer for Power BI terminology (never mutates backend data). */
export function normalizePowerBi(value?: string | null): string {
  if (!value) return "";
  return value.replace(/\bMicrosoft\s+Power\s+BI\b/gi, "Power BI");
}

/** Subtle ambient radial gradient (#EFF6FF / #F4F4F5) so frosted glass cards catch light & depth. */
export function AmbientGlassBackdrop({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  if (variant === "dark") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.55) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(96, 165, 250, 0.4) 0%, transparent 70%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-90 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(239, 246, 255, 0.95) 0%, rgba(244, 244, 245, 0.6) 45%, transparent 75%)",
        }}
      />
      <div
        className="absolute -right-32 top-1/3 h-80 w-80 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, rgba(239, 246, 255, 0.4) 50%, transparent 75%)",
        }}
      />
    </div>
  );
}

/** Reusable cursor-tracking Precision Cobalt spotlight wrapper with frosted glassmorphism & tactile lift. */
export function SpotlightCard({
  children,
  className = "",
  variant = "light",
  disableLift = false,
}: {
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark";
  disableLift?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightColor =
    variant === "dark" ? "rgba(96, 165, 250, 0.14)" : "rgba(37, 99, 235, 0.08)";

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const baseStyles =
    variant === "dark"
      ? "bg-zinc-900/70 backdrop-blur-md border border-white/10 hover:border-accent/50"
      : "bg-white/75 backdrop-blur-md border border-zinc-200/80 hover:border-accent/40 hover:shadow-[0_12px_32px_-12px_rgba(37,99,235,0.16)]";

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={disableLift || prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: STUDIO_EASE }}
      className={`group/spotlight relative overflow-hidden rounded-xl transition-[border-color,box-shadow] duration-200 ${baseStyles} ${className}`}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background }}
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        />
      )}
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
}

/** 2px Precision Cobalt (#2563EB) reading/scroll progress hairline pinned below sticky header. */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed left-0 right-0 top-16 z-50 h-[2px] bg-accent"
    />
  );
}

/** Architectural 1px divider that draws left-to-right on scroll into view. */
export function SectionDivider({ className = "mb-8" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return <div aria-hidden="true" className={`h-px w-full bg-border-hairline ${className}`} />;
  }
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={STUDIO_VIEWPORT}
      transition={{ duration: 0.45, ease: STUDIO_EASE }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-border-hairline ${className}`}
    />
  );
}

interface FadeUpProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function FadeUp({ children, delay = 0, y = 18, className = "", ...rest }: FadeUpProps) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={STUDIO_VIEWPORT}
      transition={{ duration: 0.45, delay, ease: STUDIO_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Subtle scroll-linked parallax + gentle scale for the Home hero dashboard frame. */
export function HeroShowcaseParallax({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.985, 1, 0.99]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReducedMotion ? undefined : { y, scale }}>{children}</motion.div>
    </div>
  );
}

export function KpiCounter({
  target,
  suffix = "",
  className = "",
}: {
  target: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 600;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
      {suffix}
    </span>
  );
}
