"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY } from "@/data/i18n";

interface CopyEmailButtonProps {
  email: string;
  variant?: "button" | "inline" | "ghost";
}

export function CopyEmailButton({
  email,
  variant = "button",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const { lang } = useLanguage();
  const t = UI_COPY[lang].hero;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`copy-chip ${copied ? "copy-chip--copied" : ""}`}
        aria-label={copied ? t.emailCopied : `${t.copyEmail}: ${email}`}
      >
        {copied ? (
          <>
            <Check size={13} aria-hidden="true" />
            <span>{t.copiedShort}</span>
          </>
        ) : (
          <>
            <Copy size={13} aria-hidden="true" />
            <span>{t.copyShort}</span>
          </>
        )}
      </button>
    );
  }

  if (variant === "ghost") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`hero__link-btn ${copied ? "hero__link-btn--copied" : ""}`}
        aria-live="polite"
      >
        {copied ? (
          <>
            <Check size={15} aria-hidden="true" />
            <span>{t.emailCopied}</span>
          </>
        ) : (
          <>
            <Copy size={15} aria-hidden="true" />
            <span>{t.copyEmail}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn ${copied ? "btn--copied" : ""}`}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check size={16} aria-hidden="true" />
          <span>{t.emailCopied}</span>
        </>
      ) : (
        <>
          <Copy size={16} aria-hidden="true" />
          <span>{t.copyEmail}</span>
        </>
      )}
    </button>
  );
}
