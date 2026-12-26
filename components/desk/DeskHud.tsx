"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  Hand,
  Headphones,
  LampDesk,
  Monitor as MonitorIcon,
  Power,
  Smartphone,
  ZoomOut,
} from "lucide-react";
import { DESK_OBJECTS, type DeskObjectId, type FocusTarget } from "@/data/deskConfig";
import { ROLE_MODELS, ROLE_MODELS_DISCLAIMER } from "@/data/roleModels";

interface DeskHudProps {
  hoveredObject: DeskObjectId | null;
  focusedItem: FocusTarget;
  selectedPortraitIndex: number;
  lampOn: boolean;
  phoneRaised: boolean;
  phoneScreenOn: boolean;
  rainPlaying: boolean;
  onSelectPortrait: (index: number) => void;
  onToggleFocus: (target: Exclude<FocusTarget, null>) => void;
  onResetFocus: () => void;
  onToggleLamp: () => void;
  onTogglePhoneScreen: () => void;
}

/**
 * Accessible HTML HUD synchronized with the 3D desk state.
 *
 * Toolbar interaction contract:
 * - Item buttons (Monitor, Phone, Gloves, Headphones) strictly zoom the
 *   camera smoothly in / out (and raise the phone or gloves with the zoom).
 * - Clicking the actual 3D objects opens their pages or toggles audio:
 *   Monitor -> 4 live sites modal, raised Phone -> Suraksha app modal,
 *   Headphones -> ambient rain sounds, Gloves -> guard stance toggle.
 */
