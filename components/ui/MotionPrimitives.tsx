"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MotionConfig,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Unified Lenis smooth-scroll + GSAP ScrollTrigger synchronization.
 * Respects prefers-reduced-motion and cleans up completely on unmount.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function AppMotionProvider({ children }: { children: ReactNode }) {
  return <SmoothScrollProvider>{children}</SmoothScrollProvider>;
}

export const EASE_LUX = [0.22, 1, 0.36, 1] as const;

/**
 * Hook that guarantees every element becomes visible reliably:
 * 1. Triggers when entering viewport (useInView with amount: "some")
 * 2. Also checks bounding rect immediately on mount/scroll (handles fast scroll & route restore)
 * 3. Includes a progressive-enhancement fallback so content can NEVER remain permanently invisible.
 */
function useReliableReveal(
  ref: React.RefObject<HTMLElement | null>,
  fallbackMs = 900
) {
  const inView = useInView(ref, { once: true, amount: "some" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (inView || visible) return;

    const el = ref.current;
    if (!el) return;

    const revealNow = () => setVisible(true);

    const checkRect = () => {
      const r = el.getBoundingClientRect();
      const h = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < h * 1.1) {
        revealNow();
        return true;
      }
      return false;
    };

    const rafId = window.requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealNow();
        return;
      }
      checkRect();
    });

    const onScroll = () => {
      checkRect();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Safety fallback timer: ensure no element can ever get permanently trapped invisible
    const timer = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      const h = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < h * 1.35) {
        revealNow();
      }
    }, fallbackMs);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [inView, visible, ref, fallbackMs]);

  return inView || visible;
}

function useResponsiveOffset(desktopOffset: number, mobileOffset: number) {
  const [offset, setOffset] = useState(mobileOffset);
  useEffect(() => {
    const update = () => {
      setOffset(window.innerWidth >= 768 ? desktopOffset : mobileOffset);
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [desktopOffset, mobileOffset]);
  return offset;
}

/** Razor-thin brand-gradient scroll progress rail at top of viewport */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="bg-brand-gradient pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]"
    />
  );
}

/**
 * Safe word-by-word heading reveal.
 * Never clips at y: 110% inside overflow-hidden and never traps words at opacity: 0.
 */
export function SplitHeading({
  text,
  accentWord,
  className,
  accentClassName = "text-brand-gradient",
  delay = 0.06,
  as = "h1",
}: {
  text: string;
  accentWord?: string;
  className?: string;
  accentClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
}) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const revealed = useReliableReveal(containerRef, 600);
  const words = text.split(" ");
  const isHero = as === "h1";
  const shouldShow = isHero ? true : revealed;

  const isAccent = (word: string) => {
    if (!accentWord) return false;
    const cleaned = word.replace(/[.,!?]/g, "").toLowerCase();
    return accentWord
      .toLowerCase()
      .split(" ")
      .includes(cleaned);
  };

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={isHero ? { opacity: 0.01, y: 18 } : { opacity: 0, y: 20 }}
          animate={
            shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
          }
          transition={{
            duration: 0.65,
            delay: delay + Math.min(idx, 8) * 0.055,
            ease: EASE_LUX,
          }}
          aria-hidden="true"
          className={`inline-block mr-[0.26em] last:mr-0 will-change-transform ${
            isAccent(word) ? accentClassName : ""
          }`}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

interface DirectionalRevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  distance?: number;
  mobileDistance?: number;
  duration?: number;
}

/** Smooth Left-to-Right reveal (safe progressive fallback, reduced distance on mobile) */
export function RevealFromLeft({
  children,
  delay = 0,
  distance = 58,
  mobileDistance = 18,
  duration = 0.82,
  className,
  ...rest
}: DirectionalRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableReveal(ref);
  const dx = useResponsiveOffset(distance, mobileDistance);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -dx }}
      animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -dx }}
      transition={{ duration, delay, ease: EASE_LUX }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Smooth Right-to-Left reveal (safe progressive fallback, reduced distance on mobile) */
export function RevealFromRight({
  children,
  delay = 0,
  distance = 58,
  mobileDistance = 18,
  duration = 0.82,
  className,
  ...rest
}: DirectionalRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableReveal(ref);
  const dx = useResponsiveOffset(distance, mobileDistance);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: dx }}
      animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: dx }}
      transition={{ duration, delay, ease: EASE_LUX }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Smooth upward fade reveal */
export function RevealFromBottom({
  children,
  delay = 0,
  distance = 28,
  duration = 0.72,
  className,
  ...rest
}: Omit<DirectionalRevealProps, "mobileDistance">) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableReveal(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: distance }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{ duration, delay, ease: EASE_LUX }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface FadeInViewProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
}

export function FadeInView({
  children,
  delay = 0,
  yOffset = 22,
  className,
  ...rest
}: FadeInViewProps) {
  return (
    <RevealFromBottom
      delay={delay}
      distance={yOffset}
      duration={0.68}
      className={className}
      {...rest}
    >
      {children}
    </RevealFromBottom>
  );
}

export function HeroReveal({
  children,
  delay = 0,
  yOffset = 18,
  className,
}: {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, delay, ease: EASE_LUX }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageReveal({
  children,
  delay = 0.08,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableReveal(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.94, y: 16 }
      }
      transition={{ duration: 0.85, delay, ease: EASE_LUX }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Staggered entrance container for sibling cards/items */
export function StaggerContainer({
  children,
  stagger = 0.1,
  className,
}: {
  children: ReactNode;
  stagger?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableReveal(ref);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: 0.06 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  direction = "up",
  className,
}: {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  className?: string;
}) {
  const offset =
    direction === "left"
      ? { x: -32, y: 0 }
      : direction === "right"
        ? { x: 32, y: 0 }
        : { x: 0, y: 22 };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...offset },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.68, ease: EASE_LUX },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * GSAP ScrollTrigger parallax zoom image container.
 * Uses subtle scrub ONLY (never hides content with opacity: 0 or permanent clip-path).
 */
export function ScrollScrubImage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { scale: 1.09, yPercent: -3 },
        {
          scale: 1.0,
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`overflow-hidden rounded-[28px] ${className ?? ""}`}
    >
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

export function ClipReveal({
  children,
  delay = 0.06,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReliableReveal(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: "inset(8% 0% 8% 0% round 24px)" }}
      animate={
        visible
          ? { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }
          : { opacity: 0, clipPath: "inset(8% 0% 8% 0% round 24px)" }
      }
      transition={{ duration: 0.85, delay, ease: EASE_LUX }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  offset = 24,
  className,
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
