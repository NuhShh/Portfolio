"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "button" | "inline";
}

export function CopyEmailButton({
  email,
  variant = "button",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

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
        aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
      >
        {copied ? (
          <>
            <Check size={13} aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy size={13} aria-hidden="true" />
            <span>Copy</span>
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
          <span>Email copied</span>
        </>
      ) : (
        <>
          <Copy size={16} aria-hidden="true" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
