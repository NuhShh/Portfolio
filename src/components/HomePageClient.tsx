"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Cpu,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Play,
  Sparkles,
  Wrench,
} from "lucide-react";
import { LetterFooter, Masthead } from "@/components/Chrome";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Reveal } from "@/components/Reveal";
import { ProjectThreeScene } from "@/components/ProjectThreeScene";
import { useLanguage } from "@/components/LanguageProvider";
import { getPortfolioContent } from "@/data/i18n";

const SKILL_ICONS = [BarChart3, Cpu, Sparkles, Database, Wrench];

export function HomePageClient() {
  const { lang } = useLanguage();
  const {
    profile,
    projects,
    experiences,
    education,
    honors,
    certifications,
    skillGroups,
    ui,
  } = getPortfolioContent(lang);

  return (
    <>
      <Masthead />
      <main id="main">
        {/* Section 1: Crisp Architectural Daylight Hero */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero__drafting" aria-hidden="true">
            <div className="hero__dots" />
            <svg
              className="hero__plot"
              viewBox="0 0 1440 540"
              fill="none"
              preserveAspectRatio="xMidYMax slice"
            >
              {/* Subtle architectural guide rails */}
              <line x1="860" y1="0" x2="860" y2="540" stroke="#0f766e" strokeOpacity="0.06" strokeWidth="1" />
              <line x1="1260" y1="0" x2="1260" y2="540" stroke="#0f766e" strokeOpacity="0.06" strokeWidth="1" />
              <line x1="0" y1="468" x2="1440" y2="468" stroke="#10181b" strokeOpacity="0.06" strokeWidth="1" />

              {/* Crisp monochrome printed statistical density curves */}
              <g className="hero__ridges" fill="none">
                <path
                  d="M 520 468 C 650 468, 720 458, 815 412 C 885 378, 930 330, 1005 330 C 1080 330, 1130 398, 1215 446 C 1275 466, 1345 468, 1440 468"
                  stroke="#0f766e"
                  strokeOpacity="0.16"
                  strokeWidth="1.35"
                />
                <path
                  d="M 600 468 C 725 468, 810 452, 910 388 C 980 342, 1035 274, 1118 274 C 1198 274, 1255 376, 1335 442 C 1375 464, 1408 468, 1440 468"
                  stroke="#10181b"
                  strokeOpacity="0.1"
                  strokeWidth="1.2"
                />
                <path
                  d="M 700 468 C 820 468, 915 446, 1020 386 C 1095 344, 1155 298, 1228 298 C 1295 298, 1345 384, 1405 448 C 1420 462, 1432 468, 1440 468"
                  stroke="#0f766e"
                  strokeOpacity="0.1"
                  strokeWidth="1.1"
                  strokeDasharray="4 5"
                />
              </g>

              {/* Minimalist drafting baseline ticks */}
              <g stroke="#0f766e" strokeOpacity="0.22" strokeWidth="1">
                <line x1="700" y1="468" x2="700" y2="476" />
                <line x1="860" y1="468" x2="860" y2="478" />
                <line x1="1020" y1="468" x2="1020" y2="476" />
                <line x1="1180" y1="468" x2="1180" y2="476" />
                <line x1="1260" y1="468" x2="1260" y2="478" />
                <line x1="1340" y1="468" x2="1340" y2="476" />
              </g>
            </svg>
          </div>
          <div className="container hero__inner hero__inner--profile">
            <div className="hero__copy">
              <div className="hero__eyebrow hero-enter hero-enter--1">
                <span>{profile.role}</span>
                <span className="hero__eyebrow-sep" aria-hidden="true">
                  &middot;
                </span>
                <span>{ui.hero.metaLocationVal}</span>
              </div>
              <h1
                id="hero-heading"
                className="hero__title hero-enter hero-enter--2"
              >
                {profile.heroHeadline}
              </h1>
              <p className="hero__summary hero-enter hero-enter--3">
                {profile.heroSentence}
              </p>

              <div className="hero__actions hero-enter hero-enter--4">
                <a href="#projects" className="btn btn--primary">
                  <span>{ui.hero.viewProjects}</span>
                  <ArrowRight
                    size={16}
                    className="btn__arrow"
                    aria-hidden="true"
                  />
                </a>

                <div className="hero__links">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__link-btn"
                  >
                    <Linkedin size={15} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__link-btn"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <CopyEmailButton email={profile.email} variant="ghost" />
                </div>
              </div>
            </div>

            <div className="profile-portrait hero-enter hero-enter--card">
              <figure className="profile-portrait__figure">
                <img
                  src={profile.portrait.src}
                  width={profile.portrait.width}
                  height={profile.portrait.height}
                  alt={profile.portrait.alt}
                  className="profile-portrait__img"
                  fetchPriority="high"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Section 2: Selected Projects (Unified Crisp White Canvas) */}
        <section
          id="projects"
          className="section section--unified"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2 id="projects-heading">{ui.sections.projectsTitle}</h2>
              </div>
            </Reveal>

            <div className="case-index">
              {projects.map((project, idx) => {
                const isInteractive =
                  project.slug === "customer-churn-prediction";
                return (
                  <Reveal key={project.slug} delay={idx * 45}>
                    <article className="case-row">
                      <div className="case-row__visual">
                        <ProjectThreeScene slug={project.slug} />
                      </div>

                      <div className="case-row__main">
                        <div className="case-row__top-meta">
                          <div className="case-row__title-line">
                            <span className="case-row__idx">
                              {project.index}
                            </span>
                            <h3 className="case-row__title">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="case-row__title-link"
                              >
                                {project.title}
                              </Link>
                            </h3>
                          </div>
                          {isInteractive && (
                            <span className="case-row__live-badge">
                              <span
                                className="case-row__live-dot"
                                aria-hidden="true"
                              />
                              <span>{ui.sections.liveDemoBadge}</span>
                            </span>
                          )}
                        </div>

                        <p className="case-row__tools-line">
                          {project.cardTools.join(" · ")}
                        </p>

                        <p className="case-row__summary">
                          {project.cardSummary}
                        </p>

                        <div className="case-row__footer">
                          <div className="case-row__metric">
                            <span className="case-row__figure">
                              {project.headlineMetric.value}
                            </span>
                            <span className="case-row__metric-label">
                              {project.headlineMetric.label}
                            </span>
                            <span className="case-row__metric-ctx">
                              {project.headlineMetric.context}
                            </span>
                          </div>

                          <div className="case-row__actions">
                            {isInteractive && (
                              <Link
                                href={`/projects/${project.slug}#live-predictor`}
                                className="btn btn--primary btn--compact"
                              >
                                <Play size={13} aria-hidden="true" />
                                <span>{ui.sections.tryLiveDemo}</span>
                              </Link>
                            )}
                            <Link
                              href={`/projects/${project.slug}`}
                              className="case-row__cta"
                            >
                              <span>{ui.sections.viewDetails}</span>
                              <ArrowRight
                                size={15}
                                className="btn__arrow"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Work Experience (Modern Vertical Timeline) */}
        <section
          id="experience"
          className="section section--unified section--ruled"
          aria-labelledby="experience-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2 id="experience-heading">{ui.sections.experienceTitle}</h2>
              </div>
            </Reveal>

            <div className="timeline">
              {experiences.map((exp, idx) => (
                <Reveal key={exp.role} delay={idx * 55}>
                  <article className="timeline__item">
                    <span className="timeline__dot" aria-hidden="true" />
                    <div className="timeline__card">
                      <div className="timeline__top">
                        <div>
                          <h3 className="timeline__role">{exp.role}</h3>
                          <p className="timeline__org">
                            {exp.organization} &middot; {exp.locationOrContext}
                          </p>
                        </div>
                        <span className="timeline__period">{exp.period}</span>
                      </div>
                      <ul className="timeline__bullets">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Education (2-Column Modern Cards) */}
        <section
          id="education"
          className="section section--unified section--ruled"
          aria-labelledby="education-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2 id="education-heading">{ui.sections.educationTitle}</h2>
              </div>
            </Reveal>

            <div className="edu-grid">
              {education.map((edu, idx) => {
                const Icon = idx === 0 ? BookOpen : GraduationCap;
                return (
                  <Reveal key={edu.institution} delay={idx * 55}>
                    <article className="edu-card">
                      <div className="edu-card__top">
                        <span className="edu-card__icon" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <span className="edu-card__period">{edu.period}</span>
                      </div>
                      <h3 className="edu-card__program">{edu.program}</h3>
                      <p className="edu-card__inst">{edu.institution}</p>
                      <p className="edu-card__detail">{edu.detail}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 5: Honors (Featured IEEE Publication Spotlight Card) */}
        <section
          id="honors"
          className="section section--unified section--ruled"
          aria-labelledby="honors-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2 id="honors-heading">{ui.sections.honorsTitle}</h2>
              </div>
            </Reveal>

            {honors.map((honor) => (
              <Reveal key={honor.organization}>
                <article className="honor-card">
                  <div className="honor-card__main">
                    <div className="honor-card__meta">
                      <span className="honor-card__icon" aria-hidden="true">
                        <Award size={18} />
                      </span>
                      <span className="honor-card__period">{honor.period}</span>
                      <span className="honor-card__org">
                        {honor.organization}
                      </span>
                    </div>
                    <h3 className="honor-card__title">{honor.title}</h3>
                    <p className="honor-card__detail">{honor.detail}</p>
                  </div>

                  <div className="honor-card__metrics" aria-label="Published paper highlights">
                    <div className="honor-metric">
                      <span className="honor-metric__val">+116%</span>
                      <span className="honor-metric__lbl">Recall@20</span>
                    </div>
                    <div className="honor-metric">
                      <span className="honor-metric__val">+101%</span>
                      <span className="honor-metric__lbl">NDCG@20</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Section 6: Technical Skills (Structured Icon Category Card Grid) */}
        <section
          id="skills"
          className="section section--unified section--ruled"
          aria-labelledby="skills-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2 id="skills-heading">{ui.sections.skillsTitle}</h2>
              </div>
            </Reveal>

            <div className="skills-grid">
              {skillGroups.map((group, idx) => {
                const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
                return (
                  <Reveal key={group.category} delay={idx * 40}>
                    <article className="skill-card">
                      <div className="skill-card__head">
                        <span className="skill-card__icon" aria-hidden="true">
                          <Icon size={17} />
                        </span>
                        <h3 className="skill-card__term">{group.category}</h3>
                      </div>
                      <p className="skill-card__items">{group.items}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 7: Certifications */}
        <section
          id="certifications"
          className="section section--unified section--ruled"
          aria-labelledby="certifications-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2 id="certifications-heading">
                  {ui.sections.certificationsTitle}
                </h2>
              </div>
            </Reveal>

            <Reveal delay={40}>
              <div className="cert-sheet">
                <table className="cert-table">
                  <thead>
                    <tr>
                      <th scope="col">{ui.sections.certYear}</th>
                      <th scope="col">{ui.sections.certName}</th>
                      <th scope="col">{ui.sections.certIssuer}</th>
                      <th scope="col" className="num">
                        {ui.sections.certCredential}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {certifications.map((cert) => (
                      <tr key={cert.title} className="cert-table__row">
                        <td className="cert-table__year">{cert.year}</td>
                        <td className="cert-table__title">{cert.title}</td>
                        <td className="cert-table__issuer">{cert.issuer}</td>
                        <td className="num">
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cert-table__link"
                          >
                            <span>{ui.sections.verify}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <LetterFooter />
    </>
  );
}
