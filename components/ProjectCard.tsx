// ProjectCard — displays a single project with CRPG-panel styling.
// Amber box border, status badge, tech tags, and two action links.

import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="amber-box p-5 flex flex-col gap-4"
      style={{ backgroundColor: "var(--bg-surface)" }}
    >
      {/* ── Header: title + status badge ── */}
      <header className="flex items-start justify-between gap-4">
        <h2
          className="font-pixel text-xs leading-relaxed"
          style={{ color: "var(--amber-bright)" }}
        >
          {project.title}
        </h2>

        {/*
         * Status badge — "ACTIVE" is bright amber, "ARCHIVED" is dimmed.
         * This is a quick visual cue without needing icons.
         */}
        <span
          className="font-terminal text-sm shrink-0 px-2 py-0.5 border"
          style={{
            borderColor:
              project.status === "active"
                ? "var(--amber-bright)"
                : "var(--amber-dim)",
            color:
              project.status === "active"
                ? "var(--amber-bright)"
                : "var(--amber-dim)",
          }}
        >
          {project.status === "active" ? "● ACTIVE" : "○ ARCHIVED"}
        </span>
      </header>

      {/* ── Description ── */}
      <p
        className="font-terminal text-lg leading-snug"
        style={{ color: "var(--amber-mid)" }}
      >
        {project.description}
      </p>

      {/* ── Tech stack tags ── */}
      <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="font-terminal text-base px-2"
            style={{
              color: "var(--amber-dim)",
              border: "1px solid var(--amber-faint)",
            }}
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* ── Action links ── */}
      <footer
        className="flex gap-4 mt-auto pt-2 border-t"
        style={{ borderColor: "var(--amber-faint)" }}
      >
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-terminal text-lg transition-colors duration-150 hover:text-glow"
          style={{ color: "var(--amber-bright)" }}
          // If no demo yet, visually dim the link
          aria-disabled={project.demoUrl === "#"}
        >
          [ DEMO ]
        </a>
        <a
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-terminal text-lg transition-colors duration-150 hover:text-glow"
          style={{ color: "var(--amber-bright)" }}
          aria-disabled={project.sourceUrl === "#"}
        >
          [ SOURCE ]
        </a>
      </footer>
    </article>
  );
}
