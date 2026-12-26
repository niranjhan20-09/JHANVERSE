import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, MonitorPlay, Star } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";
import { ExternalSiteLink } from "@/components/projects/ExternalSiteLink";

interface ProjectCardProps {
  project: ProjectEntry;
  onPreviewLive?: (slug: string) => void;
}

/**
 * Modular project showcase card featuring verified screenshot preview,
 * explicit role separation, live website preview action, and `/projects/[slug]`.
 */
export function ProjectCard({ project, onPreviewLive }: ProjectCardProps) {
  return (
    <article
      className={`studio-panel group flex h-full flex-col justify-between rounded-2xl p-6 transition-colors hover:border-border-strong ${
        project.flagship ? "border-[rgba(59,130,246,0.35)]" : ""
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {project.flagship && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-electric-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-hover">
                <Star className="h-3 w-3" aria-hidden="true" />
                Flagship
              </span>
            )}
            <span className="rounded-full bg-[var(--lamp-warm-soft)] px-2.5 py-0.5 font-mono text-[10px] text-lamp">
              {project.status}
            </span>
          </div>
          <span className="font-mono text-[11px] text-ink-muted truncate max-w-[14rem]">
            {project.domainLabel}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-primary">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {project.shortDescription}
          </p>
        </div>

        {/* Project Screenshot */}
        {project.screenshotSrc && (
          <div className="relative aspect-[2.35/1] w-full overflow-hidden rounded-xl border border-border-subtle bg-void">
            <Image
              src={project.screenshotSrc}
              alt={project.screenshotAlt ?? `${project.title} screenshot`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}

        {project.features && project.features.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {project.features.slice(0, 4).map((feat) => (
              <li
                key={feat}
                className="rounded-lg border border-border-subtle bg-void/65 px-2.5 py-1 text-[11px] text-ink-secondary"
              >
                {feat}
              </li>
            ))}
          </ul>
        )}

        {/* Distinct personal contribution block */}
        <div className="rounded-xl border border-border-subtle bg-void/70 p-3.5 space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-hover">
            My Contribution
          </p>
          <p className="text-xs leading-relaxed text-ink-primary">
            {project.myContribution}
          </p>
          {project.contributionHighlights && project.contributionHighlights.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] text-ink-secondary">
                {project.contributionIntro ??
                  "Some of the key concepts I explored and implemented include:"}
              </p>
              <ul className="space-y-1.5 text-[11px] leading-relaxed text-ink-secondary">
                {project.contributionHighlights.map((item) => (
                  <li key={item.label} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-hover"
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
                <p className="pt-1 text-[11px] leading-relaxed text-ink-secondary">
                  {project.contributionClosing}
                </p>
              )}
            </div>
          )}
        </div>

        {project.whatILearned && (
          <div className="rounded-xl border border-border-subtle bg-surface/70 p-3.5 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lamp">
              What I Learned
            </p>
            <p className="text-xs leading-relaxed text-ink-secondary">
              {project.whatILearned}
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-elevated px-3.5 py-2 text-xs font-medium text-ink-primary transition-colors hover:bg-accent hover:text-white"
        >
          Case study
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        {onPreviewLive && project.liveUrl && (
          <button
            type="button"
            onClick={() => onPreviewLive(project.slug)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-border-accent hover:text-accent-hover"
          >
            <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
            Preview here
          </button>
        )}

        {project.liveUrl && (
          <ExternalSiteLink
            url={project.liveUrl}
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
          >
            Live site
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </ExternalSiteLink>
        )}
      </div>
    </article>
  );
}
