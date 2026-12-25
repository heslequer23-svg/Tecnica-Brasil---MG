"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Edges, Environment, Lightformer, Line } from "@react-three/drei";
import * as THREE from "three";

import { SKID_CYCLE_SECONDS, getAutoChapterIndex } from "@/components/skid/skidData";

export type SkidViewMode = "auto" | "manual" | "assembled" | "exploded";
export type SkidRenderStyle = "metallic" | "blueprint";

export interface IndustrialSkidSceneProps {
  progressRef: React.MutableRefObject<number>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  viewMode: SkidViewMode;
  isPlaying: boolean;
  manualChapterIdx: number;
  renderStyle: SkidRenderStyle;
  activeChapterIndex: number;
  onAutoChapterChange: (idx: number) => void;
}

const EXPLODE_OFFSETS: Record<string, [number, number, number]> = {
  civil: [0, -1.05, 0],
  estrutura: [0, -0.2, -0.15],
  spools: [0, 1.35, -0.45],
  mecanica: [-1.05, 0.55, 0.45],
  automacao: [0.22, 1.35, 1.1],
  eletrica: [1.45, 0.42, 0.2],
};

function smoothstep01(value: number, start: number, end: number): number {
  const t = THREE.MathUtils.clamp((value - start) / (end - start), 0, 1);
  return t * t * (3 - 2 * t);
}

function createRoundedPipeCurve(points: [number, number, number][], fillet = 0.26): THREE.CurvePath<THREE.Vector3> {
  const vecs = points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const path = new THREE.CurvePath<THREE.Vector3>();
  if (vecs.length < 2) return path;

  let cursor = vecs[0].clone();

  for (let i = 1; i < vecs.length - 1; i++) {
    const prev = vecs[i - 1];
    const curr = vecs[i];
    const next = vecs[i + 1];

    const vIn = curr.clone().sub(prev);
    const vOut = next.clone().sub(curr);
    const maxF = Math.min(vIn.length() * 0.42, vOut.length() * 0.42, fillet);

    const pStart = curr.clone().sub(vIn.clone().normalize().multiplyScalar(maxF));
    const pEnd = curr.clone().add(vOut.clone().normalize().multiplyScalar(maxF));

    if (cursor.distanceTo(pStart) > 0.001) {
      path.add(new THREE.LineCurve3(cursor.clone(), pStart));
    }
    path.add(new THREE.QuadraticBezierCurve3(pStart, curr.clone(), pEnd));
    cursor = pEnd.clone();
  }

  const last = vecs[vecs.length - 1];
  if (cursor.distanceTo(last) > 0.001) {
    path.add(new THREE.LineCurve3(cursor, last));
  }

  return path;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 112 + Math.floor((Math.sin(y * 0.9) * 0.5 + 0.5) * 44) + ((y * 37) % 19);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.needsUpdate = true;
  return tex;
}

function createGratingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#081426";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 5;
    const step = 32;
    for (let i = 0; i <= 256; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
    ctx.strokeStyle = "#00B4E5";
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 256; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 1.6);
  tex.needsUpdate = true;
  return tex;
}

function createGaugeFaceTexture(tag: string, barReading: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.arc(128, 128, 124, 0, Math.PI * 2);
    ctx.fill();

    // Inner ring
    ctx.strokeStyle = "#0B2240";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(128, 128, 118, 0, Math.PI * 2);
    ctx.stroke();

    // Operating cyan arc
    ctx.strokeStyle = "#00B4E5";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(128, 128, 92, Math.PI * 0.85, Math.PI * 1.85);
    ctx.stroke();

    // Graduated ticks
    for (let i = 0; i <= 16; i++) {
      const ang = Math.PI * 0.75 + (i / 16) * Math.PI * 1.5;
      const major = i % 2 === 0;
      const r1 = major ? 76 : 84;
      const r2 = 100;
      ctx.strokeStyle = "#0B2240";
      ctx.lineWidth = major ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(ang) * r1, 128 + Math.sin(ang) * r1);
      ctx.lineTo(128 + Math.cos(ang) * r2, 128 + Math.sin(ang) * r2);
      ctx.stroke();
    }

    ctx.fillStyle = "#0B2240";
    ctx.font = "700 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BAR", 128, 178);

    ctx.fillStyle = "#007094";
    ctx.font = "700 18px monospace";
    ctx.fillText(tag, 128, 96);

    ctx.fillStyle = "#475569";
    ctx.font = "600 16px monospace";
    ctx.fillText(`${barReading}`, 128, 204);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface HBeamProps {
  length: number;
  height?: number;
  width?: number;
  thickness?: number;
  position: [number, number, number];
  rotation?: [number, number, number];
  material: THREE.Material;
  edgeColor: string;
  showEdges: boolean;
}

function HBeam({
  length,
  height = 0.2,
  width = 0.16,
  thickness = 0.026,
  position,
  rotation = [0, 0, 0],
  material,
  edgeColor,
  showEdges,
}: HBeamProps) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, (height - thickness) / 2, 0]} material={material}>
        <boxGeometry args={[length, thickness, width]} />
        {showEdges && <Edges color={edgeColor} threshold={25} transparent opacity={0.5} />}
      </mesh>
      <mesh position={[0, -(height - thickness) / 2, 0]} material={material}>
        <boxGeometry args={[length, thickness, width]} />
        {showEdges && <Edges color={edgeColor} threshold={25} transparent opacity={0.5} />}
      </mesh>
      <mesh material={material}>
        <boxGeometry args={[length, height - thickness * 2, thickness]} />
      </mesh>
    </group>
  );
}

interface ValveAssemblyProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  wheelRef: React.RefObject<THREE.Group | null>;
  bodyMat: THREE.Material;
  accentMat: THREE.Material;
  edgeColor: string;
  showEdges: boolean;
}

