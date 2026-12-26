"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { DeskObjectId } from "@/data/deskConfig";

const SURAKSHA_SCREEN_URL = "/assets/screens/suraksha-phone.png";

interface DeskPropsInput {
  lampOn: boolean;
  phoneRaised: boolean;
  phoneScreenOn: boolean;
  rainPlaying: boolean;
  reducedMotion: boolean;
  onToggleLamp: () => void;
  onOpenJournal: () => void;
  onPhoneClick: () => void;
  onTogglePhoneScreen: () => void;
  onToggleRain: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}

const KEY_ROWS = 5;
const KEY_COLS = 13;

function MechanicalKeyboard() {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const totalKeys = KEY_ROWS * KEY_COLS;

  useEffect(() => {
    const inst = meshRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    let index = 0;
    for (let r = 0; r < KEY_ROWS; r++) {
      for (let c = 0; c < KEY_COLS; c++) {
        const x = (c - (KEY_COLS - 1) / 2) * 0.104;
        const z = (r - (KEY_ROWS - 1) / 2) * 0.095;
        dummy.position.set(x, 0.056 + (KEY_ROWS - 1 - r) * 0.0045, z);
        dummy.rotation.set(0.065, 0, 0);
        const isSpace = r === 4 && c >= 4 && c <= 8;
        dummy.scale.set(isSpace ? 1.06 : 0.9, 1, 0.88);
        dummy.updateMatrix();
        inst.setMatrixAt(index, dummy.matrix);

        if (r === 0 && c === 0) {
          color.set("#3b82f6");
        } else if (r === 4 && c === 12) {
          color.set("#c9a574");
        } else if (c === 0 || c === KEY_COLS - 1) {
          color.set("#232730");
        } else {
          color.set("#1c1f27");
        }
        inst.setColorAt(index, color);
        index++;
      }
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, []);

  return (
    <group name="desk-keyboard" position={[-0.18, 0.018, 0.48]}>
      <RoundedBox
        args={[1.52, 0.058, 0.58]}
        radius={0.014}
        smoothness={3}
        position={[0, 0.025, 0]}
        rotation={[0.065, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#14161b" roughness={0.38} metalness={0.78} />
      </RoundedBox>

      <mesh position={[0, 0.04, -0.292]}>
        <boxGeometry args={[1.38, 0.008, 0.008]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>

      <instancedMesh ref={meshRef} args={[undefined, undefined, totalKeys]} castShadow receiveShadow>
        <boxGeometry args={[0.088, 0.038, 0.08]} />
        <meshStandardMaterial roughness={0.62} metalness={0.08} />
      </instancedMesh>
    </group>
  );
}

function WirelessMouse() {
  return (
    <group name="desk-mouse" position={[1.06, 0.018, 0.54]} rotation={[0, -0.1, 0]}>
      <mesh position={[0, 0.034, 0]} scale={[0.92, 0.62, 1.48]} castShadow receiveShadow>
        <sphereGeometry args={[0.088, 28, 20]} />
        <meshStandardMaterial color="#1c1f26" roughness={0.34} metalness={0.28} />
      </mesh>
      <mesh position={[0, 0.083, -0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.016, 0.016, 0.024, 16]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.4} metalness={0.4} />
      </mesh>
    </group>
  );
}

function DeskLamp({
  lampOn,
  reducedMotion,
  onToggleLamp,
  onHoverChange,
}: {
  lampOn: boolean;
  reducedMotion: boolean;
  onToggleLamp: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}) {
  const lightRef = useRef<THREE.PointLight | null>(null);
  const spotRef = useRef<THREE.SpotLight | null>(null);
  const spotTargetRef = useRef<THREE.Object3D | null>(null);
  const bulbMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [hovered, setHovered] = useState(false);

  // Aim the wide desk-wash spotlight cleanly across the desk slab
  useEffect(() => {
    if (spotRef.current && spotTargetRef.current) {
      spotRef.current.target = spotTargetRef.current;
    }
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-6 * dt);
    const targetPoint = lampOn ? (hovered ? 8.6 : 7.2) : hovered ? 1.1 : 0.35;
    const targetSpot = lampOn ? (hovered ? 12.2 : 10.5) : 0;
    const targetEmissive = lampOn ? (hovered ? 2.7 : 2.3) : 0.18;

    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        targetPoint,
        alpha
      );
    }
    if (spotRef.current) {
      spotRef.current.intensity = THREE.MathUtils.lerp(
        spotRef.current.intensity,
        targetSpot,
        alpha
      );
    }
    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        bulbMatRef.current.emissiveIntensity,
        targetEmissive,
        alpha
      );
    }
  });

  return (
    <group
      name="desk-lamp"
      position={[-3.02, 0, -0.58]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
        onHoverChange("lamp");
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
        onHoverChange(null);
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onToggleLamp();
      }}
    >
      <mesh position={[0, 0.032, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.33, 0.064, 32]} />
        <meshStandardMaterial color="#181a20" roughness={0.42} metalness={0.78} />
      </mesh>
      <mesh position={[-0.08, 0.66, -0.06]} rotation={[0.1, 0, 0.14]} castShadow>
        <cylinderGeometry args={[0.022, 0.028, 1.28, 18]} />
        <meshStandardMaterial color="#1f2229" roughness={0.36} metalness={0.82} />
      </mesh>
      <mesh position={[-0.17, 1.26, -0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.044, 0.044, 0.075, 20]} />
        <meshStandardMaterial color="#c9a574" roughness={0.32} metalness={0.82} />
      </mesh>
      <mesh position={[0.36, 1.62, 0.06]} rotation={[0.18, 0, -0.96]} castShadow>
        <cylinderGeometry args={[0.019, 0.022, 1.22, 18]} />
        <meshStandardMaterial color="#1f2229" roughness={0.36} metalness={0.82} />
      </mesh>

      <group position={[0.88, 1.88, 0.22]} rotation={[0.28, 0.22, -0.44]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.11, 0.28, 0.34, 32, 1, true]} />
          <meshStandardMaterial
            color="#181a20"
            roughness={0.38}
            metalness={0.72}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.065, 0.095, 0.07, 24]} />
          <meshStandardMaterial color="#c9a574" roughness={0.32} metalness={0.82} />
        </mesh>
        <mesh position={[0, -0.13, 0]}>
          <sphereGeometry args={[0.12, 20, 16]} />
          <meshStandardMaterial
            ref={bulbMatRef}
            color={lampOn ? "#ffe1b5" : "#444852"}
            emissive="#e8c391"
            emissiveIntensity={2.3}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Soft local bulb pool near the portrait & notebook */}
      <pointLight
        ref={lightRef}
        position={[0.92, 1.56, 0.36]}
        color="#e8c391"
        intensity={7.2}
        distance={10.5}
        decay={1.45}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />

      {/* Wide warm sweep bathing the desk mat, keyboard, mouse, phone, and gloves */}
      <object3D ref={spotTargetRef} position={[3.05, 0, 0.96]} />
      <spotLight
        ref={spotRef}
        position={[0.92, 1.66, 0.42]}
        color="#e8c391"
        intensity={10.5}
        angle={1.18}
        penumbra={0.92}
        distance={14}
        decay={1.15}
      />
    </group>
  );
}

