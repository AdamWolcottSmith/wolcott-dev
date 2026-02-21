// Projects page — your portfolio grid.
// Project data lives in /data/projects.ts — edit that file to add/update projects.

import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — Adam Wolcott Smith",
  description: "Frontend projects and apps built by Adam Wolcott Smith.",
};

export default function ProjectsPage() {
  return (
    <PageShell title="PROJECTS">
      <p
        className="font-terminal text-xl"
        style={{ color: "var(--amber-dim)" }}
      >
        {projects.length} project{projects.length !== 1 ? "s" : ""} — click to
        explore
      </p>

      {/*
       * Project grid — single column on mobile, two columns on medium+ screens.
       * Each card is a ProjectCard component.
       */}
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
