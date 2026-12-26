"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { DeskObjectId, FocusTarget } from "@/data/deskConfig";
import { ROLE_MODELS } from "@/data/roleModels";
import { useIsMobile } from "@/hooks/useIsMobile";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { disposeRainSound, startRainSound, stopRainSound } from "@/lib/rainAudio";
import { MonitorPreviewModal } from "@/components/projects/MonitorPreviewModal";
import { SurakshaPhoneModal } from "@/components/projects/SurakshaPhoneModal";
import { DeskHud } from "./DeskHud";
import { HeroIntro } from "./HeroIntro";
import { MobileDeskFallback } from "./MobileDeskFallback";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

const DeskScene = dynamic(() => import("./DeskScene").then((m) => m.DeskScene), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-void">
      <div className="flex flex-col items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Loading interactive studio…
        </p>
      </div>
    </div>
  ),
});

/**
 * Responsive landing shell owning all discrete desk state:
 * - Centered HeroIntro sits cleanly ABOVE the interactive desk (zero overlap).
 * - Toolbar buttons zoom the camera smoothly in / out (raising phone/gloves).
 * - Clicking actual 3D items opens their respective views or triggers audio:
 *   Monitor -> 4 live websites modal
 *   Phone (when raised) -> scrollable Suraksha mini-app modal
 *   Headphones -> procedural ambient rain sounds
 *   Gloves -> stance toggle + zoom
 */
