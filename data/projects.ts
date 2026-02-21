// projects.ts — your project data lives here.
// Each entry maps to one card on the Projects page.
// Replace the placeholder content with your real projects when ready.

export interface Project {
  id: string;
  title: string;
  description: string;
  // Tech stack tags shown on the card
  tags: string[];
  // Link to the live demo (or '#' if not yet deployed)
  demoUrl: string;
  // Link to the GitHub repo (or '#' if private)
  sourceUrl: string;
  // 'active' = currently maintained, 'archived' = past project
  status: "active" | "archived";
}

export const projects: Project[] = [
  {
    id: "project-01",
    title: "PROJECT NAME",
    description:
      "A short description of what this app does and why you built it. What problem does it solve? Who is it for?",
    tags: ["React", "TypeScript", "Node.js"],
    demoUrl: "#",
    sourceUrl: "#",
    status: "active",
  },
  {
    id: "project-02",
    title: "PROJECT NAME",
    description:
      "A short description of what this app does and why you built it. What problem does it solve? Who is it for?",
    tags: ["Next.js", "Tailwind", "MongoDB"],
    demoUrl: "#",
    sourceUrl: "#",
    status: "active",
  },
  {
    id: "project-03",
    title: "PROJECT NAME",
    description:
      "A short description of what this app does and why you built it. What problem does it solve? Who is it for?",
    tags: ["React", "Firebase", "CSS"],
    demoUrl: "#",
    sourceUrl: "#",
    status: "archived",
  },
];
