"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import type { EmblemFocusPart } from "@/lib/motion";

export interface GearSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef?: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  focusPart: EmblemFocusPart;
  targetAngleOffset: number;
  lockToTargetAngle?: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  darkSurface?: boolean;
  onAngleChange?: (deg: number) => void;
}

/**
 * Builds the 12-tooth outer cyan gear shape with hollow inner bore.
 */
function createGearShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const teeth = 12;
  const rOuter = 2.08;
  const rRoot = 1.72;

  for (let i = 0; i < teeth; i++) {
    const base = (i * Math.PI * 2) / teeth;
    const step = (Math.PI * 2) / teeth;
    const a0 = base - step * 0.36;
    const a1 = base - step * 0.22;
    const a2 = base + step * 0.22;
    const a3 = base + step * 0.36;

    const p0x = Math.cos(a0) * rRoot;
    const p0y = Math.sin(a0) * rRoot;
    const p1x = Math.cos(a1) * rOuter;
    const p1y = Math.sin(a1) * rOuter;
    const p2x = Math.cos(a2) * rOuter;
    const p2y = Math.sin(a2) * rOuter;
    const p3x = Math.cos(a3) * rRoot;
    const p3y = Math.sin(a3) * rRoot;

    if (i === 0) {
      shape.moveTo(p0x, p0y);
    } else {
      shape.lineTo(p0x, p0y);
    }
    shape.lineTo(p1x, p1y);
    shape.lineTo(p2x, p2y);
    shape.lineTo(p3x, p3y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, 1.32, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  return shape;
}

/**
 * Builds a single angular truss beam of the trilateral rotor.
 */
function createRotorBeamShape(): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, 0.04);
  shape.lineTo(-0.04, 2.26);
  shape.lineTo(0.24, 2.26);
  shape.lineTo(0.68, 0.14);
  shape.lineTo(0.36, -0.04);
  shape.lineTo(0.11, 1.46);
  shape.lineTo(-0.11, 0.14);
  shape.closePath();
  return shape;
}

/**
 * Builds the central structural hexagon ring with a negative hexagonal core hole.
 */
function createHexCoreHousingShape(outerR: number, innerR: number): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = Math.PI / 2 + (i * Math.PI) / 3;
    const x = Math.cos(angle) * outerR;
    const y = Math.sin(angle) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const angle = Math.PI / 2 + (i * Math.PI) / 3;
    const x = Math.cos(angle) * innerR;
    const y = Math.sin(angle) * innerR;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  shape.holes.push(hole);

  return shape;
}