function ValveAssembly({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  wheelRef,
  bodyMat,
  accentMat,
  edgeColor,
  showEdges,
}: ValveAssemblyProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Valve body */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={bodyMat}>
        <cylinderGeometry args={[0.16, 0.16, 0.34, 18]} />
        {showEdges && <Edges color={edgeColor} threshold={22} transparent opacity={0.55} />}
      </mesh>
      {/* Side flanges */}
      <mesh position={[-0.17, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={bodyMat}>
        <cylinderGeometry args={[0.23, 0.23, 0.045, 20]} />
      </mesh>
      <mesh position={[0.17, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={bodyMat}>
        <cylinderGeometry args={[0.23, 0.23, 0.045, 20]} />
      </mesh>
      {/* Bonnet neck */}
      <mesh position={[0, 0.22, 0]} material={bodyMat}>
        <cylinderGeometry args={[0.095, 0.12, 0.28, 16]} />
      </mesh>
      <mesh position={[0, 0.32, 0]} material={accentMat}>
        <cylinderGeometry args={[0.13, 0.13, 0.04, 16]} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.44, 0]} material={bodyMat}>
        <cylinderGeometry args={[0.025, 0.025, 0.24, 10]} />
      </mesh>
      {/* Spoked Handwheel */}
      <group ref={wheelRef} position={[0, 0.54, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={accentMat}>
          <torusGeometry args={[0.2, 0.024, 10, 24]} />
        </mesh>
        <mesh material={accentMat}>
          <cylinderGeometry args={[0.04, 0.04, 0.05, 10]} />
        </mesh>
        {[0, Math.PI / 2].map((a) => (
          <mesh key={a} rotation={[0, a, Math.PI / 2]} material={accentMat}>
            <cylinderGeometry args={[0.015, 0.015, 0.39, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

interface FlangeSpec {
  position: [number, number, number];
  rotation: [number, number, number];
  outerR: number;
  boltR: number;
}

const FLANGE_SPECS: FlangeSpec[] = [
  // Main overhead header flanges
  { position: [-2.45, 1.45, -0.92], rotation: [0, 0, 0], outerR: 0.31, boltR: 0.265 },
  { position: [-1.45, 2.55, -0.92], rotation: [0, 0, Math.PI / 2], outerR: 0.31, boltR: 0.265 },
  { position: [0.35, 2.55, -0.92], rotation: [0, 0, Math.PI / 2], outerR: 0.31, boltR: 0.265 },
  { position: [1.75, 2.55, -0.92], rotation: [0, 0, Math.PI / 2], outerR: 0.31, boltR: 0.265 },
  { position: [2.05, 1.82, -0.35], rotation: [0, 0, 0], outerR: 0.29, boltR: 0.245 },
  // Secondary parallel spool flanges
  { position: [-1.15, 2.18, -0.52], rotation: [0, 0, Math.PI / 2], outerR: 0.22, boltR: 0.185 },
  { position: [0.55, 2.18, -0.52], rotation: [0, 0, Math.PI / 2], outerR: 0.22, boltR: 0.185 },
  // Vessel nozzle drop flanges
  { position: [-1.52, 1.66, -0.68], rotation: [0, 0, 0], outerR: 0.2, boltR: 0.165 },
  { position: [-0.62, 1.66, -0.68], rotation: [0, 0, 0], outerR: 0.2, boltR: 0.165 },
  // Lower manifold header flanges
  { position: [-1.62, 1.15, 0.08], rotation: [0, 0, Math.PI / 2], outerR: 0.2, boltR: 0.168 },
  { position: [0.15, 1.15, 0.08], rotation: [0, 0, Math.PI / 2], outerR: 0.2, boltR: 0.168 },
  { position: [1.18, 1.15, 0.08], rotation: [0, 0, Math.PI / 2], outerR: 0.2, boltR: 0.168 },
];

export function IndustrialSkidScene({
  progressRef,
  progressBarRef,
  pointerRef,
  viewMode,
  isPlaying,
  manualChapterIdx,
  renderStyle,
  activeChapterIndex,
  onAutoChapterChange,
}: IndustrialSkidSceneProps) {
  const { camera } = useThree();

  const civilRef = useRef<THREE.Group>(null);
  const estruturaRef = useRef<THREE.Group>(null);
  const spoolsRef = useRef<THREE.Group>(null);
  const mecanicaRef = useRef<THREE.Group>(null);
  const automacaoRef = useRef<THREE.Group>(null);
  const eletricaRef = useRef<THREE.Group>(null);
  const guideLinesRef = useRef<THREE.Group>(null);

  const pumpShaftRef = useRef<THREE.Group>(null);
  const valveWheelARef = useRef<THREE.Group>(null);
  const valveWheelBRef = useRef<THREE.Group>(null);
  const valveWheelCRef = useRef<THREE.Group>(null);
  const flowRing1Ref = useRef<THREE.Mesh>(null);
  const flowRing2Ref = useRef<THREE.Mesh>(null);
  const needleRefs = useRef<(THREE.Mesh | null)[]>([null, null, null, null]);
  const boltsInstancedRef = useRef<THREE.InstancedMesh>(null);

  const ccmLedMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const isBlueprint = renderStyle === "blueprint";

  const resources = useMemo(() => {
    const brushedTex = createBrushedMetalTexture();
    const gratingTex = createGratingTexture();
    const gaugeTextures = [
      createGaugeFaceTexture("PT-01", 42),
      createGaugeFaceTexture("PT-02", 86),
      createGaugeFaceTexture("PT-03", 64),
      createGaugeFaceTexture("PT-04", 118),
    ];

    // Pipe curves inspired by the two industrial reference photos
    const mainHeaderCurve = createRoundedPipeCurve(
      [
        [-2.45, 0.72, -0.92],
        [-2.45, 2.55, -0.92],
        [2.05, 2.55, -0.92],
        [2.05, 2.55, -0.35],
        [2.05, 1.15, -0.35],
        [1.35, 1.15, 0.08],
      ],
      0.34
    );
    const mainHeaderGeo = new THREE.TubeGeometry(mainHeaderCurve, 84, 0.2, 22, false);

    const secondaryCurve = createRoundedPipeCurve(
      [
        [-2.25, 2.18, -0.52],
        [1.25, 2.18, -0.52],
        [1.25, 1.15, -0.52],
        [1.25, 1.15, 0.08],
      ],
      0.24
    );
    const secondaryGeo = new THREE.TubeGeometry(secondaryCurve, 56, 0.13, 18, false);

    const bypassArchCurve = createRoundedPipeCurve(
      [
        [-0.95, 2.18, -0.52],
        [-0.95, 3.22, -0.52],
        [0.45, 3.22, -0.52],
        [0.45, 2.18, -0.52],
      ],
      0.26
    );
    const bypassArchGeo = new THREE.TubeGeometry(bypassArchCurve, 48, 0.095, 16, false);

    const manifoldCurve = createRoundedPipeCurve(
      [
        [-1.88, 1.15, 0.08],
        [1.38, 1.15, 0.08],
      ],
      0.1
    );
    const manifoldGeo = new THREE.TubeGeometry(manifoldCurve, 12, 0.125, 18, false);

    const pumpSuctionCurve = createRoundedPipeCurve(
      [
        [-1.85, 1.15, 0.08],
        [-1.85, 1.15, 0.52],
        [-1.58, 1.0, 0.52],
      ],
      0.16
    );
    const pumpSuctionGeo = new THREE.TubeGeometry(pumpSuctionCurve, 24, 0.075, 14, false);

    const vesselDrop1Geo = new THREE.TubeGeometry(
      createRoundedPipeCurve(
        [
          [-1.52, 2.18, -0.52],
          [-1.52, 2.18, -0.68],
          [-1.52, 1.56, -0.68],
        ],
        0.12
      ),
      20,
      0.09,
      14,
      false
    );
    const vesselDrop2Geo = new THREE.TubeGeometry(
      createRoundedPipeCurve(
        [
          [-0.62, 2.18, -0.52],
          [-0.62, 2.18, -0.68],
          [-0.62, 1.56, -0.68],
        ],
        0.12
      ),
      20,
      0.09,
      14,
      false
    );

    const impulseTubes = [-0.24, 0.04, 0.32, 0.6].map((x) => {
      const c = createRoundedPipeCurve(
        [
          [x, 1.15, 0.18],
          [x, 1.15, 0.54],
          [x, 1.54, 0.54],
        ],
        0.09
      );
      return new THREE.TubeGeometry(c, 18, 0.016, 8, false);
    });

    const conduitCurve = createRoundedPipeCurve(
      [
        [1.64, 2.06, 0.32],
        [1.36, 2.06, 0.32],
        [1.12, 2.06, 0.54],
        [0.92, 1.74, 0.54],
      ],
      0.16
    );
    const conduitGeo = new THREE.TubeGeometry(conduitCurve, 28, 0.024, 10, false);

    const boltGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.095, 6);

    // Materials
    const concreteMat = new THREE.MeshStandardMaterial({
      color: "#22344D",
      roughness: 0.88,
      metalness: 0.08,
    });
    const steelDarkMat = new THREE.MeshStandardMaterial({
      color: "#243E5C",
      roughness: 0.38,
      metalness: 0.72,
    });
    const steelPipeMat = new THREE.MeshStandardMaterial({
      color: "#D8E2EC",
      roughness: 0.22,
      metalness: 0.88,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.008,
    });
    const vesselMat = new THREE.MeshStandardMaterial({
      color: "#A3B4C6",
      roughness: 0.26,
      metalness: 0.85,
      roughnessMap: brushedTex,
    });
    const gratingMat = new THREE.MeshStandardMaterial({
      map: gratingTex,
      roughness: 0.52,
      metalness: 0.38,
    });
    const panelMat = new THREE.MeshStandardMaterial({
      color: "#1B3657",
      roughness: 0.34,
      metalness: 0.64,
    });
    const cyanAccentMat = new THREE.MeshStandardMaterial({
      color: "#00B4E5",
      roughness: 0.28,
      metalness: 0.55,
      emissive: "#00B4E5",
      emissiveIntensity: 0.28,
    });
    const boltMat = new THREE.MeshStandardMaterial({
      color: "#E2E8F0",
      roughness: 0.25,
      metalness: 0.92,
    });
    const blueprintSolidMat = new THREE.MeshStandardMaterial({
      color: "#0B2240",
      transparent: true,
      opacity: 0.42,
      roughness: 0.6,
      metalness: 0.2,
      depthWrite: false,
    });
    const blueprintAccentMat = new THREE.MeshStandardMaterial({
      color: "#00B4E5",
      transparent: true,
      opacity: 0.72,
      emissive: "#00B4E5",
      emissiveIntensity: 0.45,
    });

    return {
      brushedTex,
      gratingTex,
      gaugeTextures,
      mainHeaderCurve,
      mainHeaderGeo,
      secondaryGeo,
      bypassArchGeo,
      manifoldGeo,
      pumpSuctionGeo,
      vesselDrop1Geo,
      vesselDrop2Geo,
      impulseTubes,
      conduitGeo,
      boltGeo,
      concreteMat,
      steelDarkMat,
      steelPipeMat,
      vesselMat,
      gratingMat,
      panelMat,
      cyanAccentMat,
      boltMat,
      blueprintSolidMat,
      blueprintAccentMat,
    };
  }, []);

  // Populate instanced hex bolts across all pipe flanges (1 single draw call!)
  useEffect(() => {
    const inst = boltsInstancedRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    const euler = new THREE.Euler();
    let idx = 0;

    FLANGE_SPECS.forEach((f) => {
      euler.set(f.rotation[0], f.rotation[1], f.rotation[2]);
      const parentQuat = new THREE.Quaternion().setFromEuler(euler);
      const count = 8;
      for (let b = 0; b < count; b++) {
        const ang = (b / count) * Math.PI * 2;
        const localPos = new THREE.Vector3(Math.cos(ang) * f.boltR, 0, Math.sin(ang) * f.boltR);
        localPos.applyQuaternion(parentQuat);
        dummy.position.set(
          f.position[0] + localPos.x,
          f.position[1] + localPos.y,
          f.position[2] + localPos.z
        );
        dummy.quaternion.copy(parentQuat);
        dummy.updateMatrix();
        inst.setMatrixAt(idx++, dummy.matrix);
      }
    });
    inst.instanceMatrix.needsUpdate = true;
  }, []);

  // Dispose procedural textures/geometries/materials cleanly on unmount
  useEffect(() => {
    return () => {
      resources.brushedTex.dispose();
      resources.gratingTex.dispose();
      resources.gaugeTextures.forEach((t) => t.dispose());
      resources.mainHeaderGeo.dispose();
      resources.secondaryGeo.dispose();
      resources.bypassArchGeo.dispose();
      resources.manifoldGeo.dispose();
      resources.pumpSuctionGeo.dispose();
      resources.vesselDrop1Geo.dispose();
      resources.vesselDrop2Geo.dispose();
      resources.impulseTubes.forEach((g) => g.dispose());
      resources.conduitGeo.dispose();
      resources.boltGeo.dispose();
      resources.concreteMat.dispose();
      resources.steelDarkMat.dispose();
      resources.steelPipeMat.dispose();
      resources.vesselMat.dispose();
      resources.gratingMat.dispose();
      resources.panelMat.dispose();
      resources.cyanAccentMat.dispose();
      resources.boltMat.dispose();
      resources.blueprintSolidMat.dispose();
      resources.blueprintAccentMat.dispose();
    };
  }, [resources]);

  const smoothCivilRef = useRef(0.6);
  const smoothEstruturaRef = useRef(0);
  const smoothSpoolsRef = useRef(0);
  const smoothMecanicaRef = useRef(0);
  const smoothAutomacaoRef = useRef(0);
  const smoothEletricaRef = useRef(0);
  const smoothExplodeRef = useRef(0);
  const lastReportedChapterRef = useRef(-1);
  const clockAccumRef = useRef(0);
  const lookTargetVec = useMemo(() => new THREE.Vector3(-0.55, 1.18, -0.05), []);
  const tempCamPos = useMemo(() => new THREE.Vector3(), []);
  const tempLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    clockAccumRef.current += delta;

    // Advance continuous 26s explanatory video timeline when playing in auto mode
    if (viewMode === "auto" && isPlaying) {
      progressRef.current = (progressRef.current + delta / SKID_CYCLE_SECONDS) % 1;
      const autoIdx = getAutoChapterIndex(progressRef.current);
      if (autoIdx !== lastReportedChapterRef.current) {
        lastReportedChapterRef.current = autoIdx;
        onAutoChapterChange(autoIdx);
      }
    }

    const t = progressRef.current;

    if (progressBarRef.current) {
      const barVal =
        viewMode === "auto"
          ? t
          : viewMode === "exploded"
            ? 1
            : viewMode === "assembled"
              ? 1
              : manualChapterIdx === 0
                ? 0.78
                : manualChapterIdx === 7
                  ? 1
                  : manualChapterIdx / 7;
      progressBarRef.current.style.transform = `scaleX(${barVal.toFixed(4)})`;
    }

    // Target mount (0..1) and explode (0..1) per engineering layer
    let tCivil = 1;
    let tEstrutura = 1;
    let tSpools = 1;
    let tMecanica = 1;
    let tAutomacao = 1;
    let tEletrica = 1;
    let tExplode = 0;

    if (viewMode === "auto") {
      // Smooth continuous reset between 0.94..1.00 keeps Civil grounded for seamless loop
      const loopReset = t > 0.94 ? 1 - smoothstep01(t, 0.94, 0.995) : 1;
      tCivil = smoothstep01(t, -0.02, 0.05);
      tEstrutura = smoothstep01(t, 0.1, 0.18) * loopReset;
      tSpools = smoothstep01(t, 0.21, 0.3) * loopReset;
      tMecanica = smoothstep01(t, 0.33, 0.42) * loopReset;
      tAutomacao = smoothstep01(t, 0.45, 0.53) * loopReset;
      tEletrica = smoothstep01(t, 0.56, 0.65) * loopReset;
      tExplode =
        t < 0.91
          ? smoothstep01(t, 0.8, 0.87)
          : 1 - smoothstep01(t, 0.91, 0.96);
    } else if (viewMode === "exploded") {
      tExplode = 1;
    } else if (viewMode === "assembled") {
      tExplode = 0;
    } else if (viewMode === "manual") {
      // Cumulative manual inspection: clicking 01..06 shows all layers up to the chosen module
      if (manualChapterIdx === 0) {
        tExplode = 0;
      } else if (manualChapterIdx === 7) {
        tExplode = 1;
      } else {
        tCivil = 1;
        tEstrutura = manualChapterIdx >= 2 ? 1 : 0;
        tSpools = manualChapterIdx >= 3 ? 1 : 0;
        tMecanica = manualChapterIdx >= 4 ? 1 : 0;
        tAutomacao = manualChapterIdx >= 5 ? 1 : 0;
        tEletrica = manualChapterIdx >= 6 ? 1 : 0;
        tExplode = 0;
      }
    }

    const dampSpeed = 5.4;
    smoothCivilRef.current = THREE.MathUtils.damp(smoothCivilRef.current, tCivil, dampSpeed, delta);
    smoothEstruturaRef.current = THREE.MathUtils.damp(smoothEstruturaRef.current, tEstrutura, dampSpeed, delta);
    smoothSpoolsRef.current = THREE.MathUtils.damp(smoothSpoolsRef.current, tSpools, dampSpeed, delta);
    smoothMecanicaRef.current = THREE.MathUtils.damp(smoothMecanicaRef.current, tMecanica, dampSpeed, delta);
    smoothAutomacaoRef.current = THREE.MathUtils.damp(smoothAutomacaoRef.current, tAutomacao, dampSpeed, delta);
    smoothEletricaRef.current = THREE.MathUtils.damp(smoothEletricaRef.current, tEletrica, dampSpeed, delta);
    smoothExplodeRef.current = THREE.MathUtils.damp(smoothExplodeRef.current, tExplode, 4.4, delta);

    const ex = smoothExplodeRef.current;

    const applyTransform = (
      ref: React.RefObject<THREE.Group | null>,
      id: string,
      mount: number,
      entryOffset: [number, number, number]
    ) => {
      const g = ref.current;
      if (!g) return;
      const e = EXPLODE_OFFSETS[id];
      const inv = 1 - mount;
      g.position.set(
        entryOffset[0] * inv + e[0] * ex,
        entryOffset[1] * inv + e[1] * ex,
        entryOffset[2] * inv + e[2] * ex
      );
      g.visible = mount > 0.02 || ex > 0.04;
      const s = THREE.MathUtils.lerp(0.94, 1, mount);
      g.scale.setScalar(s);
    };

    applyTransform(civilRef, "civil", smoothCivilRef.current, [0, -0.95, 0]);
    applyTransform(estruturaRef, "estrutura", smoothEstruturaRef.current, [0, 1.9, -0.45]);
    applyTransform(spoolsRef, "spools", smoothSpoolsRef.current, [0, 2.2, -1.1]);
    applyTransform(mecanicaRef, "mecanica", smoothMecanicaRef.current, [-2.0, 1.2, 0.7]);
    applyTransform(automacaoRef, "automacao", smoothAutomacaoRef.current, [0, 1.5, 1.85]);
    applyTransform(eletricaRef, "eletrica", smoothEletricaRef.current, [2.1, 0.8, 0.45]);

    if (guideLinesRef.current) {
      guideLinesRef.current.visible = ex > 0.05;
    }

    // Live mechanical motion
    if (pumpShaftRef.current) {
      pumpShaftRef.current.rotation.x += delta * (2.0 * smoothMecanicaRef.current);
    }
    const wheelSpin = (1 - smoothMecanicaRef.current) * Math.PI * 1.8;
    if (valveWheelARef.current)
      valveWheelARef.current.rotation.y = wheelSpin + clockAccumRef.current * 0.16;
    if (valveWheelBRef.current)
      valveWheelBRef.current.rotation.y = -wheelSpin + clockAccumRef.current * 0.12;
    if (valveWheelCRef.current) valveWheelCRef.current.rotation.y = wheelSpin * 0.8;

    // Animated pressure flow rings gliding along the main header pipe
    const flowActive = smoothSpoolsRef.current > 0.9 && ex < 0.25;
    if (flowRing1Ref.current) {
      flowRing1Ref.current.visible = flowActive;
      const t1 = (clockAccumRef.current * 0.14) % 1;
      const pt1 = resources.mainHeaderCurve.getPointAt(t1);
      const tan1 = resources.mainHeaderCurve.getTangentAt(t1);
      flowRing1Ref.current.position.copy(pt1);
      flowRing1Ref.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan1);
    }
    if (flowRing2Ref.current) {
      flowRing2Ref.current.visible = flowActive;
      const t2 = (clockAccumRef.current * 0.14 + 0.5) % 1;
      const pt2 = resources.mainHeaderCurve.getPointAt(t2);
      const tan2 = resources.mainHeaderCurve.getTangentAt(t2);
      flowRing2Ref.current.position.copy(pt2);
      flowRing2Ref.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan2);
    }

    // Live needle sweep on the 4 dial manometers
    needleRefs.current.forEach((needle, idx) => {
      if (!needle) return;
      const baseAngle = -0.35 - idx * 0.36;
      const sweep =
        Math.sin(clockAccumRef.current * (1.2 + idx * 0.25) + idx) *
        0.12 *
        smoothAutomacaoRef.current;
      needle.rotation.z = baseAngle + sweep;
    });

    // CCM LED energization pulse once Electrical layer mounts
    if (ccmLedMatRef.current) {
      const pulse = 0.6 + Math.sin(clockAccumRef.current * 2.6) * 0.28;
      ccmLedMatRef.current.emissiveIntensity =
        smoothEletricaRef.current > 0.8 ? pulse * 1.4 : 0.1;
    }

    // Cinematic camera framing (keeps entire Skid clear of bottom-left card & rail)
    const ptr = pointerRef.current;
    const activeFocus = viewMode === "manual" ? manualChapterIdx : activeChapterIndex;
    const gentleOrbit = Math.sin(clockAccumRef.current * 0.22) * 0.48;

    if (viewMode === "exploded" || ex > 0.55) {
      tempCamPos.set(7.4 + ptr.x * 0.65, 4.75 - ptr.y * 0.35, 9.1);
      tempLook.set(-0.35, 1.32, 0.05);
    } else if (viewMode === "manual" && activeFocus === 1) {
      // Civil foundation close view
      tempCamPos.set(5.4 + ptr.x * 0.5, 2.7 - ptr.y * 0.25, 6.2);
      tempLook.set(-0.4, 0.45, 0.0);
    } else if (viewMode === "manual" && activeFocus === 4) {
      // Mechanical / Vessel / Pump left-front view
      tempCamPos.set(-5.2 + ptr.x * 0.5, 3.1 - ptr.y * 0.25, 6.2);
      tempLook.set(-0.4, 1.25, -0.1);
    } else if (viewMode === "manual" && activeFocus === 5) {
      // Automation 4-gauge manometer close-up
      tempCamPos.set(1.2 + ptr.x * 0.45, 2.35 - ptr.y * 0.2, 4.8);
      tempLook.set(-0.1, 1.55, 0.25);
    } else if (viewMode === "manual" && activeFocus === 6) {
      // Electrical CCM right-front view
      tempCamPos.set(6.4 + ptr.x * 0.5, 3.2 - ptr.y * 0.25, 6.0);
      tempLook.set(0.35, 1.38, 0.05);
    } else {
      // Sweeping studio hero angle during autoplay / assembled
      tempCamPos.set(6.05 + gentleOrbit + ptr.x * 0.55, 3.55 - ptr.y * 0.28, 7.6);
      tempLook.set(-0.55, 1.18, -0.05);
    }

    camera.position.lerp(tempCamPos, 1 - Math.exp(-delta * 4.2));
    lookTargetVec.lerp(tempLook, 1 - Math.exp(-delta * 4.2));
    camera.lookAt(lookTargetVec);
  });

  // Select active materials based on Metallic vs Blueprint CAD toggle
  const concreteMat = isBlueprint ? resources.blueprintSolidMat : resources.concreteMat;
  const structMat = isBlueprint ? resources.blueprintSolidMat : resources.steelDarkMat;
  const pipeMat = isBlueprint ? resources.blueprintSolidMat : resources.steelPipeMat;
  const vesselMat = isBlueprint ? resources.blueprintSolidMat : resources.vesselMat;
  const gratingMat = isBlueprint ? resources.blueprintSolidMat : resources.gratingMat;
  const panelMat = isBlueprint ? resources.blueprintSolidMat : resources.panelMat;
  const accentMat = isBlueprint ? resources.blueprintAccentMat : resources.cyanAccentMat;
  const boltMat = isBlueprint ? resources.blueprintAccentMat : resources.boltMat;
  const edgeCol = isBlueprint ? "#00B4E5" : "#38BDF8";
  const showEdges = isBlueprint;
  const activeEmissiveHighlight = (layerNumber: number) =>
    activeChapterIndex === layerNumber && (viewMode === "auto" || viewMode === "manual") && !isBlueprint;

  return (
    <>
      <color attach="background" args={["#07172C"]} />
      <fog attach="fog" args={["#07172C", 11.5, 25]} />

      {/* Zero-network procedural studio softbox reflections for realistic steel */}
      <Environment resolution={256} frames={1} environmentIntensity={isBlueprint ? 0.25 : 1.1}>
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#FFFFFF"
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#00B4E5"
          position={[-8, 3, 4]}
          rotation={[0, Math.PI / 2.3, 0]}
          scale={[10, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#E2E8F0"
          position={[8, 4, 6]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[10, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#CBD5E1"
          position={[2, 2, 10]}
          rotation={[0, Math.PI, 0]}
          scale={[12, 4, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#38BDF8"
          position={[0, 3, -9]}
          scale={8}
        />
      </Environment>

      <ambientLight intensity={isBlueprint ? 0.58 : 0.62} color="#CBD5E1" />
      <directionalLight position={[7, 10, 8]} intensity={1.9} color="#FFFFFF" />
      <directionalLight position={[-7, 4, 4]} intensity={1.25} color="#00B4E5" />
      <directionalLight position={[4, 2, 9]} intensity={0.7} color="#E2E8F0" />
      <directionalLight position={[2, -2, -6]} intensity={0.5} color="#94A3B8" />

      {/* Ground CAD Datum Grid */}
      <gridHelper args={[26, 26, "#00B4E5", "#132B49"]} position={[0, -0.01, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#07172C" roughness={0.95} metalness={0.1} />
      </mesh>

      {/* Subtle Datum Frame Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[3.85, 3.88, 96]} />
        <meshBasicMaterial color="#00B4E5" transparent opacity={0.28} />
      </mesh>

      {/* 01 // CIVIL — Foundation Slab & 4 Precision Anchor Bolt Pads */}
      <group ref={civilRef}>
        <mesh position={[0, 0.21, 0]} material={concreteMat}>
          <boxGeometry args={[5.5, 0.42, 3.1]} />
          <Edges
            color={activeEmissiveHighlight(1) ? "#00B4E5" : edgeCol}
            threshold={20}
            transparent
            opacity={isBlueprint ? 0.9 : 0.35}
          />
        </mesh>
        {/* Top bevel datum lip */}
        <mesh position={[0, 0.43, 0]} material={concreteMat}>
          <boxGeometry args={[5.15, 0.04, 2.75]} />
          <Edges color="#00B4E5" threshold={20} transparent opacity={0.42} />
        </mesh>

        {/* 4 Anchor Bolt Pads (Chumbadores) */}
        {[
          [-2.2, -1.15],
          [2.2, -1.15],
          [-2.2, 1.15],
          [2.2, 1.15],
        ].map(([bx, bz], i) => (
          <group key={i} position={[bx, 0.45, bz]}>
            <mesh material={structMat}>
              <boxGeometry args={[0.38, 0.04, 0.38]} />
              {showEdges && <Edges color={edgeCol} threshold={20} />}
            </mesh>
            {[
              [-0.12, -0.12],
              [0.12, -0.12],
              [-0.12, 0.12],
              [0.12, 0.12],
            ].map(([ox, oz], j) => (
              <group key={j} position={[ox, 0.11, oz]}>
                <mesh material={boltMat}>
                  <cylinderGeometry args={[0.024, 0.024, 0.24, 8]} />
                </mesh>
                <mesh position={[0, 0.1, 0]} material={accentMat}>
                  <cylinderGeometry args={[0.032, 0.032, 0.035, 6]} />
                </mesh>
              </group>
            ))}
          </group>
        ))}
      </group>

      {/* 02 // ESTRUTURA & PRFV — Steel H-Beam Skid Frame, Pipe Rack & GI-38-38 Deck */}
      <group ref={estruturaRef}>
        {/* Perimeter H-beam skid rails */}
        <HBeam length={4.86} position={[0, 0.56, -1.15]} material={structMat} edgeColor={edgeCol} showEdges={showEdges} />
        <HBeam length={4.86} position={[0, 0.56, 1.15]} material={structMat} edgeColor={edgeCol} showEdges={showEdges} />
        {[-2.2, 0, 2.2].map((cx) => (
          <HBeam
            key={cx}
            length={2.3}
            position={[cx, 0.56, 0]}
            rotation={[0, Math.PI / 2, 0]}
            material={structMat}
            edgeColor={edgeCol}
            showEdges={showEdges}
          />
        ))}

        {/* Pipe rack vertical steel columns */}
        {[
          [-2.2, -1.15],
          [2.2, -1.15],
          [-2.2, -0.22],
          [2.2, -0.22],
          [-0.15, -1.15],
        ].map(([cx, cz], i) => (
          <mesh key={i} position={[cx, 1.82, cz]} material={structMat}>
            <boxGeometry args={[0.14, 2.4, 0.14]} />
            <Edges
              color={activeEmissiveHighlight(2) ? "#00B4E5" : edgeCol}
              threshold={20}
              transparent
              opacity={isBlueprint ? 0.9 : 0.35}
            />
          </mesh>
        ))}

        {/* Upper gantry horizontal beams */}
        <HBeam length={4.6} height={0.14} width={0.14} position={[0, 2.34, -1.15]} material={structMat} edgeColor={edgeCol} showEdges={showEdges} />
        <HBeam length={4.6} height={0.14} width={0.14} position={[0, 2.94, -1.15]} material={structMat} edgeColor={edgeCol} showEdges={showEdges} />
        <HBeam length={1.06} height={0.14} width={0.14} position={[-2.2, 2.34, -0.68]} rotation={[0, Math.PI / 2, 0]} material={structMat} edgeColor={edgeCol} showEdges={showEdges} />
        <HBeam length={1.06} height={0.14} width={0.14} position={[2.2, 2.34, -0.68]} rotation={[0, Math.PI / 2, 0]} material={structMat} edgeColor={edgeCol} showEdges={showEdges} />

        {/* Rear structural diagonal cross-braces */}
        <mesh position={[-1.18, 1.5, -1.15]} rotation={[0, 0, -0.7]} material={structMat}>
          <boxGeometry args={[0.055, 2.3, 0.055]} />
        </mesh>
        <mesh position={[1.02, 1.5, -1.15]} rotation={[0, 0, 0.72]} material={structMat}>
          <boxGeometry args={[0.055, 2.4, 0.055]} />
        </mesh>

        {/* PRFV GI-38-38 Grated Walkway Deck */}
        <mesh position={[-0.4, 0.69, 0.54]} material={gratingMat}>
          <boxGeometry args={[3.5, 0.06, 1.04]} />
          <Edges color="#00B4E5" threshold={20} transparent opacity={0.65} />
        </mesh>
        {/* Front safety nosing strip */}
        <mesh position={[-0.4, 0.705, 1.065]} material={accentMat}>
          <boxGeometry args={[3.5, 0.035, 0.03]} />
        </mesh>

        {/* Front Handrail stanchions & rails */}
        {[-2.1, -0.95, 0.2, 1.3].map((hx) => (
          <mesh key={hx} position={[hx, 1.12, 1.05]} material={structMat}>
            <cylinderGeometry args={[0.022, 0.022, 0.84, 8]} />
          </mesh>
        ))}
        <mesh position={[-0.4, 1.52, 1.05]} rotation={[0, 0, Math.PI / 2]} material={accentMat}>
          <cylinderGeometry args={[0.02, 0.02, 3.44, 10]} />
        </mesh>
        <mesh position={[-0.4, 1.14, 1.05]} rotation={[0, 0, Math.PI / 2]} material={structMat}>
          <cylinderGeometry args={[0.016, 0.016, 3.44, 10]} />
        </mesh>
      </group>

      {/* 03 // SPOOLS & TUBULAÇÕES — Curved Heavy Pipe Headers, Flanges & Instanced Bolts */}
      <group ref={spoolsRef}>
        <mesh geometry={resources.mainHeaderGeo} material={pipeMat}>
          {showEdges && <Edges color={edgeCol} threshold={24} transparent opacity={0.6} />}
        </mesh>
        <mesh geometry={resources.secondaryGeo} material={pipeMat}>
          {showEdges && <Edges color={edgeCol} threshold={24} transparent opacity={0.6} />}
        </mesh>
        <mesh geometry={resources.bypassArchGeo} material={pipeMat}>
          {showEdges && <Edges color={edgeCol} threshold={24} transparent opacity={0.6} />}
        </mesh>
        <mesh geometry={resources.manifoldGeo} material={pipeMat}>
          {showEdges && <Edges color={edgeCol} threshold={24} transparent opacity={0.6} />}
        </mesh>
        <mesh geometry={resources.pumpSuctionGeo} material={pipeMat} />
        <mesh geometry={resources.vesselDrop1Geo} material={pipeMat} />
        <mesh geometry={resources.vesselDrop2Geo} material={pipeMat} />

        {/* Welded Pipe Flanges */}
        {FLANGE_SPECS.map((f, i) => (
          <mesh key={i} position={f.position} rotation={f.rotation} material={pipeMat}>
            <cylinderGeometry args={[f.outerR, f.outerR, 0.055, 22]} />
            {showEdges && <Edges color={edgeCol} threshold={20} transparent opacity={0.65} />}
          </mesh>
        ))}

        {/* Instanced Hex Bolts (1 draw call for all 96 bolts!) */}
        <instancedMesh
          ref={boltsInstancedRef}
          args={[resources.boltGeo, boltMat, FLANGE_SPECS.length * 8]}
        />

        {/* Animated Pressurized Flow Pulses */}
        <mesh ref={flowRing1Ref}>
          <torusGeometry args={[0.215, 0.016, 8, 24]} />
          <meshBasicMaterial color="#00B4E5" transparent opacity={0.9} />
        </mesh>
        <mesh ref={flowRing2Ref}>
          <torusGeometry args={[0.215, 0.016, 8, 24]} />
          <meshBasicMaterial color="#00B4E5" transparent opacity={0.7} />
        </mesh>
      </group>

      {/* 04 // MECÂNICA & MANUTENÇÃO — Pressure Vessel, Rotating Pump/Bearing & Gate Valves */}
      <group ref={mecanicaRef}>
        {/* Horizontal Pressure Vessel Drum */}
        <group position={[-1.08, 1.24, -0.68]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={vesselMat}>
            <cylinderGeometry args={[0.36, 0.36, 1.56, 28]} />
            {showEdges && <Edges color={edgeCol} threshold={22} transparent opacity={0.65} />}
          </mesh>
          {/* Dished Torispherical Heads */}
          <mesh position={[-0.78, 0, 0]} scale={[0.55, 1, 1]} material={vesselMat}>
            <sphereGeometry args={[0.36, 24, 16]} />
          </mesh>
          <mesh position={[0.78, 0, 0]} scale={[0.55, 1, 1]} material={vesselMat}>
            <sphereGeometry args={[0.36, 24, 16]} />
          </mesh>
          {/* Circumferential weld seams */}
          {[-0.45, 0.45].map((wx) => (
            <mesh key={wx} position={[wx, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={accentMat}>
              <torusGeometry args={[0.362, 0.01, 8, 28]} />
            </mesh>
          ))}
          {/* Top Nozzles */}
          <mesh position={[-0.44, 0.36, 0]} material={pipeMat}>
            <cylinderGeometry args={[0.1, 0.1, 0.24, 14]} />
          </mesh>
          <mesh position={[0.46, 0.36, 0]} material={pipeMat}>
            <cylinderGeometry args={[0.1, 0.1, 0.24, 14]} />
          </mesh>
          {/* Twin Saddle Supports */}
          {[-0.5, 0.5].map((sx) => (
            <mesh key={sx} position={[sx, -0.44, 0]} material={structMat}>
              <boxGeometry args={[0.14, 0.32, 0.62]} />
              {showEdges && <Edges color={edgeCol} threshold={20} />}
            </mesh>
          ))}
        </group>

        {/* Machined Pump / Bearing Housing (Mancal) & Motor */}
        <group position={[-1.25, 0.72, 0.52]}>
          {/* Machined Baseplate */}
          <mesh position={[0, 0.04, 0]} material={structMat}>
            <boxGeometry args={[1.05, 0.08, 0.52]} />
            {showEdges && <Edges color={edgeCol} threshold={20} />}
          </mesh>
          {/* Bearing Housing / Mancal */}
          <mesh position={[-0.22, 0.26, 0]} rotation={[0, 0, Math.PI / 2]} material={pipeMat}>
            <cylinderGeometry args={[0.14, 0.14, 0.28, 20]} />
          </mesh>
          <mesh position={[-0.22, 0.15, 0]} material={structMat}>
            <boxGeometry args={[0.24, 0.16, 0.26]} />
          </mesh>
          {/* Rotating Machined Shaft */}
          <group ref={pumpShaftRef} position={[0.02, 0.26, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={boltMat}>
              <cylinderGeometry args={[0.036, 0.036, 0.52, 14]} />
            </mesh>
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={accentMat}>
              <cylinderGeometry args={[0.075, 0.075, 0.08, 6]} />
            </mesh>
          </group>
          {/* Motor Casing */}
          <mesh position={[0.28, 0.26, 0]} rotation={[0, 0, Math.PI / 2]} material={structMat}>
            <cylinderGeometry args={[0.17, 0.17, 0.36, 20]} />
            {showEdges && <Edges color={edgeCol} threshold={22} />}
          </mesh>
          {/* Cooling Fin Rings */}
          {[0.18, 0.24, 0.3, 0.36].map((fx) => (
            <mesh key={fx} position={[fx, 0.26, 0]} rotation={[0, Math.PI / 2, 0]} material={pipeMat}>
              <torusGeometry args={[0.175, 0.008, 6, 20]} />
            </mesh>
          ))}
        </group>

        {/* 3 Industrial Gate Valves with Rotating Spoked Handwheels */}
        <ValveAssembly
          position={[-0.22, 1.15, 0.08]}
          wheelRef={valveWheelARef}
          bodyMat={vesselMat}
          accentMat={accentMat}
          edgeColor={edgeCol}
          showEdges={showEdges}
        />
        <ValveAssembly
          position={[0.62, 1.15, 0.08]}
          wheelRef={valveWheelBRef}
          bodyMat={vesselMat}
          accentMat={accentMat}
          edgeColor={edgeCol}
          showEdges={showEdges}
        />
        <ValveAssembly
          position={[1.05, 2.55, -0.92]}
          scale={1.15}
          wheelRef={valveWheelCRef}
          bodyMat={vesselMat}
          accentMat={accentMat}
          edgeColor={edgeCol}
          showEdges={showEdges}
        />
      </group>

      {/* 05 // AUTOMAÇÃO & INSTRUMENTAÇÃO — 4-Gauge Manometer Rack (from Reference Photo 1) */}
      <group ref={automacaoRef}>
        {/* Support Stanchion Frame */}
        <mesh position={[-0.36, 1.24, 0.54]} material={structMat}>
          <boxGeometry args={[0.04, 1.04, 0.04]} />
        </mesh>
        <mesh position={[0.72, 1.24, 0.54]} material={structMat}>
          <boxGeometry args={[0.04, 1.04, 0.04]} />
        </mesh>
        <mesh position={[0.18, 1.62, 0.54]} material={structMat}>
          <boxGeometry args={[1.18, 0.06, 0.06]} />
          {showEdges && <Edges color={edgeCol} threshold={20} />}
        </mesh>

        {/* 4 Analog Dial Manometers */}
        {[-0.24, 0.04, 0.32, 0.6].map((gx, i) => (
          <group key={gx} position={[gx, 1.76, 0.54]}>
            {/* Brass/Chrome Bezel */}
            <mesh rotation={[Math.PI / 2, 0, 0]} material={boltMat}>
              <cylinderGeometry args={[0.125, 0.125, 0.06, 24]} />
            </mesh>
            {/* Dial Face */}
            <mesh position={[0, 0, 0.032]}>
              <circleGeometry args={[0.108, 24]} />
              <meshBasicMaterial map={resources.gaugeTextures[i]} />
            </mesh>
            {/* Live Oscillating Needle */}
            <mesh
              ref={(el) => {
                needleRefs.current[i] = el;
              }}
              position={[0, 0, 0.038]}
            >
              <boxGeometry args={[0.012, 0.085, 0.008]} />
              <meshBasicMaterial color="#0B2240" />
            </mesh>
            {/* Center Hub Pin */}
            <mesh position={[0, 0, 0.044]} rotation={[Math.PI / 2, 0, 0]} material={accentMat}>
              <cylinderGeometry args={[0.016, 0.016, 0.015, 10]} />
            </mesh>
            {/* Bottom Stem */}
            <mesh position={[0, -0.15, 0]} material={boltMat}>
              <cylinderGeometry args={[0.02, 0.02, 0.1, 10]} />
            </mesh>
          </group>
        ))}

        {/* 4 Stainless Impulse Tubing Lines */}
        {resources.impulseTubes.map((geo, i) => (
          <mesh key={i} geometry={geo} material={pipeMat} />
        ))}

        {/* Digital Pressure Transmitter Box */}
        <group position={[0.92, 1.62, 0.54]}>
          <mesh material={structMat}>
            <boxGeometry args={[0.16, 0.22, 0.14]} />
            <Edges color="#00B4E5" threshold={20} transparent opacity={0.7} />
          </mesh>
          <mesh position={[0, 0.02, 0.072]} material={accentMat}>
            <planeGeometry args={[0.1, 0.055]} />
          </mesh>
        </group>
      </group>

      {/* 06 // ELÉTRICA INDUSTRIAL — CCM Cabinet, Conduit & Perforated Cable Tray */}
      <group ref={eletricaRef}>
        {/* Main CCM Electrical Cabinet */}
        <group position={[1.96, 1.52, 0.32]}>
          <mesh material={panelMat}>
            <boxGeometry args={[0.66, 1.76, 0.62]} />
            <Edges color="#00B4E5" threshold={20} transparent opacity={isBlueprint ? 0.95 : 0.45} />
          </mesh>
          {/* Angled drip hood */}
          <mesh position={[0, 0.9, 0.02]} material={structMat}>
            <boxGeometry args={[0.7, 0.06, 0.68]} />
          </mesh>
          {/* Recessed door seam & handle */}
          <mesh position={[-0.02, 0, 0.315]} material={structMat}>
            <boxGeometry args={[0.56, 1.56, 0.02]} />
            <Edges color={edgeCol} threshold={20} transparent opacity={0.55} />
          </mesh>
          <mesh position={[-0.22, 0.05, 0.335]} material={boltMat}>
            <boxGeometry args={[0.035, 0.22, 0.03]} />
          </mesh>
          {/* Ventilation louvers */}
          {[-0.58, -0.5, -0.42].map((ly) => (
            <mesh key={ly} position={[0, ly, 0.328]} material={panelMat}>
              <boxGeometry args={[0.38, 0.028, 0.015]} />
            </mesh>
          ))}
          {/* Live Energization Status Bar */}
          <mesh position={[0, 0.66, 0.33]}>
            <boxGeometry args={[0.42, 0.038, 0.018]} />
            <meshStandardMaterial
              ref={ccmLedMatRef}
              color="#00B4E5"
              emissive="#00B4E5"
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>

        {/* Overhead Perforated Cable Tray */}
        <group position={[0.85, 2.42, -0.55]}>
          <mesh position={[0, 0, -0.11]} material={structMat}>
            <boxGeometry args={[2.24, 0.06, 0.022]} />
          </mesh>
          <mesh position={[0, 0, 0.11]} material={structMat}>
            <boxGeometry args={[2.24, 0.06, 0.022]} />
          </mesh>
          {Array.from({ length: 10 }).map((_, i) => (
            <mesh key={i} position={[-1.0 + i * 0.22, -0.02, 0]} material={pipeMat}>
              <boxGeometry args={[0.03, 0.016, 0.22]} />
            </mesh>
          ))}
        </group>
        {/* Tray drop linking CCM to Rack */}
        <mesh position={[1.96, 2.42, -0.1]} material={structMat}>
          <boxGeometry args={[0.24, 0.05, 0.9]} />
          <Edges color="#00B4E5" threshold={20} transparent opacity={0.45} />
        </mesh>

        {/* Armored Conduit linking CCM to Instrumentation Rack */}
        <mesh geometry={resources.conduitGeo} material={accentMat} />
      </group>

      {/* Dashed CAD Explosion Leader Vectors */}
      <group ref={guideLinesRef} visible={false}>
        <Line points={[[-2.2, -0.5, 1.15], [-2.2, 0.45, 1.15]]} color="#00B4E5" dashed dashSize={0.14} gapSize={0.1} transparent opacity={0.65} />
        <Line points={[[2.2, -0.5, 1.15], [2.2, 0.45, 1.15]]} color="#00B4E5" dashed dashSize={0.14} gapSize={0.1} transparent opacity={0.65} />
        <Line points={[[-1.1, 2.2, -0.9], [-1.1, 3.6, -1.35]]} color="#00B4E5" dashed dashSize={0.14} gapSize={0.1} transparent opacity={0.65} />
        <Line points={[[1.4, 2.2, -0.9], [1.4, 3.6, -1.35]]} color="#00B4E5" dashed dashSize={0.14} gapSize={0.1} transparent opacity={0.65} />
        <Line points={[[-1.08, 1.24, -0.68], [-2.13, 1.79, -0.23]]} color="#00B4E5" dashed dashSize={0.14} gapSize={0.1} transparent opacity={0.65} />
        <Line points={[[0.18, 1.62, 0.54], [0.4, 2.97, 1.64]]} color="#00B4E5" dashed dashSize={0.14} gapSize={0.1} transparent opacity={0.65} />
        <Line points={[[1.96, 1.52, 0.32], [3.41, 1.94, 0.52]]} color="#00B4E5" dashed dashSize={0.14} gapSize={0.1} transparent opacity={0.65} />
      </group>
    </>
  );
}
