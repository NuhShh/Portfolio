"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";

const NAV_ITEMS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export function Masthead({ isDetail = false }: { isDetail?: boolean }) {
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

    // Home page scroll-spy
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
          {NAV_ITEMS.map((item) => {
            const isActive = !isDetail && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={isDetail ? `/#${item.id}` : `#${item.id}`}
                className={`masthead__link ${isActive ? "masthead__link--active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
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
  return (
    <footer id="contact" className="footer">
      <div className="container footer__inner">
        <div className="footer__close">
          <h2 className="footer__heading">Contact</h2>
          <p className="footer__note">
            Based in Semarang, Central Java, Indonesia. Feel free to reach out
            via email or LinkedIn regarding data science opportunities or
            project discussions.
          </p>
        </div>

        <dl className="footer__contacts">
          <div className="footer__contact-row">
            <dt>Email</dt>
            <dd className="footer__contact-value">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <CopyEmailButton email={PROFILE.email} variant="inline" />
            </dd>
          </div>
          <div className="footer__contact-row">
            <dt>Phone / WhatsApp</dt>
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

        <div className="footer__colophon">
          <span>Nuh Priyonggo, Semarang</span>
          <span className="num">2026</span>
        </div>
      </div>
    </footer>
  );
}
