"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY } from "@/data/i18n";

interface PipelineStageItem {
  stage: string;
  method: string;
}

interface PipelineVideoProps {
  mp4: string;
  poster: string;
  title: string;
  caption: string;
  stages?: PipelineStageItem[];
}

/**
 * Timestamps matching the 4 visual beats in each 10.2s HyperFrames scene:
 * Stage 0: 0.0 - 2.2s | Stage 1: 2.2 - 5.0s | Stage 2: 5.0 - 7.8s | Stage 3: 7.8 - 10.2s
 */
const STAGE_STARTS = [0, 2.2, 5.0, 7.8];
const STAGE_SEEKS = [0.7, 2.9, 5.6, 8.2];

function getStageIndex(time: number, count: number): number {
  if (count <= 0) return 0;
  for (let i = STAGE_STARTS.length - 1; i >= 0; i--) {
    if (time >= STAGE_STARTS[i]) {
      return Math.min(i, count - 1);
    }
  }
  return 0;
}

/**
 * Interactive pipeline illustration player:
 * - Autoplays smoothly while in viewport, pauses off-screen and under reduced motion
 * - No hover-freeze (pointer hovering never interrupts playback)
 * - Syncs active highlight across the 4 stage cards and lets users click any stage to jump
 */
export function PipelineVideo({
  mp4,
  poster,
  title,
  caption,
  stages = [],
}: PipelineVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const { lang } = useLanguage();
  const t = UI_COPY[lang].detail;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = isVisible && !userPaused && !reducedMotion;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (shouldPlay) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [shouldPlay]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const syncState = () => {
      const dur = v.duration && Number.isFinite(v.duration) ? v.duration : 10.2;
      const t = v.currentTime || 0;
      setProgress(Math.min(1, Math.max(0, t / dur)));
      setActiveStage(getStageIndex(t, stages.length));
    };

    let rafId = 0;
    const tick = () => {
      syncState();
      if (shouldPlay) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    v.addEventListener("timeupdate", syncState);
    v.addEventListener("seeked", syncState);
    if (shouldPlay) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      v.removeEventListener("timeupdate", syncState);
      v.removeEventListener("seeked", syncState);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldPlay, stages.length]);

  const handleSeekStage = (index: number) => {
    const v = videoRef.current;
    const targetTime = STAGE_SEEKS[index] ?? 0;
    setActiveStage(index);
    if (!v) return;
    const dur = v.duration && Number.isFinite(v.duration) ? v.duration : 10.2;
    v.currentTime = Math.min(targetTime, Math.max(0, dur - 0.1));
    setProgress(Math.min(1, v.currentTime / dur));
    if (!reducedMotion && userPaused) {
      setUserPaused(false);
    }
  };

  return (
    <div ref={containerRef} className="pipeline-interactive">
      <figure className="pipeline-film">
        <div className="pipeline-film__bar">
          <div className="pipeline-film__title">{title}</div>
          {!reducedMotion && (
            <button
              type="button"
              className="btn btn--compact btn--on-ink"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
            >
              {userPaused ? (
                <>
                  <Play size={16} aria-hidden="true" />
                  <span>{t.play}</span>
                </>
              ) : (
                <>
                  <Pause size={16} aria-hidden="true" />
                  <span>{t.pause}</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="pipeline-film__frame">
          <video
            ref={videoRef}
            className="pipeline-film__video"
            src={mp4}
            poster={poster}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            aria-label={title}
          />
          <div className="pipeline-film__progress-track" aria-hidden="true">
            <div
              className="pipeline-film__progress-fill"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        <figcaption className="pipeline-film__caption">{caption}</figcaption>
      </figure>

      {stages.length > 0 && (
        <ol className="pipeline-strip" aria-label="Interactive pipeline steps">
          {stages.map((st, idx) => {
            const isActive = idx === activeStage;
            return (
              <li key={st.stage} className="pipeline-strip__item">
                <button
                  type="button"
                  onClick={() => handleSeekStage(idx)}
                  className={`pipeline-strip__step ${isActive ? "pipeline-strip__step--active" : ""}`}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span className="pipeline-strip__name">{st.stage}</span>
                  <span className="pipeline-strip__method">{st.method}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
