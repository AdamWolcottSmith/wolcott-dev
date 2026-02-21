// PageShell — the common layout for all inner pages (About, Projects, etc.)
//
// Every inner page gets:
//   - CorridorBackdrop behind it
//   - An amber-box panel in the centre
//   - A back link to home in the top-left of the panel
//   - A page title

import Link from "next/link";
import CorridorBackdrop from "@/components/CorridorBackdrop";

interface PageShellProps {
  title: string;
  children: React.ReactNode;
}

export default function PageShell({ title, children }: PageShellProps) {
  return (
    <div className="relative min-h-screen flex items-start justify-center p-6 py-12">
      <CorridorBackdrop />

      <div
        className="relative z-10 w-full max-w-2xl amber-box flex flex-col"
        style={{ backgroundColor: "rgba(13, 9, 0, 0.9)" }}
      >
        {/* ── Top bar: back link + page title ── */}
        <header
          className="flex items-center gap-4 p-6 border-b"
          style={{ borderColor: "var(--amber-faint)" }}
        >
          {/*
           * Back link — uses the [←] visual shorthand that CRPG menus
           * used for "ESC" or "go back" actions.
           */}
          <Link
            href="/"
            className="font-terminal text-lg transition-colors duration-150"
            style={{ color: "var(--amber-dim)" }}
            aria-label="Back to home"
          >
            [ ← ]
          </Link>

          <h1
            className="font-pixel text-xs leading-relaxed text-glow"
            style={{ color: "var(--amber-bright)" }}
          >
            {title}
          </h1>
        </header>

        {/* ── Page content ── */}
        <main className="p-6 flex flex-col gap-6">{children}</main>
      </div>
    </div>
  );
}
