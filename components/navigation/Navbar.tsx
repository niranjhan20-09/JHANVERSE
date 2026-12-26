"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_SECTIONS } from "@/data/deskConfig";
import { PROFILE } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

/**
 * Persistent minimal header with fallback navigation so visitors never
 * have to discover hidden 3D objects to reach any portfolio section.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-[rgba(10,11,13,0.78)] backdrop-blur-md">
      <div className="studio-container flex h-[var(--nav-height)] items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Wordmark */}
        <Link
          href="/#home"
          className="justify-self-start flex items-center gap-2.5 font-display text-lg font-semibold tracking-[0.06em] text-ink-primary transition-colors hover:text-accent-hover"
        >
          <span
            className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(59,130,246,0.9)]"
            aria-hidden="true"
          />
          {PROFILE.siteName}
        </Link>

        {/* Desktop navigation — centered symmetrically */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-center gap-1 whitespace-nowrap"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <Link
                key={section.id}
                href={`/#${section.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-lg px-2.5 lg:px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-ink-primary"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                {section.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-2.5 -bottom-[1px] h-[2px] rounded-full bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right spacer so center nav stays mathematically centered on md+ */}
        <div className="hidden md:block" aria-hidden="true" />

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-border-subtle bg-surface p-2 text-ink-primary transition-colors hover:border-border-strong"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-surface md:hidden"
          >
            <ul className="studio-container flex flex-col py-3">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <li key={section.id}>
                    <Link
                      href={`/#${section.id}`}
                      onClick={handleNavClick}
                      className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--accent-electric-soft)] text-accent-hover"
                          : "text-ink-secondary hover:bg-elevated hover:text-ink-primary"
                      }`}
                    >
                      {section.label}
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
