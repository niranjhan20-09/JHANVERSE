"use client";

import { Download, Printer } from "lucide-react";
import { RESUME_CONFIG } from "@/data/achievements";

/** Download and print controls for the text-rendered resume page. */
export function ResumeActions() {
  return (
    <div className="resume-no-print flex flex-wrap items-center justify-end gap-2">
      <a
        href={RESUME_CONFIG.fileUrl}
        download={RESUME_CONFIG.filename}
        className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download PDF
      </a>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:bg-elevated"
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        Print / Save PDF
      </button>
    </div>
  );
}
