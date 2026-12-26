import Link from "next/link";
import { NAV_SECTIONS } from "@/data/deskConfig";
import { PROFILE } from "@/data/profile";
import { ROLE_MODELS_DISCLAIMER } from "@/data/roleModels";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-[#08090b] py-12">
      <div className="studio-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="font-display text-base font-semibold tracking-[0.06em] text-ink-primary">
            {PROFILE.siteName}
          </p>
          <p className="max-w-md text-xs text-ink-muted">
            {ROLE_MODELS_DISCLAIMER}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_SECTIONS.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              className="text-xs text-ink-secondary transition-colors hover:text-ink-primary"
            >
              {s.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
