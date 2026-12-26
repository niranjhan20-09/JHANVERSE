import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { JOURNAL_ENTRIES } from "@/data/journal";

export function generateStaticParams() {
  return JOURNAL_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = JOURNAL_ENTRIES.find((e) => e.slug === slug);
  if (!entry) return { title: "Entry Not Found — JHANVERSE" };
  return {
    title: `${entry.title} — JHANVERSE Lab`,
    description: entry.shortDescription,
  };
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = JOURNAL_ENTRIES.find((e) => e.slug === slug);
  if (!entry) notFound();

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="studio-container py-28 md:py-32 scroll-mt-[var(--nav-height)] focus:outline-none"
      >
        <article className="mx-auto max-w-3xl space-y-8">
          <Link
            href="/#journal"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-accent-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Lab / Journal
          </Link>

          <header className="space-y-4 border-b border-border-subtle pb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent-hover">
                {entry.category}
              </span>
              <span className="text-ink-muted">·</span>
              <span className="font-mono text-xs text-ink-muted">{entry.date}</span>
              {entry.isExample && (
                <span className="rounded-full bg-[var(--status-tbc-bg)] px-2.5 py-0.5 font-mono text-[10px] text-status-tbc">
                  Example Template
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl md:text-5xl">
              {entry.title}
            </h1>
            <p className="text-base leading-relaxed text-ink-secondary">
              {entry.shortDescription}
            </p>
          </header>

          <div className="space-y-5 text-base leading-relaxed text-ink-secondary">
            {entry.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {entry.codeSnippet && (
            <figure className="studio-panel overflow-hidden rounded-2xl">
              <figcaption className="flex items-center justify-between border-b border-border-subtle bg-[#0b0e13] px-4 py-2.5 font-mono text-xs text-ink-muted">
                <span>{entry.codeSnippet.label}</span>
                <span className="text-accent-hover">{entry.codeSnippet.language}</span>
              </figcaption>
              <pre className="overflow-x-auto bg-void p-5 font-mono text-xs leading-relaxed text-ink-primary sm:text-sm">
                <code>{entry.codeSnippet.code}</code>
              </pre>
            </figure>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
