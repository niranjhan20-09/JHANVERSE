"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ExternalLink,
  Globe,
  Home,
  Layers,
  MapPin,
  Phone,
  PhoneOff,
  Shield,
  Signal,
  Wifi,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ExternalSiteLink } from "@/components/projects/ExternalSiteLink";

interface SurakshaPhoneModalProps {
  open: boolean;
  onClose: () => void;
}

type PhoneTab = "home" | "layers" | "safe" | "live";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

const SURAKSHA_LAYERS = [
  {
    step: "01",
    name: "Journey",
    summary: "Start Guardian Mode for a walk or commute so context stays local and ready.",
  },
  {
    step: "02",
    name: "Detect",
    summary: "Surfaces context-aware risk signals with transparent reasons — never claims verdicts.",
  },
  {
    step: "03",
    name: "Check-in",
    summary: "Prompts a calm grace-period check-in before notifying anyone in your circle.",
  },
  {
    step: "04",
    name: "Escalate",
    summary: "Notifies a chosen Trusted Circle in order (primary contact → backup contact).",
  },
  {
    step: "05",
    name: "Respond",
    summary: "Keeps on-device integrity-hashed evidence timelines and verified safe-place shortcuts.",
  },
];

const SAFE_PLACES_PREVIEW = [
  { name: "24h Transit Hub / Metro", type: "Public lighting & staff" },
  { name: "Verified Pharmacy / Clinic", type: "Open evening desk" },
  { name: "Police Assistance Point", type: "Direct 112 fallback" },
];

/**
 * Interactive phone-framed modal opened by clicking the raised 3D smartphone.
 * Mirrors the split-view reference style: scrollable working Suraksha mini-app
 * inside a matte dark phone bezel on the left, editorial brief & CTAs on the right.
 */
