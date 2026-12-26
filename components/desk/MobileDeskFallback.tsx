"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  CloudRain,
  Hand,
  Headphones,
  LampDesk,
  Monitor as MonitorIcon,
  Power,
  Smartphone,
} from "lucide-react";
import { ROLE_MODELS, ROLE_MODELS_DISCLAIMER } from "@/data/roleModels";

interface MobileDeskFallbackProps {
  selectedPortraitIndex: number;
  glovesRaised: boolean;
  lampOn: boolean;
  phoneRaised: boolean;
  phoneScreenOn: boolean;
  rainPlaying: boolean;
  onSelectPortrait: (index: number) => void;
  onToggleGloves: () => void;
  onToggleLamp: () => void;
  onTogglePhone: () => void;
  onTogglePhoneScreen: () => void;
  onOpenSuraksha: () => void;
  onToggleRain: () => void;
  onOpenMonitor: (slug?: string) => void;
}

/**
 * Touch-first 2D interactive desk showcase rendered on mobile viewports (< 768px)
 * and as the WebGL ErrorBoundary fallback on desktops without GPU acceleration.
 *
 * Preserves full feature parity with the 3D desk:
 * - Real CivicEye monitor screenshot (taps open live sites browser modal)
 * - Real Suraksha smartphone screenshot (raise/dock lift + screen ON/OFF)
 * - Crossfading role-model portrait switcher (Islam, Goggins, Hormozi)
 * - Physical boxing-gloves stance toggle & warm desk lamp glow toggle
 */
