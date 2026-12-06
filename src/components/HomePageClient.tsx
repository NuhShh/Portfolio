"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { LetterFooter, Masthead } from "@/components/Chrome";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { Reveal } from "@/components/Reveal";
import { HeroDataField } from "@/components/HeroDataField";
import { useLanguage } from "@/components/LanguageProvider";
import { getPortfolioContent } from "@/data/i18n";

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
        {/* Section 1: Profile Hero */}
        <section className="hero" aria-labelledby="hero-heading">
          <HeroDataField />
          <div className="container hero__inner hero__inner--profile">
            <div className="hero__copy">
              <div className="hero__role hero-enter hero-enter--1">
                {profile.role}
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
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <CopyEmailButton email={profile.email} />
              </div>
            </div>

            <div className="profile-sheet hero-enter hero-enter--card">
              <figure className="profile-sheet__figure">
                <img
                  src={profile.portrait.src}
                  width={profile.portrait.width}
                  height={profile.portrait.height}
                  alt={profile.portrait.alt}
                  className="profile-sheet__img"
                  fetchPriority="high"
                />
              </figure>
              <dl className="profile-sheet__meta">
                <div className="profile-sheet__row">
                  <dt>{ui.hero.metaLocation}</dt>
                  <dd>{ui.hero.metaLocationVal}</dd>
                </div>
                <div className="profile-sheet__row">
                  <dt>{ui.hero.metaEducation}</dt>
                  <dd>{ui.hero.metaEducationVal}</dd>
                </div>
                <div className="profile-sheet__row">
                  <dt>{ui.hero.metaBootcamp}</dt>
                  <dd>{ui.hero.metaBootcampVal}</dd>
                </div>
                <div className="profile-sheet__row">
                  <dt>{ui.hero.metaLanguages}</dt>
                  <dd>{ui.hero.metaLanguagesVal}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Section 2: Selected Projects */}
        <section
          id="projects"
          className="section section--gap-std section--dotgrid"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split">
                <h2 id="projects-heading">{ui.sections.projectsTitle}</h2>
                <p className="lead">{ui.sections.projectsLead}</p>
              </div>
            </Reveal>

            <div className="case-index">
              {projects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 55}>
                  <article className="case-row">
                    <div className="case-row__main">
                      <div className="case-row__title-line">
                        <span className="case-row__idx">{project.index}</span>
                        <h3 className="case-row__title">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="case-row__title-link"
                          >
                            {project.title}
                          </Link>
                        </h3>
                      </div>

                      <ul className="tool-list" aria-label="Tools used">
                        {project.cardTools.map((tool) => (
                          <li key={tool} className="tool-tag">
                            {tool}
                          </li>
                        ))}
                      </ul>

                      <p className="case-row__summary">{project.cardSummary}</p>
                    </div>

                    <div className="case-row__side">
                      <div className="case-row__metric">
                        <AnimatedMetric
                          value={project.headlineMetric.value}
                          className="case-row__figure"
                        />
                        <span className="case-row__metric-label">
                          {project.headlineMetric.label}
                        </span>
                        <span className="case-row__metric-ctx">
                          {project.headlineMetric.context}
                        </span>
                      </div>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="btn btn--compact btn--detail"
                      >
                        <span>{ui.sections.viewDetails}</span>
                        <ArrowRight
                          size={15}
                          className="btn__arrow"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Work Experience */}
        <section
          id="experience"
          className="section section--gap-std section--ruled section--tinted"
          aria-labelledby="experience-heading"
        >
          <div className="container rows-layout">
            <div className="rows-layout__head">
              <Reveal>
                <h2 id="experience-heading">{ui.sections.experienceTitle}</h2>
                <p className="lead">{ui.sections.experienceLead}</p>
              </Reveal>
            </div>

            <div className="rows-layout__list">
              {experiences.map((exp, idx) => (
                <Reveal key={exp.role} delay={idx * 60}>
                  <div className="record-row">
                    <div className="record-row__meta">
                      <span className="record-row__period">{exp.period}</span>
                      <span className="record-row__org">
                        {exp.organization}
                      </span>
                    </div>
                    <div className="record-row__body">
                      <h3 className="record-row__title">{exp.role}</h3>
                      <p className="record-row__sub">{exp.locationOrContext}</p>
                      <ul className="record-row__bullets">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Education */}
        <section
          id="education"
          className="section section--gap-s section--ruled section--dotgrid"
          aria-labelledby="education-heading"
        >
          <div className="container rows-layout">
            <div className="rows-layout__head">
              <Reveal>
                <h2 id="education-heading">{ui.sections.educationTitle}</h2>
                <p className="lead">{ui.sections.educationLead}</p>
              </Reveal>
            </div>

            <div className="rows-layout__list">
              {education.map((edu, idx) => (
                <Reveal key={edu.institution} delay={idx * 60}>
                  <div className="record-row">
                    <div className="record-row__meta">
                      <span className="record-row__period">{edu.period}</span>
                      <span className="record-row__org">{edu.institution}</span>
                    </div>
                    <div className="record-row__body">
                      <h3 className="record-row__title">{edu.program}</h3>
                      <p className="record-row__detail">{edu.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Honors */}
        <section
          id="honors"
          className="section section--gap-s section--pb section--tinted"
          aria-labelledby="honors-heading"
        >
          <div className="container rows-layout">
            <div className="rows-layout__head">
              <Reveal>
                <h2 id="honors-heading">{ui.sections.honorsTitle}</h2>
                <p className="lead">{ui.sections.honorsLead}</p>
              </Reveal>
            </div>

            <div className="rows-layout__list">
              {honors.map((honor) => (
                <Reveal key={honor.organization}>
                  <div className="record-row">
                    <div className="record-row__meta">
                      <span className="record-row__period">{honor.period}</span>
                      <span className="record-row__org">
                        {honor.organization}
                      </span>
                    </div>
                    <div className="record-row__body">
                      <h3 className="record-row__title">{honor.title}</h3>
                      <p className="record-row__detail">{honor.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Technical Skills */}
        <section
          id="skills"
          className="band band--ink"
          aria-labelledby="skills-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split band__head">
                <h2 id="skills-heading" className="band__title">
                  {ui.sections.skillsTitle}
                </h2>
                <p className="band__lead">{ui.sections.skillsLead}</p>
              </div>
            </Reveal>

            <dl className="spec-list">
              {skillGroups.map((group) => (
                <div key={group.category} className="spec-row">
                  <dt className="spec-row__term">{group.category}</dt>
                  <dd className="spec-row__def">{group.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Section 7: Certifications */}
        <section
          id="certifications"
          className="section section--gap-std section--dotgrid"
          aria-labelledby="certifications-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split">
                <h2 id="certifications-heading">
                  {ui.sections.certificationsTitle}
                </h2>
                <p className="lead">{ui.sections.certificationsLead}</p>
              </div>
            </Reveal>

            <Reveal delay={60}>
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
                            {ui.sections.verify}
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
