"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { PROJECTS } from "@/data/projects";
import { MonitorPreviewModal } from "./../projects/MonitorPreviewModal";
import { ProjectCard } from "./../projects/ProjectCard";

/**
 * Projects showcase section featuring CivicEye (flagship), Bell State Academy,
 * Suraksha, and GENEB Explorer — with in-page live website preview support
 * and links to dedicated `/projects/[slug]` deep-dive routes.
 */
export function ProjectsSection() {
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-[var(--nav-height)] border-t border-border-subtle bg-void py-24 md:py-28"
    >
      <div className="studio-container space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              02 / Projects
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl md:text-5xl"
            >
              Real projects, running on this desk.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <ProjectCard
                project={project}
                onPreviewLive={(slug) => setPreviewSlug(slug)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <MonitorPreviewModal
        open={previewSlug !== null}
        initialSlug={previewSlug ?? "civiceye"}
        onClose={() => setPreviewSlug(null)}
      />
    </section>
  );
}
