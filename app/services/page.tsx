// Services page — what you offer to clients.
// Fill in the services array with your real offerings.

import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Services — Adam Wolcott Smith",
  description: "Frontend development services offered by Adam Wolcott Smith.",
};

// Services you offer — edit this array to match your actual offerings
const services = [
  {
    title: "Web Development",
    description:
      "Building fast, accessible, and SEO-friendly websites and web apps using React and Next.js.",
  },
  {
    title: "UI Implementation",
    description:
      "Taking designs from Figma (or wherever) and turning them into clean, responsive code.",
  },
  {
    title: "Site Maintenance",
    description:
      "Ongoing support, updates, and performance improvements for existing sites.",
  },
];

export default function ServicesPage() {
  return (
    <PageShell title="SERVICES">
      <p
        className="font-terminal text-xl"
        style={{ color: "var(--amber-mid)" }}
      >
        {/* Edit this intro text */}
        Here&apos;s what I can help with. If you&apos;re not sure if your
        project fits — just reach out and we&apos;ll figure it out.
      </p>

      {/* ── Service list ── */}
      <ul className="flex flex-col gap-6">
        {services.map((service, i) => (
          <li
            key={i}
            className="flex flex-col gap-2 border-l-2 pl-4"
            style={{ borderColor: "var(--amber-mid)" }}
          >
            <h2
              className="font-pixel text-xs"
              style={{ color: "var(--amber-bright)" }}
            >
              {service.title}
            </h2>
            <p
              className="font-terminal text-xl leading-relaxed"
              style={{ color: "var(--amber-mid)" }}
            >
              {service.description}
            </p>
          </li>
        ))}
      </ul>

      {/* ── CTA ── */}
      <div
        className="border-t pt-6"
        style={{ borderColor: "var(--amber-faint)" }}
      >
        <a
          href="/contact"
          className="font-terminal text-2xl hover:text-glow transition-colors duration-150"
          style={{ color: "var(--amber-bright)" }}
        >
          [ GET IN TOUCH ]
        </a>
      </div>
    </PageShell>
  );
}
