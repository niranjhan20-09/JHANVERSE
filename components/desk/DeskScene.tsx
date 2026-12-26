"use client";

import { useEffect, useRef } from "react";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { DeskObjectId, FocusTarget } from "@/data/deskConfig";
import { ROLE_MODELS } from "@/data/roleModels";
import { BoxingGloves } from "./BoxingGloves";
import { DeskProps } from "./DeskProps";
import { DeskSurface } from "./DeskSurface";
import { Monitor } from "./Monitor";
import { PortraitFrame } from "./PortraitFrame";

export interface DeskSceneProps {
  selectedPortraitIndex: number;
  glovesRaised: boolean;
  lampOn: boolean;
  phoneRaised: boolean;
  phoneScreenOn: boolean;
  rainPlaying: boolean;
  focusedItem: FocusTarget;
  monitorOpen: boolean;
  reducedMotion: boolean;
  onCyclePortrait: () => void;
  onToggleGloves: () => void;
  onToggleLamp: () => void;
  onPhoneClick: () => void;
  onTogglePhoneScreen: () => void;
  onToggleRain: () => void;
  onOpenMonitor: () => void;
  onOpenJournal: () => void;
  onResetFocus: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
  onContextLost?: () => void;
}

interface CameraPreset {
  pos: [number, number, number];
  look: [number, number, number];
  parallax: number;
}

const CAMERA_PRESETS: Record<Exclude<FocusTarget, null> | "desk", CameraPreset> = {
  desk: {
    pos: [0.35, 2.38, 5.55],
    look: [0.05, 0.62, -0.1],
    parallax: 0.42,
  },
  monitor: {
    pos: [0.0, 1.24, 1.98],
    look: [0.0, 1.15, -0.8],
    parallax: 0.12,
  },
  smartphone: {
    // Matches the raised phone's world center (~[1.45, 0.90, 0.66])
    pos: [1.18, 0.96, 2.38],
    look: [1.45, 0.88, 0.66],
    parallax: 0.08,
  },
  boxingGloves: {
    pos: [1.62, 0.92, 2.48],
    look: [2.26, 0.36, 0.82],
    parallax: 0.1,
  },
  headphones: {
    pos: [1.92, 1.08, 1.56],
    look: [2.66, 0.62, -0.6],
    parallax: 0.1,
  },
};

/**
 * Smooth camera rig handling both subtle ambient parallax and zoom-in /
 * zoom-out focus transitions toward individual desk items.
 */
function CameraRig({
  focusedItem,
  reducedMotion,
}: {
  focusedItem: FocusTarget;
  reducedMotion: boolean;
}) {
  const posTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.desk.pos));
  const lookCurrent = useRef(new THREE.Vector3(...CAMERA_PRESETS.desk.look));
  const lookTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.desk.look));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const preset = focusedItem ? CAMERA_PRESETS[focusedItem] : CAMERA_PRESETS.desk;
    const pointerX = reducedMotion ? 0 : state.pointer.x;
    const pointerY = reducedMotion ? 0 : state.pointer.y;

    posTarget.current.set(
      preset.pos[0] + pointerX * preset.parallax,
      preset.pos[1] + pointerY * (preset.parallax * 0.52),
      preset.pos[2] - Math.abs(pointerX) * (preset.parallax * 0.22)
    );
    lookTarget.current.set(preset.look[0], preset.look[1], preset.look[2]);

    const speed = focusedItem ? 4.8 : 4.2;
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-speed * dt);
    state.camera.position.lerp(posTarget.current, alpha);
    lookCurrent.current.lerp(lookTarget.current, alpha);
    state.camera.lookAt(lookCurrent.current);
  });

  return null;
}

export function DeskScene({
  selectedPortraitIndex,
  glovesRaised,
  lampOn,
  phoneRaised,
  phoneScreenOn,
  rainPlaying,
  focusedItem,
  monitorOpen,
  reducedMotion,
  onCyclePortrait,
  onToggleGloves,
  onToggleLamp,
  onPhoneClick,
  onTogglePhoneScreen,
  onToggleRain,
  onOpenMonitor,
  onOpenJournal,
  onResetFocus,
  onHoverChange,
  onContextLost,
}: DeskSceneProps) {
  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      camera={{
        position: CAMERA_PRESETS.desk.pos,
        fov: 35,
        near: 0.1,
        far: 45,
      }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(...CAMERA_PRESETS.desk.look);
        gl.domElement.addEventListener(
          "webglcontextlost",
          (event) => {
            event.preventDefault();
            onContextLost?.();
          },
          { once: true }
        );
      }}
      onPointerMissed={() => {
        onHoverChange(null);
        if (focusedItem) onResetFocus();
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMappingExposure: 1.08,
      }}
    >
      <color attach="background" args={["#0a0b0d"]} />
      <fog attach="fog" args={["#0a0b0d", 8.5, 22]} />

      <CameraRig focusedItem={focusedItem} reducedMotion={reducedMotion} />

      <ambientLight intensity={0.28} color="#cfd7e6" />
      <hemisphereLight args={["#b7c7e8", "#161412", 0.35]} />

      <directionalLight
        position={[4.2, 5.5, 2.8]}
        intensity={0.95}
        color="#d7e4ff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
      />

      <directionalLight position={[2.8, 2.2, 3.6]} intensity={0.48} color="#f2d5ad" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#e8c391"
          position={[-4, 3.5, 2]}
          rotation={[0.4, 0.8, 0]}
          scale={[4, 2.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#6fa8ff"
          position={[4, 2.8, -1]}
          rotation={[0.2, -0.9, 0]}
          scale={[5, 2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          color="#ffffff"
          position={[0, 5.5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={6}
        />
      </Environment>

      <DeskSurface />
      <Monitor
        modalOpen={monitorOpen}
        reducedMotion={reducedMotion}
        onSelect={onOpenMonitor}
        onHoverChange={onHoverChange}
      />
      <PortraitFrame
        models={ROLE_MODELS}
        activeIndex={selectedPortraitIndex}
        reducedMotion={reducedMotion}
        onCycle={onCyclePortrait}
        onHoverChange={onHoverChange}
      />
      <BoxingGloves
        raised={glovesRaised}
        reducedMotion={reducedMotion}
        onToggle={onToggleGloves}
        onHoverChange={onHoverChange}
      />
      <DeskProps
        lampOn={lampOn}
        phoneRaised={phoneRaised}
        phoneScreenOn={phoneScreenOn}
        rainPlaying={rainPlaying}
        reducedMotion={reducedMotion}
        onToggleLamp={onToggleLamp}
        onOpenJournal={onOpenJournal}
        onPhoneClick={onPhoneClick}
        onTogglePhoneScreen={onTogglePhoneScreen}
        onToggleRain={onToggleRain}
        onHoverChange={onHoverChange}
      />

      <ContactShadows
        position={[0, 0.002, 0.1]}
        opacity={0.62}
        scale={10}
        blur={2.1}
        far={2.6}
        resolution={512}
        color="#000000"
      />
    </Canvas>
  );
}
