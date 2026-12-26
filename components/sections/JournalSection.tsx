"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import {
  JOURNAL_CATEGORIES,
  JOURNAL_ENTRIES,
  type JournalCategory,
} from "@/data/journal";

/**
 * Filterable Lab / Journal section dedicated to experiments and study logs.
 * Initial starter entries are explicitly flagged as `Example Template`.
 */
export function JournalSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | JournalCategory>("All");

  const filtered =
    activeCategory === "All"
      ? JOURNAL_ENTRIES
      : JOURNAL_ENTRIES.filter((entry) => entry.category === activeCategory);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="scroll-mt-[var(--nav-height)] border-t border-border-subtle bg-void py-24 md:py-28"
    >
      <div className="studio-container space-y-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                04 / Lab &amp; Journal
              </p>
              <h2
                id="journal-heading"
                className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl md:text-5xl"
              >
                Experiments, study logs &amp; engineering notes.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-ink-muted md:text-right">
              Starter entries below are marked{" "}
              <span className="text-status-tbc">Example Template</span> until you add
              real posts inside <code className="font-mono text-ink-secondary">data/journal.ts</code>.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter journal entries by category"
          className="flex flex-wrap gap-2"
        >
          {JOURNAL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-border-accent bg-[var(--accent-electric-soft)] text-accent-hover"
                    : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Entries Grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {filtered.map((entry, idx) => (
              <Reveal key={entry.slug} delay={idx * 0.04}>
                <article className="studio-panel flex h-full flex-col justify-between rounded-2xl p-6 space-y-5 transition-colors hover:border-border-strong">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-hover">
                        {entry.category}
                      </span>
                      {entry.isExample && (
                        <span className="rounded-full bg-[var(--status-tbc-bg)] px-2 py-0.5 font-mono text-[10px] text-status-tbc">
                          Example Template
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-medium leading-snug text-ink-primary">
                      {entry.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      {entry.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border-subtle pt-4">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {entry.date}
                    </span>
                    <Link
                      href={`/journal/${entry.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary transition-colors hover:text-accent-hover"
                    >
                      Read note
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="studio-panel flex flex-col items-center justify-center gap-3 rounded-2xl p-10 text-center">
            <BookOpen className="h-6 w-6 text-ink-muted" aria-hidden="true" />
            <p className="font-display text-base font-medium text-ink-primary">
              No entries in &ldquo;{activeCategory}&rdquo; yet.
            </p>
            <p className="max-w-md text-xs text-ink-secondary">
              Add a new object to <code className="font-mono text-ink-primary">JOURNAL_ENTRIES</code>{" "}
              in <code className="font-mono text-ink-primary">data/journal.ts</code> with category{" "}
              <code className="font-mono text-accent-hover">&quot;{activeCategory}&quot;</code> to populate it.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
