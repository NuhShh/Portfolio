"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Bulletproof subtle editorial reveal:
 * - Immediately shows any content already near/above the viewport (including anchor jumps)
 * - Listens to both IntersectionObserver AND passive scroll so fast jumps never leave blank gaps
 * - Respects prefers-reduced-motion
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setVisible(true);
      return;
    }

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      // Reveal if entering viewport OR already scrolled past above it
      if (rect.top <= window.innerHeight * 1.08) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );

    const onScroll = () => {
      if (checkPosition()) {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("hashchange", onScroll);
      }
    };

    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal--visible" : ""} ${className}`.trim()}
      style={delay > 0 ? { transitionDelay: `${Math.min(delay, 160)}ms` } : undefined}
    >
      {children}
    </div>
  );
}