export function GearScene({
  scrollProgressRef,
  scrollVelocityRef,
  pointerRef,
  focusPart,
  targetAngleOffset,
  lockToTargetAngle = false,
  isPaused,
  reducedMotion,
  darkSurface = false,
  onAngleChange,
}: GearSceneProps) {
  const assemblyRef = useRef<THREE.Group>(null);
  const gearLayerRef = useRef<THREE.Group>(null);
  const rotorLayerRef = useRef<THREE.Group>(null);
  const coreLayerRef = useRef<THREE.Group>(null);
  const cadRingRef = useRef<THREE.Mesh>(null);
  const ambientAngleRef = useRef(0);
  const lastReportedDegRef = useRef(-1);

  const geometries = useMemo(() => {
    const gearGeo = new THREE.ExtrudeGeometry(createGearShape(), {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.028,
      bevelSize: 0.024,
      bevelSegments: 2,
      curveSegments: 32,
    });
    gearGeo.center();

    const beamGeo = new THREE.ExtrudeGeometry(createRotorBeamShape(), {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.018,
      bevelSegments: 1,
    });
    beamGeo.translate(0, 0, -0.18);

    const hexHousingGeo = new THREE.ExtrudeGeometry(createHexCoreHousingShape(0.84, 0.48), {
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.02,
      bevelSegments: 1,
    });
    hexHousingGeo.center();

    const hexHighlightGeo = new THREE.ExtrudeGeometry(createHexCoreHousingShape(0.51, 0.44), {
      depth: 0.46,
      bevelEnabled: false,
    });
    hexHighlightGeo.center();

    return { gearGeo, beamGeo, hexHousingGeo, hexHighlightGeo };
  }, []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const assembly = assemblyRef.current;
    if (!assembly) return;

    const progress = scrollProgressRef.current;
    const velocity = scrollVelocityRef?.current ?? 0;
    const pointer = pointerRef.current;

    // Continuous smooth idle rotation + scroll-velocity acceleration (unless locked to specialty angle)
    if (!lockToTargetAngle && !isPaused && !reducedMotion) {
      const idleSpeed = 0.16;
      const scrollBoost = Math.min(Math.abs(velocity) * 0.0022, 1.4);
      ambientAngleRef.current += delta * (idleSpeed + scrollBoost);
    }

    const targetZ = lockToTargetAngle
      ? -(targetAngleOffset * Math.PI) / 180
      : -(progress * Math.PI * 2) - (targetAngleOffset * Math.PI) / 180 - ambientAngleRef.current;

    const isExploded = focusPart !== "all";
    const velocityTilt = reducedMotion ? 0 : THREE.MathUtils.clamp(velocity * 0.0006, -0.14, 0.14);
    const baseTiltX = isExploded ? 0.34 : 0.16 + Math.sin(progress * Math.PI * 2) * 0.12 + velocityTilt;
    const baseTiltY = isExploded ? -0.4 : -0.2 + Math.cos(progress * Math.PI * 1.5) * 0.16;

    const mouseTiltX = reducedMotion ? 0 : -pointer.y * 0.22;
    const mouseTiltY = reducedMotion ? 0 : pointer.x * 0.26;

    assembly.rotation.z = THREE.MathUtils.damp(
      assembly.rotation.z,
      targetZ,
      lockToTargetAngle ? 6.5 : 5.5,
      delta
    );
    assembly.rotation.x = THREE.MathUtils.damp(
      assembly.rotation.x,
      baseTiltX + mouseTiltX,
      5,
      delta
    );
    assembly.rotation.y = THREE.MathUtils.damp(
      assembly.rotation.y,
      baseTiltY + mouseTiltY,
      5,
      delta
    );

    if (gearLayerRef.current && rotorLayerRef.current && coreLayerRef.current) {
      const targetGearZ = focusPart === "gear" ? 0.22 : isExploded ? -0.32 : -0.06;
      const targetRotorZ = focusPart === "rotor" ? 0.3 : isExploded ? 0.04 : 0.08;
      const targetCoreZ = focusPart === "core" ? 0.48 : isExploded ? 0.16 : 0.12;

      gearLayerRef.current.position.z = THREE.MathUtils.damp(
        gearLayerRef.current.position.z,
        targetGearZ,
        6,
        delta
      );
      rotorLayerRef.current.position.z = THREE.MathUtils.damp(
        rotorLayerRef.current.position.z,
        targetRotorZ,
        6,
        delta
      );
      coreLayerRef.current.position.z = THREE.MathUtils.damp(
        coreLayerRef.current.position.z,
        targetCoreZ,
        6,
        delta
      );
    }

    if (cadRingRef.current) {
      cadRingRef.current.rotation.z = THREE.MathUtils.damp(
        cadRingRef.current.rotation.z,
        -targetZ * 0.5,
        4,
        delta
      );
    }

    if (onAngleChange) {
      const rawDeg = ((-assembly.rotation.z * 180) / Math.PI) % 360;
      const normDeg = rawDeg < 0 ? rawDeg + 360 : rawDeg;
      const snapped = Math.round(normDeg * 2) / 2;
      if (Math.abs(snapped - lastReportedDegRef.current) >= 0.5) {
        lastReportedDegRef.current = snapped;
        onAngleChange(snapped);
      }
    }
  });

  const rotorColor = darkSurface ? "#1A3D6B" : "#07182E";
  const rotorEdgeColor = focusPart === "rotor" ? "#00B4E5" : darkSurface ? "#38BDF8" : "#0B2240";
  const gearEmissive = focusPart === "gear" ? "#00B4E5" : "#002A3D";
  const gearEmissiveIntensity = focusPart === "gear" ? 0.38 : 0.1;
  const coreHighlightIntensity = focusPart === "core" ? 0.95 : 0.3;

  return (
    <>
      <ambientLight intensity={darkSurface ? 0.72 : 0.68} />
      <directionalLight position={[5, 7, 8]} intensity={1.25} color="#FFFFFF" />
      <directionalLight position={[-6, -4, 5]} intensity={0.85} color="#00B4E5" />
      <directionalLight position={[0, -6, -5]} intensity={0.5} color="#64748B" />

      <group ref={assemblyRef} scale={0.72}>
        {/* Layer 1: Outer 12-tooth Industrial Gear (#00B4E5) */}
        <group ref={gearLayerRef}>
          <mesh geometry={geometries.gearGeo}>
            <meshStandardMaterial
              color={darkSurface ? "#00B4E5" : "#0099CC"}
              metalness={0.38}
              roughness={0.28}
              emissive={gearEmissive}
              emissiveIntensity={gearEmissiveIntensity}
            />
            <Edges
              threshold={20}
              color={focusPart === "gear" ? "#FFFFFF" : "#07182E"}
              opacity={focusPart === "gear" ? 0.85 : 0.45}
              transparent
            />
          </mesh>
        </group>

        {/* Layer 2: Interlocking Trilateral Structural Rotor (#0B2240) */}
        <group ref={rotorLayerRef}>
          {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, idx) => (
            <mesh key={idx} geometry={geometries.beamGeo} rotation={[0, 0, angle]}>
              <meshStandardMaterial
                color={rotorColor}
                metalness={0.45}
                roughness={0.32}
                emissive={focusPart === "rotor" ? "#00B4E5" : "#061426"}
                emissiveIntensity={focusPart === "rotor" ? 0.22 : 0.04}
              />
              <Edges
                threshold={18}
                color={rotorEdgeColor}
                opacity={focusPart === "rotor" ? 0.9 : 0.45}
                transparent
              />
            </mesh>
          ))}
        </group>

        {/* Layer 3: Precision Hexagonal Core Housing & Datum Rim */}
        <group ref={coreLayerRef}>
          <mesh geometry={geometries.hexHousingGeo}>
            <meshStandardMaterial
              color={rotorColor}
              metalness={0.48}
              roughness={0.3}
              emissive={focusPart === "core" ? "#00B4E5" : "#061426"}
              emissiveIntensity={focusPart === "core" ? 0.18 : 0.04}
            />
            <Edges
              threshold={15}
              color={focusPart === "core" ? "#00B4E5" : rotorEdgeColor}
              opacity={focusPart === "core" ? 1 : 0.4}
              transparent
            />
          </mesh>

          <mesh geometry={geometries.hexHighlightGeo}>
            <meshStandardMaterial
              color="#00B4E5"
              metalness={0.35}
              roughness={0.2}
              emissive="#00B4E5"
              emissiveIntensity={coreHighlightIntensity}
            />
          </mesh>
        </group>

        {/* 3D Machined Reference Orbit Ring */}
        <mesh ref={cadRingRef} position={[0, 0, -0.24]}>
          <ringGeometry args={[2.36, 2.385, 96]} />
          <meshBasicMaterial
            color="#00B4E5"
            transparent
            opacity={darkSurface ? 0.42 : 0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </>
  );
}
