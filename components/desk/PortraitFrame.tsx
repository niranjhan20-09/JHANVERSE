"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { DeskObjectId } from "@/data/deskConfig";
import type { RoleModel } from "@/data/roleModels";
import { drawCroppedPortrait } from "@/lib/deskTextures";

interface PortraitFrameProps {
  models: RoleModel[];
  activeIndex: number;
  reducedMotion: boolean;
  onCycle: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}

interface TextureSlot {
  canvas: HTMLCanvasElement;
  tex: THREE.CanvasTexture;
}

/**
 * Digital 4:5 photo frame supporting smooth GPU crossfades between role models.
 *
 * Crossfade technique:
 * Two planes sit back-to-back (`back` snapshot + `front` incoming portrait).
 * Mutable CanvasTextures are created & disposed cleanly inside `useEffect` and
 * attached directly to the material refs so React 19 immutability rules pass
 * with zero per-frame redraws.
 */
export function PortraitFrame({
  models,
  activeIndex,
  reducedMotion,
  onCycle,
  onHoverChange,
}: PortraitFrameProps) {
  const frameGroupRef = useRef<THREE.Group | null>(null);
  const backMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const frontMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const slotsRef = useRef<{ back: TextureSlot; front: TextureSlot } | null>(null);
  const fadeRef = useRef(1);
  const [hovered, setHovered] = useState(false);
  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());

  // Allocate both GPU CanvasTexture slots once on mount and dispose on unmount
  useEffect(() => {
    const createSlot = (): TextureSlot => {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 800;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#101216";
        ctx.fillRect(0, 0, 640, 800);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      return { canvas, tex };
    };

    const back = createSlot();
    const front = createSlot();
    slotsRef.current = { back, front };

    if (backMatRef.current) {
      backMatRef.current.color.set("#ffffff");
      backMatRef.current.map = back.tex;
      backMatRef.current.emissiveMap = back.tex;
      backMatRef.current.needsUpdate = true;
    }
    if (frontMatRef.current) {
      frontMatRef.current.color.set("#ffffff");
      frontMatRef.current.map = front.tex;
      frontMatRef.current.emissiveMap = front.tex;
      frontMatRef.current.needsUpdate = true;
    }

    return () => {
      back.tex.dispose();
      front.tex.dispose();
      slotsRef.current = null;
    };
  }, []);

  // Load and crossfade whenever activeIndex changes
  useEffect(() => {
    const model = models[activeIndex];
    if (!model) return;
    let cancelled = false;

    const applyModelImage = (img: HTMLImageElement) => {
      const slots = slotsRef.current;
      if (cancelled || !slots) return;

      const backCtx = slots.back.canvas.getContext("2d");
      if (backCtx) {
        backCtx.drawImage(slots.front.canvas, 0, 0);
        slots.back.tex.needsUpdate = true;
      }

      drawCroppedPortrait(slots.front.canvas, img, model);
      slots.front.tex.needsUpdate = true;

      fadeRef.current = reducedMotion ? 1 : 0;
      if (frontMatRef.current) {
        frontMatRef.current.opacity = fadeRef.current;
      }
    };

    const cached = imageCacheRef.current.get(model.imageSrc);
    if (cached && cached.complete) {
      applyModelImage(cached);
    } else {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        imageCacheRef.current.set(model.imageSrc, img);
        applyModelImage(img);
      };
      img.src = model.imageSrc;
    }

    return () => {
      cancelled = true;
    };
  }, [activeIndex, models, reducedMotion]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (fadeRef.current < 1) {
      fadeRef.current = Math.min(1, fadeRef.current + dt * 2.4);
      if (frontMatRef.current) {
        frontMatRef.current.opacity = fadeRef.current;
      }
    }

    const grp = frameGroupRef.current;
    if (grp) {
      const alpha = reducedMotion ? 1 : 1 - Math.exp(-8 * dt);
      const targetRotY = hovered ? 0.36 : 0.44;
      const targetY = hovered ? 0.035 : 0;
      grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetRotY, alpha);
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, alpha);
    }
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
    onHoverChange("portraitFrame");
  };

  const handleOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
    onHoverChange(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onCycle();
  };

  return (
    <group
      ref={frameGroupRef}
      name="desk-portrait-frame"
      position={[-2.14, 0, -0.58]}
      rotation={[0, 0.44, 0]}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      {/* Weighted base foot */}
      <RoundedBox
        args={[0.74, 0.04, 0.34]}
        radius={0.012}
        smoothness={3}
        position={[0, 0.02, -0.02]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#1f2228" roughness={0.42} metalness={0.75} />
      </RoundedBox>

      {/* Rear easel support strut */}
      <mesh position={[0, 0.32, -0.17]} rotation={[0.38, 0, 0]} castShadow>
        <boxGeometry args={[0.14, 0.62, 0.032]} />
        <meshStandardMaterial color="#181b21" roughness={0.48} metalness={0.7} />
      </mesh>

      {/* Tilted matte charcoal outer frame holding a 4:5 portrait viewport */}
      <group position={[0, 0.56, 0.02]} rotation={[-0.14, 0, 0]}>
        <RoundedBox
          args={[0.92, 1.12, 0.065]}
          radius={0.02}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#191c22" roughness={0.42} metalness={0.62} />
        </RoundedBox>

        {/* Warm brass bezel accent brightens subtly on hover */}
        <mesh position={[0, 0, 0.033]}>
          <planeGeometry args={[0.818, 1.018]} />
          <meshStandardMaterial
            color={hovered ? "#c9a574" : "#8f7858"}
            emissive="#c9a574"
            emissiveIntensity={hovered ? 0.35 : 0.08}
            roughness={0.32}
            metalness={0.72}
          />
        </mesh>

        {/* Back layer: outgoing portrait snapshot */}
        <mesh position={[0, 0, 0.0342]}>
          <planeGeometry args={[0.8, 1.0]} />
          <meshStandardMaterial
            ref={backMatRef}
            color="#101216"
            emissive="#ffffff"
            emissiveIntensity={0.36}
            roughness={0.22}
            metalness={0.06}
          />
        </mesh>

        {/* Front layer: incoming portrait crossfading opacity 0 -> 1 */}
        <mesh position={[0, 0, 0.0358]}>
          <planeGeometry args={[0.8, 1.0]} />
          <meshStandardMaterial
            ref={frontMatRef}
            color="#101216"
            emissive="#ffffff"
            emissiveIntensity={hovered ? 0.44 : 0.38}
            roughness={0.22}
            metalness={0.06}
            transparent
            opacity={1}
          />
        </mesh>

        {/* 3 indicator dots synced to the active portrait */}
        {models.map((item, idx) => {
          const isActive = idx === activeIndex;
          const x = (idx - (models.length - 1) / 2) * 0.07;
          return (
            <mesh key={item.id} position={[x, -0.525, 0.036]}>
              <circleGeometry args={[isActive ? 0.014 : 0.01, 14]} />
              <meshStandardMaterial
                color={isActive ? "#e8c391" : "#4b5260"}
                emissive={isActive ? "#e8c391" : "#000000"}
                emissiveIntensity={isActive ? 1.8 : 0}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
