"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const MOTION_SPRINGS = {
  snappy: { type: "spring" as const, stiffness: 420, damping: 30 },
  smooth: { type: "spring" as const, stiffness: 260, damping: 26 },
};

/**
 * Smooth entrance wrapper for every page / route change.
 * GPU-only (opacity + transform) and respects prefers-reduced-motion.
 */
export function PageReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Word-by-word staggered text reveal inspired by modern SaaS dashboards.
 */
export function AnimatedHeading({
  text,
  className = "",
  as = "h1",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = motion[as];

  if (reduce) {
    return as === "h1" ? (
      <h1 className={className}>{text}</h1>
    ) : as === "h2" ? (
      <h2 className={className}>{text}</h2>
    ) : (
      <h3 className={className}>{text}</h3>
    );
  }

  return (
    <Tag
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.045, delayChildren: delay },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="inline-block me-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Staggered grid/list container so child MotionCards cascade in sequentially.
 */
export function StaggerGrid({
  children,
  className = "",
  delay = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06, delayChildren: delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Card with cascading entrance + subtle hover lift (whileHover y: -3).
 */
export function MotionCard({
  children,
  className = "",
  hoverLift = true,
}: {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={
        reduce
          ? undefined
          : {
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
              },
            }
      }
      whileHover={hoverLift && !reduce ? { y: -3 } : undefined}
      transition={MOTION_SPRINGS.snappy}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth GPU count-up animation for KPI numbers, GPA, and percentages.
 */
export function CountUpNumber({
  value,
  decimals = 0,
  suffix = "",
  prefix = "",
  duration = 700,
  className = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    let start: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration, reduce]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();
  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * GPU-accelerated horizontal progress bar (animates scaleX only).
 */
export function AnimatedBar({
  percent,
  color = "#0EA5E9",
  trackClassName = "bg-[#E0F2FE]",
  heightClassName = "h-2",
  delay = 0.15,
}: {
  percent: number;
  color?: string;
  trackClassName?: string;
  heightClassName?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div className={`w-full rounded-full overflow-hidden ${trackClassName} ${heightClassName}`}>
      <motion.div
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: clamped / 100 }}
        transition={reduce ? { duration: 0 } : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: color, transformOrigin: "left" }}
        className="w-full h-full rounded-full rtl:origin-right"
      />
    </div>
  );
}