function NotebookAndPen({
  reducedMotion,
  onOpenJournal,
  onHoverChange,
}: {
  reducedMotion: boolean;
  onOpenJournal: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}) {
  const grpRef = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    const grp = grpRef.current;
    if (!grp) return;
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-9 * Math.min(delta, 0.05));
    grp.position.y = THREE.MathUtils.lerp(grp.position.y, hovered ? 0.045 : 0, alpha);
    grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, hovered ? 0.16 : 0.24, alpha);
  });

  return (
    <group
      ref={grpRef}
      name="desk-notebook"
      position={[-2.24, 0, 0.78]}
      rotation={[0, 0.24, 0]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
        onHoverChange("notebook");
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
        onHoverChange(null);
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onOpenJournal();
      }}
    >
      <RoundedBox
        args={[0.72, 0.062, 0.96]}
        radius={0.012}
        smoothness={3}
        position={[0, 0.031, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#1c1f26" roughness={0.82} metalness={0.06} />
      </RoundedBox>
      <mesh position={[0.018, 0.031, 0]} receiveShadow>
        <boxGeometry args={[0.66, 0.044, 0.91]} />
        <meshStandardMaterial color="#cfc8bc" roughness={0.92} />
      </mesh>
      <mesh position={[0.24, 0.032, 0]}>
        <boxGeometry args={[0.034, 0.067, 0.965]} />
        <meshStandardMaterial color={hovered ? "#3b82f6" : "#2f3542"} roughness={0.78} />
      </mesh>
      <mesh position={[-0.08, 0.025, 0.495]}>
        <boxGeometry args={[0.035, 0.01, 0.06]} />
        <meshStandardMaterial color="#c9a574" roughness={0.42} metalness={0.5} />
      </mesh>
      <group position={[0.02, 0.075, -0.02]} rotation={[0, -0.45, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.013, 0.013, 0.62, 16]} />
          <meshStandardMaterial color="#2a2f3a" roughness={0.28} metalness={0.88} />
        </mesh>
        <mesh position={[0, -0.34, 0]}>
          <coneGeometry args={[0.013, 0.06, 16]} />
          <meshStandardMaterial color="#c9a574" roughness={0.28} metalness={0.88} />
        </mesh>
      </group>
    </group>
  );
}

