import { Line, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const BOARD_WIDTH = 9;
const BOARD_DEPTH = 5.5;
const BOARD_TOP = 0.08;
const TRACE_COUNT = 46;
const SIGNAL = "#5eead4";
const HUMAN = "#fbbf24";

type Trace = { points: THREE.Vector3[]; length: number; color: string };

/** Small deterministic random generator, so the board looks the same on every load. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function generateTraces(): Trace[] {
  const random = createRandom(7);
  const traces: Trace[] = [];
  for (let index = 0; index < TRACE_COUNT; index++) {
    let x = (random() - 0.5) * (BOARD_WIDTH - 1);
    let z = (random() - 0.5) * (BOARD_DEPTH - 1);
    const points = [new THREE.Vector3(x, BOARD_TOP, z)];
    const segments = 2 + Math.floor(random() * 4);
    for (let segment = 0; segment < segments; segment++) {
      const step = 0.4 + random() * 1.4;
      const direction = Math.floor(random() * 3);
      if (direction === 0) x += random() > 0.5 ? step : -step;
      if (direction === 1) z += random() > 0.5 ? step : -step;
      if (direction === 2) {
        // 45° segment, like on a real PCB
        x += random() > 0.5 ? step * 0.7 : -step * 0.7;
        z += random() > 0.5 ? step * 0.7 : -step * 0.7;
      }
      x = THREE.MathUtils.clamp(x, -BOARD_WIDTH / 2 + 0.3, BOARD_WIDTH / 2 - 0.3);
      z = THREE.MathUtils.clamp(z, -BOARD_DEPTH / 2 + 0.3, BOARD_DEPTH / 2 - 0.3);
      points.push(new THREE.Vector3(x, BOARD_TOP, z));
    }
    let length = 0;
    for (let i = 1; i < points.length; i++) {
      length += points[i]!.distanceTo(points[i - 1]!);
    }
    traces.push({ points, length, color: index % 7 === 0 ? HUMAN : SIGNAL });
  }
  return traces;
}

function pointAlong(trace: Trace, progress: number, target: THREE.Vector3) {
  let remaining = progress * trace.length;
  for (let i = 1; i < trace.points.length; i++) {
    const start = trace.points[i - 1]!;
    const end = trace.points[i]!;
    const segmentLength = start.distanceTo(end);
    if (remaining <= segmentLength) {
      return target.lerpVectors(start, end, remaining / segmentLength);
    }
    remaining -= segmentLength;
  }
  return target.copy(trace.points[trace.points.length - 1]!);
}

function Pulses({ traces }: { traces: Trace[] }) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const offsets = useMemo(() => traces.map((_, index) => (index * 0.137) % 1), [traces]);

  useFrame(({ clock }) => {
    traces.forEach((trace, index) => {
      const mesh = meshRefs.current[index];
      if (!mesh) return;
      const progress = (clock.elapsedTime * (0.9 / trace.length) + offsets[index]!) % 1;
      pointAlong(trace, progress, mesh.position);
      mesh.position.y = BOARD_TOP + 0.03;
    });
  });

  return traces.map((trace, index) => (
    <mesh key={index} ref={(mesh) => void (meshRefs.current[index] = mesh)}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial color={trace.color} toneMapped={false} />
    </mesh>
  ));
}

function Chip({ position, size }: { position: [number, number, number]; size: [number, number] }) {
  const [width, depth] = size;
  const pins = Math.round(width / 0.22);
  return (
    <group position={position}>
      <RoundedBox args={[width, 0.18, depth]} radius={0.03} position={[0, 0.12, 0]}>
        <meshStandardMaterial color="#0b0d10" roughness={0.35} metalness={0.4} />
      </RoundedBox>
      {Array.from({ length: pins }, (_, i) => {
        const x = -width / 2 + 0.11 + i * 0.22;
        return (
          <group key={i}>
            <mesh position={[x, 0.06, depth / 2 + 0.08]}>
              <boxGeometry args={[0.07, 0.04, 0.16]} />
              <meshStandardMaterial color="#c9d1d9" metalness={1} roughness={0.25} />
            </mesh>
            <mesh position={[x, 0.06, -depth / 2 - 0.08]}>
              <boxGeometry args={[0.07, 0.04, 0.16]} />
              <meshStandardMaterial color="#c9d1d9" metalness={1} roughness={0.25} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

const CAMERA_POSITION = new THREE.Vector3(0, 6.5, 6.5);
const WIDE_ASPECT = 2;

/** On narrow screens the camera moves back, so the whole board still fits. */
function FitCamera() {
  const camera = useThree((state) => state.camera);
  const aspect = useThree((state) => state.size.width / state.size.height);

  useEffect(() => {
    const distance = Math.max(1, WIDE_ASPECT / aspect) ** 0.6;
    camera.position.copy(CAMERA_POSITION).multiplyScalar(distance);
    camera.lookAt(0, 0, 0);
  }, [camera, aspect]);

  return null;
}

function Board() {
  const groupRef = useRef<THREE.Group>(null);
  const traces = useMemo(() => generateTraces(), []);

  // The board leans gently towards the mouse.
  useFrame(({ pointer }, delta) => {
    const group = groupRef.current;
    if (!group) return;
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0.55 - pointer.y * 0.25, 3, delta);
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, -pointer.x * 0.2, 3, delta);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, pointer.x * 0.35, 3, delta);
  });

  return (
    <group ref={groupRef}>
      <RoundedBox args={[BOARD_WIDTH, 0.12, BOARD_DEPTH]} radius={0.05}>
        <meshStandardMaterial color="#0d2420" roughness={0.6} metalness={0.2} />
      </RoundedBox>

      {traces.map((trace, index) => (
        <group key={index}>
          <Line
            points={trace.points}
            color={trace.color}
            lineWidth={1.6}
            transparent
            opacity={0.35}
          />
          <mesh position={trace.points[0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />
            <meshStandardMaterial color="#d4a94a" metalness={1} roughness={0.3} />
          </mesh>
          <mesh position={trace.points[trace.points.length - 1]}>
            <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />
            <meshStandardMaterial color="#d4a94a" metalness={1} roughness={0.3} />
          </mesh>
        </group>
      ))}

      <Pulses traces={traces} />

      <Chip position={[-1.6, 0, -0.4]} size={[1.8, 1.2]} />
      <Chip position={[2.1, 0, 1.1]} size={[1.1, 0.8]} />
      <Chip position={[1.4, 0, -1.5]} size={[0.9, 0.6]} />
    </group>
  );
}

/**
 * A 3D PCB with glowing signals that leans towards the pointer.
 *
 * It only animates while it is on screen, and with reduced motion turned on it draws one still frame.
 * Three.js is heavy, so load this component lazily.
 */
export function PcbScene3d() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry?.isIntersecting ?? false),
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const frameloop = prefersReducedMotion ? "demand" : isVisible ? "always" : "never";

  return (
    <div ref={containerRef} className="size-full">
      <Canvas frameloop={frameloop} camera={{ fov: 38 }} dpr={[1, 2]}>
        <color attach="background" args={["#0a0c0f"]} />
        <fog attach="fog" args={["#0a0c0f", 9, 24]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 8, 3]} intensity={1.6} />
        <pointLight position={[-4, 3, -2]} intensity={12} color={SIGNAL} />
        <FitCamera />
        <Board />
        <EffectComposer>
          <Bloom intensity={1.4} luminanceThreshold={0.2} luminanceSmoothing={0.3} mipmapBlur />
          <Vignette offset={0.25} darkness={0.7} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
