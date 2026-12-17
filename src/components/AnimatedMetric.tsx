"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedMetricProps {
  value: string;
  className?: string;
}

function parseMetric(raw: string): {
  prefix: string;
  num: number;
  decimals: number;
  suffix: string;
} | null {
  const match = raw.match(/^([^0-9.-]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const dotIdx = numStr.indexOf(".");
  const decimals = dotIdx >= 0 ? numStr.length - dotIdx - 1 : 0;
  return {
    prefix,
    num: parseFloat(numStr),
    decimals,
    suffix,
  };
}

/**
 * Smooth ease-out count-up when entering the viewport once.
 * Renders the exact real value during SSR and under reduced motion.
 */
export function AnimatedMetric({ value, className = "" }: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    setDisplay(value);
    const parsed = parseMetric(value);
    const el = ref.current;
    if (!parsed || !el || hasAnimated.current) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;
    const runCountUp = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const duration = 340;
      const start = performance.now();
      const startVal = parsed.num * 0.72;

      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        // Cubic ease-out from 72% -> 100% for snappy, accurate-feeling motion
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startVal + (parsed.num - startVal) * eased;
        setDisplay(
          `${parsed.prefix}${current.toFixed(parsed.decimals)}${parsed.suffix}`
        );
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runCountUp();
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {display}
    </span>
  );
}
