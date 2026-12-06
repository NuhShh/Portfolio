import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  HONORS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { LetterFooter, Masthead } from "@/components/Chrome";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { Reveal } from "@/components/Reveal";
import { HeroDataField } from "@/components/HeroDataField";

export default function HomePage() {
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
                {PROFILE.role}
              </div>
              <h1
                id="hero-heading"
                className="hero__title hero-enter hero-enter--2"
              >
                {PROFILE.heroHeadline}
              </h1>
              <p className="hero__summary hero-enter hero-enter--3">
                {PROFILE.heroSentence}
              </p>

              <div className="hero__actions hero-enter hero-enter--4">
                <a href="#projects" className="btn btn--primary">
                  <span>View projects</span>
                  <ArrowRight size={16} className="btn__arrow" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>
            </div>

            <div className="profile-sheet hero-enter hero-enter--card">
              <figure className="profile-sheet__figure">
                <img
                  src={PROFILE.portrait.src}
                  width={PROFILE.portrait.width}
                  height={PROFILE.portrait.height}
                  alt={PROFILE.portrait.alt}
                  className="profile-sheet__img"
                  fetchPriority="high"
                />
              </figure>
              <dl className="profile-sheet__meta">
                <div className="profile-sheet__row">
                  <dt>Location</dt>
                  <dd>Semarang, Central Java</dd>
                </div>
                <div className="profile-sheet__row">
                  <dt>Education</dt>
                  <dd>B.CS Informatics, Telkom University (GPA 3.85)</dd>
                </div>
                <div className="profile-sheet__row">
                  <dt>Bootcamp</dt>
                  <dd>Data Science &amp; ML, Dibimbing.id</dd>
                </div>
                <div className="profile-sheet__row">
                  <dt>Languages</dt>
                  <dd>Indonesian (Native), English (B2 EPrT)</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Section 2: Selected Projects (Single clear showcase) */}
        <section
          id="projects"
          className="section section--gap-std section--dotgrid"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split">
                <h2 id="projects-heading">Selected Projects</h2>
                <p className="lead">
                  Four end-to-end projects covering churn prediction, image
                  classification, model optimization, and RAG evaluation.
                </p>
              </div>
            </Reveal>

            <div className="case-index">
              {PROJECTS.map((project, idx) => (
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
                        <span>View details</span>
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

        {/* Section 3: Work Experience (Separate section) */}
        <section
          id="experience"
          className="section section--gap-std section--ruled section--tinted"
          aria-labelledby="experience-heading"
        >
          <div className="container rows-layout">
            <div className="rows-layout__head">
              <Reveal>
                <h2 id="experience-heading">Work Experience</h2>
                <p className="lead">
                  Clinical web systems, structured data validation, and
                  healthcare content workflows.
                </p>
              </Reveal>
            </div>

            <div className="rows-layout__list">
              {EXPERIENCES.map((exp, idx) => (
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

        {/* Section 4: Education (Separate section) */}
        <section
          id="education"
          className="section section--gap-s section--ruled section--dotgrid"
          aria-labelledby="education-heading"
        >
          <div className="container rows-layout">
            <div className="rows-layout__head">
              <Reveal>
                <h2 id="education-heading">Education</h2>
                <p className="lead">
                  Computer Science degree and Data Science &amp; Machine
                  Learning bootcamp training.
                </p>
              </Reveal>
            </div>

            <div className="rows-layout__list">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.program} delay={idx * 60}>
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

        {/* Section 5: Honors (Separate section) */}
        <section
          id="honors"
          className="section section--gap-s section--pb section--tinted"
          aria-labelledby="honors-heading"
        >
          <div className="container rows-layout">
            <div className="rows-layout__head">
              <Reveal>
                <h2 id="honors-heading">Honors</h2>
                <p className="lead">
                  Peer-reviewed conference research and presentation.
                </p>
              </Reveal>
            </div>

            <div className="rows-layout__list">
              {HONORS.map((honor) => (
                <Reveal key={honor.title}>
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

        {/* Section 6: Technical Skills (Almanac Dark Ink Band) */}
        <section
          id="skills"
          className="band band--ink"
          aria-labelledby="skills-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split band__head">
                <h2 id="skills-heading" className="band__title">
                  Technical Skills
                </h2>
                <p className="band__lead">
                  Languages, libraries, databases, and visualization tools used
                  across data analysis and machine learning projects.
                </p>
              </div>
            </Reveal>

            <dl className="spec-list">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="spec-row">
                  <dt className="spec-row__term">{group.category}</dt>
                  <dd className="spec-row__def">{group.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Section 7: Certifications Table (Almanac Printed Sheet) */}
        <section
          id="certifications"
          className="section section--gap-std section--dotgrid"
          aria-labelledby="certifications-heading"
        >
          <div className="container">
            <Reveal>
              <div className="section-head section-head--split">
                <h2 id="certifications-heading">Certifications</h2>
                <p className="lead">
                  Completed training and certifications in data analysis, SQL,
                  Power BI, and AI fundamentals.
                </p>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="cert-sheet">
                <table className="cert-table">
                  <thead>
                    <tr>
                      <th scope="col">Year</th>
                      <th scope="col">Certification</th>
                      <th scope="col">Issuer</th>
                      <th scope="col" className="num">
                        Credential
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {CERTIFICATIONS.map((cert) => (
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
                            Verify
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
