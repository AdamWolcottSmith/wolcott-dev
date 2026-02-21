"use client";

// Home — the landing screen.
//
// Layout: CorridorBackdrop fills the screen behind a centred panel.
// The panel has a title header and a CRPG-style lettered nav menu.
// Keyboard shortcuts [A] [P] [C] [S] work alongside mouse clicks.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import CorridorBackdrop from "@/components/CorridorBackdrop";

// Nav items — each has a keyboard shortcut letter, label, and route
const NAV_ITEMS = [
  { key: "A", label: "ABOUT", href: "/about" },
  { key: "P", label: "PROJECTS", href: "/projects" },
  { key: "C", label: "CONTACT", href: "/contact" },
  { key: "S", label: "SERVICES", href: "/services" },
] as const;

export default function HomePage() {
  const router = useRouter();

  // Keyboard navigation — pressing [A], [P], [C], or [S] navigates directly
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input field
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;

      const pressed = e.key.toUpperCase();
      const match = NAV_ITEMS.find((item) => item.key === pressed);
      if (match) router.push(match.href);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [router]);

  return (
    // Relative + min-h-screen so the fixed backdrop fills correctly
    <div className="relative min-h-screen flex items-center justify-center p-6">
      {/* First-person corridor — decorative background */}
      <CorridorBackdrop />

      {/*
       * Main panel — sits above the corridor (z-10).
       * Semi-transparent background lets the corridor show through.
       * Max-width keeps it readable on wide screens.
       */}
      <main
        className="relative z-10 w-full max-w-lg amber-box p-8 flex flex-col gap-8"
        style={{ backgroundColor: "rgba(13, 9, 0, 0.85)" }}
      >
        {/* ── Title block ── */}
        <header
          className="flex flex-col gap-2 border-b pb-6"
          style={{ borderColor: "var(--amber-faint)" }}
        >
          <p
            className="font-terminal text-xl"
            style={{ color: "var(--amber-dim)" }}
          >
            wolcott.dev
          </p>
          <h1
            className="font-pixel text-sm leading-relaxed text-glow"
            style={{ color: "var(--amber-bright)" }}
          >
            ADAM WOLCOTT SMITH
          </h1>
          <p
            className="font-terminal text-xl"
            style={{ color: "var(--amber-mid)" }}
          >
            Frontend Developer
          </p>
        </header>

        {/* ── Nav menu ── */}
        <nav aria-label="Main navigation">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                {/*
                 * Each nav item is a button styled to look like a CRPG menu choice.
                 * The [X] shortcut key is highlighted in bright amber;
                 * the label is slightly dimmer to create visual hierarchy.
                 */}
                <a
                  href={item.href}
                  className="group flex items-center gap-3 font-terminal text-2xl transition-all duration-100 hover:text-glow"
                  style={{ color: "var(--amber-mid)" }}
                >
                  <span
                    className="border px-2"
                    style={{
                      borderColor: "var(--amber-bright)",
                      color: "var(--amber-bright)",
                    }}
                  >
                    {item.key}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Footer hint ── */}
        <footer
          className="border-t pt-4"
          style={{ borderColor: "var(--amber-faint)" }}
        >
          <p
            className="font-terminal text-base"
            style={{ color: "var(--amber-dim)" }}
          >
            Press a key or click to navigate
            <span className="cursor-blink" />
          </p>
        </footer>
      </main>
    </div>
  );
}