export function MobileDeskFallback({
  selectedPortraitIndex,
  glovesRaised,
  lampOn,
  phoneRaised,
  phoneScreenOn,
  rainPlaying,
  onSelectPortrait,
  onToggleGloves,
  onToggleLamp,
  onTogglePhone,
  onTogglePhoneScreen,
  onOpenSuraksha,
  onToggleRain,
  onOpenMonitor,
}: MobileDeskFallbackProps) {
  const activeModel = ROLE_MODELS[selectedPortraitIndex];

  const handlePrev = () => {
    onSelectPortrait((selectedPortraitIndex - 1 + ROLE_MODELS.length) % ROLE_MODELS.length);
  };
  const handleNext = () => {
    onSelectPortrait((selectedPortraitIndex + 1) % ROLE_MODELS.length);
  };

  return (
    <div
      className="relative w-full pt-8 pb-12 transition-colors duration-500"
      style={{
        backgroundImage: lampOn
          ? "radial-gradient(36rem 24rem at 12% 4%, rgba(232,195,145,0.16), transparent 65%), radial-gradient(30rem 22rem at 92% 18%, rgba(59,130,246,0.12), transparent 65%)"
          : "radial-gradient(30rem 22rem at 92% 18%, rgba(59,130,246,0.08), transparent 65%)",
      }}
    >
      <div className="studio-container space-y-6">
        {/* CivicEye Flagship Monitor Card */}
        <button
          type="button"
          onClick={() => onOpenMonitor("civiceye")}
          className="studio-panel group block w-full overflow-hidden rounded-2xl p-2.5 text-left transition-colors hover:border-border-accent"
        >
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
              <MonitorIcon className="h-3.5 w-3.5 text-accent-hover" aria-hidden="true" />
              Monitor · CivicEye Flagship
            </span>
            <span className="font-mono text-[10px] text-accent-hover">Tap for live sites</span>
          </div>
          <div className="relative aspect-[1918/819] w-full overflow-hidden rounded-xl border border-border-subtle bg-void">
            <Image
              src="/assets/screens/civiceye-monitor.png"
              alt="CivicEye flagship project landing page"
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
              priority
            />
          </div>
        </button>

        {/* Portrait Frame + Suraksha Phone side-by-side */}
        <div className="grid grid-cols-2 gap-4 items-start">
          {/* Switchable Role Model Frame (4:5) */}
          <div
            className="studio-panel rounded-2xl p-2.5 space-y-2.5"
            title={ROLE_MODELS_DISCLAIMER}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border-subtle bg-void">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModel.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeModel.imageSrc}
                    alt={activeModel.alt}
                    fill
                    sizes="50vw"
                    className="object-cover"
                    style={{
                      objectPosition: activeModel.objectPosition,
                      transform: `scale(${activeModel.zoom})`,
                    }}
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-2.5">
                <p className="truncate font-display text-xs font-semibold text-ink-primary">
                  {activeModel.name}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous role model portrait"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-elevated text-ink-secondary"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1">
                {ROLE_MODELS.map((person, idx) => (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => onSelectPortrait(idx)}
                    aria-label={`Show ${person.name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === selectedPortraitIndex ? "w-4 bg-lamp" : "w-1.5 bg-ink-muted/60"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next role model portrait"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-elevated text-ink-secondary"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Suraksha Smartphone Card */}
          <div className="studio-panel rounded-2xl p-2.5 space-y-2.5">
            <motion.button
              type="button"
              onClick={() => (phoneRaised ? onOpenSuraksha() : onTogglePhone())}
              animate={{
                y: phoneRaised ? -10 : 0,
                scale: phoneRaised ? 1.04 : 1,
                rotate: phoneRaised ? -1.5 : 0,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              aria-label={
                phoneRaised
                  ? "Open interactive Suraksha app preview"
                  : "Raise smartphone to view Suraksha"
              }
              className="relative mx-auto block aspect-[9/20] w-full max-w-[9.5rem] overflow-hidden rounded-[1.2rem] border-2 border-[#252a35] bg-[#07090d] shadow-xl"
            >
              <Image
                src="/assets/screens/suraksha-phone.png"
                alt="Suraksha safety app landing page"
                fill
                sizes="40vw"
                className={`object-cover transition-opacity duration-300 ${
                  phoneScreenOn ? "opacity-100" : "opacity-0"
                }`}
              />
              {!phoneScreenOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#06080b]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Screen Off
                  </span>
                </div>
              )}
            </motion.button>

            <div className="flex items-center justify-center gap-1.5">
              <button
                type="button"
                onClick={onTogglePhone}
                aria-pressed={phoneRaised}
                className={`inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border text-[11px] font-medium ${
                  phoneRaised
                    ? "border-[rgba(45,212,191,0.45)] bg-[rgba(20,184,166,0.14)] text-[#5eead4]"
                    : "border-border-subtle bg-elevated text-ink-secondary"
                }`}
              >
                <Smartphone className="h-3 w-3" aria-hidden="true" />
                {phoneRaised ? "Up" : "Dock"}
              </button>
              <button
                type="button"
                onClick={onTogglePhoneScreen}
                aria-pressed={phoneScreenOn}
                aria-label={`Turn phone screen ${phoneScreenOn ? "off" : "on"}`}
                className={`inline-flex h-8 items-center justify-center gap-1 rounded-lg border px-2.5 text-[11px] font-medium ${
                  phoneScreenOn
                    ? "border-[rgba(45,212,191,0.38)] bg-[rgba(20,184,166,0.12)] text-[#5eead4]"
                    : "border-border-subtle bg-elevated text-ink-muted"
                }`}
              >
                <Power className="h-3 w-3" aria-hidden="true" />
                {phoneScreenOn ? "On" : "Off"}
              </button>
            </div>
          </div>
        </div>

        {/* Boxing Gloves, Headphones Rain Audio & Desk Lamp quick touch toggles */}
        <div className="grid grid-cols-3 gap-2.5">
          <motion.button
            type="button"
            onClick={onToggleGloves}
            aria-pressed={glovesRaised}
            animate={{ y: glovesRaised ? -4 : 0, rotate: glovesRaised ? -1.5 : 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            className={`studio-panel flex min-h-[3.25rem] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium ${
              glovesRaised
                ? "border-border-accent bg-[var(--accent-electric-soft)] text-accent-hover"
                : "text-ink-primary"
            }`}
          >
            <Hand className="h-4 w-4" aria-hidden="true" />
            {glovesRaised ? "Gloves Up" : "Gloves"}
          </motion.button>

          <button
            type="button"
            onClick={onToggleRain}
            aria-pressed={rainPlaying}
            className={`studio-panel flex min-h-[3.25rem] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium ${
              rainPlaying
                ? "border-[rgba(56,189,248,0.45)] bg-[rgba(14,165,233,0.16)] text-[#7dd3fc]"
                : "text-ink-secondary"
            }`}
          >
            {rainPlaying ? (
              <CloudRain className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Headphones className="h-4 w-4" aria-hidden="true" />
            )}
            {rainPlaying ? "Rain On" : "Rain Audio"}
          </button>

          <button
            type="button"
            onClick={onToggleLamp}
            aria-pressed={lampOn}
            className={`studio-panel flex min-h-[3.25rem] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium ${
              lampOn
                ? "border-[rgba(232,195,145,0.4)] bg-[var(--lamp-warm-soft)] text-lamp"
                : "text-ink-secondary"
            }`}
          >
            <LampDesk className="h-4 w-4" aria-hidden="true" />
            {lampOn ? "Lamp On" : "Lamp Dim"}
          </button>
        </div>

        <p className="text-center font-mono text-[10px] text-ink-muted">
          Desktop &amp; tablet browsers load the full real-time 3D desk environment.
        </p>
      </div>
    </div>
  );
}
