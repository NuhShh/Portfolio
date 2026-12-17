"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play } from "lucide-react";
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
  children?: React.ReactNode;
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
 * Interactive above-the-fold pipeline showcase player:
 * - Pairs project context (children) beside a laptop-sized 16:9 HyperFrames video
 * - Autoplays smoothly while visible, supports Play/Pause + Fullscreen
 * - Syncs active highlight across the 4 clickable stage cards directly underneath
 */
export function PipelineVideo({
  mp4,
  poster,
  title,
  caption,
  stages = [],
  children,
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
      const cur = v.currentTime || 0;
      setProgress(Math.min(1, Math.max(0, cur / dur)));
      setActiveStage(getStageIndex(cur, stages.length));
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

  const handleFullscreen = () => {
    const v = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!v) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    } else if (v.webkitEnterFullscreen) {
      v.webkitEnterFullscreen();
    }
  };

  const playerMarkup = (
    <figure className="pipeline-film pipeline-film--hero">
      <div className="pipeline-film__stage">
        <div className="pipeline-film__bar pipeline-film__bar--hero">
          <div className="pipeline-film__title-wrap">
            <span className="pipeline-film__dot" aria-hidden="true" />
            <span className="pipeline-film__title pipeline-film__title--hero">
              {title}
            </span>
          </div>

          <div className="pipeline-film__actions">
            {!reducedMotion && (
              <button
                type="button"
                className="pipeline-film__ctrl"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
              >
                {userPaused ? (
                  <>
                    <Play size={14} aria-hidden="true" />
                    <span>{t.play}</span>
                  </>
                ) : (
                  <>
                    <Pause size={14} aria-hidden="true" />
                    <span>{t.pause}</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              className="pipeline-film__ctrl pipeline-film__ctrl--icon"
              onClick={handleFullscreen}
              aria-label={t.fullscreen}
              title={t.fullscreen}
            >
              <Maximize2 size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pipeline-film__frame pipeline-film__frame--hero">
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
      </div>

      <figcaption className="pipeline-film__caption pipeline-film__caption--hero">
        {caption}
      </figcaption>
    </figure>
  );

  return (
    <div ref={containerRef} className="pipeline-interactive">
      {children ? (
        <div className="case-hero__split">
          <div className="case-hero__info">{children}</div>
          <div className="case-hero__media hero-enter hero-enter--card">
            {playerMarkup}
          </div>
        </div>
      ) : (
        playerMarkup
      )}

      {stages.length > 0 && (
        <ol
          className="pipeline-strip pipeline-strip--light"
          aria-label="Interactive pipeline steps"
        >
          {stages.map((st, idx) => {
            const isActive = idx === activeStage;
            return (
              <li key={st.stage} className="pipeline-strip__item">
                <button
                  type="button"
                  onClick={() => handleSeekStage(idx)}
                  className={`pipeline-strip__step pipeline-strip__step--light ${
                    isActive ? "pipeline-strip__step--light-active" : ""
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span className="pipeline-strip__head">
                    <span className="pipeline-strip__num">0{idx + 1}</span>
                    <span className="pipeline-strip__name">{st.stage}</span>
                  </span>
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
