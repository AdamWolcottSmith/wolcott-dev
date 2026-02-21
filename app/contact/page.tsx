"use client";

// Contact page — a simple form styled to match the amber terminal aesthetic.
// This is a static form for now. To make it functional, wire it up to
// a service like Resend, Formspree, or a Next.js API route.

import { useState } from "react";
import type { FormEvent } from "react";
import PageShell from "@/components/PageShell";

// Tracks which field is currently focused so we can highlight it
type FocusedField = "name" | "email" | "message" | null;

export default function ContactPage() {
  const [focused, setFocused] = useState<FocusedField>(null);
  const [submitted, setSubmitted] = useState(false);

  // Shared style for form fields — amber border brightens on focus
  const fieldStyle = (field: FocusedField) => ({
    backgroundColor: "var(--bg-surface)",
    color: "var(--amber-bright)",
    borderColor: focused === field ? "var(--amber-bright)" : "var(--amber-dim)",
    outline: "none",
    fontFamily: "'VT323', monospace",
    fontSize: "1.25rem",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: wire up to your preferred email/form service
    // For now, just show a confirmation message
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <PageShell title="CONTACT">
        <div className="flex flex-col gap-4 py-8">
          <p
            className="font-terminal text-2xl text-glow"
            style={{ color: "var(--amber-bright)" }}
          >
            Message received.
          </p>
          <p
            className="font-terminal text-xl"
            style={{ color: "var(--amber-mid)" }}
          >
            I&apos;ll get back to you as soon as I can.
          </p>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell title="CONTACT">
      <p
        className="font-terminal text-xl"
        style={{ color: "var(--amber-mid)" }}
      >
        {/* Replace with your preferred contact intro */}
        Got a project in mind or just want to say hi? Drop me a message.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        {/* ── Name ── */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-name"
            className="font-terminal text-base"
            style={{ color: "var(--amber-dim)" }}
          >
            NAME
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            className="w-full border px-3 py-2 transition-colors duration-100"
            style={fieldStyle("name")}
            onFocus={() => setFocused("name")}
            onBlur={() => setFocused(null)}
          />
        </div>

        {/* ── Email ── */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-email"
            className="font-terminal text-base"
            style={{ color: "var(--amber-dim)" }}
          >
            EMAIL
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            className="w-full border px-3 py-2 transition-colors duration-100"
            style={fieldStyle("email")}
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)}
          />
        </div>

        {/* ── Message ── */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-message"
            className="font-terminal text-base"
            style={{ color: "var(--amber-dim)" }}
          >
            MESSAGE
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            className="w-full border px-3 py-2 resize-none transition-colors duration-100"
            style={fieldStyle("message")}
            onFocus={() => setFocused("message")}
            onBlur={() => setFocused(null)}
          />
        </div>

        {/* ── Submit ── */}
        <button
          type="submit"
          className="font-terminal text-xl border px-6 py-2 self-start transition-all duration-150 hover:text-glow"
          style={{
            borderColor: "var(--amber-bright)",
            color: "var(--amber-bright)",
            backgroundColor: "transparent",
          }}
        >
          [ SEND ]
        </button>
      </form>

      {/* ── Alt contact links ── */}
      <div
        className="border-t pt-4 flex flex-col gap-2"
        style={{ borderColor: "var(--amber-faint)" }}
      >
        <p
          className="font-terminal text-base"
          style={{ color: "var(--amber-dim)" }}
        >
          Prefer a direct line?
        </p>
        {/* Replace # with your actual links */}
        <a
          href="mailto:adam@wolcott.dev"
          className="font-terminal text-xl hover:text-glow transition-colors duration-150"
          style={{ color: "var(--amber-mid)" }}
        >
          adam@wolcott.dev
        </a>
        <a
          href="https://github.com/AdamWolcottSmith"
          target="_blank"
          rel="noopener noreferrer"
          className="font-terminal text-xl hover:text-glow transition-colors duration-150"
          style={{ color: "var(--amber-mid)" }}
        >
          github/AdamWolcottSmith
        </a>
      </div>
    </PageShell>
  );
}
