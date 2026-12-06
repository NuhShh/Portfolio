import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { LetterFooter, Masthead } from "@/components/Chrome";
import {
  AlmanacGroupedBarChart,
  AlmanacSeriesBarChart,
  ConfusionMatrixBlock,
} from "@/components/AlmanacCharts";
import { PipelineVideo } from "@/components/PipelineVideo";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { Reveal } from "@/components/Reveal";
import { HeroDataField } from "@/components/HeroDataField";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: `${project.title} | Nuh Priyonggo`,
    description: project.cardSummary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <>
      <Masthead isDetail />
      <main id="main">
        {/* 1. Concise Project Header */}
        <section className="case-hero" aria-labelledby="case-title">
          <HeroDataField />
          <div className="container case-hero__content">
            <Link
              href="/#projects"
              className="case-hero__back hero-enter hero-enter--1"
            >
              <ArrowLeft size={16} className="case-hero__back-arrow" aria-hidden="true" />
              <span>All projects</span>
            </Link>

            <div className="case-hero__grid">
              <div>
                <h1
                  id="case-title"
                  className="case-hero__title hero-enter hero-enter--2"
                >
                  {project.title}
                </h1>
                <p className="case-hero__lead hero-enter hero-enter--3">
                  {project.cardSummary}
                </p>
                <ul
                  className="tool-list case-hero__tools hero-enter hero-enter--4"
                  aria-label="Tools and libraries used"
                >
                  {project.tools.map((tool) => (
                    <li key={tool} className="tool-tag">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="case-hero__statbox hero-enter hero-enter--card">
                <AnimatedMetric
                  value={project.headlineMetric.value}
                  className="case-hero__stat-val"
                />
                <span className="case-hero__stat-label">
                  {project.headlineMetric.label}
                </span>
                <span className="case-hero__stat-ctx">
                  {project.headlineMetric.context}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Visual Pipeline Illustration (HyperFrames synced with interactive stage cards) */}
        <section
          className="detail-section"
          aria-labelledby="pipeline-video-heading"
        >
          <div className="band band--ink">
            <div className="container">
              <h2 id="pipeline-video-heading" className="visually-hidden">
                Visual pipeline walkthrough
              </h2>
              <PipelineVideo
                mp4={project.animation.mp4}
                poster={project.animation.poster}
                title={project.animation.title}
                caption={project.animation.caption}
                stages={project.pipeline.stages}
              />
            </div>
          </div>
        </section>

        {/* 3. Problem & Dataset (Compact, Easy to Scan) */}
        <section className="detail-section section--dotgrid" aria-labelledby="context-heading">
          <div className="container detail-grid">
            <div className="detail-grid__head">
              <Reveal>
                <h2 id="context-heading">Problem &amp; Dataset</h2>
                <p>Primary metric: {project.problem.primaryMetric}</p>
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

        {/* 4. Baseline vs. Final Results (Table + Focused Visual Charts) */}
        <section className="detail-section section--tinted section--detail-tinted" aria-labelledby="results-heading">
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split">
                <h2 id="results-heading">Baseline vs. Final Results</h2>
                <p className="lead">{project.baseline.findings}</p>
              </div>
            </Reveal>

            <Reveal delay={50}>
              <div className="data-sheet">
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

        {/* 5. Main Conclusion & Business Impact (Short & Decisive) */}
        <section
          className="detail-section detail-section--padded section--dotgrid"
          aria-labelledby="conclusion-heading"
        >
          <div className="container detail-grid">
            <div className="detail-grid__head">
              <Reveal>
                <h2 id="conclusion-heading">Conclusion &amp; Impact</h2>
                <p>Key outcome and practical trade-off.</p>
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
                    <strong>Key trade-off:</strong>{" "}
                    {project.conclusion.tradeOffs[0]}
                  </li>
                  <li>
                    <strong>Scope note:</strong>{" "}
                    {project.conclusion.limitations[0]}
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>

          <div className="container">
            <nav className="case-pager" aria-label="Other projects">
              <div className="case-pager__item">
                <span className="case-pager__label">Previous project</span>
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="case-pager__link"
                >
                  {prevProject.index} {prevProject.title}
                </Link>
              </div>
              <div className="case-pager__item">
                <span className="case-pager__label">Next project</span>
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="case-pager__link"
                >
                  {nextProject.index} {nextProject.title}
                </Link>
              </div>
            </nav>
          </div>
        </section>
      </main>
      <LetterFooter />
    </>
  );
}