export function DeskHud({
  hoveredObject,
  focusedItem,
  selectedPortraitIndex,
  lampOn,
  phoneRaised,
  phoneScreenOn,
  rainPlaying,
  onSelectPortrait,
  onToggleFocus,
  onResetFocus,
  onToggleLamp,
  onTogglePhoneScreen,
}: DeskHudProps) {
  const hoveredMeta = hoveredObject
    ? DESK_OBJECTS.find((item) => item.id === hoveredObject)
    : null;

  const activeModel = ROLE_MODELS[selectedPortraitIndex];

  const dynamicHint = (() => {
    if (!hoveredMeta) return null;
    if (hoveredMeta.id === "boxingGloves") {
      return focusedItem === "boxingGloves"
        ? "Click gloves to rest & zoom out"
        : "Click gloves to raise stance & zoom in";
    }
    if (hoveredMeta.id === "portraitFrame") {
      return `Click to switch portrait (${selectedPortraitIndex + 1} / ${ROLE_MODELS.length})`;
    }
    if (hoveredMeta.id === "lamp") {
      return lampOn ? "Click to dim warm desk lamp" : "Click to turn on warm desk lamp";
    }
    if (hoveredMeta.id === "smartphone") {
      return phoneRaised
        ? "Click raised phone to open Suraksha app · Side button toggles screen"
        : `Click phone to raise & zoom in (${phoneScreenOn ? "screen on" : "screen off"})`;
    }
    if (hoveredMeta.id === "headphones") {
      return rainPlaying
        ? "Rain sounds playing — click headphones to pause"
        : "Click headphones to play ambient rain sounds";
    }
    return hoveredMeta.hint;
  })();

  const handlePrev = () => {
    onSelectPortrait((selectedPortraitIndex - 1 + ROLE_MODELS.length) % ROLE_MODELS.length);
  };

  const handleNext = () => {
    onSelectPortrait((selectedPortraitIndex + 1) % ROLE_MODELS.length);
  };

  return (
    <div className="pointer-events-none flex flex-col gap-3">
      {/* Live hover tooltip pill synced with 3D raycast hover */}
      <div className="min-h-[2.25rem] flex items-center gap-2 flex-wrap">
        <AnimatePresence mode="wait">
          {hoveredMeta && dynamicHint ? (
            <motion.div
              key={`${hoveredMeta.id}-${focusedItem}-${lampOn}-${phoneRaised}-${phoneScreenOn}-${rainPlaying}-${selectedPortraitIndex}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-[rgba(14,16,21,0.92)] px-3.5 py-1.5 backdrop-blur-md shadow-lg"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lamp" aria-hidden="true" />
              <span className="font-display text-xs font-medium text-ink-primary">
                {hoveredMeta.label}
              </span>
              <span className="font-mono text-[11px] text-ink-secondary">{dynamicHint}</span>
            </motion.div>
          ) : (
            <motion.p
              key="idle-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono text-[11px] text-ink-muted"
            >
              Buttons below zoom in/out · Click the actual monitor, raised phone, headphones, or gloves to interact.
            </motion.p>
          )}
        </AnimatePresence>

        {rainPlaying && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(56,189,248,0.4)] bg-[rgba(14,28,42,0.88)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#7dd3fc]">
            <CloudRain className="h-3 w-3" aria-hidden="true" />
            Rain Audio On
          </span>
        )}
      </div>

      {/* Bottom camera-zoom control dock + explore link */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="toolbar"
          aria-label="Desk camera zoom and lighting controls"
          className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-2xl border border-border-subtle bg-[rgba(12,14,18,0.86)] p-2 backdrop-blur-md"
        >
          {/* Portrait switcher */}
          <div
            className="flex items-center gap-1 rounded-xl border border-border-subtle bg-surface px-1.5 py-1"
            title={ROLE_MODELS_DISCLAIMER}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous role model portrait"
              className="rounded-lg p-1 text-ink-secondary transition-colors hover:bg-elevated hover:text-ink-primary"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[8rem] px-1 text-center font-mono text-[11px] text-ink-primary">
              {activeModel.name}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next role model portrait"
              className="rounded-lg p-1 text-ink-secondary transition-colors hover:bg-elevated hover:text-ink-primary"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="hidden sm:block h-5 w-px bg-border-subtle" aria-hidden="true" />

          {/* Monitor zoom toggle */}
          <button
            type="button"
            onClick={() => onToggleFocus("monitor")}
            aria-pressed={focusedItem === "monitor"}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              focusedItem === "monitor"
                ? "border-border-accent bg-accent text-white"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
            }`}
          >
            <MonitorIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Monitor
          </button>

          {/* Phone zoom & raise toggle */}
          <button
            type="button"
            onClick={() => onToggleFocus("smartphone")}
            aria-pressed={focusedItem === "smartphone"}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              focusedItem === "smartphone"
                ? "border-[rgba(45,212,191,0.5)] bg-[rgba(20,184,166,0.2)] text-[#5eead4]"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            Phone
          </button>

          {/* Phone screen OLED power toggle */}
          <button
            type="button"
            onClick={onTogglePhoneScreen}
            aria-pressed={phoneScreenOn}
            aria-label={`Turn phone screen ${phoneScreenOn ? "off" : "on"}`}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              phoneScreenOn
                ? "border-[rgba(45,212,191,0.38)] bg-[rgba(20,184,166,0.12)] text-[#5eead4]"
                : "border-border-subtle bg-surface text-ink-muted hover:border-border-strong hover:text-ink-primary"
            }`}
          >
            <Power className="h-3.5 w-3.5" aria-hidden="true" />
            {phoneScreenOn ? "On" : "Off"}
          </button>

          {/* Boxing gloves zoom & raise toggle */}
          <button
            type="button"
            onClick={() => onToggleFocus("boxingGloves")}
            aria-pressed={focusedItem === "boxingGloves"}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              focusedItem === "boxingGloves"
                ? "border-border-accent bg-[var(--accent-electric-soft)] text-accent-hover"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
            }`}
          >
            <Hand className="h-3.5 w-3.5" aria-hidden="true" />
            Gloves
          </button>

          {/* Headphones zoom toggle */}
          <button
            type="button"
            onClick={() => onToggleFocus("headphones")}
            aria-pressed={focusedItem === "headphones"}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              focusedItem === "headphones"
                ? "border-[rgba(56,189,248,0.5)] bg-[rgba(14,165,233,0.18)] text-[#7dd3fc]"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
            }`}
          >
            <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
            Headphones
          </button>

          {/* Desk lamp toggle */}
          <button
            type="button"
            onClick={onToggleLamp}
            aria-pressed={lampOn}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              lampOn
                ? "border-[rgba(232,195,145,0.4)] bg-[var(--lamp-warm-soft)] text-lamp"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary"
            }`}
          >
            <LampDesk className="h-3.5 w-3.5" aria-hidden="true" />
            {lampOn ? "Lamp" : "Dim"}
          </button>

          {/* Explicit Zoom-Out reset button whenever zoomed in */}
          {focusedItem && (
            <button
              type="button"
              onClick={onResetFocus}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-elevated px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:bg-surface"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
              Reset View
            </button>
          )}
        </div>

        <a
          href="#about"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-border-subtle bg-[rgba(18,20,24,0.82)] px-4 py-2 text-xs font-medium text-ink-primary backdrop-blur-sm transition-colors hover:border-border-accent hover:text-accent-hover"
        >
          Explore sections
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
