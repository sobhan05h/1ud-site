"use client";

import { useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

export interface UniverseNodeView {
  id: string;
  label: string;
}

/** Evenly distributes points on a sphere (Fibonacci lattice). */
function spherePoints(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const inc = Math.PI * (3 - Math.sqrt(5));
  const offset = 2 / count;
  for (let i = 0; i < count; i++) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * inc;
    points.push(new THREE.Vector3(Math.cos(phi) * r * radius, y * radius, Math.sin(phi) * r * radius));
  }
  return points;
}

const UP = new THREE.Vector3(0, 1, 0);
const FRONT = new THREE.Vector3(0, 0, 1);
const RADIUS = 1.75;

interface SceneProps {
  nodes: UniverseNodeView[];
  selected: string;
  onSelect: (id: string) => void;
  reduced: boolean;
  /** DOM labels owned by UniverseSection. The scene positions them each frame without touching React state. */
  labels: MutableRefObject<Record<string, HTMLElement | null>>;
}

function Network({ nodes, selected, onSelect, reduced, labels }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Group>(null);
  const meshes = useRef<Record<string, THREE.Mesh | null>>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const positions = useMemo(() => spherePoints(nodes.length, RADIUS), [nodes.length]);

  const selectedIndex = Math.max(0, nodes.findIndex((n) => n.id === selected));
  // Rotation that brings the selected node to the front of the sphere.
  const focus = useMemo(() => {
    const direction = positions[selectedIndex].clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(direction, FRONT);
  }, [positions, selectedIndex]);

  const sway = useMemo(() => new THREE.Quaternion(), []);
  const goal = useMemo(() => new THREE.Quaternion(), []);
  const scratch = useMemo(() => new THREE.Vector3(), []);
  const world = useMemo(() => new THREE.Vector3(), []);

  const spokes = useMemo(() => {
    const arr: number[] = [];
    positions.forEach((p) => arr.push(0, 0, 0, p.x, p.y, p.z));
    return new Float32Array(arr);
  }, [positions]);

  const ring = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < positions.length; i++) {
      const a = positions[i];
      const b = positions[(i + 1) % positions.length];
      arr.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
    return new Float32Array(arr);
  }, [positions]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    if (reduced) {
      g.quaternion.copy(focus);
    } else {
      // The network glides to the newly selected node, with a gentle idle sway.
      sway.setFromAxisAngle(UP, Math.sin(t * 0.35) * 0.12);
      goal.copy(sway).multiply(focus);
      g.quaternion.slerp(goal, 1 - Math.exp(-delta * 3));
    }
    g.updateMatrixWorld(true);

    const { width, height } = state.size;
    nodes.forEach((n) => {
      const mesh = meshes.current[n.id];
      if (!mesh) return;
      const target = n.id === selected ? 1.45 : n.id === hovered ? 1.3 : 1;
      mesh.scale.setScalar(THREE.MathUtils.damp(mesh.scale.x, target, 8, delta));

      // Project the node into screen space and place its DOM label there.
      const label = labels.current[n.id];
      if (label) {
        mesh.getWorldPosition(world);
        scratch.copy(world).project(state.camera);
        const x = (scratch.x * 0.5 + 0.5) * width;
        const y = (-scratch.y * 0.5 + 0.5) * height;
        const facing = THREE.MathUtils.clamp(0.6 + (world.z / RADIUS) * 0.4, 0.5, 1);
        label.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -165%)`;
        label.style.opacity = facing.toFixed(2);
        label.style.zIndex = world.z > 0 ? "3" : "1";
      }
    });
    if (pulse.current) pulse.current.scale.setScalar(1 + (reduced ? 0 : Math.sin(t * 2.4) * 0.07));
  });

  const setCursor = (value: string) => {
    if (typeof document !== "undefined") document.body.style.cursor = value;
  };

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial color="#d6e0f0" metalness={1} roughness={0.2} emissive="#246BCE" emissiveIntensity={0.35} />
      </mesh>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[spokes, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#398BFF" transparent opacity={0.3} />
      </lineSegments>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ring, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#55D6FF" transparent opacity={0.22} />
      </lineSegments>

      {nodes.map((node, i) => {
        const isSelected = node.id === selected;
        const p = positions[i];
        return (
          <group key={node.id} position={[p.x, p.y, p.z]}>
            <mesh
              ref={(el) => {
                meshes.current[node.id] = el;
              }}
              onClick={(event: ThreeEvent<MouseEvent>) => {
                event.stopPropagation();
                onSelect(node.id);
              }}
              onPointerOver={(event: ThreeEvent<PointerEvent>) => {
                event.stopPropagation();
                setHovered(node.id);
                setCursor("pointer");
              }}
              onPointerOut={() => {
                setHovered(null);
                setCursor("auto");
              }}
            >
              <sphereGeometry args={[0.13, 32, 32]} />
              <meshStandardMaterial
                color={isSelected ? "#55D6FF" : "#398BFF"}
                emissive={isSelected ? "#55D6FF" : "#246BCE"}
                emissiveIntensity={isSelected ? 1.1 : 0.5}
                metalness={0.4}
                roughness={0.25}
              />
            </mesh>
            {isSelected ? (
              <group ref={pulse} rotation={[Math.PI / 2, 0, 0]}>
                <mesh>
                  <torusGeometry args={[0.27, 0.006, 12, 80]} />
                  <meshBasicMaterial color="#55D6FF" transparent opacity={0.85} />
                </mesh>
              </group>
            ) : null}
          </group>
        );
      })}
    </group>
  );
}

export default function UniverseScene({
  nodes,
  selected,
  onSelect,
  reduced,
  labels,
  active = true,
}: SceneProps & { active?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      performance={{ min: 0.5 }}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={["#070b13", 6, 12]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 4]} intensity={20} color="#55D6FF" distance={14} decay={2} />
      <pointLight position={[-3, -2, 3]} intensity={12} color="#398BFF" distance={14} decay={2} />
      <Network nodes={nodes} selected={selected} onSelect={onSelect} reduced={reduced} labels={labels} />
    </Canvas>
  );
}