function StudioHeadphones({
  rainPlaying,
  reducedMotion,
  onToggleRain,
  onHoverChange,
}: {
  rainPlaying: boolean;
  reducedMotion: boolean;
  onToggleRain: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const ring1Ref = useRef<THREE.Mesh | null>(null);
  const ring2Ref = useRef<THREE.Mesh | null>(null);
  const ledMatLeftRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const ledMatRightRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-8 * dt);
    const t = state.clock.elapsedTime;

    const targetGlow = rainPlaying ? (hovered ? 2.8 : 2.1) : hovered ? 1.4 : 0.25;
    if (ledMatLeftRef.current) {
      ledMatLeftRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        ledMatLeftRef.current.emissiveIntensity,
        targetGlow,
        alpha
      );
    }
    if (ledMatRightRef.current) {
      ledMatRightRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        ledMatRightRef.current.emissiveIntensity,
        targetGlow,
        alpha
      );
    }

    // Gentle expanding acoustic rings while ambient rain audio plays
    const animateRing = (mesh: THREE.Mesh | null, offset: number) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      if (!rainPlaying) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      if (reducedMotion) {
        mesh.scale.setScalar(1.25 + offset * 0.2);
        mat.opacity = 0.28;
        return;
      }
      const phase = (t * 0.65 + offset) % 1;
      mesh.scale.setScalar(1 + phase * 0.85);
      mat.opacity = (1 - phase) * 0.42;
    };

    animateRing(ring1Ref.current, 0);
    animateRing(ring2Ref.current, 0.5);
  });

  return (
    <group
      name="desk-headphones"
      position={[2.68, 0, -0.62]}
      rotation={[0, -0.46, 0]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
        onHoverChange("headphones");
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
        onHoverChange(null);
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onToggleRain();
      }}
    >
      <mesh position={[0, 0.024, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.25, 0.27, 0.048, 32]} />
        <meshStandardMaterial color="#181b21" roughness={0.36} metalness={0.84} />
      </mesh>
      <mesh position={[0, 0.56, 0]} castShadow>
        <cylinderGeometry args={[0.024, 0.024, 1.06, 18]} />
        <meshStandardMaterial color="#252932" roughness={0.34} metalness={0.84} />
      </mesh>
      <mesh position={[0, 1.08, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.036, 0.036, 0.14, 16]} />
        <meshStandardMaterial color="#252932" roughness={0.38} metalness={0.82} />
      </mesh>
      <mesh position={[0, 0.74, 0]} castShadow>
        <torusGeometry args={[0.35, 0.042, 16, 40, Math.PI]} />
        <meshStandardMaterial color="#17191e" roughness={0.58} metalness={0.25} />
      </mesh>

      {/* Expanding acoustic ripple rings active when rain sounds play */}
      <mesh ref={ring1Ref} position={[0, 0.62, 0]} visible={false}>
        <torusGeometry args={[0.48, 0.008, 8, 48]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.62, 0]} visible={false}>
        <torusGeometry args={[0.48, 0.008, 8, 48]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} depthWrite={false} />
      </mesh>

      {[-0.31, 0.31].map((x) => (
        <group key={x}>
          <mesh position={[x * 1.08, 0.7, 0]} rotation={[0, 0, x > 0 ? -0.22 : 0.22]} castShadow>
            <cylinderGeometry args={[0.014, 0.014, 0.14, 12]} />
            <meshStandardMaterial color="#2a2f3a" roughness={0.34} metalness={0.84} />
          </mesh>
          <group position={[x, 0.62, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.16, 0.17, 0.095, 28]} />
              <meshStandardMaterial color="#1f222a" roughness={0.36} metalness={0.68} />
            </mesh>
            {/* Subtle blue LED accent ring */}
            <mesh position={[0, x > 0 ? -0.049 : 0.049, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.125, 0.008, 10, 32]} />
              <meshStandardMaterial
                ref={x < 0 ? ledMatLeftRef : ledMatRightRef}
                color="#60a5fa"
                emissive="#38bdf8"
                emissiveIntensity={rainPlaying ? 2.1 : 0.25}
                toneMapped={false}
              />
            </mesh>
            <mesh position={[0, x > 0 ? 0.055 : -0.055, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.125, 0.042, 16, 28]} />
              <meshStandardMaterial color="#111216" roughness={0.82} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

function Smartphone({
  phoneRaised,
  phoneScreenOn,
  reducedMotion,
  onPhoneClick,
  onTogglePhoneScreen,
  onHoverChange,
}: {
  phoneRaised: boolean;
  phoneScreenOn: boolean;
  reducedMotion: boolean;
  onPhoneClick: () => void;
  onTogglePhoneScreen: () => void;
  onHoverChange: (id: DeskObjectId | null) => void;
}) {
  const dockRef = useRef<THREE.Group | null>(null);
  const bodyRef = useRef<THREE.Group | null>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const powerLedMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [hovered, setHovered] = useState(false);
  const [powerHovered, setPowerHovered] = useState(false);

  // Load & dispose the real Suraksha mobile screenshot (720×1600, ratio 0.450)
  useEffect(() => {
    let activeTexture: THREE.Texture | null = null;
    let cancelled = false;

    const loader = new THREE.TextureLoader();
    loader.load(SURAKSHA_SCREEN_URL, (tex) => {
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
        mat.color.set("#dcdcdc");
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

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-7.5 * dt);
    const t = state.clock.elapsedTime;

    // Phone body lifts cleanly off the dock, turns squarely toward the camera,
    // and enlarges slightly so the real Suraksha screenshot is easy to read.
    const body = bodyRef.current;
    if (body) {
      const targetY = phoneRaised ? 0.9 : hovered ? 0.27 : 0.24;
      const targetZ = phoneRaised ? 0.92 : -0.02;
      const targetX = phoneRaised ? -0.22 : 0;
      const targetRotX = phoneRaised ? -0.14 : hovered ? -0.24 : -0.34;
      const targetRotY = phoneRaised ? 0.22 : 0;
      const swayZ = phoneRaised && !reducedMotion ? Math.sin(t * 1.8) * 0.022 : 0;
      const targetScale = phoneRaised ? 1.66 : hovered ? 1.05 : 1.0;

      body.position.x = THREE.MathUtils.lerp(body.position.x, targetX, alpha);
      body.position.y = THREE.MathUtils.lerp(body.position.y, targetY, alpha);
      body.position.z = THREE.MathUtils.lerp(body.position.z, targetZ, alpha);
      body.rotation.x = THREE.MathUtils.lerp(body.rotation.x, targetRotX, alpha);
      body.rotation.y = THREE.MathUtils.lerp(body.rotation.y, targetRotY, alpha);
      body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, swayZ, alpha);

      const s = THREE.MathUtils.lerp(body.scale.x, targetScale, alpha);
      body.scale.setScalar(s);
    }

    // OLED Screen ON vs OFF calibrated for bright white UI screenshot
    const mat = screenMatRef.current;
    if (mat) {
      const targetEmissive = phoneScreenOn
        ? phoneRaised
          ? 0.56
          : hovered
            ? 0.5
            : 0.42
        : 0.0;
      const targetDiffuse = phoneScreenOn ? 0.86 : 0.04;

      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        targetEmissive,
        alpha
      );
      mat.color.setRGB(
        THREE.MathUtils.lerp(mat.color.r, targetDiffuse, alpha),
        THREE.MathUtils.lerp(mat.color.g, targetDiffuse, alpha),
        THREE.MathUtils.lerp(mat.color.b, targetDiffuse, alpha)
      );
    }

    if (powerLedMatRef.current) {
      powerLedMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        powerLedMatRef.current.emissiveIntensity,
        powerHovered ? 2.6 : phoneScreenOn ? 1.4 : 0.25,
        alpha
      );
    }
  });

  return (
    <group
      ref={dockRef}
      name="desk-smartphone"
      position={[1.96, 0, -0.14]}
      rotation={[0, -0.34, 0]}
    >
      {/* Low angled dock base remains grounded on the desk */}
      <RoundedBox
        args={[0.28, 0.036, 0.24]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.018, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#1a1d24" roughness={0.4} metalness={0.8} />
      </RoundedBox>

      {/* Movable matte titanium phone chassis sized for exact 720×1600 (0.45) screen */}
      <group
        ref={bodyRef}
        position={[0, 0.24, -0.02]}
        rotation={[-0.34, 0, 0]}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
          onHoverChange("smartphone");
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
          onHoverChange(null);
        }}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onPhoneClick();
        }}
      >
        <RoundedBox args={[0.268, 0.562, 0.026]} radius={0.026} smoothness={4} castShadow>
          <meshStandardMaterial color="#15181e" roughness={0.28} metalness={0.86} />
        </RoundedBox>

        {/* Exact 0.450 ratio display (0.240 × 0.533) matching suraksha-phone.png */}
        <mesh position={[0, 0, 0.0145]}>
          <planeGeometry args={[0.24, 0.533]} />
          <meshStandardMaterial
            ref={screenMatRef}
            color="#0b0d12"
            emissive="#ffffff"
            emissiveIntensity={0.42}
            roughness={0.16}
            metalness={0.08}
          />
        </mesh>

        {/* Physical right-edge power button (toggles screen ON/OFF independently) */}
        <mesh
          position={[0.144, 0.06, 0]}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setPowerHovered(true);
            document.body.style.cursor = "pointer";
            onHoverChange("smartphone");
          }}
          onPointerOut={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setPowerHovered(false);
          }}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            onTogglePhoneScreen();
          }}
        >
          <boxGeometry args={[0.022, 0.095, 0.026]} />
          <meshStandardMaterial
            ref={powerLedMatRef}
            color={phoneScreenOn ? "#2dd4bf" : "#4a5261"}
            emissive={phoneScreenOn ? "#14b8a6" : "#64748b"}
            emissiveIntensity={phoneScreenOn ? 1.4 : 0.25}
            roughness={0.3}
            metalness={0.6}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

