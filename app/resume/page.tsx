import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { RESUME } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume — A. Niranjhan | JHANVERSE",
  description:
    "Full text view of Niranjhan's resume, with the original PDF available to download.",
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-lamp">
      {children}
    </h2>
  );
}

/** Full resume rendered as readable text, matching the PDF's content. */
export default function ResumePage() {
  return (
    <div className="resume-page min-h-screen bg-void">
      <header className="resume-no-print border-b border-border-subtle bg-[rgba(10,11,13,0.9)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#home"
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle px-3.5 py-2 text-sm font-medium text-ink-primary transition-colors hover:border-border-accent hover:text-accent-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Desk
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              JHANVERSE · Resume
            </span>
          </div>
          <ResumeActions />
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-4 py-8 focus:outline-none sm:px-6 md:py-12"
      >
        <article className="resume-sheet rounded-2xl border border-border-strong bg-surface p-6 shadow-card sm:p-8 md:p-10">
          <header className="border-b border-border-subtle pb-7">
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-5xl">
              {RESUME.name}
            </h1>
            <p className="mt-3 text-sm font-medium leading-relaxed text-accent-hover sm:text-base">
              {RESUME.headline}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-secondary">
              {RESUME.contact.map((item) => (
                <li key={item.label} className="inline-flex items-center gap-1.5">
                  {item.label === "Location" && (
                    <MapPin className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  )}
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {item.label}
                  </span>
                  {"href" in item && item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="text-ink-primary hover:text-accent-hover hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-ink-primary">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </header>

          <p className="mt-7 text-sm leading-7 text-ink-secondary">{RESUME.summary}</p>

          <section className="mt-8 space-y-3" aria-labelledby="resume-education">
            <div id="resume-education">
              <SectionHeading>Education</SectionHeading>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                {RESUME.education.title}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-ink-secondary">
                {RESUME.education.details}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {RESUME.education.meta}
              </p>
            </div>
          </section>

          <section className="mt-8 space-y-3" aria-labelledby="resume-skills">
            <div id="resume-skills">
              <SectionHeading>Technical Skills</SectionHeading>
            </div>
            <dl className="space-y-2">
              {RESUME.skills.map((skill) => (
                <div key={skill.label} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-ink-primary">{skill.label}</dt>
                  <dd className="text-sm leading-6 text-ink-secondary">{skill.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-8 space-y-5" aria-labelledby="resume-projects">
            <div id="resume-projects">
              <SectionHeading>Engineering Projects &amp; applied ML</SectionHeading>
            </div>
            <div className="space-y-5">
              {RESUME.projects.map((project) => (
                <div key={project.title}>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h3 className="font-display text-base font-semibold text-ink-primary">
                      {project.title}
                    </h3>
                    <span className="text-sm text-ink-muted" aria-hidden="true">
                      —
                    </span>
                    <p className="text-sm text-ink-secondary">{project.subtitle}</p>
                    {"href" in project && project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="ml-auto text-xs text-accent-hover hover:underline"
                      >
                        {project.link}
                      </a>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-ink-secondary">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8 space-y-4" aria-labelledby="resume-certifications">
            <div id="resume-certifications">
              <SectionHeading>Hackathons and Certifications</SectionHeading>
            </div>
            <ul className="space-y-3">
              {RESUME.certifications.map((cert, index) => (
                <li key={`${cert.title}-${index}`} className="text-sm leading-6">
                  <span className="font-semibold text-ink-primary">{cert.title}</span>
                  <span className="text-ink-muted"> — </span>
                  <span className="text-ink-secondary">{cert.detail}</span>
                </li>
              ))}
            </ul>
          </section>

        </article>
      </main>
    </div>
  );
}
