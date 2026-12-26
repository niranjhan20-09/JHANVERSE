"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, ExternalLink, X } from "lucide-react";
import { copyTextToClipboard, openExternalUrl } from "@/lib/externalLink";

interface ExternalSiteLinkProps {
  url: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /**
   * Optional parent callback when the browser or preview iframe blocks opening
   * a new tab. When omitted, a compact inline recovery bar renders below.
   */
  onPopupBlocked?: (url: string) => void;
}

/**
 * Semantic external link (`target="_blank" rel="noreferrer noopener"`) that
 * detects blocked popups inside sandboxed preview iframes or strict browsers
 * and gives the user an immediate copy-URL / same-frame fallback instead of
 * failing silently.
 */
export function ExternalSiteLink({
  url,
  className,
  children,
  ariaLabel,
  onPopupBlocked,
}: ExternalSiteLinkProps) {
  const [blocked, setBlocked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Preserve native browser behavior for modified / middle / right clicks
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    e.preventDefault();
    const opened = openExternalUrl(url);
    if (!opened) {
      if (onPopupBlocked) {
        onPopupBlocked(url);
      } else {
        setBlocked(true);
        setCopied(false);
      }
    }
  };

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      <a
        href={url}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={ariaLabel}
        onClick={handleClick}
        className={className}
      >
        {children}
      </a>

      {blocked && !onPopupBlocked && (
        <div
          role="status"
          className="mt-2 w-full rounded-xl border border-border-accent bg-[#0b0e13] p-3 text-xs text-ink-secondary shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-ink-primary font-medium">
              New tab blocked by this browser or preview frame.
            </p>
            <button
              type="button"
              onClick={() => setBlocked(false)}
              aria-label="Dismiss blocked popup notice"
              className="shrink-0 rounded p-0.5 text-ink-muted hover:text-ink-primary"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <input
              type="text"
              readOnly
              value={url}
              aria-label="Project website URL"
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
              className="min-w-0 flex-1 rounded-lg border border-border-subtle bg-void px-2.5 py-1.5 font-mono text-[11px] text-ink-primary"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-accent px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-accent-hover"
            >
              {copied ? (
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
              href={url}
              target="_self"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-[11px] font-medium text-ink-primary hover:border-border-strong"
            >
              Open here
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