export function SurakshaPhoneModal({ open, onClose }: SurakshaPhoneModalProps) {
  const [tab, setTab] = useState<PhoneTab>("home");
  const [activeLayer, setActiveLayer] = useState(0);
  const [guardianOn, setGuardianOn] = useState(true);
  const [exitCallOpen, setExitCallOpen] = useState(false);
  const [checkInState, setCheckInState] = useState<"idle" | "safe" | "alert">("idle");
  const [blockedUrl, setBlockedUrl] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const project = PROJECTS.find((p) => p.slug === "suraksha") ?? PROJECTS[0];

  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setTab("home");
      setExitCallOpen(false);
      setCheckInState("idle");
      setBlockedUrl(null);
    }
  }

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (exitCallOpen) {
          setExitCallOpen(false);
        } else {
          onClose();
        }
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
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
  }, [open, onClose, exitCallOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="suraksha-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/84 p-4 backdrop-blur-md md:p-8"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grid w-full max-w-5xl items-center gap-8 md:grid-cols-[auto_1fr] lg:gap-12"
          >
            {/* Left: Interactive Suraksha Smartphone Frame */}
            <div className="mx-auto flex h-[min(78svh,640px)] w-[min(90vw,332px)] flex-col overflow-hidden rounded-[2.6rem] border-[3px] border-[#2c333f] bg-[#0b1014] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(45,212,191,0.22)]">
              {/* Top phone status bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#080c0f] px-5 py-2.5 text-[10px] font-mono text-ink-secondary">
                <span className="tracking-[0.12em] text-ink-primary">SURAKSHA</span>
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/25 bg-[#050709]"
                  aria-hidden="true"
                />
                <span className="inline-flex items-center gap-1.5 text-[#5eead4]">
                  <Signal className="h-2.5 w-2.5" aria-hidden="true" />
                  <Wifi className="h-2.5 w-2.5" aria-hidden="true" />
                  94%
                </span>
              </div>

              {/* Scrollable working app viewport */}
              <div className="relative flex-1 overflow-y-auto bg-[#0d1318] p-3.5 text-ink-primary">
                {exitCallOpen ? (
                  /* Simulated Exit Mode Call overlay inside the phone */
                  <div className="flex h-full min-h-[420px] flex-col items-center justify-between rounded-2xl border border-[rgba(45,212,191,0.3)] bg-[linear-gradient(180deg,#0f2027_0%,#0b1015_100%)] p-6 text-center">
                    <div className="space-y-1.5 pt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5eead4]">
                        Exit Mode · Simulated Call
                      </p>
                      <p className="font-display text-2xl font-semibold text-white">
                        Home (Primary)
                      </p>
                      <p className="text-xs text-ink-secondary">Incoming prototype call…</p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/30 p-3 text-[11px] leading-relaxed text-ink-secondary">
                      Helps you step out of an uncomfortable moment naturally. Never auto-dials
                      emergency services.
                    </div>

                    <div className="flex w-full items-center justify-center gap-6 pb-4">
                      <button
                        type="button"
                        onClick={() => setExitCallOpen(false)}
                        aria-label="End simulated call"
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500/90 text-white transition-transform hover:scale-105"
                      >
                        <PhoneOff className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setExitCallOpen(false)}
                        aria-label="Close simulated call preview"
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#14b8a6] text-[#05201e] transition-transform hover:scale-105"
                      >
                        <Phone className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ) : tab === "home" ? (
                  <div className="space-y-3">
                    {/* Hero Card matching Suraksha's identity */}
                    <div className="rounded-2xl border border-[rgba(45,212,191,0.3)] bg-[linear-gradient(135deg,rgba(20,184,166,0.16),rgba(13,19,24,0.92))] p-3.5 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5eead4]">
                          Safety Before SOS
                        </p>
                        <span className="shrink-0 rounded-full border border-[rgba(45,212,191,0.35)] bg-[#0e2625] px-2 py-0.5 font-mono text-[9px] text-[#5eead4]">
                          Prototype
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-white">
                        Safety shouldn&apos;t begin with SOS.
                      </h3>
                      <p className="text-[11px] leading-relaxed text-ink-secondary">
                        Notices early signals, prompts calm check-ins, and notifies your chosen
                        trusted circle before situations escalate.
                      </p>
                    </div>

                    {/* Guardian Mode toggle card */}
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#121920] p-3">
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
                          <Shield
                            className={`h-3.5 w-3.5 ${
                              guardianOn ? "text-[#2dd4bf]" : "text-ink-muted"
                            }`}
                            aria-hidden="true"
                          />
                          Guardian Mode
                        </p>
                        <p className="mt-0.5 text-[10px] text-ink-secondary">
                          {guardianOn
                            ? "Journey preview active (on-device)"
                            : "Paused — tap toggle to simulate"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setGuardianOn((prev) => !prev)}
                        aria-pressed={guardianOn}
                        className={`shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-semibold transition-colors ${
                          guardianOn
                            ? "bg-[#2dd4bf] text-[#042320]"
                            : "border border-white/15 bg-void text-ink-secondary"
                        }`}
                      >
                        {guardianOn ? "ON" : "OFF"}
                      </button>
                    </div>

                    {/* Interactive 5-layer flow chips */}
                    <div className="space-y-2 rounded-2xl border border-white/10 bg-[#121920] p-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        5-Layer Flow (Tap to inspect)
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SURAKSHA_LAYERS.map((layer, idx) => (
                          <button
                            key={layer.step}
                            type="button"
                            onClick={() => setActiveLayer(idx)}
                            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                              activeLayer === idx
                                ? "bg-[#2dd4bf] text-[#042320]"
                                : "border border-white/10 bg-[#0b1015] text-ink-secondary hover:text-white"
                            }`}
                          >
                            {layer.step} {layer.name}
                          </button>
                        ))}
                      </div>
                      <div className="rounded-xl border border-white/8 bg-[#0b1015] p-2.5 space-y-1">
                        <p className="text-xs font-semibold text-[#5eead4]">
                          {SURAKSHA_LAYERS[activeLayer].step} · {SURAKSHA_LAYERS[activeLayer].name}
                        </p>
                        <p className="text-[11px] leading-relaxed text-ink-secondary">
                          {SURAKSHA_LAYERS[activeLayer].summary}
                        </p>
                      </div>
                    </div>

                    {/* Exit Mode preview trigger */}
                    <button
                      type="button"
                      onClick={() => setExitCallOpen(true)}
                      className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#121920] p-3 text-left transition-colors hover:border-[rgba(45,212,191,0.45)]"
                    >
                      <div>
                        <p className="text-xs font-semibold text-white">Try Exit Mode</p>
                        <p className="text-[10px] text-ink-secondary">
                          Preview believable simulated incoming call
                        </p>
                      </div>
                      <Phone className="h-4 w-4 text-[#5eead4]" aria-hidden="true" />
                    </button>

                    <p className="rounded-xl border border-[rgba(232,195,145,0.22)] bg-[rgba(232,195,145,0.06)] px-3 py-2 text-[10px] leading-relaxed text-lamp">
                      Never auto-dials emergency services. Signals only, not verdicts. In real
                      emergencies, call 112 directly.
                    </p>
                  </div>
                ) : tab === "layers" ? (
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-white/10 bg-[#121920] p-3.5 space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5eead4]">
                        Trusted Circle Check-In (Demo)
                      </p>
                      <p className="text-[11px] leading-relaxed text-ink-secondary">
                        Ordered escalation stays on-device: Primary contact first, then backup if a
                        check-in window passes unanswered.
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setCheckInState("safe")}
                          className="flex-1 rounded-xl bg-[#2dd4bf] px-2.5 py-2 text-[11px] font-semibold text-[#042320]"
                        >
                          I&apos;m Safe
                        </button>
                        <button
                          type="button"
                          onClick={() => setCheckInState("alert")}
                          className="flex-1 rounded-xl border border-[rgba(248,113,113,0.45)] bg-red-500/15 px-2.5 py-2 text-[11px] font-semibold text-red-300"
                        >
                          Test Escalate
                        </button>
                      </div>
                      {checkInState !== "idle" && (
                        <div
                          role="status"
                          className={`mt-2 flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] ${
                            checkInState === "safe"
                              ? "bg-[#0e2a28] text-[#5eead4]"
                              : "bg-red-950/60 text-red-200"
                          }`}
                        >
                          {checkInState === "safe" ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <Bell className="h-3.5 w-3.5 shrink-0" />
                          )}
                          <span>
                            {checkInState === "safe"
                              ? "Check-in recorded locally. No alert sent."
                              : "Demo only: Primary → Backup notification preview triggered."}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      {SURAKSHA_LAYERS.map((layer) => (
                        <div
                          key={layer.step}
                          className="rounded-xl border border-white/10 bg-[#121920] p-3"
                        >
                          <p className="font-mono text-[10px] text-[#5eead4]">
                            {layer.step} · {layer.name}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-ink-secondary">
                            {layer.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : tab === "safe" ? (
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-white/10 bg-[#121920] p-3.5 space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5eead4]">
                        Safe Places &amp; Evidence Timeline
                      </p>
                      <p className="text-[11px] leading-relaxed text-ink-secondary">
                        Layout preview showing verified safe-place categories and local
                        integrity-hashed event notes. Live map data opens in the Live tab.
                      </p>
                    </div>
                    {SAFE_PLACES_PREVIEW.map((place) => (
                      <div
                        key={place.name}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#121920] p-3"
                      >
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5eead4]" />
                        <div>
                          <p className="text-xs font-medium text-white">{place.name}</p>
                          <p className="text-[10px] text-ink-secondary">{place.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Tab 4: Embedded real live Suraksha website inside phone frame */
                  <div className="flex h-full min-h-[430px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white">
                    <iframe
                      src={project.liveUrl ?? "https://suraksha2-teal.vercel.app/"}
                      title="Suraksha live prototype"
                      className="h-full w-full flex-1 bg-white"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>

              {/* Bottom 4-tab phone dock matching reference style */}
              <nav
                aria-label="Suraksha phone tabs"
                className="grid grid-cols-4 gap-1 border-t border-white/10 bg-[#080c0f] p-2"
              >
                {(
                  [
                    { id: "home", label: "Home", icon: Home },
                    { id: "layers", label: "Flow", icon: Layers },
                    { id: "safe", label: "Safe", icon: MapPin },
                    { id: "live", label: "Live", icon: Globe },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = tab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setTab(id);
                        setExitCallOpen(false);
                      }}
                      aria-pressed={active}
                      className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 font-mono text-[10px] font-medium transition-colors ${
                        active
                          ? "bg-white text-[#070b0f]"
                          : "text-ink-secondary hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right: Editorial Project Brief */}
            <div className="mx-auto max-w-md space-y-5 md:mx-0">
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5eead4]">
                  Smartphone · Suraksha Prototype
                </p>
                <h2
                  id="suraksha-modal-title"
                  className="font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl"
                >
                  Suraksha — Safety Before SOS
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {project.shortDescription}
                </p>
              </div>

              <ul className="space-y-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary">
                <li>• Tap the 5-layer flow &amp; toggle Guardian Mode</li>
                <li>• Try Exit Mode simulated call &amp; check-in demo</li>
                <li>• Switch to Live tab or open the full case study</li>
              </ul>

              {blockedUrl && (
                <div
                  role="status"
                  className="rounded-xl border border-[rgba(45,212,191,0.4)] bg-[#0b1919] px-3 py-2 text-xs text-ink-primary"
                >
                  New tab blocked by preview frame — copy{" "}
                  <span className="font-mono text-[#5eead4]">{blockedUrl}</span> or open the{" "}
                  <strong>Live</strong> tab inside the phone.
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveUrl && (
                  <ExternalSiteLink
                    url={project.liveUrl}
                    onPopupBlocked={setBlockedUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-[#34d399] px-5 py-2.5 text-xs font-semibold text-[#052019] transition-colors hover:bg-[#5eead4]"
                  >
                    Open Live Site
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </ExternalSiteLink>
                )}

                <Link
                  href="/projects/suraksha"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-surface px-4 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-border-strong"
                >
                  Case study
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-surface/80 px-4 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-border-strong"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
