"use client";

import React, { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

/**
 * Lightweight interactive Data-Node Field for the Hero background.
 * - Combines an aligned scientific dot-lattice with slowly drifting graph nodes
 * - Responds subtly to cursor movement with chromatic magenta highlights & connections
 * - Pauses automatically when scrolled off-screen and renders statically under reduced motion
 */
export function HeroDataField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mq.matches;
    let isVisible = true;
    let rafId = 0;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const seedNodes = (w: number, h: number) => {
      const count = Math.min(34, Math.max(16, Math.round((w * h) / 28000)));
      const next: NodePoint[] = [];
      for (let i = 0; i < count; i++) {
        // Deterministic golden-ratio spread so initial layout is balanced on every load
        const fx = ((i * 0.61803398875) % 1) * 0.92 + 0.04;
        const fy = ((i + 0.5) / count) * 0.88 + 0.06;
        const angle = i * 2.39996;
        const speed = 0.14 + (i % 4) * 0.04;
        next.push({
          x: fx * w,
          y: fy * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i % 5 === 0 ? 2.4 : 1.7,
        });
      }
      nodes = next;
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      seedNodes(width, height);
      drawFrame(false);
    };

    const drawFrame = (advance: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Aligned scientific dot-lattice (fades gently across center-left text zone)
      const gridStep = width < 768 ? 44 : 40;
      const offsetX = (width % gridStep) / 2;
      const offsetY = (height % gridStep) / 2;
      const cursorRadius = 175;

      for (let gx = offsetX; gx <= width; gx += gridStep) {
        for (let gy = offsetY; gy <= height; gy += gridStep) {
          let alpha = 0.14;
          let r = 1.1;
          let accentMix = 0;

          if (pointer.active) {
            const dx = gx - pointer.x;
            const dy = gy - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < cursorRadius) {
              const t = 1 - dist / cursorRadius;
              accentMix = t * t;
              r = 1.1 + accentMix * 1.6;
              alpha = 0.14 + accentMix * 0.42;
            }
          }

          ctx.beginPath();
          ctx.arc(gx, gy, r, 0, Math.PI * 2);
          if (accentMix > 0.08) {
            ctx.fillStyle = `rgba(163, 28, 84, ${alpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(24, 30, 40, ${alpha.toFixed(3)})`;
          }
          ctx.fill();
        }
      }

      // 2. Advance slow-drifting graph nodes
      if (advance && !reducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 16 || n.x > width - 16) n.vx *= -1;
          if (n.y < 16 || n.y > height - 16) n.vy *= -1;
          n.x = Math.max(12, Math.min(width - 12, n.x));
          n.y = Math.max(12, Math.min(height - 12, n.y));
        }
      }

      // 3. Draw subtle node-to-node graph edges
      const linkDist = width < 768 ? 115 : 145;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist >= linkDist) continue;

          const baseAlpha = (1 - dist / linkDist) * 0.14;
          let nearCursor = 0;
          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5;
            const my = (a.y + b.y) * 0.5;
            const pDist = Math.hypot(mx - pointer.x, my - pointer.y);
            if (pDist < cursorRadius) {
              nearCursor = Math.pow(1 - pDist / cursorRadius, 2);
            }
          }

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          if (nearCursor > 0.05) {
            ctx.strokeStyle = `rgba(163, 28, 84, ${(baseAlpha + nearCursor * 0.24).toFixed(3)})`;
          } else {
            ctx.strokeStyle = `rgba(24, 30, 40, ${baseAlpha.toFixed(3)})`;
          }
          ctx.stroke();
        }
      }

      // 4. Cursor-to-node delicate connection filaments + node dots
      for (const n of nodes) {
        let near = 0;
        if (pointer.active) {
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist < cursorRadius) {
            near = Math.pow(1 - dist / cursorRadius, 1.8);
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(163, 28, 84, ${(near * 0.28).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + near * 1.4, 0, Math.PI * 2);
        if (near > 0.06) {
          ctx.fillStyle = `rgba(163, 28, 84, ${(0.28 + near * 0.55).toFixed(3)})`;
        } else {
          ctx.fillStyle = "rgba(24, 30, 40, 0.24)";
        }
        ctx.fill();
      }
    };

    const loop = () => {
      if (!isVisible || reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (reducedMotion) {
        drawFrame(false);
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      if (reducedMotion) {
        drawFrame(false);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        drawFrame(false);
      } else {
        startLoop();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(parent);

    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true });
    mq.addEventListener("change", onMotionChange);

    resize();
    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}
