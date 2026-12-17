import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const getMotionPreference = () => window.matchMedia(motionQuery).matches;
const getServerMotionPreference = () => false;

// Server and first client render must agree on which elements exist.
// React applies the device preference immediately after hydration.
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );
}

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
    if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightColor = variant === "dark" ? "rgba(255, 73, 41, 0.14)" : "rgba(255, 73, 41, 0.08)";

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const baseStyles =
    variant === "dark"
      ? "bg-zinc-900/70 backdrop-blur-md border border-white/10 hover:border-accent/50"
      : "bg-white/75 backdrop-blur-md border border-zinc-200/80 hover:border-accent/40 hover:shadow-[0_12px_32px_-12px_rgba(255,73,41,0.16)]";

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

/** 2px Vermilion reading/scroll progress hairline pinned below sticky header. */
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
      className="pointer-events-none reading-progress fixed left-0 right-0 z-50 h-[2px] bg-accent"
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
      initial={{ opacity: 0.88, y: Math.min(y, 14) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={STUDIO_VIEWPORT}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.18), ease: STUDIO_EASE }}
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