export function DeskExperience() {
  const [selectedPortraitIndex, setSelectedPortraitIndex] = useState(0);
  const [glovesRaised, setGlovesRaised] = useState(false);
  const [lampOn, setLampOn] = useState(true);
  const [phoneRaised, setPhoneRaised] = useState(false);
  const [phoneScreenOn, setPhoneScreenOn] = useState(true);
  const [rainPlaying, setRainPlaying] = useState(false);
  const [focusedItem, setFocusedItem] = useState<FocusTarget>(null);
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [surakshaOpen, setSurakshaOpen] = useState(false);
  const [modalInitialSlug, setModalInitialSlug] = useState("civiceye");
  const [hoveredObject, setHoveredObject] = useState<DeskObjectId | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const isMobile = useIsMobile(768);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    return () => {
      disposeRainSound();
    };
  }, []);

  // Pressing Escape when no modal is open zooms back out to the full desk view
  useEffect(() => {
    if (!focusedItem || monitorOpen || surakshaOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFocusedItem(null);
        setPhoneRaised(false);
        setGlovesRaised(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [focusedItem, monitorOpen, surakshaOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const handleCyclePortrait = () => {
    setSelectedPortraitIndex((prev) => (prev + 1) % ROLE_MODELS.length);
  };

  const handleOpenMonitor = (slug = "civiceye") => {
    setModalInitialSlug(slug);
    setMonitorOpen(true);
  };

  const handleResetFocus = () => {
    setFocusedItem(null);
    setPhoneRaised(false);
    setGlovesRaised(false);
  };

  // Bottom HUD toolbar buttons strictly control camera zoom (+ matching lift stance)
  const handleToggleFocus = (target: Exclude<FocusTarget, null>) => {
    const zoomingOut = focusedItem === target;
    const nextFocus: FocusTarget = zoomingOut ? null : target;
    setFocusedItem(nextFocus);
    setPhoneRaised(nextFocus === "smartphone");
    setGlovesRaised(nextFocus === "boxingGloves");
  };

  // Clicking the actual 3D phone: raises + zooms when docked; opens Suraksha app when raised
  const handlePhoneClick = () => {
    if (phoneRaised) {
      setSurakshaOpen(true);
    } else {
      setPhoneRaised(true);
      setGlovesRaised(false);
      setFocusedItem("smartphone");
    }
  };

  // Clicking the actual 3D boxing gloves toggles guard stance & camera zoom together
  const handleToggleGloves = () => {
    const next = !glovesRaised;
    setGlovesRaised(next);
    setPhoneRaised(false);
    setFocusedItem(next ? "boxingGloves" : null);
  };

  const handleToggleRain = async () => {
    if (rainPlaying) {
      stopRainSound();
      setRainPlaying(false);
    } else {
      const ok = await startRainSound();
      if (ok) setRainPlaying(true);
    }
  };

  const fallbackView = (
    <MobileDeskFallback
      selectedPortraitIndex={selectedPortraitIndex}
      glovesRaised={glovesRaised}
      lampOn={lampOn}
      phoneRaised={phoneRaised}
      phoneScreenOn={phoneScreenOn}
      rainPlaying={rainPlaying}
      onSelectPortrait={setSelectedPortraitIndex}
      onToggleGloves={() => setGlovesRaised((prev) => !prev)}
      onToggleLamp={() => setLampOn((prev) => !prev)}
      onTogglePhone={() => setPhoneRaised((prev) => !prev)}
      onTogglePhoneScreen={() => setPhoneScreenOn((prev) => !prev)}
      onOpenSuraksha={() => setSurakshaOpen(true)}
      onToggleRain={handleToggleRain}
      onOpenMonitor={handleOpenMonitor}
    />
  );

  // Brief hydration-safe placeholder keeps the centered intro visible immediately
  if (isMobile === null) {
    return (
      <section
        id="home"
        aria-label="JHANVERSE studio desk"
        className="w-full bg-void pt-[var(--nav-height)]"
      >
        <HeroIntro />
        <div className="flex h-[68svh] min-h-[480px] items-center justify-center bg-void">
          <div className="flex flex-col items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              Initializing JHANVERSE…
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (isMobile || contextLost) {
    return (
      <section
        id="home"
        aria-label={
          contextLost
            ? "JHANVERSE interactive 2D desk fallback"
            : "JHANVERSE interactive mobile desk"
        }
        className="w-full overflow-hidden bg-void pt-[var(--nav-height)]"
      >
        <HeroIntro />
        {fallbackView}
        <MonitorPreviewModal
          open={monitorOpen}
          initialSlug={modalInitialSlug}
          onClose={() => setMonitorOpen(false)}
        />
        <SurakshaPhoneModal
          open={surakshaOpen}
          onClose={() => setSurakshaOpen(false)}
        />
      </section>
    );
  }

  return (
    <section
      id="home"
      aria-label="JHANVERSE intro and interactive 3D studio desk"
      className="w-full bg-void pt-[var(--nav-height)]"
    >
      {/* Centered intro sits cleanly above the 3D desk with zero overlap */}
      <HeroIntro />

      {/* Dedicated interactive 3D studio desk stage */}
      <div className="relative h-[74svh] min-h-[540px] max-h-[780px] w-full overflow-hidden bg-void">
        <div className="absolute inset-0">
          <WebGLErrorBoundary
            fallback={
              <div className="h-full overflow-y-auto bg-void">
                {fallbackView}
              </div>
            }
          >
            <DeskScene
              selectedPortraitIndex={selectedPortraitIndex}
              glovesRaised={glovesRaised}
              lampOn={lampOn}
              phoneRaised={phoneRaised}
              phoneScreenOn={phoneScreenOn}
              rainPlaying={rainPlaying}
              focusedItem={focusedItem}
              monitorOpen={monitorOpen}
              reducedMotion={reducedMotion}
              onCyclePortrait={handleCyclePortrait}
              onToggleGloves={handleToggleGloves}
              onToggleLamp={() => setLampOn((prev) => !prev)}
              onPhoneClick={handlePhoneClick}
              onTogglePhoneScreen={() => setPhoneScreenOn((prev) => !prev)}
              onToggleRain={handleToggleRain}
              onOpenMonitor={() => handleOpenMonitor("civiceye")}
              onOpenJournal={() => scrollToSection("journal")}
              onResetFocus={handleResetFocus}
              onHoverChange={setHoveredObject}
              onContextLost={() => setContextLost(true)}
            />
          </WebGLErrorBoundary>
        </div>

        <div className="pointer-events-none relative z-10 studio-container flex h-full flex-col justify-end py-5 lg:py-7">
          <DeskHud
            hoveredObject={hoveredObject}
            focusedItem={focusedItem}
            selectedPortraitIndex={selectedPortraitIndex}
            lampOn={lampOn}
            phoneRaised={phoneRaised}
            phoneScreenOn={phoneScreenOn}
            rainPlaying={rainPlaying}
            onSelectPortrait={setSelectedPortraitIndex}
            onToggleFocus={handleToggleFocus}
            onResetFocus={handleResetFocus}
            onToggleLamp={() => setLampOn((prev) => !prev)}
            onTogglePhoneScreen={() => setPhoneScreenOn((prev) => !prev)}
          />
        </div>
      </div>

      <MonitorPreviewModal
        open={monitorOpen}
        initialSlug={modalInitialSlug}
        onClose={() => setMonitorOpen(false)}
      />
      <SurakshaPhoneModal
        open={surakshaOpen}
        onClose={() => setSurakshaOpen(false)}
      />
    </section>
  );
}