export function DeskProps({
  lampOn,
  phoneRaised,
  phoneScreenOn,
  rainPlaying,
  reducedMotion,
  onToggleLamp,
  onOpenJournal,
  onPhoneClick,
  onTogglePhoneScreen,
  onToggleRain,
  onHoverChange,
}: DeskPropsInput) {
  return (
    <group name="desk-supporting-props">
      <DeskLamp
        lampOn={lampOn}
        reducedMotion={reducedMotion}
        onToggleLamp={onToggleLamp}
        onHoverChange={onHoverChange}
      />
      <MechanicalKeyboard />
      <WirelessMouse />
      <NotebookAndPen
        reducedMotion={reducedMotion}
        onOpenJournal={onOpenJournal}
        onHoverChange={onHoverChange}
      />
      <StudioHeadphones
        rainPlaying={rainPlaying}
        reducedMotion={reducedMotion}
        onToggleRain={onToggleRain}
        onHoverChange={onHoverChange}
      />
      <Smartphone
        phoneRaised={phoneRaised}
        phoneScreenOn={phoneScreenOn}
        reducedMotion={reducedMotion}
        onPhoneClick={onPhoneClick}
        onTogglePhoneScreen={onTogglePhoneScreen}
        onHoverChange={onHoverChange}
      />
    </group>
  );
}
