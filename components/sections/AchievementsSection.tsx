import Link from "next/link";
import { ArrowUpRight, Award, Download, ExternalLink, GraduationCap, Trophy } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_RECORD,
  RESUME_CONFIG,
  type CertificationStatus,
} from "@/data/achievements";

function certBadgeClass(status: CertificationStatus): string {
  if (status === "Completed") {
    return "border border-[rgba(45,212,191,0.35)] bg-[rgba(20,184,166,0.14)] text-[#5eead4]";
  }
  if (status === "Participated") {
    return "border border-border-accent bg-[var(--accent-electric-soft)] text-accent-hover";
  }
  return "bg-[var(--status-tbc-bg)] text-status-tbc";
}

/**
 * Achievements & Credentials section.
 * Only verified credentials uploaded by the owner are marked Completed or
 * Participated; unconfirmed courses remain "Status TBC".
 */
export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-[var(--nav-height)] border-t border-border-subtle bg-void py-24 md:py-28"
    >
      <div className="studio-container space-y-14">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                03 / Achievements &amp; Profile
              </p>
              <h2
                id="achievements-heading"
                className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl md:text-5xl"
              >
                Credentials, milestones &amp; ongoing track record.
              </h2>
            </div>

            {/* Resume opens as a full text view; PDF download lives on that page. */}
            <div className="flex flex-col items-start gap-1.5 md:items-end">
              <Link
                href={RESUME_CONFIG.viewUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                {RESUME_CONFIG.label}
              </Link>
              <p className="max-w-xs text-[11px] text-ink-muted md:text-right">
                {RESUME_CONFIG.helperNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Education */}
        <Reveal delay={0.04}>
          <div className="studio-panel flex flex-col gap-4 rounded-2xl p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-border-subtle bg-elevated p-3 text-lamp">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Education
                </p>
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {EDUCATION_RECORD.degree}
                </h3>
                <p className="text-sm text-ink-secondary">
                  {EDUCATION_RECORD.institution} · Expected Graduation{" "}
                  {EDUCATION_RECORD.graduationYear}
                </p>
              </div>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-ink-muted">
              {EDUCATION_RECORD.highlights}
            </p>
          </div>
        </Reveal>

        {/* Certifications Gallery */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink-primary">
              <Award className="h-5 w-5 text-accent-hover" aria-hidden="true" />
              Certifications Gallery
            </h3>
            <span className="font-mono text-[11px] text-status-tbc">
              Editable in data/achievements.ts · Incomplete courses never marked Completed
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.03}>
                <article className="studio-panel flex h-full flex-col justify-between rounded-2xl p-5 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${certBadgeClass(
                          cert.status
                        )}`}
                      >
                        {cert.status}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        {cert.date}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-medium text-ink-primary">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-ink-secondary">{cert.issuer}</p>
                    {cert.note && (
                      <p className="text-[11px] leading-relaxed text-ink-muted">
                        {cert.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border-subtle pt-3">
                    {cert.fileUrl && (
                      <a
                        href={cert.fileUrl}
                        download={cert.fileName}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-lamp"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        {cert.fileLabel ?? "Download PDF"}
                      </a>
                    )}
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-hover hover:underline"
                      >
                        Verify credential
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {!cert.fileUrl && !cert.verificationUrl && (
                      <span className="font-mono text-[11px] text-ink-muted">
                        Verification link slot
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Modular Competitions & Achievements */}
        <div className="space-y-5">
          <h3 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink-primary">
            <Trophy className="h-5 w-5 text-lamp" aria-hidden="true" />
            Competitions &amp; Achievements
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            {ACHIEVEMENTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <article className="studio-panel h-full rounded-2xl p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-hover">
                      {item.category}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        item.isPlaceholder
                          ? "bg-[var(--status-placeholder-bg)] text-status-placeholder"
                          : "border border-[rgba(232,195,145,0.35)] bg-[var(--lamp-warm-soft)] text-lamp"
                      }`}
                    >
                      {item.isPlaceholder ? "Editable Slot" : item.date}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-medium text-ink-primary">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
