"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { DeskObjectId } from "@/data/deskConfig";
import { createLeatherBumpTexture } from "@/lib/deskTextures";

interface BoxingGlovesProps {
  raised: boolean;
  reducedMotion: boolean;
  onToggle: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}

interface SingleGloveProps {
  bumpMap: THREE.CanvasTexture;
  handedness: "left" | "right";
  position: [number, number, number];
  rotation: [number, number, number];
  accentIntensity: number;
}

function SingleGlove({
  bumpMap,
  handedness,
  position,
  rotation,
  accentIntensity,
}: SingleGloveProps) {
  const side = handedness === "left" ? 1 : -1;

  return (
    <group position={position} rotation={rotation}>
      {/* Main padded knuckle body */}
      <mesh position={[0, 0.145, -0.05]} scale={[1.05, 0.86, 1.38]} castShadow receiveShadow>
        <sphereGeometry args={[0.17, 32, 24]} />
        <meshPhysicalMaterial
          color="#1b1b1f"
          roughness={0.4}
          metalness={0.05}
          clearcoat={0.3}
          clearcoatRoughness={0.45}
          bumpMap={bumpMap}
          bumpScale={0.012}
        />
      </mesh>

      {/* Rounded fingertip curl pad */}
      <mesh position={[0, 0.088, -0.22]} scale={[0.96, 0.68, 0.72]} castShadow receiveShadow>
        <sphereGeometry args={[0.155, 24, 18]} />
        <meshPhysicalMaterial
          color="#18181c"
          roughness={0.45}
          metalness={0.04}
          clearcoat={0.24}
          clearcoatRoughness={0.5}
          bumpMap={bumpMap}
          bumpScale={0.01}
        />
      </mesh>

      {/* Lower palm heel cushion */}
      <mesh position={[0, 0.085, 0.08]} scale={[0.92, 0.66, 0.86]} castShadow receiveShadow>
        <sphereGeometry args={[0.15, 24, 18]} />
        <meshStandardMaterial
          color="#16161a"
          roughness={0.62}
          bumpMap={bumpMap}
          bumpScale={0.008}
        />
      </mesh>

      {/* Folded thumb lobe tucked along inner side */}
      <mesh
        position={[side * 0.145, 0.115, -0.02]}
        rotation={[0.38, side * -0.32, side * 0.48]}
        scale={[0.85, 1.25, 0.82]}
        castShadow
        receiveShadow
      >
        <capsuleGeometry args={[0.056, 0.125, 12, 20]} />
        <meshPhysicalMaterial
          color="#1d1d22"
          roughness={0.44}
          clearcoat={0.24}
          clearcoatRoughness={0.52}
          bumpMap={bumpMap}
          bumpScale={0.01}
        />
      </mesh>

      {/* Warm champagne piping seam */}
      <mesh position={[0, 0.115, 0.165]} rotation={[0.08, 0, 0]} castShadow>
        <torusGeometry args={[0.116, 0.009, 12, 32]} />
        <meshStandardMaterial
          color="#c9a574"
          emissive="#c9a574"
          emissiveIntensity={accentIntensity * 0.35}
          roughness={0.42}
          metalness={0.42}
        />
      </mesh>

      {/* Structured wrist cuff */}
      <mesh position={[0, 0.112, 0.255]} rotation={[Math.PI / 2 + 0.06, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.118, 0.112, 0.19, 28]} />
        <meshPhysicalMaterial
          color="#16171b"
          roughness={0.46}
          clearcoat={0.2}
          clearcoatRoughness={0.55}
          bumpMap={bumpMap}
          bumpScale={0.01}
        />
      </mesh>

      {/* Wide velcro wrist strap */}
      <mesh position={[0, 0.11, 0.27]} rotation={[Math.PI / 2 + 0.06, 0, 0]} castShadow>
        <cylinderGeometry args={[0.123, 0.121, 0.072, 28]} />
        <meshStandardMaterial color="#23252c" roughness={0.72} metalness={0.08} />
      </mesh>

      {/* Minimal electric-blue woven accent bar */}
      <mesh position={[0, 0.228, 0.268]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[0.085, 0.014, 0.036]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={accentIntensity}
          roughness={0.4}
          metalness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Inner dark cuff lining */}
      <mesh position={[0, 0.106, 0.348]} rotation={[Math.PI / 2 + 0.06, 0, 0]}>
        <cylinderGeometry args={[0.095, 0.095, 0.018, 24]} />
        <meshStandardMaterial color="#0b0b0e" roughness={0.95} />
      </mesh>
    </group>
  );
}

/**
 * Hero pair of interactive boxing gloves (physical toggle only — no overlay).
 *
 * State flow:
 *   - React owns `raised` (clicked toggle) and `hovered` (pointer enter/leave).
 *   - `useFrame` runs 60x/sec outside React re-renders to smoothly interpolate
 *     height, subtle swing, and resting tilt toward the active state.
 */
export function BoxingGloves({
  raised,
  reducedMotion,
  onToggle,
  onHoverChange,
}: BoxingGlovesProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const leftRef = useRef<THREE.Group | null>(null);
  const rightRef = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);

  const bumpMap = useMemo(() => createLeatherBumpTexture(), []);

  useEffect(() => {
    return () => {
      bumpMap.dispose();
    };
  }, [bumpMap]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!group || !left || !right) return;

    const dt = Math.min(delta, 0.05);
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-7.5 * dt);
    const t = state.clock.elapsedTime;

    // Group lifts gently on hover, higher and slightly rotated when toggled
    const targetY = raised ? 0.3 : hovered ? 0.085 : 0;
    const swingZ = raised && !reducedMotion ? Math.sin(t * 2.1) * 0.045 : 0;
    const targetRotX = raised ? -0.34 : hovered ? -0.06 : 0;
    const targetRotY = raised ? -0.22 : hovered ? -0.38 : -0.46;

    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, alpha);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, alpha);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, alpha);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, swingZ, alpha);

    // Individual gloves fan subtly outward into a guard-like alternate stance
    left.position.x = THREE.MathUtils.lerp(left.position.x, raised ? -0.23 : -0.17, alpha);
    left.rotation.z = THREE.MathUtils.lerp(left.rotation.z, raised ? 0.24 : 0.04, alpha);

    right.position.x = THREE.MathUtils.lerp(right.position.x, raised ? 0.24 : 0.19, alpha);
    right.rotation.z = THREE.MathUtils.lerp(right.rotation.z, raised ? -0.24 : -0.06, alpha);
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
    onHoverChange("boxingGloves");
  };

  const handleOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
    onHoverChange(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onToggle();
  };

  const accentIntensity = raised ? 2.1 : hovered ? 1.45 : 0.45;

  return (
    <group
      ref={groupRef}
      name="desk-boxing-gloves"
      position={[2.28, 0, 0.88]}
      rotation={[0, -0.46, 0]}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      <group ref={leftRef} position={[-0.17, 0.0, 0.02]} rotation={[0, 0.28, 0.04]}>
        <SingleGlove
          bumpMap={bumpMap}
          handedness="left"
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          accentIntensity={accentIntensity}
        />
      </group>

      <group ref={rightRef} position={[0.19, 0.0, -0.06]} rotation={[-0.02, -0.34, -0.06]}>
        <SingleGlove
          bumpMap={bumpMap}
          handedness="right"
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          accentIntensity={accentIntensity}
        />
      </group>
    </group>
  );
}
