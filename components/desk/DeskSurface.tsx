"use client";

import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { createDeskSurfaceTexture } from "@/lib/deskTextures";

/**
 * Studio desk slab, dark wool desk mat, aluminum frame legs, and matte
 * slatted acoustic backdrop wall. Top face of the desk rests cleanly at y = 0.
 */
export function DeskSurface() {
  const woodTexture = useMemo(() => createDeskSurfaceTexture(), []);

  useEffect(() => {
    return () => {
      woodTexture.dispose();
    };
  }, [woodTexture]);

  // Subtle architectural wall slats behind the desk
  const slatPositions = useMemo(() => {
    const arr: number[] = [];
    for (let x = -4.8; x <= 4.81; x += 0.34) {
      arr.push(Number(x.toFixed(2)));
    }
    return arr;
  }, []);

  return (
    <group name="desk-environment">
      {/* Main matte dark-walnut / charcoal desk slab (top face at y = 0) */}
      <RoundedBox
        args={[7.8, 0.18, 3.85]}
        radius={0.03}
        smoothness={4}
        position={[0, -0.09, 0]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial
          map={woodTexture}
          color="#25272d"
          roughness={0.62}
          metalness={0.08}
        />
      </RoundedBox>

      {/* Dark brushed aluminum under-edge trim */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[7.45, 0.05, 3.45]} />
        <meshStandardMaterial color="#121418" roughness={0.38} metalness={0.78} />
      </mesh>

      {/* Desk legs (extending down into studio shadow) */}
      {[
        [-3.45, -1.65, -1.45],
        [3.45, -1.65, -1.45],
        [-3.45, -1.65, 1.45],
        [3.45, -1.65, 1.45],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 2.9, 0.14]} />
          <meshStandardMaterial color="#101216" roughness={0.42} metalness={0.82} />
        </mesh>
      ))}

      {/* Dark felt desk mat (top face at y = 0.018) */}
      <RoundedBox
        args={[3.55, 0.018, 1.56]}
        radius={0.008}
        smoothness={3}
        position={[0.05, 0.009, 0.42]}
        receiveShadow
      >
        <meshStandardMaterial color="#15171c" roughness={0.94} metalness={0.02} />
      </RoundedBox>

      {/* Subtle electric-blue edge thread strip along back edge of desk */}
      <mesh position={[0, 0.004, -1.89]}>
        <boxGeometry args={[7.2, 0.01, 0.018]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.15}
          toneMapped={false}
        />
      </mesh>

      {/* Studio back wall catching warm lamp cone & blue monitor spill */}
      <mesh position={[0, 1.85, -2.06]} receiveShadow>
        <planeGeometry args={[18, 7.6]} />
        <meshStandardMaterial color="#0f1115" roughness={0.92} metalness={0.02} />
      </mesh>

      {/* Vertical acoustic slats for subtle cinematic rhythm behind the desk */}
      {slatPositions.map((x) => (
        <mesh key={x} position={[x, 1.85, -2.01]} receiveShadow>
          <boxGeometry args={[0.14, 7.2, 0.07]} />
          <meshStandardMaterial color="#14171d" roughness={0.86} metalness={0.06} />
        </mesh>
      ))}

      {/* Floor plane deep beneath desk to ground shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.1, 0]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial color="#090a0c" roughness={0.95} metalness={0.0} />
      </mesh>
    </group>
  );
}
