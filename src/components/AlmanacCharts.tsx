"use client";

import React, { useEffect, useRef, useState } from "react";
import type { ChartSeriesPoint, ConfusionMatrixData } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY } from "@/data/i18n";

function useChartInView() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, inView };
}

interface GroupedBarProps {
  title: string;
  subtitle: string;
  unit: string;
  maxValue: number;
  baselineLabel: string;
  finalLabel: string;
  bars: {
    metric: string;
    baseline: number;
    final: number;
  }[];
}

/**
 * Almanac-styled inline SVG grouped horizontal bar chart.
 * Smoothly animates bar growth on scroll and supports interactive row focus on hover.
 */
export function AlmanacGroupedBarChart({
  title,
  subtitle,
  unit,
  maxValue,
  baselineLabel,
  finalLabel,
  bars,
}: GroupedBarProps) {
  const { ref, inView } = useChartInView();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const rowHeight = 64;
  const topPad = 10;
  const bottomPad = 28;
  const leftPad = 4;
  const rightPad = 92;
  const chartW = 664;
  const totalW = leftPad + chartW + rightPad;
  const totalH = topPad + bars.length * rowHeight + bottomPad;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => ({
    frac: f,
    val:
      maxValue <= 1
        ? (f * maxValue).toFixed(2)
        : Math.round(f * maxValue).toString(),
    x: leftPad + f * chartW,
  }));

  const formatVal = (v: number) => {
    const numStr =
      maxValue <= 1 ? v.toFixed(3) : v >= 100 ? v.toFixed(1) : v.toFixed(2);
    return `${numStr}${unit}`;
  };

  return (
    <figure
      ref={ref}
      className={`chart-block ${inView ? "chart-block--in" : ""}`}
    >
      <div className="chart-block__head">
        <div>
          <figcaption className="chart-block__title">{title}</figcaption>
          <p className="chart-block__sub">{subtitle}</p>
        </div>
        <div className="chart-legend" aria-label="Chart series legend">
          <span className="chart-legend__item">
            <span
              className="chart-legend__swatch chart-legend__swatch--muted"
              aria-hidden="true"
            />
            <span>{baselineLabel}</span>
          </span>
          <span className="chart-legend__item">
            <span
              className="chart-legend__swatch chart-legend__swatch--accent"
              aria-hidden="true"
            />
            <span>{finalLabel}</span>
          </span>
        </div>
      </div>

      <svg
        className="almanac-svg"
        viewBox={`0 0 ${totalW} ${totalH}`}
        role="img"
        aria-label={title}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {ticks.map((t) => (
          <g key={t.frac}>
            <line
              x1={t.x}
              y1={topPad}
              x2={t.x}
              y2={totalH - bottomPad}
              className="svg-grid"
            />
            <text
              x={t.x}
              y={totalH - bottomPad + 20}
              textAnchor={
                t.frac === 0 ? "start" : t.frac === 1 ? "end" : "middle"
              }
              className="svg-axis-num"
            >
              {t.val}
              {unit}
            </text>
          </g>
        ))}

        {bars.map((b, i) => {
          const y = topPad + i * rowHeight;
          const baseW = Math.max(3, (b.baseline / maxValue) * chartW);
          const finalW = Math.max(3, (b.final / maxValue) * chartW);
          const isDimmed = hoveredIdx !== null && hoveredIdx !== i;
          const isFocused = hoveredIdx === i;

          return (
            <g
              key={b.metric}
              className={`svg-row-group ${isDimmed ? "svg-row-group--dim" : ""} ${isFocused ? "svg-row-group--focus" : ""}`}
              onMouseEnter={() => setHoveredIdx(i)}
            >
              {/* Invisible hit area for smooth row hovering */}
              <rect
                x={0}
                y={y - 2}
                width={totalW}
                height={rowHeight - 6}
                fill="transparent"
              />
              <text
                x={leftPad}
                y={y + 13}
                className="svg-label svg-label--strong"
              >
                {b.metric}
              </text>
              <rect
                x={leftPad}
                y={y + 20}
                width={baseW}
                height={12}
                rx={4}
                className="svg-bar svg-bar--muted"
                style={{ transitionDelay: `${i * 55}ms` }}
              />
              <text
                x={leftPad + baseW + 8}
                y={y + 30}
                className="svg-val--muted"
              >
                {formatVal(b.baseline)}
              </text>

              <rect
                x={leftPad}
                y={y + 36}
                width={finalW}
                height={12}
                rx={4}
                className="svg-bar svg-bar--accent"
                style={{ transitionDelay: `${i * 55 + 70}ms` }}
              />
              <text
                x={leftPad + finalW + 8}
                y={y + 46}
                className="svg-val--ink"
              >
                {formatVal(b.final)}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

interface SingleSeriesBarProps {
  title: string;
  subtitle: string;
  unit: string;
  maxValue: number;
  points: ChartSeriesPoint[];
}

/**
 * Single-series horizontal bar chart with smooth reveal and hover row emphasis.
 */
export function AlmanacSeriesBarChart({
  title,
  subtitle,
  unit,
  maxValue,
  points,
}: SingleSeriesBarProps) {
  const { ref, inView } = useChartInView();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const rowHeight = 50;
  const topPad = 10;
  const bottomPad = 28;
  const leftPad = 4;
  const rightPad = 100;
  const chartW = 656;
  const totalW = leftPad + chartW + rightPad;
  const totalH = topPad + points.length * rowHeight + bottomPad;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => ({
    frac: f,
    val:
      maxValue <= 1
        ? (f * maxValue).toFixed(2)
        : Number.isInteger(f * maxValue)
          ? String(Math.round(f * maxValue))
          : (f * maxValue).toFixed(1),
    x: leftPad + f * chartW,
  }));

  const formatVal = (v: number) => {
    const numStr =
      maxValue <= 1 ? v.toFixed(3) : v >= 100 ? v.toFixed(1) : v.toFixed(2);
    return `${numStr}${unit}`;
  };

  return (
    <figure
      ref={ref}
      className={`chart-block ${inView ? "chart-block--in" : ""}`}
    >
      <div className="chart-block__head">
        <div>
          <figcaption className="chart-block__title">{title}</figcaption>
          <p className="chart-block__sub">{subtitle}</p>
        </div>
      </div>

      <svg
        className="almanac-svg"
        viewBox={`0 0 ${totalW} ${totalH}`}
        role="img"
        aria-label={title}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {ticks.map((t) => (
          <g key={t.frac}>
            <line
              x1={t.x}
              y1={topPad}
              x2={t.x}
              y2={totalH - bottomPad}
              className="svg-grid"
            />
            <text
              x={t.x}
              y={totalH - bottomPad + 20}
              textAnchor={
                t.frac === 0 ? "start" : t.frac === 1 ? "end" : "middle"
              }
              className="svg-axis-num"
            >
              {t.val}
            </text>
          </g>
        ))}

        {points.map((pt, i) => {
          const y = topPad + i * rowHeight;
          const barW = Math.max(3, (pt.value / maxValue) * chartW);
          const isDimmed = hoveredIdx !== null && hoveredIdx !== i;
          const isFocused = hoveredIdx === i;

          return (
            <g
              key={pt.label}
              className={`svg-row-group ${isDimmed ? "svg-row-group--dim" : ""} ${isFocused ? "svg-row-group--focus" : ""}`}
              onMouseEnter={() => setHoveredIdx(i)}
            >
              <rect
                x={0}
                y={y - 2}
                width={totalW}
                height={rowHeight - 6}
                fill="transparent"
              />
              <text
                x={leftPad}
                y={y + 14}
                className={
                  pt.highlight ? "svg-label svg-label--strong" : "svg-label"
                }
              >
                {pt.label}
              </text>
              <rect
                x={leftPad}
                y={y + 20}
                width={barW}
                height={14}
                rx={4}
                className={`svg-bar ${pt.highlight ? "svg-bar--accent" : "svg-bar--muted"}`}
                style={{ transitionDelay: `${i * 55}ms` }}
              />
              <text
                x={leftPad + barW + 8}
                y={y + 32}
                className={pt.highlight ? "svg-val--ink" : "svg-val--muted"}
              >
                {formatVal(pt.value)}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function ConfusionMatrixBlock({ data }: { data: ConfusionMatrixData }) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].detail;

  const renderMatrix = (
    heading: string,
    values: [number, number, number, number],
    accentFinal: boolean
  ) => {
    const [tn, fp, fn, tp] = values;
    return (
      <div className="cm-panel">
        <div className="cm-panel__title">{heading}</div>
        <table className="cm-table">
          <thead>
            <tr>
              <th scope="col">{t.cmCorner}</th>
              <th scope="col" className="num">
                {t.cmPredPrefix} {data.labels[0]}
              </th>
              <th scope="col" className="num">
                {t.cmPredPrefix} {data.labels[1]}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                {t.cmActualPrefix} {data.labels[0]}
              </td>
              <td className="num cm-cell">{tn} (TN)</td>
              <td className="num cm-cell cm-muted">{fp} (FP)</td>
            </tr>
            <tr>
              <td>
                {t.cmActualPrefix} {data.labels[1]}
              </td>
              <td className="num cm-cell cm-muted">{fn} (FN)</td>
              <td
                className={
                  accentFinal ? "num cm-cell cm-accent" : "num cm-cell"
                }
              >
                {tp} (TP)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="cm-wrap">
      <div className="chart-block__head">
        <div>
          <h3 className="chart-block__title">{data.title}</h3>
          <p className="chart-block__sub">{data.caption}</p>
        </div>
      </div>
      <div className="cm-grid">
        {data.baseline && renderMatrix(t.cmBaseline, data.baseline, false)}
        {renderMatrix(t.cmFinal, data.final, true)}
      </div>
    </div>
  );
}
