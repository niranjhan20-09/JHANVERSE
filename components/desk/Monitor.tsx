"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { DeskObjectId } from "@/data/deskConfig";

interface MonitorProps {
  modalOpen: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}

const CIVICEYE_SCREEN_URL = "/assets/screens/civiceye-monitor.png";

/**
 * Primary ultrawide studio monitor displaying the real CivicEye front-page
 * screenshot (`1918 × 819`, ratio 2.342 matching the `2.8 × 1.2` LCD panel).
 *
 * Brightness note:
 * Because the screenshot has a light warm-cream background, emissiveIntensity
 * stays calibrated around ~0.46 so colors stay vivid instead of blowing out
 * under ACES Filmic tone mapping.
 */
export function Monitor({
  modalOpen,
  reducedMotion,
  onSelect,
  onHoverChange,
}: MonitorProps) {
  const [hovered, setHovered] = useState(false);
  const fillLightRef = useRef<THREE.PointLight | null>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    let activeTexture: THREE.Texture | null = null;
    let cancelled = false;

    const loader = new THREE.TextureLoader();
    loader.load(CIVICEYE_SCREEN_URL, (tex) => {
      if (cancelled) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      activeTexture = tex;

      const mat = screenMatRef.current;
      if (mat) {
        mat.color.set("#d8d8d8");
        mat.map = tex;
        mat.emissiveMap = tex;
        mat.needsUpdate = true;
      }
    });

    return () => {
      cancelled = true;
      if (activeTexture) activeTexture.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-8 * dt);
    const activeGlow = hovered || modalOpen;

    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(
        fillLightRef.current.intensity,
        activeGlow ? 1.85 : 1.15,
        alpha
      );
    }
    if (screenMatRef.current) {
      screenMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        screenMatRef.current.emissiveIntensity,
        activeGlow ? 0.6 : 0.46,
        alpha
      );
    }
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
    onHoverChange("monitor");
  };

  const handleOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
    onHoverChange(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect();
  };

  const activeBias = hovered || modalOpen;

  return (
    <group
      name="desk-monitor"
      position={[0, 0, -0.82]}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      <RoundedBox
        args={[0.92, 0.036, 0.56]}
        radius={0.012}
        smoothness={3}
        position={[0, 0.018, 0.04]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#1f2229" roughness={0.34} metalness={0.82} />
      </RoundedBox>

      <mesh position={[0, 0.58, -0.14]} rotation={[0.14, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 1.12, 0.055]} />
        <meshStandardMaterial color="#252932" roughness={0.36} metalness={0.8} />
      </mesh>

      <mesh position={[0, 1.14, -0.04]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.06, 28]} />
        <meshStandardMaterial color="#1b1e25" roughness={0.4} metalness={0.82} />
      </mesh>

      <group position={[0, 1.18, 0.03]} rotation={[-0.025, 0, 0]}>
        <RoundedBox
          args={[2.92, 1.32, 0.075]}
          radius={0.028}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#14161b" roughness={0.36} metalness={0.62} />
        </RoundedBox>

        {/* Subtle rear electric-blue bias strip */}
        <mesh position={[0, 0, -0.044]}>
          <boxGeometry args={[2.1, 0.18, 0.012]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={activeBias ? 2.4 : 1.5}
            toneMapped={false}
          />
        </mesh>

        {/* Active LCD panel matching 1918×819 CivicEye screenshot (2.333 vs 2.342) */}
        <mesh position={[0, 0.01, 0.0395]}>
          <planeGeometry args={[2.8, 1.2]} />
          <meshStandardMaterial
            ref={screenMatRef}
            color="#1b1915"
            emissive="#ffffff"
            emissiveIntensity={0.46}
            roughness={0.22}
            metalness={0.04}
          />
        </mesh>

        <mesh position={[0, -0.618, 0.04]}>
          <circleGeometry args={[0.012, 16]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={activeBias ? 2.8 : 2.0}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Soft warm-neutral bounce matching CivicEye's cream UI */}
      <pointLight
        ref={fillLightRef}
        position={[0, 1.05, 0.55]}
        color="#f5e6cf"
        intensity={1.15}
        distance={4.5}
        decay={2}
      />
    </group>
  );
}
