import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Code2, ExternalLink, Star } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";
import { ExternalSiteLink } from "@/components/projects/ExternalSiteLink";

/**
 * Full case-study layout rendered by `/projects/[slug]`.
 */
export function ProjectDetail({ project }: { project: ProjectEntry }) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="studio-container py-28 md:py-32 space-y-12 scroll-mt-[var(--nav-height)] focus:outline-none"
    >
      <div className="space-y-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-accent-hover"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to JHANVERSE
        </Link>

        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.flagship && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-electric-soft)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-hover">
                <Star className="h-3 w-3" aria-hidden="true" />
                Flagship Project
              </span>
            )}
            <span className="rounded-full bg-[var(--lamp-warm-soft)] px-3 py-1 font-mono text-[11px] text-lamp">
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
          <p className="text-base leading-relaxed text-ink-secondary md:text-lg">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <ExternalSiteLink
                url={project.liveUrl}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Open Live Site
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </ExternalSiteLink>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-ink-primary hover:border-border-strong"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                GitHub Repository
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface/60 px-4 py-2.5 text-xs font-mono text-ink-muted">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                Repo link slot (editable)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Project screenshot */}
      {project.screenshotSrc && (
        <div className="relative aspect-[2.35/1] w-full overflow-hidden rounded-2xl border border-border-strong bg-void shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)]">
          <Image
            src={project.screenshotSrc}
            alt={project.screenshotAlt ?? `${project.title} screenshot`}
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover object-top"
            priority
          />
        </div>
      )}

      {/* Live embedded preview or honest placeholder */}
      {project.liveUrl && (
        <section aria-label="Live website preview" className="space-y-2.5">
          <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-[#0b0e13] px-4 py-2.5 font-mono text-xs text-ink-secondary">
              <span className="min-w-0 truncate">{project.liveUrl}</span>
              <ExternalSiteLink
                url={project.liveUrl}
                className="shrink-0 text-accent-hover hover:underline"
              >
                Open ↗
              </ExternalSiteLink>
            </div>
            <iframe
              src={project.liveUrl}
              title={`${project.title} live website`}
              className="h-[520px] w-full bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              loading="lazy"
            />
          </div>
          <p className="text-xs text-ink-muted">
            {project.embedHint ??
              "Some external hosts restrict embedded iframes — use Open ↗ above if the preview does not render in your browser."}
          </p>
        </section>
      )}

      {/* Problem & Solution */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="studio-panel rounded-2xl p-6 space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Problem
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {project.problem}
          </p>
        </div>
        <div className="studio-panel rounded-2xl p-6 space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Solution
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {project.solution}
          </p>
        </div>
      </div>

      {/* Role separation & features */}
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="studio-panel rounded-2xl p-6 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-hover">
            Personal Contribution vs. Team Scope
          </p>
          <p className="text-base leading-relaxed text-ink-primary">
            {project.myContribution}
          </p>
          {project.contributionHighlights && project.contributionHighlights.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-ink-secondary">
                {project.contributionIntro ??
                  "Some of the key concepts I explored and implemented include:"}
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-ink-secondary">
                {project.contributionHighlights.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-hover"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-ink-primary">
                        {item.label}:
                      </strong>{" "}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
              {project.contributionClosing && (
                <p className="pt-1 text-sm leading-relaxed text-ink-secondary">
                  {project.contributionClosing}
                </p>
              )}
            </div>
          )}
          {project.whatILearned && (
            <div className="border-t border-border-subtle pt-4 space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-lamp">
                What I Learned
              </p>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {project.whatILearned}
              </p>
            </div>
          )}
          {project.teamContributionNote && (
            <p className="border-t border-border-subtle pt-4 text-sm leading-relaxed text-ink-secondary">
              {project.teamContributionNote}
            </p>
          )}
        </div>

        <div className="studio-panel rounded-2xl p-6 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Technologies Used
          </p>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-border-subtle bg-void/70 px-3 py-1.5 font-mono text-xs text-ink-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.features && project.features.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-ink-primary">
            Documented Features
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="studio-panel rounded-xl px-4 py-3 text-sm text-ink-secondary"
              >
                {feat}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
