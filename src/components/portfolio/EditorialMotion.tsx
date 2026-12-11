import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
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

  const y = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.985, 1, 0.99]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReducedMotion ? undefined : { y, scale }}>
        {children}
      </motion.div>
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
