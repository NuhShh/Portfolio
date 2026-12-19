"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { UI_COPY } from "@/data/i18n";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { useLanguage } from "@/components/LanguageProvider";

const NAV_IDS = [
  "projects",
  "experience",
  "education",
  "certifications",
  "contact",
] as const;

export function Masthead({ isDetail = false }: { isDetail?: boolean }) {
  const { lang, setLang } = useLanguage();
  const ui = UI_COPY[lang];
  const [activeId, setActiveId] = useState<string>("");
  const [readProgress, setReadProgress] = useState<number>(0);

  useEffect(() => {
    if (isDetail) {
      let rafId = 0;
      const updateProgress = () => {
        rafId = 0;
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 0) {
          setReadProgress(0);
          return;
        }
        setReadProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
      };

      const onScroll = () => {
        if (!rafId) {
          rafId = window.requestAnimationFrame(updateProgress);
        }
      };

      updateProgress();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    const sectionIds = [
      "projects",
      "experience",
      "education",
      "honors",
      "skills",
      "certifications",
      "contact",
    ];

    let rafId = 0;
    const computeActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;

      if (docBottom) {
        setActiveId("contact");
        return;
      }

      if (scrollY < 240) {
        setActiveId("");
        return;
      }

      const offset = 150;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }

      if (current === "honors" || current === "skills") {
        setActiveId("education");
      } else {
        setActiveId(current);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isDetail]);

  return (
    <header className="masthead">
      <div className="container masthead__inner">
        <Link
          href="/"
          className="masthead__brand"
          aria-label="Nuh Priyonggo home"
        >
          <span>{PROFILE.name}</span>
        </Link>

        <nav className="masthead__nav" aria-label="Primary navigation">
          {NAV_IDS.map((id) => {
            const isActive = !isDetail && activeId === id;
            return (
              <Link
                key={id}
                href={isDetail ? `/#${id}` : `#${id}`}
                className={`masthead__link ${isActive ? "masthead__link--active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {ui.nav[id]}
              </Link>
            );
          })}
        </nav>

        <div
          className="lang-toggle"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`lang-toggle__btn ${lang === "en" ? "lang-toggle__btn--active" : ""}`}
            aria-pressed={lang === "en"}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("id")}
            className={`lang-toggle__btn ${lang === "id" ? "lang-toggle__btn--active" : ""}`}
            aria-pressed={lang === "id"}
          >
            ID
          </button>
        </div>
      </div>

      {isDetail && (
        <div className="masthead__progress-track" aria-hidden="true">
          <div
            className="masthead__progress-bar"
            style={{ transform: `scaleX(${readProgress})` }}
          />
        </div>
      )}
    </header>
  );
}

export function LetterFooter() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].footer;

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__panel">
          <div className="footer__inner">
            <div className="footer__close">
              <h2 className="footer__heading">{t.contactHeading}</h2>
              <p className="footer__note">{t.contactNote}</p>
            </div>

            <dl className="footer__contacts">
              <div className="footer__contact-row">
                <dt>{t.emailLabel}</dt>
                <dd className="footer__contact-value">
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  <CopyEmailButton email={PROFILE.email} variant="inline" />
                </dd>
              </div>
              <div className="footer__contact-row">
                <dt>{t.phoneLabel}</dt>
                <dd>
                  <a
                    href={PROFILE.phoneHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="num"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="footer__contact-row">
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/nuh-priyonggo
                  </a>
                </dd>
              </div>
              <div className="footer__contact-row">
                <dt>GitHub</dt>
                <dd>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/NuhShh
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="footer__colophon">
          <span>Nuh Priyonggo, Semarang</span>
          <span className="num">2026</span>
        </div>
      </div>
    </footer>
  );
}
