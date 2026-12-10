import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";

export const EDITORIAL_EASE = [0.2, 0, 0, 1] as const;

export const EDITORIAL_VIEWPORT = {
  once: true,
  margin: "-80px",
} as const;

/** Presentation-layer normalizer for Power BI terminology (never mutates backend data). */
export function normalizePowerBi(value?: string | null): string {
  if (!value) return "";
  return value.replace(/\bMicrosoft\s+Power\s+BI\b/gi, "Power BI");
}

export function SectionDivider({ className = "mb-8" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-outline ${className}`}
    />
  );
}

interface FadeUpProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function FadeUp({
  children,
  delay = 0,
  y = 16,
  className = "",
  ...rest
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{ duration: 0.4, delay, ease: EDITORIAL_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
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
    const duration = 650;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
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

export function HeroAmbientLayer() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    if (!mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 24;
      const ny = (e.clientY / window.innerHeight - 0.5) * 16;
      mouseX.set(-nx);
      mouseY.set(-ny);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <>
      <div
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <motion.svg
        style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
        className="pointer-events-none absolute right-0 top-10 h-[340px] w-[680px] max-w-full opacity-25"
        viewBox="0 0 680 340"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M20 290 C 120 265, 180 210, 260 220 C 340 230, 410 140, 490 125 C 570 110, 620 55, 665 35"
          stroke="#B45309"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: EDITORIAL_EASE }}
        />
        <motion.circle
          cx="260"
          cy="220"
          r="3.5"
          fill="#B45309"
          initial={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.6, ease: EDITORIAL_EASE }}
        />
        <motion.circle
          cx="490"
          cy="125"
          r="3.5"
          fill="#B45309"
          initial={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 1.0, ease: EDITORIAL_EASE }}
        />
        <motion.circle
          cx="665"
          cy="35"
          r="3.5"
          fill="#B45309"
          initial={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 1.35, ease: EDITORIAL_EASE }}
        />
      </motion.svg>
    </>
  );
}
