"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Deterministic random generator so the composition is identical on every render. */
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Local studio reflections generated in code. No HDR file is fetched at runtime. */
function StudioEnvironment({ onReady }: { onReady?: () => void }) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = texture;
    // Let a few frames render with the reflections in place before the scene is shown.
    const timer = window.setTimeout(() => onReady?.(), 250);
    return () => {
      window.clearTimeout(timer);
      scene.environment = null;
      texture.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, onReady]);
  return null;
}

function buildParticles(count: number) {
  const random = seededRandom(20260);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = random() * 2 - 1;
    const theta = random() * Math.PI * 2;
    const r = 2.2 + random() * 1.4;
    const s = Math.sqrt(1 - u * u);
    positions[i * 3] = r * s * Math.cos(theta);
    positions[i * 3 + 1] = r * u;
    positions[i * 3 + 2] = r * s * Math.sin(theta);
  }
  return positions;
}

/** Connects nearby points on a shell with thin lines to suggest a network. */
function buildNetwork(count: number, maxDistance: number) {
  const random = seededRandom(7741);
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const u = random() * 2 - 1;
    const theta = random() * Math.PI * 2;
    const r = 1.9 + random() * 0.6;
    const s = Math.sqrt(1 - u * u);
    points.push(new THREE.Vector3(r * s * Math.cos(theta), r * u, r * s * Math.sin(theta)));
  }
  const segments: number[] = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      if (points[i].distanceTo(points[j]) < maxDistance) {
        segments.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
      }
    }
  }
  return new Float32Array(segments);
}

interface SceneProps {
  compact: boolean;
  reduced: boolean;
  /** Scroll progress of the hero visual (0 to 1), written by HeroVisual without re-rendering React. */
  progress: MutableRefObject<number>;
}

function BrandObject({ compact, reduced, progress }: SceneProps) {
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const drift = useRef<THREE.Group>(null);
  const satellite = useRef<THREE.Mesh>(null);
  const sparkle = useRef<THREE.PointsMaterial>(null);

  const particles = useMemo(() => buildParticles(compact ? 70 : 190), [compact]);
  const network = useMemo(() => (compact ? null : buildNetwork(26, 1.55)), [compact]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Scroll gives the object a slow turn as the visitor moves past it. Touch devices use this instead of pointer parallax.
    const scrollTurn = reduced ? 0 : progress.current - 0.5;
    if (spin.current && !reduced) spin.current.rotation.y += delta * 0.16;
    if (drift.current && !reduced) drift.current.rotation.y -= delta * 0.03;
    if (tilt.current) {
      const targetX = reduced ? 0 : state.pointer.y * 0.2 + scrollTurn * 0.4;
      const targetY = reduced ? 0 : state.pointer.x * 0.28 + scrollTurn * 0.7;
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, targetX, 3, delta);
      tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, targetY, 3, delta);
    }
    if (satellite.current && !reduced) {
      const a = t * 0.9;
      satellite.current.position.set(Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0);
    }
    if (sparkle.current) sparkle.current.opacity = 0.55 + Math.sin(t * 0.7) * 0.18;
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        {/* Chrome-like faceted core */}
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshPhysicalMaterial color="#d6e0f0" metalness={1} roughness={0.16} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={1.35} flatShading />
        </mesh>
        {/* Electric inner crystal */}
        <mesh>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#246BCE" emissive="#398BFF" emissiveIntensity={0.85} metalness={0.3} roughness={0.2} flatShading />
        </mesh>
        {/* Wireframe shell */}
        <mesh>
          <icosahedronGeometry args={[1.32, 1]} />
          <meshBasicMaterial color="#55D6FF" wireframe transparent opacity={0.14} />
        </mesh>
        {/* Orbit rings, echoing the 1UD mark */}
        <group rotation={[0.45, 0.25, 0.35]}>
          <mesh>
            <torusGeometry args={[1.72, 0.012, 16, 240]} />
            <meshBasicMaterial color="#55D6FF" transparent opacity={0.85} />
          </mesh>
          <mesh rotation={[0.2, 0.4, 0]}>
            <torusGeometry args={[1.98, 0.006, 16, 240]} />
            <meshBasicMaterial color="#398BFF" transparent opacity={0.45} />
          </mesh>
          <mesh ref={satellite}>
            <sphereGeometry args={[0.055, 24, 24]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
        {network ? (
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[network, 3]} />
            </bufferGeometry>
            <lineBasicMaterial color="#398BFF" transparent opacity={0.22} />
          </lineSegments>
        ) : null}
      </group>
      <group ref={drift}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particles, 3]} />
          </bufferGeometry>
          <pointsMaterial ref={sparkle} color="#55D6FF" size={0.022} sizeAttenuation transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
      </group>
    </group>
  );
}

export default function BrandScene({
  compact = false,
  reduced = false,
  progress,
  active = true,
  onReady,
}: {
  compact?: boolean;
  reduced?: boolean;
  progress: MutableRefObject<number>;
  active?: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      dpr={compact ? [1, 1.25] : [1, 2]}
      frameloop={!active ? "never" : reduced ? "demand" : "always"}
      performance={{ min: 0.5 }}
      camera={{ position: [0, 0, 6.4], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <fog attach="fog" args={["#070b13", 7, 13]} />
      <StudioEnvironment onReady={onReady} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#e0ecff" />
      <pointLight position={[-3, -1.5, 2]} intensity={18} color="#398BFF" distance={12} decay={2} />
      <pointLight position={[2.5, 2, -2]} intensity={10} color="#55D6FF" distance={12} decay={2} />
      <BrandObject compact={compact} reduced={reduced} progress={progress} />
    </Canvas>
  );
}
