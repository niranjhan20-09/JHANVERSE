"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  RotateCw,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { copyTextToClipboard } from "@/lib/externalLink";
import { ExternalSiteLink } from "@/components/projects/ExternalSiteLink";

interface MonitorPreviewModalProps {
  open: boolean;
  initialSlug?: string;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/**
 * Interactive live-websites browser modal opened by clicking the 3D monitor.
 *
 * Architectural note:
 * Many production apps embed cleanly inside an <iframe>, while some hosts
 * (like Streamlit Cloud) send X-Frame-Options/CSP headers blocking iframes.
 * And embedded preview sandboxes can block target="_blank" popups. So this
 * modal provides:
 *   1. Real embedded live website view (`Live Site`) with reload + copy URL
 *   2. Popup-block detection with selectable URL + Copy + Open-here fallback
 *   3. Instant `Project Brief` tab showing verified features & role separation
 *   4. Direct link to the shareable `/projects/[slug]` case-study page
 */
export function MonitorPreviewModal({
  open,
  initialSlug = "civiceye",
  onClose,
}: MonitorPreviewModalProps) {
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [viewMode, setViewMode] = useState<"live" | "brief">("live");
  const [reloadKey, setReloadKey] = useState(0);
  const [blockedUrl, setBlockedUrl] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Sync tab and clear stale notices when modal opens from a specific trigger
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setSelectedSlug(initialSlug);
      setViewMode("live");
      setBlockedUrl(null);
      setCopiedUrl(false);
    }
  }

  const selectedProject =
    PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];

  const handleSelectProject = (slug: string) => {
    setSelectedSlug(slug);
    setBlockedUrl(null);
    setCopiedUrl(false);
  };

  const handleCopy = async (url: string) => {
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    }
  };

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Keep Tab / Shift+Tab focus cleanly inside the open modal dialog
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="monitor-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/78 p-3 backdrop-blur-sm md:p-6"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90svh] sm:h-[88svh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-[#0e1117] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92)]"
          >
            {/* Top browser tabs bar */}
            <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface px-3 py-2.5">
              <div
                id="monitor-modal-title"
                className="flex items-center gap-1.5 overflow-x-auto"
                role="tablist"
                aria-label="Project live websites"
              >
                {PROJECTS.map((project) => {
                  const active = project.slug === selectedProject.slug;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectProject(project.slug)}
                      className={`shrink-0 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                        active
                          ? "border border-border-accent bg-[var(--accent-electric-soft)] text-ink-primary"
                          : "border border-transparent text-ink-secondary hover:bg-elevated hover:text-ink-primary"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? "bg-accent" : "bg-ink-muted/50"
                        }`}
                        aria-hidden="true"
                      />
                      {project.title}
                      {project.flagship && (
                        <span className="text-[10px] text-lamp">★</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close live project browser"
                className="shrink-0 rounded-lg p-1.5 text-ink-secondary transition-colors hover:bg-elevated hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Browser URL + mode switch toolbar */}
            <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle bg-[#0b0e13] px-3 py-2">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border-subtle bg-void px-3 py-1.5">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#4ade80]" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate font-mono text-xs text-ink-secondary">
                  {selectedProject.liveUrl ?? "No live URL configured"}
                </span>
                {selectedProject.liveUrl && (
                  <button
                    type="button"
                    onClick={() => handleCopy(selectedProject.liveUrl!)}
                    aria-label="Copy live site URL"
                    className="shrink-0 inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary transition-colors hover:bg-elevated hover:text-ink-primary"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="h-3 w-3 text-[#4ade80]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {/* Live vs Brief switcher */}
                <div className="flex rounded-lg border border-border-subtle bg-surface p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("live")}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      viewMode === "live"
                        ? "bg-elevated text-ink-primary"
                        : "text-ink-muted hover:text-ink-primary"
                    }`}
                  >
                    Live Site
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("brief")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      viewMode === "brief"
                        ? "bg-elevated text-ink-primary"
                        : "text-ink-muted hover:text-ink-primary"
                    }`}
                  >
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    Brief
                  </button>
                </div>

                {selectedProject.liveUrl && (
                  <>
                    <button
                      type="button"
                      onClick={() => setReloadKey((k) => k + 1)}
                      aria-label="Reload live site preview"
                      className="rounded-lg border border-border-subtle bg-surface p-1.5 text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                    <ExternalSiteLink
                      url={selectedProject.liveUrl}
                      onPopupBlocked={(url) => {
                        setBlockedUrl(url);
                        setCopiedUrl(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                    >
                      Open Live Site
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </ExternalSiteLink>
                  </>
                )}
              </div>
            </div>

            {/* Popup-blocked recovery banner (appears only if sandbox/browser blocks new tab) */}
            {blockedUrl && (
              <div
                role="status"
                className="flex flex-wrap items-center gap-2 border-b border-border-accent bg-[rgba(37,99,235,0.14)] px-3 py-2.5 text-xs text-ink-primary"
              >
                <span className="font-medium">
                  This preview frame blocked opening a new tab.
                </span>
                <input
                  type="text"
                  readOnly
                  value={blockedUrl}
                  aria-label="Blocked external URL"
                  onFocus={(e) => e.currentTarget.select()}
                  onClick={(e) => e.currentTarget.select()}
                  className="min-w-[12rem] flex-1 rounded-lg border border-border-subtle bg-void px-2.5 py-1 font-mono text-[11px] text-ink-primary"
                />
                <button
                  type="button"
                  onClick={() => handleCopy(blockedUrl)}
                  className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-accent-hover"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy URL
                    </>
                  )}
                </button>
                <a
                  href={blockedUrl}
                  target="_self"
                  className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-primary hover:border-border-strong"
                >
                  Open here
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setBlockedUrl(null)}
                  aria-label="Dismiss popup notice"
                  className="rounded p-1 text-ink-secondary hover:bg-elevated hover:text-ink-primary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Viewport content */}
            <div className="relative flex-1 overflow-hidden bg-void">
              {viewMode === "live" && selectedProject.liveUrl ? (
                <div className="flex h-full flex-col">
                  <iframe
                    key={`${selectedProject.slug}-${reloadKey}`}
                    src={selectedProject.liveUrl}
                    title={`${selectedProject.title} live website`}
                    className="h-full w-full flex-1 bg-white"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  {/* Honest strip explaining external frame headers & direct fallback */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-[#0b0e13] px-4 py-2 text-[11px] text-ink-muted">
                    <span>
                      {selectedProject.embedHint ??
                        "If your browser blocks embedding this external domain, copy the URL above or switch to the Brief tab."}
                    </span>
                    <Link
                      href={`/projects/${selectedProject.slug}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 font-medium text-accent-hover hover:underline"
                    >
                      Full case study
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="h-full overflow-y-auto p-6 md:p-8">
                  <div className="mx-auto max-w-2xl space-y-6">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-3xl font-semibold text-ink-primary">
                          {selectedProject.title}
                        </h3>
                        <span className="rounded-full bg-[var(--accent-electric-soft)] px-2.5 py-0.5 font-mono text-[10px] text-accent-hover">
                          {selectedProject.status}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {selectedProject.shortDescription}
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-border-subtle bg-surface p-4 space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          Problem
                        </p>
                        <p className="text-xs leading-relaxed text-ink-secondary">
                          {selectedProject.problem}
                        </p>
                      </div>
                      <div className="rounded-xl border border-border-subtle bg-surface p-4 space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          Solution
                        </p>
                        <p className="text-xs leading-relaxed text-ink-secondary">
                          {selectedProject.solution}
                        </p>
                      </div>
                    </div>

                    {selectedProject.features && (
                      <div className="space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          Features
                        </p>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {selectedProject.features.map((feat) => (
                            <li
                              key={feat}
                              className="rounded-lg border border-border-subtle bg-surface/70 px-3 py-2 text-xs text-ink-secondary"
                            >
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="rounded-xl border border-border-accent bg-[var(--accent-electric-soft)] p-4 space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-hover">
                        My Contribution
                      </p>
                      <p className="text-sm text-ink-primary">
                        {selectedProject.myContribution}
                      </p>
                      {selectedProject.contributionHighlights &&
                        selectedProject.contributionHighlights.length > 0 && (
                          <div className="space-y-1.5 pt-1">
                            <p className="text-xs text-ink-secondary">
                              {selectedProject.contributionIntro ??
                                "Some of the key concepts I explored and implemented include:"}
                            </p>
                            <ul className="space-y-1.5 text-xs leading-relaxed text-ink-secondary">
                              {selectedProject.contributionHighlights.map((item) => (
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
                            {selectedProject.contributionClosing && (
                              <p className="pt-1 text-xs leading-relaxed text-ink-secondary">
                                {selectedProject.contributionClosing}
                              </p>
                            )}
                          </div>
                        )}
                      {selectedProject.whatILearned && (
                        <div className="border-t border-white/10 pt-2 space-y-1">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lamp">
                            What I Learned
                          </p>
                          <p className="text-xs leading-relaxed text-ink-secondary">
                            {selectedProject.whatILearned}
                          </p>
                        </div>
                      )}
                      {selectedProject.teamContributionNote && (
                        <p className="text-xs leading-relaxed text-ink-secondary">
                          {selectedProject.teamContributionNote}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/projects/${selectedProject.slug}`}
                        onClick={onClose}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                      >
                        Open full case study
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {selectedProject.liveUrl && (
                        <ExternalSiteLink
                          url={selectedProject.liveUrl}
                          onPopupBlocked={(url) => {
                            setBlockedUrl(url);
                            setCopiedUrl(false);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-ink-primary hover:border-border-strong"
                        >
                          Visit {selectedProject.domainLabel}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </ExternalSiteLink>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
