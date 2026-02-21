// About page — your intro, background, and skills.
// All placeholder copy — fill in with your real story.

import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About — Adam Wolcott Smith",
  description:
    "Frontend developer based in the US. React, TypeScript, Next.js.",
};

// Skills list — each has a name and a 0-100 proficiency value
// The bar is purely visual — adjust the values to reflect your actual skill level
const skills = [
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "TypeScript", level: 65 },
  { name: "Next.js", level: 70 },
  { name: "CSS / Tailwind", level: 80 },
  { name: "Node.js", level: 55 },
];

export default function AboutPage() {
  return (
    <PageShell title="ABOUT">
      {/* ── Bio ── */}
      <section className="flex flex-col gap-3">
        <p
          className="font-terminal text-xl leading-relaxed"
          style={{ color: "var(--amber-mid)" }}
        >
          {/* Replace this with your real bio */}
          Hey — I&apos;m Adam. I build things for the web, mostly on the front
          end. I care about clean interfaces, good UX, and code that&apos;s easy
          to read.
        </p>
        <p
          className="font-terminal text-xl leading-relaxed"
          style={{ color: "var(--amber-mid)" }}
        >
          I&apos;m an intermediate React developer learning TypeScript, working
          toward building well-structured, SEO-optimised web experiences.
        </p>
      </section>

      {/* ── Skills ── */}
      <section
        className="flex flex-col gap-4 border-t pt-6"
        style={{ borderColor: "var(--amber-faint)" }}
      >
        <h2
          className="font-pixel text-xs"
          style={{ color: "var(--amber-bright)" }}
        >
          SKILLS
        </h2>

        <ul className="flex flex-col gap-3">
          {skills.map((skill) => (
            <li key={skill.name} className="flex flex-col gap-1">
              {/* Label row: skill name on left, percentage on right */}
              <div className="flex justify-between">
                <span
                  className="font-terminal text-lg"
                  style={{ color: "var(--amber-mid)" }}
                >
                  {skill.name}
                </span>
                <span
                  className="font-terminal text-lg"
                  style={{ color: "var(--amber-dim)" }}
                >
                  {skill.level}%
                </span>
              </div>

              {/*
               * Progress bar — a thin track with a filled portion.
               * width is set inline because Tailwind can't generate
               * arbitrary % widths from dynamic data at build time.
               */}
              <div
                className="h-1 w-full"
                style={{ backgroundColor: "var(--amber-faint)" }}
                role="meter"
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${skill.level}%`,
                    backgroundColor: "var(--amber-mid)",
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Currently ── */}
      <section
        className="flex flex-col gap-2 border-t pt-6"
        style={{ borderColor: "var(--amber-faint)" }}
      >
        <h2
          className="font-pixel text-xs"
          style={{ color: "var(--amber-bright)" }}
        >
          CURRENTLY
        </h2>
        <p
          className="font-terminal text-xl"
          style={{ color: "var(--amber-mid)" }}
        >
          {/* Fill in what you're working on or learning right now */}
          Building this site. Learning TypeScript properly. Open to freelance
          work.
        </p>
      </section>
    </PageShell>
  );
}
