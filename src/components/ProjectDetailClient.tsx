"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LetterFooter, Masthead } from "@/components/Chrome";
import {
  AlmanacGroupedBarChart,
  AlmanacSeriesBarChart,
  ConfusionMatrixBlock,
} from "@/components/AlmanacCharts";
import { PipelineVideo } from "@/components/PipelineVideo";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { getPortfolioContent } from "@/data/i18n";

export function ProjectDetailClient({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const { projects, ui } = getPortfolioContent(lang);

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIdx] ?? projects[0];
  const prevProject =
    projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const t = ui.detail;

  return (
    <>
      <Masthead isDetail />
      <main id="main">
        {/* 1. Above-the-Fold Hero + HyperFrames Pipeline Video Showcase */}
        <section className="case-hero" aria-labelledby="case-title">
          <div className="container case-hero__content">
            <Link
              href="/#projects"
              className="case-hero__back hero-enter hero-enter--1"
            >
              <ArrowLeft
                size={16}
                className="case-hero__back-arrow"
                aria-hidden="true"
              />
              <span>{t.allProjects}</span>
            </Link>

            <PipelineVideo
              mp4={project.animation.mp4}
              poster={project.animation.poster}
              title={project.animation.title}
              caption={project.animation.caption}
              stages={project.pipeline.stages}
            >
              <h1
                id="case-title"
                className="case-hero__title hero-enter hero-enter--2"
              >
                {project.title}
              </h1>
              <p className="case-hero__lead hero-enter hero-enter--3">
                {project.cardSummary}
              </p>

              <div className="case-hero__statbox case-hero__statbox--inline hero-enter hero-enter--4">
                <span className="case-hero__stat-val">
                  {project.headlineMetric.value}
                </span>
                <div className="case-hero__stat-meta">
                  <span className="case-hero__stat-label">
                    {project.headlineMetric.label}
                  </span>
                  <span className="case-hero__stat-ctx">
                    {project.headlineMetric.context}
                  </span>
                </div>
              </div>

              <p className="case-hero__tools-line hero-enter hero-enter--4">
                {project.tools.join(" · ")}
              </p>
            </PipelineVideo>
          </div>
        </section>

        {/* 3. Problem & Dataset */}
        <section
          className="detail-section section--dotgrid"
          aria-labelledby="context-heading"
        >
          <div className="container detail-grid">
            <div className="detail-grid__head">
              <Reveal>
                <h2 id="context-heading">{t.problemTitle}</h2>
                <p>
                  {t.primaryMetricPrefix} {project.problem.primaryMetric}
                </p>
              </Reveal>
            </div>

            <div className="detail-grid__body">
              <Reveal>
                <p className="detail-prose">{project.problem.businessContext}</p>
              </Reveal>

              <Reveal delay={50}>
                <div className="stat-strip">
                  {project.dataset.stats.map((s) => (
                    <div key={s.label} className="stat-strip__cell">
                      <span className="stat-strip__val">{s.value}</span>
                      <span className="stat-strip__label">{s.label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={90}>
                <ul className="detail-list">
                  {project.dataset.qualitySteps.slice(0, 3).map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Baseline vs. Final Results */}
        <section
          className="detail-section section--tinted section--detail-tinted"
          aria-labelledby="results-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split">
                <h2 id="results-heading">{t.resultsTitle}</h2>
                <p className="lead">{project.baseline.findings}</p>
              </div>
            </Reveal>

            <Reveal delay={50}>
              <div className="data-sheet">
                <div className="table-scroll__hint" aria-hidden="true">
                  {t.swipeTable}
                </div>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {project.experiments.columns.map((col) => (
                          <th
                            key={col.key}
                            scope="col"
                            className={col.align === "right" ? "num" : undefined}
                          >
                            {col.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.experiments.rows.map((row, idx) => (
                        <tr
                          key={idx}
                          className={
                            idx === project.experiments.highlightRowIndex
                              ? "data-table__row-best"
                              : "data-table__row"
                          }
                        >
                          {project.experiments.columns.map((col) => (
                            <td
                              key={col.key}
                              className={
                                col.align === "right" ? "num" : undefined
                              }
                            >
                              {row[col.key]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <AlmanacGroupedBarChart {...project.switcherChart} />

                {project.experiments.confusionMatrix ? (
                  <ConfusionMatrixBlock
                    data={project.experiments.confusionMatrix}
                  />
                ) : (
                  <AlmanacSeriesBarChart
                    title={project.experiments.chartTitle}
                    subtitle={project.experiments.chartSubtitle}
                    unit={project.experiments.chartUnit}
                    maxValue={project.experiments.chartMax}
                    points={project.experiments.chartPoints}
                  />
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Main Conclusion & Business Impact */}
        <section
          className="detail-section detail-section--padded section--dotgrid"
          aria-labelledby="conclusion-heading"
        >
          <div className="container detail-grid">
            <div className="detail-grid__head">
              <Reveal>
                <h2 id="conclusion-heading">{t.conclusionTitle}</h2>
                <p>{t.conclusionLead}</p>
              </Reveal>
            </div>

            <div className="detail-grid__body">
              <Reveal>
                <div className="stat-strip">
                  {project.finalResult.keyNumbers.map((k) => (
                    <div key={k.label} className="stat-strip__cell">
                      <span className="stat-strip__val">{k.value}</span>
                      <span className="stat-strip__label">{k.label}</span>
                      <span className="stat-strip__delta">{k.delta}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={50}>
                <p className="detail-prose">
                  {project.conclusion.businessImpact}
                </p>
              </Reveal>

              <Reveal delay={90}>
                <ul className="detail-list">
                  <li>
                    <strong>{t.keyTradeOff}</strong>{" "}
                    {project.conclusion.tradeOffs[0]}
                  </li>
                  <li>
                    <strong>{t.scopeNote}</strong>{" "}
                    {project.conclusion.limitations[0]}
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>

          <div className="container">
            <nav className="case-pager" aria-label="Other projects">
              <Link
                href={`/projects/${prevProject.slug}`}
                className="case-pager__card"
              >
                <span className="case-pager__label">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>{t.prevProject}</span>
                </span>
                <span className="case-pager__link">
                  {prevProject.index} &middot; {prevProject.title}
                </span>
              </Link>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="case-pager__card case-pager__card--next"
              >
                <span className="case-pager__label">
                  <span>{t.nextProject}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="case-pager__link">
                  {nextProject.index} &middot; {nextProject.title}
                </span>
              </Link>
            </nav>
          </div>
        </section>
      </main>
      <LetterFooter />
    </>
  );
}
